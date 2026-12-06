import { chromium } from "@playwright/test";
import fs from "node:fs/promises";

await fs.mkdir("artifacts/motion-review", { recursive: true });
const baseUrl = process.env.BASE_URL ?? "http://localhost:3000";
const browser = await chromium.launch({ channel: "msedge" });
const results = [];
const errors = [];
const isHero = (url) =>
  url.href.includes("hero.jpg") || url.href.includes("hero-detail-");
function ensure(condition, message) {
  if (!condition) throw new Error(message);
}

try {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  });
  const page = await context.newPage();
  page.on("pageerror", (error) => errors.push(error.message));
  await page.route(isHero, async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    await route.continue();
  });
  await page.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await page.locator(".page-intro").waitFor({ state: "visible" });
  await page.screenshot({ path: "artifacts/motion-review/branded-intro.png" });
  const curtain = await page.evaluate(async () => {
    const intro = document.querySelector(".page-intro");
    if (!intro) return { positions: [], heightChange: 0 };
    const height = document.documentElement.scrollHeight;
    if (!intro.classList.contains("is-leaving")) {
      await new Promise((resolve) => {
        const observer = new MutationObserver(() => {
          if (intro.classList.contains("is-leaving") || !intro.isConnected) {
            observer.disconnect();
            resolve();
          }
        });
        observer.observe(intro, {
          attributes: true,
          attributeFilter: ["class"],
        });
      });
    }
    const positions = [];
    await new Promise((resolve) => {
      const started = performance.now();
      const sample = () => {
        if (!intro.isConnected || performance.now() - started > 1000) {
          resolve();
          return;
        }
        positions.push(
          intro.querySelector(".intro-backdrop").getBoundingClientRect().bottom,
        );
        requestAnimationFrame(sample);
      };
      requestAnimationFrame(sample);
    });
    return {
      positions,
      heightChange: document.documentElement.scrollHeight - height,
    };
  });
  ensure(
    curtain.positions.length > 3,
    "Curtain transition did not produce a smooth sequence",
  );
  ensure(
    curtain.positions.every(
      (position, index) =>
        index === 0 || position <= curtain.positions[index - 1] + 0.5,
    ),
    "Curtain transition reverses or flickers",
  );
  ensure(curtain.heightChange === 0, "Intro changes the document layout");
  results.push("curtain exit is monotonic and causes no document layout shift");
  await page.locator(".page-intro").waitFor({ state: "hidden", timeout: 3500 });
  ensure(
    (await page.locator("html").getAttribute("data-page-ready")) === "true",
    "Page entrance did not begin",
  );
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.locator(".page-intro").waitFor({ state: "visible" });
  await page.locator(".page-intro").waitFor({ state: "hidden", timeout: 3500 });
  results.push("branded intro on first visit and refresh");

  const gift = page.locator(".gift-banner > .button");
  await gift.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  const before = await gift.boundingBox();
  const transform = await gift.evaluate(
    (element) => getComputedStyle(element).transform,
  );
  await gift.hover();
  await page.waitForTimeout(300);
  const after = await gift.boundingBox();
  ensure(
    Math.abs(after.y - before.y + 2) < 0.5,
    "Gift button hover changes its alignment",
  );
  ensure(
    (await gift.evaluate((element) => getComputedStyle(element).transform)) ===
      transform,
    "Hover overrides gift button positioning",
  );
  await page.locator(".category-card").first().scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  const card = page.locator(".category-card").first();
  const cardBefore = await card.boundingBox();
  await card.hover();
  await page.waitForTimeout(300);
  const cardAfter = await card.boundingBox();
  ensure(
    Math.abs(cardAfter.y - cardBefore.y + 3) < 0.5,
    "Card hover lift is incorrect",
  );
  results.push("subtle card and button hovers preserve layout");
  await context.close();

  const slowContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const slow = await slowContext.newPage();
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  await slow.route(isHero, async (route) => {
    await gate;
    await route.continue().catch(() => undefined);
  });
  await slow.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await slow.locator(".page-intro").waitFor({ state: "visible" });
  const start = Date.now();
  await slow.locator(".page-intro").waitFor({ state: "hidden", timeout: 3500 });
  ensure(Date.now() - start < 3000, "Slow image can trap the loading screen");
  release();
  await slow.waitForLoadState("networkidle");
  ensure(
    await slow.evaluate(() => document.body.style.overflow !== "hidden"),
    "Loading leaves scrolling locked",
  );
  results.push("slow critical image has a bounded loading fallback");
  await slowContext.close();

  const reduceContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
    reducedMotion: "reduce",
  });
  const reduced = await reduceContext.newPage();
  await reduced.goto(baseUrl, { waitUntil: "networkidle" });
  await reduced.locator(".page-intro").waitFor({ state: "hidden" });
  ensure(
    (await reduced
      .locator(".hero-content h1")
      .evaluate((element) => getComputedStyle(element).animationName)) ===
      "none",
    "Reduced-motion preference is ignored",
  );
  results.push("reduced motion skips the intro and page animations");
  await reduceContext.close();

  const noJsContext = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const noJs = await noJsContext.newPage();
  await noJs.goto(baseUrl, { waitUntil: "domcontentloaded" });
  await noJs.locator(".page-intro").waitFor({ state: "hidden", timeout: 3500 });
  ensure(
    await noJs.locator("#hero-title").isVisible(),
    "JavaScript failure hides page content",
  );
  results.push("CSS fallback reveals content without JavaScript");
  await noJsContext.close();

  const lateContext = await browser.newContext({
    viewport: { width: 390, height: 844 },
  });
  const late = await lateContext.newPage();
  let releaseScripts;
  const scriptsGate = new Promise((resolve) => {
    releaseScripts = resolve;
  });
  await late.route(
    (url) => url.pathname.endsWith(".js"),
    async (route) => {
      await scriptsGate;
      await route.continue().catch(() => undefined);
    },
  );
  await late.goto(baseUrl, { waitUntil: "commit" });
  await late.locator(".page-intro").waitFor({ state: "visible" });
  await late.locator(".page-intro").waitFor({ state: "hidden", timeout: 3500 });
  const lateFrames = late.evaluate(async () => {
    let flashed = false;
    await new Promise((resolve) => {
      const started = performance.now();
      const sample = () => {
        const intro = document.querySelector(".page-intro");
        if (intro) {
          const style = getComputedStyle(intro);
          if (style.visibility !== "hidden" && Number(style.opacity) > 0.05)
            flashed = true;
        }
        if (performance.now() - started < 1600) requestAnimationFrame(sample);
        else resolve();
      };
      requestAnimationFrame(sample);
    });
    return flashed;
  });
  releaseScripts();
  ensure(
    !(await lateFrames),
    "Late hydration flashes the loading screen again",
  );
  await late.locator(".page-intro").waitFor({ state: "hidden" });
  results.push("late JavaScript cannot flash the intro after its CSS fallback");
  await lateContext.close();

  ensure(errors.length === 0, errors.join("\n"));
  await fs.writeFile(
    "artifacts/motion-review/results.json",
    JSON.stringify({ results, errors }, null, 2),
  );
  console.log(JSON.stringify({ results, errors }, null, 2));
} finally {
  await browser.close();
}
