import { chromium } from "@playwright/test";
import fs from "node:fs/promises";

await fs.mkdir("artifacts/design-review", { recursive: true });
const browser = await chromium.launch({ channel: "msedge" });
const context = await browser.newContext();
const page = await context.newPage();
const errors = [];
const layouts = [];
page.on("pageerror", (error) => errors.push(error.message));

try {
  for (const width of [320, 360, 390, 600, 768, 900, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("http://localhost:3000", { waitUntil: "networkidle" });
    await page.evaluate(() => {
      for (const image of document.images) image.loading = "eager";
    });
    await page.waitForFunction(() =>
      [...document.images].every((image) => image.complete),
    );
    const result = await page.evaluate(() => ({
      width: innerWidth,
      contentWidth: document.documentElement.scrollWidth,
      height: document.documentElement.scrollHeight,
      brokenImages: [...document.images]
        .filter((image) => !image.naturalWidth)
        .map((image) => image.getAttribute("src")),
      sections: [...document.querySelectorAll("main > section")].map(
        (section) => ({
          name: section.id || section.className,
          top: Math.round(section.getBoundingClientRect().top + scrollY),
          height: Math.round(section.getBoundingClientRect().height),
        }),
      ),
      dialogs: document.querySelectorAll('[role="dialog"]').length,
      heroCoverage: (() => {
        const shell = document
          .querySelector(".hero-shell")
          .getBoundingClientRect();
        const image = document
          .querySelector(".hero-art")
          .getBoundingClientRect();
        return {
          left: image.left - shell.left,
          right: shell.right - image.right,
          top: image.top - shell.top,
          bottom: shell.bottom - image.bottom,
        };
      })(),
    }));
    layouts.push(result);
    if ([390, 768, 1024, 1440].includes(width))
      await page.screenshot({
        path: `artifacts/design-review/home-${width}.png`,
        fullPage: true,
      });
  }
  await fs.writeFile(
    "artifacts/design-review/results.json",
    JSON.stringify({ layouts, errors }, null, 2),
  );
  console.log(
    JSON.stringify(
      {
        widths: layouts.map((layout) => layout.width),
        overflow: layouts.filter(
          (layout) => layout.contentWidth > layout.width,
        ),
        brokenImages: layouts.flatMap((layout) => layout.brokenImages),
        errors,
        desktop: layouts.find((layout) => layout.width === 1024),
      },
      null,
      2,
    ),
  );
  if (
    errors.length ||
    layouts.some(
      (layout) =>
        layout.contentWidth > layout.width || layout.brokenImages.length,
    )
  )
    process.exitCode = 1;
} finally {
  await browser.close();
}
