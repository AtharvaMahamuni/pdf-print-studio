import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('BhajanPDF.in Multilingual, Satsang Songbook & Mobile E2E', () => {
  test('homepage inline filters, /hi/, /mr/, and root utility noindex policy pass axe-core', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="alternate"][hreflang="hi"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="mr"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="hi-Latn"]')).toHaveCount(0);
    const totalRows = await page.locator('.pothi-list .pothi-row').count();
    expect(totalRows).toBeGreaterThan(0);
    const deityFilter = page.locator('#topic-filters button[data-filter-type="deity"]').first();
    await deityFilter.click();
    await expect(deityFilter).toHaveAttribute('aria-pressed', 'true');
    const visibleFiltered = await page.locator('.pothi-list .pothi-row:visible').count();
    expect(visibleFiltered).toBeGreaterThan(0);
    expect(visibleFiltered).toBeLessThanOrEqual(totalRows);
    await page.locator('#topic-filters button[data-filter-type="all"]').click();
    await expect(page.locator('.pothi-list .pothi-row:visible')).toHaveCount(totalRows);
    const resHome = await new AxeBuilder({ page: page as never }).analyze();
    expect(resHome.violations).toEqual([]);

    await page.goto('/haripath-abhang-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'mr');
    await expect(page.locator('link[rel="alternate"][hreflang="hi"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="mr"]')).toBeAttached();

    await page.goto('/hi/haripath-abhang-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'hi');

    await page.goto('/mr/haripath-abhang-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'mr');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'mr');
    const resMr = await new AxeBuilder({ page: page as never }).analyze();
    expect(resMr.violations).toEqual([]);

    for (const noindexRoute of ['/about/', '/privacy/', '/guides/', '/booklet-builder/']) {
      await page.goto(noindexRoute);
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
      await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);
      await expect(page.locator('.site-locale-pills')).toHaveCount(0);
    }
  });

  test('Satsang Songbook Builder renders auto-indexed Typst SVG preview', async ({ page }) => {
    await page.goto('/booklet-builder/');
    await expect(page.locator('#pdf-svg-preview svg').first()).toBeVisible({ timeout: 30_000 });
    const res = await new AxeBuilder({ page: page as never }).analyze();
    expect(res.violations).toEqual([]);
  });

  test('Mobile 320px and 375px have zero overflow', async ({ page }) => {
    for (const width of [320, 375]) {
      await page.setViewportSize({ width, height: 812 });
      await page.goto('/haripath-abhang-pdf/');
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(overflow).toBe(false);
    }
  });
});
