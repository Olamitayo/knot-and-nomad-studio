import { test, expect } from "@playwright/test";

test("service and inspiration copy stays clear at phone, tablet and desktop widths", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/tests/fixtures/homepage.html");
  for (const width of [375, 768, 1280]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(
      page.getByText(
        "Custom apparel for individuals, teams and brands—from one-off pieces to small collections.",
      ),
    ).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore design inspiration" })).toHaveAttribute(
      "href",
      "#showroom",
    );
    await expect(
      page.getByText("Design inspiration, not ready-to-wear stock.", { exact: false }),
    ).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
      true,
    );
    await expect(page.locator(".nomad-hero")).toHaveCount(1);
    await page.locator(".nomad-hero").scrollIntoViewIfNeeded();
    await page.screenshot({
      path: test.info().outputPath(`homepage-${width}.png`),
      fullPage: false,
    });
    await page.locator(".cinema-note").scrollIntoViewIfNeeded();
    await page.screenshot({ path: test.info().outputPath(`showroom-${width}.png`) });
  }
});
