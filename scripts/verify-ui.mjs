/**
 * Drives a real browser over the Chrome DevTools Protocol to check the things
 * that only break in a live page: hit-testing, WebGL, console errors.
 *
 * Uses the Edge/Chrome already installed and Node's built-in WebSocket, so it
 * adds no dependencies. jsdom cannot replace it here — the bug this was written
 * for was a `pointer-events: none` inherited from an ancestor, and jsdom does
 * not compute CSS, so a unit test would have passed while the UI was dead.
 *
 * Usage: npm run verify:ui            (expects the dev server on :3000)
 *        npm run verify:ui -- 3001
 */
import { spawn } from "node:child_process";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PORT = process.argv[2] ?? "3000";
const BASE = `http://localhost:${PORT}`;

const BROWSERS = [
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function findBrowser() {
  const { access } = await import("node:fs/promises");
  for (const path of BROWSERS) {
    try {
      await access(path);
      return path;
    } catch {
      /* try the next one */
    }
  }
  throw new Error("No Edge or Chrome installation found.");
}

/** Minimal CDP client over a single page target. */
class Session {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.consoleErrors = [];

    ws.addEventListener("message", (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message));
        else resolve(msg.result);
        return;
      }
      if (msg.method === "Runtime.exceptionThrown") {
        this.consoleErrors.push(
          msg.params.exceptionDetails.exception?.description ??
            msg.params.exceptionDetails.text,
        );
      }
      if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
        const text = msg.params.args.map((a) => a.description ?? a.value).join(" ");
        // React logs from inside its own bundle, so the useful frame is the
        // first one that names a function from application code.
        const frames = msg.params.stackTrace?.callFrames ?? [];
        const named = frames
          .filter((f) => f.functionName && !/^(console|error|warn)/i.test(f.functionName))
          .slice(0, 4)
          .map((f) => f.functionName);
        this.consoleErrors.push(text + (named.length ? ` [via ${named.join(" < ")}]` : ""));
      }
    });
  }

  send(method, params = {}) {
    const id = ++this.id;
    return new Promise((resolve, reject) => {
      this.pending.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
      setTimeout(() => {
        if (this.pending.has(id)) {
          this.pending.delete(id);
          reject(new Error(`${method} timed out`));
        }
      }, 30_000);
    });
  }

  /** Evaluates an expression and returns its JSON value. */
  async eval(expression) {
    const res = await this.send("Runtime.evaluate", {
      expression,
      returnByValue: true,
      awaitPromise: true,
    });
    if (res.exceptionDetails) {
      throw new Error(res.exceptionDetails.exception?.description ?? "eval failed");
    }
    return res.result.value;
  }

  /** A real mouse click at viewport coordinates — respects pointer-events. */
  async clickAt(x, y) {
    await this.send("Input.dispatchMouseEvent", { type: "mouseMoved", x, y });
    for (const type of ["mousePressed", "mouseReleased"]) {
      await this.send("Input.dispatchMouseEvent", {
        type,
        x,
        y,
        button: "left",
        clickCount: 1,
      });
    }
    await sleep(120);
  }

  /**
   * Polls an expression until it is truthy. Fixed sleeps make assertions flaky
   * around exit animations, which is exactly where this suite looks.
   */
  async waitFor(expression, timeoutMs = 4000) {
    const deadline = Date.now() + timeoutMs;
    for (;;) {
      if (await this.eval(expression)) return true;
      if (Date.now() > deadline) return false;
      await sleep(100);
    }
  }
}

const results = [];
const record = (name, pass, detail = "") => {
  results.push({ name, pass, detail });
  console.log(`${pass ? "  PASS" : "  FAIL"}  ${name}${detail ? ` — ${detail}` : ""}`);
};

/**
 * Returns the worst text/background contrast ratio on the page. Readability is
 * measurable, so it gets asserted rather than eyeballed — the light palette
 * shipped once with slate-300 body copy on white, which is why this exists.
 */
