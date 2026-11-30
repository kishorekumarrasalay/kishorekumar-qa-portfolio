import { expect, test } from "@playwright/test";

test.describe("Spark AI quick-reply buttons", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    const launcher = page.getByRole("button", { name: /open.*assistant|spark ai|chat/i });
    await launcher.click();
  });

  test('clicking "Experience" returns 10+ months and Ratnam Solutions summary', async ({
    page,
  }) => {
    await page.getByRole("button", { name: /Experience/i }).click();

    await expect(page.getByText(/10\+ months/i)).toBeVisible();
    await expect(page.getByText(/Ratnam Solutions Private Limited/i)).toBeVisible();
  });

  test('clicking "Download Resume" returns short message and valid PDF link', async ({
    page,
    request,
  }) => {
    await page.getByRole("button", { name: /Download Resume/i }).click();

    await expect(page.getByText("Here's my latest resume.")).toBeVisible();

    const downloadLink = page.getByRole("link", { name: /Download Resume \(PDF\)/i });
    await expect(downloadLink).toBeVisible();
    await expect(downloadLink).toHaveAttribute("href", "/Kishore_Kumar_Resume.pdf");
    await expect(downloadLink).toHaveAttribute("download", "Kishore_Kumar_Resume.pdf");

    const response = await request.get("/Kishore_Kumar_Resume.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
  });
});
