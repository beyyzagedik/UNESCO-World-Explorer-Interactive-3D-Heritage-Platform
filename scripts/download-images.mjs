/**
 * Downloads every resolved photograph into public/heritage/ and writes
 * src/data/images.local.json pointing at the local copies.
 *
 * Hotlinking Wikimedia does not survive real traffic: a country page requests
 * ~20 images at once and upload.wikimedia.org answers 429, so cards render
 * empty. Wikimedia's own policy asks applications to serve their own copies.
 * This also removes the runtime dependency entirely and makes images instant.
 *
 * Run with: npm run download:images
 */
import { mkdir, readFile, readdir, rm, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const remoteManifest = join(root, "src", "data", "images.generated.json");
const localManifest = join(root, "src", "data", "images.local.json");
const outDir = join(root, "public", "heritage");

// Wikimedia blocks requests without a descriptive User-Agent.
const UA =
  "UNESCO-World-Explorer/1.0 (educational project; https://github.com/local/unesco-world-explorer)";

// Heroes are full-bleed and carry the page, so they keep the higher budget.
// Gallery slides never exceed ~60% of the viewport, so they are cheaper.
const HERO_WIDTH = 1400;
const HERO_QUALITY = 74;
const GALLERY_WIDTH = 900;
const GALLERY_QUALITY = 66;
const GALLERY_LIMIT = 4;
const DELAY_MS = 350;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function exists(path) {
  try {
    const info = await stat(path);
    return info.size > 0;
  } catch {
    return false;
  }
}

async function download(url) {
  const ATTEMPTS = 5;
  let lastError;

  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA, Accept: "image/*" },
        signal: AbortSignal.timeout(45_000),
      });

      if (res.status === 429 || res.status >= 500) {
        // Respect Retry-After when the server sends one.
        const retryAfter = Number(res.headers.get("retry-after"));
        const wait = Number.isFinite(retryAfter) && retryAfter > 0
          ? retryAfter * 1000
          : 3000 * 2 ** attempt;
        lastError = new Error(`HTTP ${res.status}`);
        await sleep(wait);
        continue;
      }

      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return Buffer.from(await res.arrayBuffer());
    } catch (err) {
      lastError = err;
      if (attempt < ATTEMPTS - 1) await sleep(2000 * 2 ** attempt);
    }
  }
  throw lastError ?? new Error("download failed");
}

/**
 * Downloads and encodes if absent. If a file already exists but was written
 * with a larger budget than the current settings, it is re-encoded from disk
 * rather than re-downloaded — so changing the size constants is cheap.
 */
async function fetchAndEncode(url, destination, width, quality) {
  if (await exists(destination)) {
    // Read into memory first: on Windows, sharp keeps the source file open,
    // so writing back to the same path fails while that handle is alive.
    const current = await readFile(destination);
    const meta = await sharp(current).metadata();
    if ((meta.width ?? 0) <= width) return "cached";

    const shrunk = await sharp(current)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality })
      .toBuffer();
    await writeFile(destination, shrunk);
    return "resized";
  }

  const buffer = await download(url);
  await sharp(buffer)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality })
    .toFile(destination);

  return "downloaded";
}

async function directorySize(dir) {
  let total = 0;
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    total += entry.isDirectory() ? await directorySize(path) : (await stat(path)).size;
  }
  return total;
}

async function main() {
  const remote = JSON.parse(await readFile(remoteManifest, "utf8"));

  /** @type {Record<string, {hero: string, gallery: string[]}>} */
  let local = {};
  try {
    local = JSON.parse(await readFile(localManifest, "utf8"));
  } catch {
    local = {};
  }

  const ids = Object.keys(remote);
  const totalImages = ids.reduce(
    (sum, id) => sum + (remote[id].hero ? 1 : 0) + remote[id].gallery.length,
    0,
  );
  console.log(`Downloading up to ${totalImages} images for ${ids.length} sites.\n`);

  const failures = [];
  let done = 0;

  for (const [index, id] of ids.entries()) {
    const siteDir = join(outDir, id);
    await mkdir(siteDir, { recursive: true });

    const entry = { hero: "", gallery: [] };
    const label = `[${String(index + 1).padStart(3)}/${ids.length}] ${id}`;

    if (remote[id].hero) {
      const file = join(siteDir, "hero.webp");
      try {
        const result = await fetchAndEncode(remote[id].hero, file, HERO_WIDTH, HERO_QUALITY);
        entry.hero = `/heritage/${id}/hero.webp`;
        if (result === "downloaded") await sleep(DELAY_MS);
        done++;
      } catch (err) {
        failures.push(`${id} hero — ${err.message}`);
      }
    }

    const wanted = remote[id].gallery.slice(0, GALLERY_LIMIT);
    for (const [i, url] of wanted.entries()) {
      const name = `g${i + 1}.webp`;
      const file = join(siteDir, name);
      try {
        const result = await fetchAndEncode(url, file, GALLERY_WIDTH, GALLERY_QUALITY);
        entry.gallery.push(`/heritage/${id}/${name}`);
        if (result === "downloaded") await sleep(DELAY_MS);
        done++;
      } catch (err) {
        failures.push(`${id} ${name} — ${err.message}`);
      }
    }

    // Drop files left behind by a previous run with a larger GALLERY_LIMIT.
    for (const file of await readdir(siteDir)) {
      const match = /^g(\d+)\.webp$/.exec(file);
      if (match && Number(match[1]) > GALLERY_LIMIT) {
        await rm(join(siteDir, file), { force: true });
      }
    }

    local[id] = entry;
    // Flush after each site so an interrupted run keeps its progress.
    await writeFile(localManifest, `${JSON.stringify(local, null, 2)}\n`, "utf8");

    console.log(
      `${label}  hero:${entry.hero ? "ok" : "--"} gallery:${entry.gallery.length}/${remote[id].gallery.length}`,
    );
  }

  const bytes = await directorySize(outDir);
  console.log(`\n${done}/${totalImages} images stored in public/heritage/`);
  console.log(`Total size: ${(bytes / 1024 / 1024).toFixed(1)} MB`);

  const missingHero = ids.filter((id) => !local[id]?.hero);
  if (missingHero.length) {
    console.log(`\n${missingHero.length} sites still without a hero image:`);
    missingHero.forEach((id) => console.log(`  - ${id}`));
  }
  if (failures.length) {
    console.log(`\n${failures.length} individual failures (re-run to retry):`);
    failures.slice(0, 25).forEach((f) => console.log(`  - ${f}`));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
