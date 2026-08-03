/**
 * Verifies that every heritage site actually has photography on disk.
 *
 * This is a data-integrity check, not a browser test: the failure mode we hit
 * was missing/unreachable images, and that is fully detectable from the
 * manifest plus the filesystem. Exits non-zero so CI or a pre-build hook can
 * catch a gap before it ships.
 *
 * Run with: npm run check:images
 */
import { readFile, readdir, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sitesDir = join(root, "src", "data", "sites");
const publicDir = join(root, "public");

const MIN_GALLERY = 4;
const MIN_BYTES = 3_000; // anything smaller is a placeholder or a failed write

async function readSiteIds() {
  const files = (await readdir(sitesDir)).filter((f) => f.endsWith(".ts"));
  const ids = [];
  for (const file of files.sort()) {
    const source = await readFile(join(sitesDir, file), "utf8");
    for (const match of source.matchAll(/^\s{4}id: "([^"]+)"/gm)) ids.push(match[1]);
  }
  return ids;
}

async function fileOk(webPath) {
  if (!webPath) return false;
  if (!webPath.startsWith("/")) return false; // a remote URL, not downloaded
  try {
    const info = await stat(join(publicDir, webPath));
    return info.size >= MIN_BYTES;
  } catch {
    return false;
  }
}

async function main() {
  const ids = await readSiteIds();
  const local = JSON.parse(await readFile(join(root, "src/data/images.local.json"), "utf8"));

  const missingHero = [];
  const thinGallery = [];
  const brokenFiles = [];

  for (const id of ids) {
    const entry = local[id];

    if (!(await fileOk(entry?.hero))) {
      missingHero.push(id);
    }

    const gallery = entry?.gallery ?? [];
    const present = [];
    for (const path of gallery) {
      if (await fileOk(path)) present.push(path);
      else brokenFiles.push(`${id} → ${path}`);
    }
    if (present.length < MIN_GALLERY) {
      thinGallery.push(`${id} (${present.length})`);
    }
  }

  console.log(`Checked ${ids.length} heritage sites.`);
  console.log(`  heroes present:  ${ids.length - missingHero.length}/${ids.length}`);
  console.log(`  galleries with ${MIN_GALLERY}+ photos: ${ids.length - thinGallery.length}/${ids.length}`);

  const report = (label, list) => {
    if (!list.length) return;
    console.log(`\n${label} (${list.length}):`);
    list.slice(0, 30).forEach((x) => console.log(`  - ${x}`));
    if (list.length > 30) console.log(`  …and ${list.length - 30} more`);
  };

  report("Missing hero image", missingHero);
  report("Fewer than the minimum gallery photos", thinGallery);
  report("Listed but not on disk", brokenFiles);

  if (missingHero.length || brokenFiles.length) {
    console.log("\nRun `npm run download:images` to fetch what is missing.");
    process.exit(1);
  }
  console.log("\nAll sites have local photography.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
