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
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const PORT = process.argv[2] ?? "3000";
const BASE = `http://localhost:${PORT}`;
const DEBUG_PORT = 9333;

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
        this.consoleErrors.push(
          msg.params.args.map((a) => a.description ?? a.value).join(" "),
        );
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

async function main() {
  const browserPath = await findBrowser();
  const profile = await mkdtemp(join(tmpdir(), "uwe-verify-"));

  const browser = spawn(browserPath, [
    "--headless=new",
    `--remote-debugging-port=${DEBUG_PORT}`,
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

  let target;
  for (let i = 0; i < 40; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/list`)).json();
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

    await page.send("Page.navigate", { url: BASE });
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
    await page.send("Page.navigate", { url: `${BASE}/country/turkiye` });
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

    const card = await page.eval(`(() => {
      const b = [...document.querySelectorAll('button')]
        .find(el => el.getAttribute('aria-label')?.includes('Open details'));
      if (!b) return null;
      b.scrollIntoView({ block: 'center' });
      const r = b.getBoundingClientRect();
      return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
    })()`);
    record("heritage cards rendered", Boolean(card));

    if (card) {
      await sleep(300);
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

    const errors = page.consoleErrors.filter(
      (e) => !/favicon|404 \(Not Found\)/i.test(e),
    );
    console.log("\nConsole");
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
