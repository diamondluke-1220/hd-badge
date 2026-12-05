import { test, expect, type Page } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { startTestServer, type TestServer } from '../helpers/start-test-server';

// Component gallery capture. public/gallery.html shows every shared piece of
// the app chrome in each state, drawn by the app's own stylesheets. This spec
// opens it once per theme, forces the hover and focus states the page marks
// with data-force (Chromium DevTools protocol), and saves one full-page
// screenshot per theme to test-results/gallery/gallery-<theme>.png for the
// next heuristic review.
//
// It also guards the page's two promises: it carries noindex, and no page of
// the app links to it.

const REPO = resolve(import.meta.dirname, '../..');
const SHOT_DIR = join(REPO, 'test-results/gallery');

// The app has one theme. A new theme adds an entry here with whatever the
// page needs to switch to it (an attribute on <html>, a colour scheme).
const THEMES: { name: string; colorScheme: 'dark' | 'light' }[] = [
  { name: 'dark', colorScheme: 'dark' },
];

// The pages a visitor can reach; none of them may link to the gallery.
const APP_PAGES = ['index.html', 'admin.html', 'presentation.html', 'recover.html', '404.html', 'table-tent.html'];

let server: TestServer | undefined;

test.describe.configure({ mode: 'serial' });

test.beforeAll(async () => {
  test.setTimeout(60_000);
  server = await startTestServer();
});

test.afterAll(() => {
  server?.stop();
});

/** Forces each element's data-force pseudo-class (hover, focus, focus-visible, active). */
async function forceStates(page: Page): Promise<number> {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('DOM.enable');
  await cdp.send('CSS.enable');
  const { root } = await cdp.send('DOM.getDocument', { depth: -1 });
  const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-force]' });
  for (const nodeId of nodeIds) {
    const { attributes } = await cdp.send('DOM.getAttributes', { nodeId });
    const state = attributes[attributes.indexOf('data-force') + 1];
    await cdp.send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [state] });
  }
  return nodeIds.length;
}

test('no app page links to the gallery', () => {
  for (const file of APP_PAGES) {
    expect(readFileSync(join(REPO, 'public', file), 'utf-8'), file).not.toContain('gallery');
  }
});

for (const theme of THEMES) {
  test(`gallery, ${theme.name} theme`, async ({ page }) => {
    const failedRequests: string[] = [];
    const consoleErrors: string[] = [];
    page.on('requestfailed', request => failedRequests.push(request.url()));
    page.on('response', response => { if (response.status() >= 400) failedRequests.push(`${response.status()} ${response.url()}`); });
    page.on('console', message => { if (message.type() === 'error') consoleErrors.push(message.text()); });

    await page.emulateMedia({ colorScheme: theme.colorScheme, reducedMotion: 'reduce' });
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`${server!.baseUrl}/gallery.html`);
    await page.evaluate(() => document.fonts.ready);

    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
    expect(await forceStates(page)).toBeGreaterThan(20);
    // Hover transitions run 150ms; reduced motion cuts them, this covers the rest.
    await page.waitForTimeout(300);

    await page.screenshot({ path: join(SHOT_DIR, `gallery-${theme.name}.png`), fullPage: true });
    expect(failedRequests, 'every stylesheet and font loads').toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
}
