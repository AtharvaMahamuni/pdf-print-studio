import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('BhajanPDF.in Multilingual, Satsang Songbook & Mobile E2E', () => {
  test('homepage, /hi/, /mr/, prayer routes, and root utility noindex policy pass axe-core', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.locator('link[rel="alternate"][hreflang="hi"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="mr"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="hi-Latn"]')).toHaveCount(0);
    await expect(page.locator('#topic-filters')).toHaveCount(0);
    await expect(page.locator('.pothi-list .pothi-row')).toHaveCount(3);
    const resHome = await new AxeBuilder({ page: page as never }).analyze();
    expect(resHome.violations).toEqual([]);

    await page.goto('/haripath-abhang-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('#reader-h1')).toHaveText('Sampurna Haripath PDF (All 28 Abhangas)');
    await expect(page.locator('.segment-card')).toHaveCount(28);
    await expect(page.locator('.abhang-jump-link')).toHaveCount(28);
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'mr');
    await expect(page.locator('.site-locale-pills')).toHaveCount(0);
    await expect(page.locator('link[rel="alternate"][hreflang="hi"]')).toBeAttached();
    await expect(page.locator('link[rel="alternate"][hreflang="mr"]')).toBeAttached();

    await page.goto('/hi/haripath-abhang-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'hi');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'hi');
    await expect(page.locator('.segment-card')).toHaveCount(28);

    await page.goto('/mr/haripath-abhang-pdf/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'mr');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'mr');
    await expect(page.locator('#reader-h1')).toContainText('ज्ञानेश्वर महाराजांचा संपूर्ण हरिपाठ');
    await expect(page.locator('.segment-card')).toHaveCount(28);
    const resMr = await new AxeBuilder({ page: page as never }).analyze();
    expect(resMr.violations).toEqual([]);

    for (const noindexRoute of ['/about/', '/privacy/', '/booklet-builder/']) {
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
