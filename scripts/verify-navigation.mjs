import { chromium } from "@playwright/test";
import fs from "node:fs/promises";

await fs.mkdir("artifacts/navigation-review", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
const results = [];
page.on("pageerror", (error) => errors.push(error.message));

function ensure(condition, message) {
  if (!condition) throw new Error(message);
}

try {
  for (const width of [
    320, 390, 600, 700, 768, 900, 1024, 1100, 1280, 1440, 1920,
  ]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    const layout = await page.evaluate(() => {
      const body = document.querySelector(".hero-body").getBoundingClientRect();
      const content = document
        .querySelector(".hero-content")
        .getBoundingClientRect();
      const visual = document
        .querySelector(".hero-visual")
        .getBoundingClientRect();
      const image = document.querySelector(".hero-art");
      const logo = document
        .querySelector(".site-header .brand")
        .getBoundingClientRect();
      return {
        width: innerWidth,
        documentWidth: document.documentElement.clientWidth,
        contentWidth: document.documentElement.scrollWidth,
        logoCenter: (logo.left + logo.right) / 2,
        content: { right: content.right, bottom: content.bottom },
        visual: { left: visual.left, top: visual.top },
        bodyHeight: body.height,
        image: image.currentSrc,
      };
    });
    ensure(layout.contentWidth <= layout.width, `Page overflow at ${width}px`);
    const cards = await page.locator(".collection-card").evaluateAll((items) =>
      items.map((card) => {
        const bounds = card.getBoundingClientRect();
        const link = card
          .querySelector(".collection-copy a")
          .getBoundingClientRect();
        const text = card
          .querySelector(".collection-copy p")
          .getBoundingClientRect();
        return {
          linkTop: link.top,
          bottomGap: bounds.bottom - link.bottom,
          textGap: link.top - text.bottom,
        };
      }),
    );
    ensure(
      cards.every((card) => card.textGap >= 3),
      `Collection text/button overlap at ${width}px`,
    );
    ensure(
      Math.max(...cards.map((card) => card.bottomGap)) -
        Math.min(...cards.map((card) => card.bottomGap)) <
        1,
      `Collection buttons are misaligned at ${width}px`,
    );
    if (width <= 600) {
      const positions = await page
        .locator(".product-card")
        .evaluateAll((items) =>
          items.map((item) => item.getBoundingClientRect().left),
        );
      ensure(
        Math.abs(positions[0] - positions[4]) < 1,
        `Last mobile product is not left-aligned at ${width}px`,
      );
    }
    ensure(
      !(await page
        .locator("body")
        .innerText()
        .then((text) => text.includes("✦"))),
      "Decorative sparkle text remains",
    );
    ensure(
      Math.abs(layout.logoCenter - layout.documentWidth / 2) < 1,
      `Logo is off-centre at ${width}px`,
    );
    if (width <= 700)
      ensure(
        layout.content.bottom <= layout.visual.top,
        `Text/art overlap at ${width}px`,
      );
    else if (width <= 1100)
      ensure(
        layout.content.right < layout.visual.left,
        `Tablet text/art overlap at ${width}px`,
      );
    if (width <= 1100) {
      ensure(
        layout.image.includes("hero-detail-"),
        `Wrong responsive image at ${width}px`,
      );
      const trigger = page.getByRole("button", { name: "Open navigation" });
      await trigger.click();
      const drawer = page.getByRole("dialog", { name: "Explore DION" });
      await drawer.waitFor({ state: "visible" });
      const links = drawer.locator(".drawer-links a");
      ensure((await links.count()) === 7, "Not all menu links are present");
      ensure(
        await page.evaluate(() => document.body.style.overflow === "hidden"),
        "Menu does not lock scrolling",
      );
      if ([390, 1024].includes(width))
        await page.screenshot({
          path: `artifacts/navigation-review/menu-${width}.png`,
          animations: "disabled",
        });
      await page.keyboard.press("Escape");
      await drawer.waitFor({ state: "hidden" });
      ensure(
        await trigger.evaluate((element) => element === document.activeElement),
        "Menu does not restore focus",
      );
      await trigger.click();
      await drawer
        .getByRole("link", { name: "Collections", exact: true })
        .click();
      await drawer.waitFor({ state: "hidden" });
      await page.waitForFunction(() => location.hash === "#collections");
      await page.evaluate(() => scrollTo({ top: 0, behavior: "instant" }));
      await trigger.click();
      await page.mouse.click(width - 5, 300);
      await drawer.waitFor({ state: "hidden" });
    }
    results.push(layout);
    if ([390, 768, 1024, 1440].includes(width))
      await page
        .locator(".hero-shell")
        .screenshot({ path: `artifacts/navigation-review/hero-${width}.png` });
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  await page.waitForFunction(() => document.body.style.overflow !== "hidden");
  ensure(errors.length === 0, errors.join("\n"));
  await fs.writeFile(
    "artifacts/navigation-review/results.json",
    JSON.stringify({ results, errors }, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        widths: results.map((item) => item.width),
        menuLinks: 7,
        checks: [
          "responsive image",
          "centred logo",
          "no text/art overlap",
          "menu closing",
          "keyboard focus",
          "scroll lock",
          "resize cleanup",
        ],
        errors,
      },
      null,
      2,
    ),
  );
} finally {
  await browser.close();
}
