import { chromium } from "playwright";
import { AxeBuilder } from "@axe-core/playwright";
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";

const base = process.env.BASE_URL || "http://127.0.0.1:3178";
const routes = [
  "/",
  "/work/base-for-music",
  "/work/urban-economy",
  "/work/smartrace",
  "/work/c-wire",
  "/missing-page",
];
const sizes = [
  [360, 800],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1280, 800],
  [1440, 900],
  [1920, 1080],
];
const output = "docs/implementation/screenshots";
const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || "chrome" });
const failures = new Set();
const fragmentIds = new Map();
const urls = new Set();

async function visit(page, route) {
  const response = await page.goto(base + route, { waitUntil: "load" });
  assert.equal(response.status(), route === "/missing-page" ? 404 : 200);
  if (route !== "/missing-page") {
    assert.ok(await page.locator('meta[property="og:image"]').getAttribute("content"));
    assert.equal(new URL(await page.locator('link[rel="canonical"]').getAttribute("href")).pathname, route);
  }
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => Promise.all(document.getAnimations().map((anim) => anim.finished)));
}
async function inspect(page, width, route) {
  const info = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > innerWidth,
    clipped: Array.from(document.querySelectorAll("h1,h2,h3,p,li,.contacts,.plate,.menu"))
      .filter((e) => e.scrollWidth > e.clientWidth + 1)
      .map((e) => e.innerText),
    hrefs: Array.from(document.links, (a) => a.href),
    ids: Array.from(document.querySelectorAll("[id]"), (e) => e.id),
    h1: document.querySelectorAll("h1").length,
    nav: Array.from(document.querySelectorAll(".menu a"), (a) => a.getBoundingClientRect().height),
    fonts: Array.from(document.fonts).filter((font) => font.status === "loaded").length,
  }));
  if (info.overflow || info.clipped.length || info.h1 !== 1 || Math.min(...info.nav) < 44 || info.fonts < 2)
    failures.add(JSON.stringify([route, width, info.overflow, info.clipped, info.h1, info.nav, info.fonts]));
  for (const href of info.hrefs) urls.add(href);
  fragmentIds.set(route, info.ids);
  if (width === 390 || width === 1440) {
    const name = route.split("/").pop() || "home";
    if (process.env.CAPTURE) {
      const file = output + "/" + name + (width === 390 ? "-mobile" : "-desktop");
      if (name === "home") await page.screenshot({ path: file + "-intro.png" });
      await page.screenshot({ path: file + ".png", fullPage: true });
    }
    const result = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    for (const v of result.violations)
      failures.add(JSON.stringify([width, route, v.id, v.nodes.map((n) => [n.target, n.failureSummary])]));
  }
}

async function interact(touch) {
  const page = await browser.newPage({
    viewport: touch ? { width: 390, height: 844 } : { width: 1440, height: 900 },
    hasTouch: touch,
    isMobile: touch,
    reducedMotion: touch ? "reduce" : "no-preference",
  });
  page.setDefaultTimeout(5000);
  await visit(page, "/");
  const activate = async (locator) => (touch ? locator.tap() : locator.press("Enter"));
  if (touch) {
    assert.equal(
      await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior),
      "auto",
    );
    assert.equal(
      await page.locator(".signal svg").evaluate((e) => getComputedStyle(e).transitionDuration),
      "0s",
    );
  } else {
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.className), "skip");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement.textContent), "Experience");
    assert.notEqual(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle), "none");
  }
  for (const id of ["experience", "projects", "studies", "contact"]) {
    await activate(page.locator(`.menu a[href$="#${id}"]`));
    await page.waitForURL(base + "/#" + id);
    await page.waitForFunction((id) => {
      const box = document.getElementById(id).getBoundingClientRect();
      return box.top < innerHeight && box.bottom > 0;
    }, id);
  }
  await activate(page.locator(".top"));
  await page.waitForURL(base + "/#top");
  for (const id of ["dashboard", "pages", "data", "gaps"]) {
    const term = page.locator("#term-" + id);
    const note = page.locator("#note-" + id);
    if (!touch) {
      await term.hover();
      await page.waitForFunction(
        (id) => getComputedStyle(document.querySelector("#note-" + id)).borderTopColor === "rgb(2, 56, 82)",
        id,
      );
      await page.mouse.move(0, 0);
      await term.focus();
      await page.waitForFunction(
        (id) =>
          getComputedStyle(document.querySelector("#term-" + id)).backgroundColor === "rgb(213, 228, 234)",
        id,
      );
    }
    await activate(term);
    await page.waitForURL(base + "/#note-" + id);
    assert.ok(await note.evaluate((e) => document.activeElement === e));
    await activate(note.locator("a"));
    await page.waitForURL(base + "/#term-" + id);
  }
  for (const path of routes.slice(1, -1)) {
    const row = page.locator(`main a[href="${path}"]`);
    if (!touch && path !== routes[1]) {
      await row.hover();
      await page.waitForFunction(
        (path) => getComputedStyle(document.querySelector(`a[href="${path}"] svg`)).transform !== "none",
        path,
      );
    }
    await activate(row);
    await page.waitForURL(base + path);
    await page.locator(".plate").waitFor();
    await activate(page.locator(".back"));
    await page.waitForURL(base + (path === routes[1] ? "/#experience" : "/#projects"));
  }
  await page.close();
}

try {
  if (process.env.CAPTURE) await mkdir(output, { recursive: true });
  for (const [width, height] of sizes) {
    const context = await browser.newContext({
      viewport: { width, height },
      isMobile: width < 700,
      hasTouch: width < 700,
    });
    const page = await context.newPage();
    page.on("pageerror", (error) => failures.add(error.message));
    page.on("console", (msg) => {
      if (
        msg.type() === "error" &&
        !(msg.location().url === base + "/missing-page" && msg.text().includes("404"))
      )
        failures.add(msg.text());
    });
    for (const route of routes) {
      await visit(page, route);
      await inspect(page, width, route);
    }
    console.log("Inspected", width, "px across", routes.length, "pages");
    await context.close();
  }
  for (const url of urls) {
    const target = new URL(url);
    if (target.origin === base) {
      if (
        !fragmentIds.has(target.pathname) ||
        (target.hash && !fragmentIds.get(target.pathname).includes(target.hash.slice(1)))
      )
        failures.add("Broken link " + url);
    } else assert.match(url, /^(mailto:|https:\/\/)/);
  }
  console.log(
    "Link destinations",
    urls.size,
    [...urls].filter((x) => !x.startsWith(base)),
  );
  for (const path of ["/robots.txt", "/sitemap.xml", "/icon.svg", "/opengraph-image.png"])
    assert.ok((await fetch(base + path)).ok);
  for (const touch of [false, true]) {
    await interact(touch);
    console.log(touch ? "Touch and reduced motion passed" : "Keyboard and hover passed");
  }
  assert.deepEqual([...failures], []);
} finally {
  await browser.close();
}
