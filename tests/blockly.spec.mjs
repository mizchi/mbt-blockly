import { expect, test } from '@playwright/test';

test('the production bundle renders blocks and updates their positions', async ({ page }) => {
  await page.goto('./');
  const block = page.locator('#app svg [data-top-level="true"][data-block-id="block_1"]');
  await expect(block).toBeVisible();
  await expect(block).toHaveAttribute('transform', 'translate(30,30)');
  await page.evaluate(() => {
    window.__mbt.moveBlock('block_1', 125, 75);
    window.__mbt.rerender();
  });
  await expect(block).toHaveAttribute('transform', 'translate(125,75)');
});
