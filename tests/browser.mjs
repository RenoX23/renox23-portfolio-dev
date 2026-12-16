import { chromium, expect } from "@playwright/test";
import { join } from "node:path";
import { tmpdir } from "node:os";
const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
  headless: true,
});
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 940 },
  });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto(process.env.PORTFOLIO_URL || "http://127.0.0.1:4183/");
  await page.locator(".entrance").waitFor({ state: "hidden" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: join(tmpdir(), "renold-night.jpg"),
    type: "jpeg",
  });
  await page
    .getByRole("button", { name: "Switch to Blueprint Monograph" })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-edition", "studio");
  await page.waitForTimeout(1150);
  await page.screenshot({
    path: join(tmpdir(), "renold-studio.jpg"),
    type: "jpeg",
  });
  await page.getByRole("button", { name: /ResolveOps Agent/ }).click();
  await expect(page.locator(".case-copy h3")).toHaveText("ResolveOps Agent");
  await page.getByText("Engineering decisions & evaluation").click();
  await expect(page.locator(".case-notes p").first()).toBeVisible();
  await page.locator(".archive > details > summary").click();
  await page.getByRole("textbox", { name: "Search projects" }).fill("KubeIQ");
  await expect(page.locator(".archive .entry")).toHaveCount(1);
  await page.getByRole("button", { name: /03\s*Review/ }).click();
  await expect(page.locator(".trace-note")).toContainText("Hold decision");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-edition", "studio");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Navigation" }).click();
  await page.locator('nav a[href="#research"]').click();
  await expect(page).toHaveURL(/#research$/);
  await page.locator("#research summary").first().click();
  await expect(page.locator("#research details[open] p")).toBeVisible();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  expect(errors).toEqual([]);
  console.log(
    "Passed desktop and mobile, edition persistence, project switching, notes, archive search, mobile menu and research disclosure.",
  );
} finally {
  await browser.close();
}
