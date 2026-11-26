import { expect, test } from "@playwright/test";

test.beforeEach(async ({ request }) => {
  const reset = await request.post("/api/quote/reset", {
    headers: { "x-firm-reset": "1" },
  });
  expect(reset.ok()).toBeTruthy();
});

test("the client page keeps the accepted total after the draft moves", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Working draft" })).toBeVisible();
  await expect(page.getByText("$5,100.00")).toBeVisible();
  await expect(page.getByText("$4,200.00").first()).toBeVisible();
  await expect(page.getByText("Draft is $900.00 ahead of the accepted slip.")).toBeVisible();

  const rush = page.getByLabel("Line").nth(2);
  await rush.fill("Holiday retainer");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page.getByText("Draft saved.")).toBeVisible();

  await page.goto("/q/northline");
  const slip = page.locator("article");
  await expect(page.getByRole("heading", { name: "Northline Studio" })).toBeVisible();
  await expect(slip).toContainText("$4,200.00");
  await expect(slip).toContainText("Accepted 12 Nov 2026");
  await expect(slip).not.toContainText("Rush weekend");
  await expect(slip).not.toContainText("Holiday retainer");
  await expect(slip).not.toContainText("$5,100.00");
});

test("accepting again does not replace the frozen total", async ({ request }) => {
  const first = await request.post("/api/quote/accept", {
    headers: { accept: "application/json" },
  });
  const second = await request.post("/api/quote/accept", {
    headers: { accept: "application/json" },
  });
  expect(first.ok()).toBeTruthy();
  expect(second.ok()).toBeTruthy();
  expect(await first.json()).toMatchObject({ totalCents: 420000 });
  expect(await second.json()).toMatchObject({ totalCents: 420000 });
});
