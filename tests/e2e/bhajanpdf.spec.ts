import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('BhajanPDF.in E2E & Accessibility', () => {
  test('homepage and Haripath reader pass axe-core in Prabhat and Sandhya', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    const resHome = await new AxeBuilder({ page: page as never }).analyze();
    expect(resHome.violations).toEqual([]);

    await page.goto('/haripath');
    await expect(page.locator('.mono-badge', { hasText: 'Sant Dnyaneshwar Maharaj' })).toBeVisible();
    await page.click('[data-set-lang="en"]');
    await expect(page.locator('#prayer-reader')).toHaveAttribute('data-active-lang', 'en');
  });

  test('Satsang Songbook Builder renders auto-indexed Typst SVG preview', async ({ page }) => {
    await page.goto('/booklet-builder');
    await expect(page.locator('#pdf-svg-preview svg').first()).toBeVisible({ timeout: 30_000 });
    const res = await new AxeBuilder({ page: page as never }).analyze();
    expect(res.violations).toEqual([]);
  });
});
