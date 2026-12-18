import { expect, test } from '@playwright/test';

test('overview navigation reaches the parser lab without failed requests', async ({ page }) => {
  const failures = [];
  const errors = [];
  page.on('response', (response) => {
    if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Observe the parser.');
  await page.getByRole('link', { name: 'Open the parser lab' }).click();
  await expect(page).toHaveURL(/\/labs\/parser\.html$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('HTML fragment parsing');
  expect(failures).toEqual([]);
  expect(errors).toEqual([]);
});

test('encoded markup creates text, not an image or execution', async ({ page }) => {
  await page.goto('/labs/parser.html');
  await page.getByRole('button', { name: /01 Encoded markup/ }).click();
  await page.getByRole('button', { name: 'Run experiment' }).click();
  await expect(page.locator('#proof-count')).toHaveText('0');
  await expect(page.locator('#preview img')).toHaveCount(0);
  await expect(page.locator('#preview > div')).toContainText('<img');
  await expect(page.locator('#node-tree')).toContainText('#text');
});

test('fragment-created image error handler produces one harmless proof', async ({ page }) => {
  await page.goto('/labs/parser.html');
  await page.getByRole('button', { name: /02 Event handler/ }).click();
  await page.getByRole('button', { name: 'Run experiment' }).click();
  await expect(page.locator('#preview img')).toHaveCount(1);
  await expect(page.locator('#proof-count')).toHaveText('1');
  await expect(page.locator('#event-log')).toContainText('event-handler');
});

test('fragment-created script exists but does not execute', async ({ page }) => {
  await page.goto('/labs/parser.html');
  await page.getByRole('button', { name: /03 Script element/ }).click();
  await page.getByRole('button', { name: 'Run experiment' }).click();
  await expect(page.locator('#preview script')).toHaveCount(1);
  await expect(page.locator('#proof-count')).toHaveText('0');
});

test('textContent renders identical input without active elements', async ({ page }) => {
  await page.goto('/labs/parser.html');
  await page.getByRole('button', { name: /04 Safe text sink/ }).click();
  await page.getByRole('button', { name: 'Run experiment' }).click();
  await expect(page.locator('#preview img')).toHaveCount(0);
  await expect(page.locator('#preview > div')).toContainText('<img');
  await expect(page.locator('#proof-count')).toHaveText('0');
});

test('textarea fragment does not behave like server document reflection', async ({ page }) => {
  await page.goto('/labs/parser.html');
  await page.getByRole('button', { name: /05 RCDATA fragment/ }).click();
  await page.getByRole('button', { name: 'Run experiment' }).click();
  await expect(page.locator('#preview textarea')).toHaveCount(1);
  await expect(page.locator('#preview img')).toHaveCount(0);
  await expect(page.locator('#proof-count')).toHaveText('0');
  await expect(page.locator('#preview textarea')).toContainText('</textarea><img');
});

test('table tree construction foster-parents the div', async ({ page }) => {
  await page.goto('/labs/parser.html');
  await page.getByRole('button', { name: /06 Foster parenting/ }).click();
  await page.getByRole('button', { name: 'Run experiment' }).click();
  const childNames = await page.locator('#preview > div').evaluate((element) => [...element.children].map((child) => child.localName));
  expect(childNames).toEqual(['div', 'table']);
  await expect(page.locator('#fostered')).toHaveText('foster');
});

test('DOM lab compares vulnerable and safe sinks with the same source', async ({ page }) => {
  await page.goto('/labs/dom.html');
  await page.getByRole('button', { name: /Render with textContent/ }).click();
  await expect(page.locator('#dom-preview img')).toHaveCount(0);
  await expect(page.locator('#proof-count')).toHaveText('0');
  await expect(page.locator('#mode-label')).toHaveText('Safe text rendering');

  await page.getByRole('button', { name: /Render with innerHTML/ }).click();
  await expect(page.locator('#dom-preview img')).toHaveCount(1);
  await expect(page.locator('#proof-count')).toHaveText('1');
  await expect(page.locator('#active-sink')).toHaveText('innerHTML');

  await page.getByRole('button', { name: /Render with textContent/ }).click();
  await expect(page.locator('#dom-preview img')).toHaveCount(0);
  await expect(page.locator('#proof-count')).toHaveText('0');
});

test('mobile layout has no horizontal page scroll and working navigation', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  const dimensions = await page.evaluate(() => ({ body: document.body.scrollWidth, viewport: window.innerWidth }));
  expect(dimensions.body).toBeLessThanOrEqual(dimensions.viewport);
  await page.locator('summary', { hasText: 'Menu' }).click();
  await page.locator('.mobile-nav').getByRole('link', { name: 'DOM lab' }).click();
  await expect(page).toHaveURL(/\/labs\/dom\.html(?:#.*)?$/);
  const labDimensions = await page.evaluate(() => ({ body: document.body.scrollWidth, viewport: window.innerWidth }));
  expect(labDimensions.body).toBeLessThanOrEqual(labDimensions.viewport);
});

test('reset controls restore a clean experiment state', async ({ page }) => {
  await page.goto('/labs/parser.html');
  await page.getByRole('button', { name: /02 Event handler/ }).click();
  await page.getByRole('button', { name: 'Run experiment' }).click();
  await expect(page.locator('#proof-count')).toHaveText('1');
  await page.getByRole('button', { name: 'Reset' }).click();
  await expect(page.locator('#proof-count')).toHaveText('0');
  await expect(page.locator('#preview img')).toHaveCount(0);
  await expect(page.getByRole('button', { name: /01 Encoded markup/ })).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/labs/dom.html');
  await page.getByRole('button', { name: 'Clear' }).click();
  await expect(page.locator('#dom-payload')).toHaveValue('');
  await expect(page.locator('#mode-label')).toHaveText('No sink selected');
  await page.getByRole('button', { name: 'Load harmless example' }).click();
  await expect(page.locator('#dom-payload')).toHaveValue(/<img/);
});

for (const width of [375, 768, 1024, 1440]) {
  test(`pages fit the ${width}px viewport`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const path of ['/', '/labs/parser.html', '/labs/dom.html']) {
      await page.goto(path);
      const dimensions = await page.evaluate(() => ({
        document: document.documentElement.scrollWidth,
        body: document.body.scrollWidth,
        viewport: window.innerWidth,
      }));
      expect(dimensions.document, `${path} document width`).toBeLessThanOrEqual(dimensions.viewport);
      expect(dimensions.body, `${path} body width`).toBeLessThanOrEqual(dimensions.viewport);
    }
  });
}
