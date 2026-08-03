/**
 * Resolves real photography for every heritage site from Wikipedia/Wikimedia
 * and writes src/data/images.generated.json.
 *
 * Guessing Commons filenames produces broken images, so nothing here is
 * invented: each site's `wikipedia` title is looked up (falling back to search),
 * and only URLs the API actually returns are written out.
 *
 * Run with: npm run fetch:images
 */
import { readFile, readdir, writeFile } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const sitesDir = join(root, "src", "data", "sites");
const outFile = join(root, "src", "data", "images.generated.json");

const API = "https://en.wikipedia.org/w/api.php";
const UA = "UNESCO-World-Explorer/1.0 (educational project; contact: local dev)";

const GALLERY_SIZE = 6;
const THUMB_WIDTH = 1600;

/** Wikipedia articles are full of interface chrome; none of it is photography. */
const JUNK = [
  "logo", "icon", "flag_of", "flag-", "commons-", "wikidata", "wikisource",
  "wiktionary", "wikiquote", "wikivoyage", "symbol", "ambox", "oojs", "edit-",
  "disambig", "question_", "padlock", "cscr-", "gnome-", "folder", "portal-",
  "increase", "decrease", "steady", "red_pog", "blue_pog", "locator", "location_map",
  "_map.svg", "-map.svg", "loudspeaker", "speakerlink", "sound-icon", "text_document",
  "crystal", "nuvola", "star_full", "monument_historique", "unesco", "wiki_letter",
  "searchtool", "merge-", "translation_to", "office-book", "psi2", "under_construction",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function api(params) {
  const url = new URL(API);
  url.search = new URLSearchParams({
    format: "json",
    formatversion: "2",
    origin: "*",
    ...params,
  }).toString();

  const ATTEMPTS = 5;
  let lastError;

  for (let attempt = 0; attempt < ATTEMPTS; attempt++) {
    try {
      const res = await fetch(url, {
        headers: { "User-Agent": UA },
        signal: AbortSignal.timeout(25_000),
      });
      if (res.status === 429 || res.status >= 500) {
        lastError = new Error(`HTTP ${res.status}`);
        await sleep(2000 * 2 ** attempt);
        continue;
      }
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } catch (err) {
      lastError = err;
      if (attempt < ATTEMPTS - 1) await sleep(1500 * 2 ** attempt);
    }
  }
  throw lastError ?? new Error("request failed");
}

/** Pull `id` / `name` / `wikipedia` triples out of the seed files in order. */
async function readSeeds() {
  const files = (await readdir(sitesDir)).filter((f) => f.endsWith(".ts"));
  const seeds = [];

  for (const file of files.sort()) {
    const source = await readFile(join(sitesDir, file), "utf8");
    const ids = [...source.matchAll(/^\s{4}id: "([^"]+)"/gm)].map((m) => m[1]);
    const names = [...source.matchAll(/^\s{4}name: "([^"]+)"/gm)].map((m) => m[1]);
    const titles = [...source.matchAll(/^\s{4}wikipedia: "([^"]+)"/gm)].map((m) => m[1]);

    if (ids.length !== titles.length || ids.length !== names.length) {
      throw new Error(
        `${file}: found ${ids.length} ids, ${names.length} names, ${titles.length} wikipedia titles — these must match`,
      );
    }
    ids.forEach((id, i) => seeds.push({ id, name: names[i], title: titles[i] }));
  }
  return seeds;
}

function isPhoto(fileTitle) {
  const lower = fileTitle.toLowerCase();
  if (!/\.(jpe?g|png)$/.test(lower)) return false;
  return !JUNK.some((junk) => lower.includes(junk));
}

/** Resolve a title to a real page, searching if the exact title does not exist. */
async function resolvePage(title) {
  const direct = await api({
    action: "query",
    prop: "pageimages|images",
    titles: title,
    pithumbsize: String(THUMB_WIDTH),
    imlimit: "80",
    redirects: "1",
  });
  const page = direct?.query?.pages?.[0];
  if (page && !page.missing && !page.invalid) return page;

  const search = await api({ action: "query", list: "search", srsearch: title, srlimit: "1" });
  const hit = search?.query?.search?.[0]?.title;
  if (!hit) return null;

  const second = await api({
    action: "query",
    prop: "pageimages|images",
    titles: hit,
    pithumbsize: String(THUMB_WIDTH),
    imlimit: "80",
    redirects: "1",
  });
  const found = second?.query?.pages?.[0];
  return found && !found.missing ? found : null;
}

async function imageUrls(fileTitles) {
  if (fileTitles.length === 0) return [];
  const res = await api({
    action: "query",
    titles: fileTitles.join("|"),
    prop: "imageinfo",
    iiprop: "url|mime|size",
    iiurlwidth: String(THUMB_WIDTH),
  });

  const pages = res?.query?.pages ?? [];
  const byTitle = new Map();
  for (const page of pages) {
    const info = page?.imageinfo?.[0];
    if (!info) continue;
    // Skip anything small enough to be an emblem rather than a photograph.
    if (info.width && info.width < 800) continue;
    byTitle.set(page.title, info.thumburl || info.url);
  }
  // Preserve the article's own image order — it is roughly editorial priority.
  return fileTitles.map((t) => byTitle.get(t)).filter(Boolean);
}

async function main() {
  const seeds = await readSeeds();

  // Resumable: the Wikipedia API rate-limits, so a run can end with gaps.
  // Re-running only fetches what is still missing.
  /** @type {Record<string, {hero: string, gallery: string[]}>} */
  let out = {};
  try {
    out = JSON.parse(await readFile(outFile, "utf8"));
  } catch {
    out = {};
  }

  const pending = seeds.filter((s) => !out[s.id]?.hero);
  console.log(
    `${seeds.length} sites total, ${seeds.length - pending.length} already resolved, ${pending.length} to fetch.\n`,
  );

  const failures = [];

  for (const [index, seed] of pending.entries()) {
    const label = `[${String(index + 1).padStart(3)}/${pending.length}] ${seed.id}`;
    try {
      const page = await resolvePage(seed.title);
      if (!page) {
        failures.push(`${seed.id} — no page for "${seed.title}"`);
        console.log(`${label}  no page found`);
        continue;
      }

      const hero = page.thumbnail?.source ?? "";
      const candidates = (page.images ?? [])
        .map((img) => img.title)
        .filter(isPhoto)
        .slice(0, 20);

      const urls = await imageUrls(candidates);
      const gallery = [];
      for (const url of urls) {
        if (gallery.length >= GALLERY_SIZE) break;
        if (url !== hero && !gallery.includes(url)) gallery.push(url);
      }

      if (!hero && gallery.length === 0) {
        failures.push(`${seed.id} — page "${page.title}" had no usable images`);
        console.log(`${label}  no images`);
        continue;
      }

      out[seed.id] = { hero: hero || gallery[0], gallery };
      console.log(`${label}  ok (${gallery.length} gallery)`);
      // Flush as we go so an interrupted run keeps everything it resolved.
      await writeFile(outFile, `${JSON.stringify(out, null, 2)}\n`, "utf8");
    } catch (err) {
      failures.push(`${seed.id} — ${err.message}`);
      console.log(`${label}  failed: ${err.message}`);
    }
    await sleep(400);
  }

  await writeFile(outFile, `${JSON.stringify(out, null, 2)}\n`, "utf8");

  console.log(`\nWrote ${Object.keys(out).length}/${seeds.length} entries to ${outFile}`);
  if (failures.length) {
    console.log(`\n${failures.length} unresolved:`);
    failures.forEach((f) => console.log(`  - ${f}`));
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