const WORST_CONTRAST = `(() => {
  const parse = (c) => c.match(/[\\d.]+/g).slice(0, 3).map(Number);
  const lum = (rgb) => {
    const [r, g, b] = rgb.map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const groundOf = (el) => {
    for (let n = el; n; n = n.parentElement) {
      const bg = getComputedStyle(n).backgroundColor;
      if (bg && !bg.startsWith('rgba(0, 0, 0, 0)')) return parse(bg);
    }
    return [255, 255, 255];
  };
  const visible = (el) => {
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none' || s.opacity === '0') return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const samples = [...document.querySelectorAll('p, h1, h2, h3, dd, dt, span, a')]
    .filter((el) => el.children.length === 0)
    .filter((el) => el.textContent.trim().length > 6)
    .filter(visible)
    .slice(0, 60);
  let worst = { ratio: 99, text: '(no text found)' };
  for (const el of samples) {
    const fg = parse(getComputedStyle(el).color);
    const bg = groundOf(el);
    const a = lum(fg), b = lum(bg);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    if (ratio < worst.ratio) {
      worst = { ratio: Math.round(ratio * 100) / 100, text: el.textContent.trim().slice(0, 40) };
    }
  }
  return worst;
})()`;

async function main() {
  const browserPath = await findBrowser();
  const profile = await mkdtemp(join(tmpdir(), "uwe-verify-"));

  const browser = spawn(browserPath, [
    "--headless=new",
    // Port 0 lets the browser pick a free one and write it to
    // DevToolsActivePort. A fixed port would silently attach to a leftover
    // browser from a previous run and drive the wrong page.
    "--remote-debugging-port=0",
    `--user-data-dir=${profile}`,
    "--no-first-run",
    "--disable-gpu-sandbox",
    "--use-gl=swiftshader", // software WebGL, so the globe works headless
    "--window-size=1440,900",
  ]);
  browser.on("error", (err) => {
    console.error("Failed to launch browser:", err.message);
    process.exit(1);
  });

  let debugPort;
  for (let i = 0; i < 40; i++) {
    try {
      const [line] = (await readFile(join(profile, "DevToolsActivePort"), "utf8")).split("\n");
      if (line?.trim()) {
        debugPort = line.trim();
        break;
      }
    } catch {
      /* the browser has not written it yet */
    }
    await sleep(500);
  }
  if (!debugPort) throw new Error("Browser never reported a debugging port.");

  let target;
  for (let i = 0; i < 40; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      target = list.find((t) => t.type === "page");
      if (target) break;
    } catch {
      /* not up yet */
    }
    await sleep(500);
  }
  if (!target) throw new Error("Browser did not expose a debugging target.");

  const ws = new WebSocket(target.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.addEventListener("open", resolve, { once: true });
    ws.addEventListener("error", reject, { once: true });
  });

  const page = new Session(ws);
  await page.send("Runtime.enable");
  await page.send("Page.enable");
  await page.send("Emulation.setDeviceMetricsOverride", {
    width: 1440,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false,
  });

  try {
    console.log(`\nVerifying ${BASE}\n`);
    console.log("Home page");

    await page.send("Page.navigate", { url: `${BASE}/en` });
    await sleep(4000);

    record("page title set", (await page.eval("document.title")).includes("UNESCO"));

    // --- the reported bug: the directory dialog ignoring clicks -------------
    const trigger = await page.eval(`(() => {
      const b = [...document.querySelectorAll('button')]
        .find(el => el.textContent.includes('Browse all countries'));
      if (!b) return null;
      const r = b.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    })()`);
    record("directory trigger rendered", Boolean(trigger));

    if (trigger) {
      await page.clickAt(trigger.x, trigger.y);
      record("dialog opens", await page.waitFor("!!document.querySelector('[role=dialog]')"));

      record(
        "dialog escapes the pointer-events-none overlay",
        await page.eval(`(() => {
          const d = document.querySelector('[role=dialog]');
          if (!d) return false;
          // Nothing between the dialog and <body> may swallow pointer events.
          for (let el = d.parentElement; el && el !== document.body; el = el.parentElement) {
            if (getComputedStyle(el).pointerEvents === 'none') return false;
          }
          return true;
        })()`),
      );

      // elementFromPoint performs real hit-testing, so it sees pointer-events.
      const closeHit = await page.eval(`(() => {
        const btn = document.querySelector('[role=dialog] button[aria-label="Close"]');
        if (!btn) return { found: false };
        const r = btn.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
        return {
          found: true,
          reachable: btn.contains(hit) || hit === btn,
          actual: hit ? hit.tagName + '.' + hit.className.toString().slice(0, 40) : 'null',
          x: r.x + r.width / 2,
          y: r.y + r.height / 2,
        };
      })()`);

      record("close button is hit-testable", closeHit.found && closeHit.reachable,
        closeHit.reachable ? "" : `topmost element is ${closeHit.actual}`);

      if (closeHit.reachable) {
        await page.clickAt(closeHit.x, closeHit.y);
        record("close button dismisses dialog",
          await page.waitFor("!document.querySelector('[role=dialog]')"));
      }

      // Reopen and confirm the backdrop also closes it.
      await page.clickAt(trigger.x, trigger.y);
      await page.waitFor("!!document.querySelector('[role=dialog]')");
      const backdrop = await page.eval(`(() => {
        const d = document.querySelector('[role=dialog]');
        return d ? { x: 60, y: window.innerHeight / 2 } : null;
      })()`);
      if (backdrop) {
        await page.clickAt(backdrop.x, backdrop.y);
        record("backdrop click dismisses dialog",
          await page.waitFor("!document.querySelector('[role=dialog]')"));
      }
    }

    // --- the globe -----------------------------------------------------------
    const globe = await page.eval(`(() => {
      const c = document.querySelector('canvas');
      if (!c) return { present: false };
      const gl = c.getContext('webgl2') || c.getContext('webgl');
      return {
        present: true,
        width: c.width,
        height: c.height,
        hasContext: !!gl,
        markers: document.querySelectorAll('.globe-marker').length,
      };
    })()`);

    console.log("\nGlobe");
    record("canvas mounted", globe.present && globe.width > 0,
      globe.present ? `${globe.width}x${globe.height}` : "no canvas");
    record("WebGL context acquired", Boolean(globe.hasContext));
    record("flag markers rendered", globe.markers > 0, `${globe.markers ?? 0} markers`);

    // --- country page --------------------------------------------------------
    console.log("\nCountry page (/country/turkiye)");
    await page.send("Page.navigate", { url: `${BASE}/en/country/turkiye` });
    await sleep(3500);

    const images = await page.eval(`(() => {
      const imgs = [...document.images];
      const broken = imgs.filter(i => i.complete && i.naturalWidth === 0);
      return {
        total: imgs.length,
        broken: broken.length,
        brokenSrc: broken.slice(0, 3).map(i => i.currentSrc || i.src),
      };
    })()`);
    record("no broken images", images.broken === 0,
      `${images.total - images.broken}/${images.total} loaded` +
        (images.broken ? ` · e.g. ${images.brokenSrc[0]}` : ""));

    // The page sets `scroll-behavior: smooth`, so scrolling and measuring have
    // to be separate steps — reading the rect straight after scrollIntoView
    // returns coordinates the card is still travelling away from.
    const hasCard = await page.eval(`(() => {
      const b = [...document.querySelectorAll('button')]
        .find(el => el.getAttribute('aria-label')?.includes('Open details'));
      if (!b) return false;
      b.scrollIntoView({ block: 'center', behavior: 'instant' });
      return true;
    })()`);
    record("heritage cards rendered", hasCard);

    if (hasCard) {
      await sleep(500);
      const card = await page.eval(`(() => {
        const b = [...document.querySelectorAll('button')]
          .find(el => el.getAttribute('aria-label')?.includes('Open details'));
        const r = b.getBoundingClientRect();
        return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
      })()`);
      await page.clickAt(card.x, card.y);
      record("card expands into detail view",
        await page.waitFor("!!document.querySelector('[role=dialog][aria-modal=true]')"));

      const detailClose = await page.eval(`(() => {
        const btn = document.querySelector('[role=dialog] button[aria-label="Close details"]');
        if (!btn) return { found: false };
        const r = btn.getBoundingClientRect();
        const hit = document.elementFromPoint(r.x + r.width/2, r.y + r.height/2);
        return { found: true, reachable: btn.contains(hit) || hit === btn };
      })()`);
      record("detail close button is hit-testable",
        detailClose.found && detailClose.reachable);
    }

    // --- Turkish locale ------------------------------------------------------
    console.log("\nTurkish locale (/tr/country/turkiye)");
    await page.send("Page.navigate", { url: `${BASE}/tr/country/turkiye` });
    await sleep(2500);

    record(
      "html lang is Turkish",
      (await page.eval("document.documentElement.lang")).startsWith("tr"),
    );
    record(
      "UI copy is translated",
      await page.eval(
        `document.body.innerText.includes('Dünya Mirasları') && document.body.innerText.includes('Dünyaya dön')`,
      ),
    );
    record(
      "heritage content is translated",
      await page.eval(
        `document.body.innerText.includes('Göreme Millî Parkı')`,
      ),
      "expects the Turkish site name, not the English seed",
    );

    const localeSwap = await page.eval(`(() => {
      const link = document.querySelector('a[hreflang="en"]');
      return link ? link.getAttribute('href') : null;
    })()`);
    record(
      "locale switch keeps the country",
      localeSwap === "/en/country/turkiye",
      localeSwap ?? "no switcher link",
    );

    record(
      "hreflang alternates present",
      await page.eval(
        `document.querySelectorAll('link[rel="alternate"][hreflang]').length >= 2`,
      ),
    );

    // --- Theme ---------------------------------------------------------------
    console.log("\nTheme");
    const themeBtn = await page.eval(`(() => {
      const b = [...document.querySelectorAll('button')]
        .find(el => (el.getAttribute('aria-label') || '').startsWith('Tema'));
      if (!b) return null;
      const r = b.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    })()`);
    record("theme toggle rendered", Boolean(themeBtn));

    if (themeBtn) {
      const before = await page.eval("document.documentElement.dataset.theme");
      await page.clickAt(themeBtn.x, themeBtn.y);
      const after = await page.eval("document.documentElement.dataset.theme");
      record("toggle changes data-theme", before !== after, `${before} -> ${after}`);

      // Two states only — a third click would mean "system" crept back in.
      await page.clickAt(themeBtn.x, themeBtn.y);
      const back = await page.eval("document.documentElement.dataset.theme");
      record(
        "toggle is a two-state switch",
        back === before && ["light", "dark"].includes(back),
        `${before} -> ${after} -> ${back}`,
      );

      // Force light and confirm the page ground actually inverts.
      await page.eval(
        `(() => { document.documentElement.dataset.theme = 'light'; })()`,
      );
      await sleep(250);
      const lightBg = await page.eval(
        `getComputedStyle(document.body).backgroundColor`,
      );
      await page.eval(`(() => { document.documentElement.dataset.theme = 'dark'; })()`);
      await sleep(250);
      const darkBg = await page.eval(`getComputedStyle(document.body).backgroundColor`);
      record("light and dark grounds differ", lightBg !== darkBg, `${lightBg} vs ${darkBg}`);
    }

    await page.eval(`(() => { document.documentElement.dataset.theme = 'light'; })()`);
    await sleep(300);
    const contrast = await page.eval(WORST_CONTRAST);
    record(
      "light theme text meets WCAG AA (4.5:1)",
      contrast.ratio >= 4.5,
      `worst ${contrast.ratio}:1 — “${contrast.text}”`,
    );
    await page.eval(`(() => { document.documentElement.dataset.theme = 'dark'; })()`);

    // The head script is what prevents a flash of the wrong theme. Persist a
    // preference, reload, and read data-theme before touching anything — if the
    // script stopped executing, this is what would catch it.
    await page.eval(`localStorage.setItem('uwe-theme', 'light')`);
    await page.send("Page.reload");
    await sleep(2200);
    record(
      "head script applies stored theme on load",
      (await page.eval("document.documentElement.dataset.theme")) === "light",
      "no flash of the wrong theme",
    );
    await page.eval(`localStorage.removeItem('uwe-theme')`);

    // The globe screen follows the theme like every other page.
    await page.send("Page.navigate", { url: `${BASE}/tr` });
    await sleep(3000);

    await page.eval(`(() => { document.documentElement.dataset.theme = 'light'; })()`);
    await sleep(300);
    const globeLight = await page.eval(
      `getComputedStyle(document.querySelector('main')).backgroundColor`,
    );
    await page.eval(`(() => { document.documentElement.dataset.theme = 'dark'; })()`);
    await sleep(300);
    const globeDark = await page.eval(
      `getComputedStyle(document.querySelector('main')).backgroundColor`,
    );
    record(
      "globe screen follows the theme",
      globeLight !== globeDark && globeLight === "rgb(245, 247, 251)",
      `${globeLight} vs ${globeDark}`,
    );

    await page.eval(`(() => { document.documentElement.dataset.theme = 'light'; })()`);
    await sleep(400);
    const globeContrast = await page.eval(WORST_CONTRAST);
    record(
      "globe screen text readable in light theme",
      globeContrast.ratio >= 4.5,
      `worst ${globeContrast.ratio}:1 — “${globeContrast.text}”`,
    );
    await page.eval(`(() => { document.documentElement.dataset.theme = 'dark'; })()`);

    // --- Root redirect -------------------------------------------------------
    console.log("\nRouting");
    await page.send("Page.navigate", { url: BASE });
    await sleep(1800);
    const landed = await page.eval("location.pathname");
    record("root redirects to a locale", /^\/(en|tr)$/.test(landed), landed);

    // --- Client-side navigation ---------------------------------------------
    // Everything above uses Page.navigate, i.e. full reloads. Real users click
    // links, which makes React render the layout on the client — a different
    // code path, and the one that surfaced the `<script>` warning this suite
    // originally missed.
    console.log("\nClient-side navigation");
    await page.send("Page.navigate", { url: `${BASE}/en/country/turkiye` });
    await sleep(2500);

    // Survives a soft navigation, but not a reload.
    await page.eval(`window.__softNavProbe = true`);

    const trLink = await page.eval(`(() => {
      const a = document.querySelector('a[hreflang="tr"]');
      if (!a) return null;
      a.scrollIntoView({ block: 'center', behavior: 'instant' });
      return true;
    })()`);
    record("locale link present", Boolean(trLink));

    if (trLink) {
      await sleep(300);
      const rect = await page.eval(`(() => {
        const a = document.querySelector('a[hreflang="tr"]');
        const r = a.getBoundingClientRect();
        return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
      })()`);
      await page.clickAt(rect.x, rect.y);

      record(
        "soft navigation switches locale",
        await page.waitFor(`location.pathname === '/tr/country/turkiye'`),
        await page.eval("location.pathname"),
      );
      record(
        "navigation was client-side, not a reload",
        await page.eval("window.__softNavProbe === true"),
      );
    }

    console.log("\nConsole");

    // A "no console errors" check that cannot fail is worse than no check at
    // all — this one shipped green while React was warning on every page. Prove
    // the detector is wired before trusting its verdict.
    const SELF_TEST = "verify-ui console detector self-test";
    const seenBefore = page.consoleErrors.length;
    await page.eval(`console.error(${JSON.stringify(SELF_TEST)})`);
    await sleep(400);
    record(
      "console error detector is live",
      page.consoleErrors.length > seenBefore,
      "deliberate console.error must be captured",
    );

    const errors = page.consoleErrors.filter(
      (e) => !/favicon|404 \(Not Found\)/i.test(e) && !e.includes(SELF_TEST),
    );
    record("no uncaught errors", errors.length === 0, errors.slice(0, 2).join(" | "));
  } finally {
    ws.close();
    browser.kill();
    await rm(profile, { recursive: true, force: true }).catch(() => {});
  }

  const failed = results.filter((r) => !r.pass);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed.`);
  if (failed.length) {
    console.log("\nFailed:");
    failed.forEach((f) => console.log(`  - ${f.name}${f.detail ? ` (${f.detail})` : ""}`));
    process.exit(1);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
