import { chromium, expect } from "@playwright/test";
import { join } from "node:path";
import { tmpdir } from "node:os";

const browser = await chromium.launch({
  channel: process.env.BROWSER_CHANNEL || "msedge",
});
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:4183/";
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 940 },
  });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(base + "?intro=1");
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(page.locator(".entrance")).toHaveCount(0);
  await expect(page.locator(".system-readout")).toContainText("policy");
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(8, 8, 11)");
  await expect(page.locator("body")).toHaveCSS("color", "rgb(243, 238, 228)");
  await expect(page.locator(".system-console .slab")).not.toHaveCount(0);
  const initialStage = await page.locator(".shell-run samp").innerText();
  await expect(page.locator(".shell-run samp")).not.toHaveText(initialStage);
  await page.getByLabel("Workflow command").fill("retrieve");
  await page.getByLabel("Workflow command").press("Enter");
  await expect(page.locator(".command-line output")).toHaveText("Tracing retrieve");
  await page.getByRole("button",{name:"Act",exact:true}).click();
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({
    path: join(tmpdir(), "renold-night-full.jpg"),
    type: "jpeg",
    fullPage: true,
  });
  await page
    .getByRole("button", { name: "Switch to Paper Studio" })
    .click();
  await expect(page.locator("html")).toHaveAttribute("data-edition", "studio");
  await expect(page.getByRole("img", { name: /Planner to Guardrails to Approval/ })).toBeVisible();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(245, 237, 219)");
  await page.waitForTimeout(1500);
  await page.screenshot({
    path: join(tmpdir(), "renold-blueprint-work.jpg"),
    type: "jpeg",
  });
  await page.getByRole("button", { name: "Retrieve", exact:true }).click();
  await expect(page.locator(".system-readout")).toContainText("faithfulness");
  await page.getByRole("button", {name:"Inspect FinAudit-RAG"}).click();
  await expect(page.getByRole("dialog")).toContainText("29/30");
  await page.keyboard.press("Escape");
  await expect(page.locator(".career-path li").first()).toContainText("IBM Cloud");
  await expect(page.locator(".career-path li").last()).toContainText("Mesanite");
  await expect(page.locator(".flagship")).toHaveCount(6);
  const resolve = page.getByRole("button", {
    name: "Architecture and evaluation for ResolveOps Agent",
  });
  await page.locator(".project-index").getByRole("button", { name: "ResolveOps Agent" }).click();
  await expect(page.locator(".project-index button[aria-pressed=true]")).toHaveText("ResolveOps Agent");
  await resolve.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByText("32/36")).toBeVisible();
  await expect(page).toHaveURL(/work=resolveops/);
  const linkedURL = page.url();
  await page.keyboard.press("Escape");
  await expect(resolve).toBeFocused();
  await expect(page).not.toHaveURL(/work=/);
  await page.goto(linkedURL);
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("button", { name: "Close case study" }).click();
  await page
    .getByRole("button", { name: "Agent workflows", exact: true })
    .click();
  await expect(page.locator(".flagship")).toHaveCount(1);
  await page.getByRole("button", { name: /^RAG\s+\d/ }).click();
  await expect(page.locator(".flagship")).toHaveCount(2);
  await page.getByRole("button", { name: "Stack: RAG" }).click();
  await page.locator(".project-index").getByRole("button", { name: "EvalGate-SLM" }).click();
  await expect(page.locator(".project-index button[aria-pressed=true]")).toHaveText("EvalGate-SLM");
  await page
    .getByRole("button", {
      name: "Architecture and evaluation for EvalGate-SLM",
    })
    .click();
  await page.locator("input[type=range]").fill("95");
  await expect(page.getByRole("dialog")).toContainText("120B falls below");
  await page.keyboard.press("Escape");
  await page.keyboard.press("Control+k");
  await page.getByRole("textbox", { name: "Find a project" }).fill("pgvector");
  await expect(page.locator(".search-hit")).toHaveCount(1);
  await page.locator(".search-hit").click();
  await expect(page.getByRole("dialog")).toContainText("29/30");
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Publication pending", exact: true }).click();
  await expect(page.locator("#research .entry")).toHaveCount(2);
  await page.locator("#research summary").first().click();
  await expect(
    page.getByRole("link", { name: "Conference programme" }),
  ).toBeVisible();
  await expect(page.locator("#education")).toContainText("8.36 / 10.0");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-edition", "studio");
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto(base + "?intro=1");
  await expect(page.locator(".entrance")).toHaveCount(0);
  await page.getByRole("button", { name: "Navigation" }).click();
  await page.locator('nav a[href="#work"]').click();
  await page
    .getByRole("button", {
      name: "Architecture and evaluation for InvoiceMatch",
    })
    .click();
  await expect(page.getByRole("dialog")).toContainText("140/140");
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.getByRole("button", { name: "Close case study" }).click();
  await page.getByRole("button", {name:"Use Night Console"}).or(page.getByRole("button", {name:"Switch to Night Console"})).click();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(8, 8, 11)");
  await expect(page.locator(".capabilities article")).toHaveCount(6);
  await page.getByRole("button",{name:/^Guardrails/}).click();
  await expect(page.locator(".flagship")).toHaveCount(1);
  await expect(page.locator(".flagship")).toContainText("ResolveOps Agent");
  await expect(page.locator(".dataset-box details")).toHaveCount(5);
  await page.getByLabel("Reason for reaching out").selectOption("Project collaboration");
  await page.getByLabel("Your message").fill("Discuss an applied AI role");
  await expect(page.getByRole("button", {name:"Open email draft"})).toBeVisible();
  expect(errors).toEqual([]);
  console.log(
    "Passed intro, editions, trace, all six projects, case study URL and focus, filters, recorded threshold, research, education, and reduced-motion mobile layout.",
  );
} finally {
  await browser.close();
}
