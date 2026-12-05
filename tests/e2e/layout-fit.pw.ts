import { test, expect, type APIRequestContext, type Page } from '@playwright/test';
import { startTestServer, type TestServer } from '../helpers/start-test-server';

// Layout measurements a screenshot review would otherwise catch by eye:
// text that leaves its box, text below the 11px floor, a nav label that
// wraps, an arrow that stops pointing at its field, a page without the
// shared fonts. Each test measures the rendered page, never the stylesheet.

let server: TestServer | undefined;
let baseUrl = '';

// Each created badge comes from its own client address, so the per-address
// rate limit never trips.
let address = 0;
const nextAddress = () => `10.88.${Math.floor(address / 250)}.${(address++ % 250) + 1}`;

test.beforeAll(async () => {
  test.setTimeout(60_000);
  server = await startTestServer();
  baseUrl = server.baseUrl;
});

test.afterAll(() => {
  server?.stop();
});

/** Opens the editor with the first-visit boot screen skipped. */
async function openEditor(page: Page, options: { savedBadge?: boolean } = {}): Promise<void> {
  await page.addInitScript(saved => {
    localStorage.setItem('hdbadge-boot-seen', String(Date.now()));
    if (saved) localStorage.setItem('hd-badge', JSON.stringify({ employeeId: 'HD-00001' }));
  }, options.savedBadge ?? false);
  await page.goto(`${baseUrl}/`);
  await expect(page.locator('#badgePreviewArea .badge')).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
}

/** Creates a fan badge through the API. */
async function createFanBadge(request: APIRequestContext, name: string): Promise<void> {
  const res = await request.post(`${baseUrl}/api/badge`, {
    headers: { 'x-test-peer': nextAddress() },
    data: {
      name,
      department: 'PRINTER JAMS',
      title: 'Senior Reboot Specialist',
      song: 'PLEASE HOLD',
      accessLevel: 'PAPER JAM CLEARANCE',
      accessCss: 'paper-jam',
    },
  });
  expect(res.status()).toBe(200);
}

/** Waits for the first-visit tour (field outlines and random values) to end. */
async function waitForTour(page: Page): Promise<void> {
  await expect(page.locator('.photo-frame.pulsing')).toHaveCount(1, { timeout: 20_000 });
  await expect(page.locator('.pulsing')).toHaveCount(0, { timeout: 20_000 });
}

test.describe('Access sticker', () => {
  // The widest label a visitor can type: 28 characters (the input's limit)
  // of the widest capital in Barlow 800.
  const WIDEST_CUSTOM = 'W'.repeat(28);

  for (const width of [390, 1024, 1440]) {
    test(`every label stays inside its pill and the badge at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await openEditor(page);
      const labels: string[] = await page.evaluate(() => FAN_ACCESS_LEVELS.map(level => level.label));
      labels.push(WIDEST_CUSTOM);

      for (const label of labels) {
        await page.evaluate(value => {
          state.accessLevel = value;
          refreshPreview();
        }, label);
        // #badge is the full-size source the server renders; the clone is the preview.
        for (const badgeSelector of ['#badge', '#badgePreviewClone']) {
          const fit = await page.evaluate(selector => {
            const badge = document.querySelector(selector) as HTMLElement;
            const sticker = badge.querySelector('.access-badge') as HTMLElement;
            const range = document.createRange();
            range.selectNodeContents(sticker);
            const text = range.getBoundingClientRect();
            const pill = sticker.getBoundingClientRect();
            const card = badge.getBoundingClientRect();
            return {
              textInsidePill: text.left >= pill.left - 0.5 && text.right <= pill.right + 0.5,
              pillInsideBadge: pill.left >= card.left - 0.5 && pill.right <= card.right + 0.5,
            };
          }, badgeSelector);
          expect(fit, `${label} on ${badgeSelector}`).toEqual({ textInsidePill: true, pillInsideBadge: true });
        }
      }
    });
  }

  test('a preset label keeps the full sticker size', async ({ page }) => {
    await openEditor(page);
    await page.evaluate(() => {
      state.accessLevel = 'SOUL EXTRACTION AUTHORIZED';
      refreshPreview();
    });
    const size = await page.locator('#badge .access-badge').evaluate(el => getComputedStyle(el).fontSize);
    expect(size).toBe('44px');
  });
});

test.describe('Header nav', () => {
  for (const savedBadge of [false, true]) {
    test(`each link label stays on one line from 700px to 1400px${savedBadge ? ' with a saved badge' : ''}`, async ({ page }) => {
      await openEditor(page, { savedBadge });
      for (let width = 700; width <= 1400; width += 50) {
        await page.setViewportSize({ width, height: 900 });
        const lineCounts = await page.evaluate(() => [...document.querySelectorAll('.app-nav-link .nav-full')].map(label => {
          const tops = new Set([...label.getClientRects()].map(rect => Math.round(rect.top)));
          const range = document.createRange();
          range.selectNodeContents(label);
          for (const rect of range.getClientRects()) tops.add(Math.round(rect.top));
          return tops.size;
        }));
        expect(lineCounts, `at ${width}px`).toEqual(lineCounts.map(() => 1));
      }
    });
  }
});

test.describe('Editor popover', () => {
  test('the "X of 7" position is at least 11px', async ({ page }) => {
    await openEditor(page);
    await waitForTour(page);
    await page.locator('#badgePreviewArea .name').click();
    const position = page.locator('.popover.visible .popover-nav-position');
    await expect(position).toHaveText(/\d+ of \d+/);
    const size = await position.evaluate(el => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(11);
  });

  test('Back and Next have accessible names that contain their visible text', async ({ page }) => {
    await openEditor(page);
    await waitForTour(page);
    await page.locator('#badgePreviewArea .title').click();
    for (const selector of ['.popover-nav-prev', '.popover-nav-next']) {
      const button = page.locator(`.popover.visible ${selector}`);
      const visible = (await button.innerText()).replace(/[←→]/g, '').trim();
      expect(visible.length).toBeGreaterThan(0);
      await expect(button).toHaveAccessibleName(new RegExp(visible, 'i'));
    }
  });

  // WCAG AA asks 4.5:1 for the 14px label, at rest and under the pointer,
  // on the laptop popover and the phone bottom sheet alike.
  for (const [layout, viewport] of [['laptop', { width: 1280, height: 900 }], ['phone', { width: 390, height: 844 }]] as const) {
    test(`Done text meets 4.5:1 at rest and on hover on a ${layout}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await openEditor(page);
      await waitForTour(page);
      await page.locator('#badgePreviewArea .name').click();
      const done = page.locator('.popover.visible .popover-done');
      await expect(done).toBeVisible();
      const contrast = () => done.evaluate(async el => {
        await Promise.all(el.getAnimations().map(animation => animation.finished));
        const style = getComputedStyle(el);
        const channels = (colour: string) => colour.match(/[\d.]+/g)!.slice(0, 3).map(Number);
        const luminance = (colour: string) => {
          const [r, g, b] = channels(colour).map(value => {
            const v = value / 255;
            return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
          });
          return 0.2126 * r + 0.7152 * g + 0.0722 * b;
        };
        const [light, dark] = [luminance(style.color), luminance(style.backgroundColor)].sort((a, b) => b - a);
        return (light + 0.05) / (dark + 0.05);
      });
      expect(await contrast(), 'at rest').toBeGreaterThanOrEqual(4.5);
      await done.hover();
      expect(await contrast(), 'on hover').toBeGreaterThanOrEqual(4.5);
    });
  }

  // The song field sits low on the badge, so on a short window the popover is
  // pushed up to stay on screen; the arrow has to move down with the field.
  for (const [field, selector] of [['name', '.name'], ['song', '.waveform-sticker']]) {
    test(`the arrow points at the ${field} field`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await openEditor(page);
      await waitForTour(page);
      await page.locator(`#badgePreviewArea ${selector}`).click();
      const popover = page.locator('.popover.visible');
      await expect(popover).toHaveAttribute('data-arrow', 'left');
      // Measure once the popover has finished rising into place.
      await popover.evaluate(el => Promise.all(el.getAnimations().map(animation => animation.finished)));
      const offset = await page.evaluate(fieldSelector => {
        const field = document.querySelector(`#badgePreviewArea ${fieldSelector}`)!.getBoundingClientRect();
        const pop = document.querySelector('.popover.visible') as HTMLElement;
        const box = pop.getBoundingClientRect();
        const arrow = getComputedStyle(pop, '::before');
        const border = parseFloat(getComputedStyle(pop).borderTopWidth);
        const arrowCentre = box.top + border + parseFloat(arrow.top) + parseFloat(arrow.borderTopWidth);
        return Math.abs(arrowCentre - (field.top + field.height / 2));
      }, selector);
      expect(offset).toBeLessThanOrEqual(2);
    });
  }
});

test.describe('Presentation', () => {
  // The page's text is set in Barlow. With no Barlow face registered the
  // browser falls back to Inter or a system face, and load() returns nothing.
  test('has the Barlow face its text asks for', async ({ page }) => {
    await page.goto(`${baseUrl}/presentation`);
    const faces = await page.evaluate(async () =>
      (await document.fonts.load('800 16px Barlow')).map(face => face.status));
    expect(faces).toEqual(['loaded']);
  });
});

test.describe('Arcade roster', () => {
  for (const width of [390, 1024, 1440]) {
    test(`names are at least 11px at ${width}px`, async ({ page, request }) => {
      // The roster lists fans; a fresh server has only the band.
      await createFanBadge(request, 'Roster Fan One');
      await createFanBadge(request, 'Roster Fan Two');
      await page.setViewportSize({ width, height: 900 });
      await page.addInitScript(() => localStorage.setItem('hdbadge-boot-seen', String(Date.now())));
      await page.goto(`${baseUrl}/orgchart`);
      await page.locator('#viewDropdownBtn').click();
      await page.locator('.view-dropdown-item[data-mode="arcade"]').click();
      await expect(page.locator('.arcade-slot-name').first()).toBeAttached();
      const sizes = await page.locator('.arcade-slot-name').evaluateAll(names =>
        names.map(name => parseFloat(getComputedStyle(name).fontSize)));
      expect(sizes.length).toBeGreaterThan(0);
      expect(Math.min(...sizes)).toBeGreaterThanOrEqual(11);
    });
  }

  test('a full roster at 390px shows five slots per row, all on screen, names readable', async ({ page, request }) => {
    test.setTimeout(90_000);
    // A full roster holds 28 fans. Short and long names, so some must be cut.
    const names = [
      'Dave', 'Jennifer Lopez', 'Mike Schneider', 'Bob', 'Christopher Nguyen', 'Sam', 'Alexandria Brooks',
      'Kim Park', 'Mo', 'Elizabeth Warren-Smith', 'Tom Hanks', 'Priya', 'Jo Anne', 'Gregory House',
      'Ana', 'Maximilian Hoffmann', 'Lu', 'Katie', 'Rob Zombie', 'Stephanie', 'Al',
      'Wendy Williams', 'Zach', 'Bartholomew', 'Chris', 'Nina Simone', 'Ed', 'Mackenzie',
    ];
    for (const name of names) await createFanBadge(request, name);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.addInitScript(() => localStorage.setItem('hdbadge-boot-seen', String(Date.now())));
    await page.goto(`${baseUrl}/orgchart`);
    await page.locator('#viewDropdownBtn').click();
    await page.locator('.view-dropdown-item[data-mode="arcade"]').click();
    await expect(page.locator('.arcade-slot')).toHaveCount(28, { timeout: 15_000 });
    await page.evaluate(() => document.fonts.ready);

    const layout = await page.evaluate(() => {
      const slots = [...document.querySelectorAll<HTMLElement>('.arcade-slot')].map(slot => slot.getBoundingClientRect());
      const firstRowTop = Math.min(...slots.map(rect => rect.top));
      const canvas = document.createElement('canvas').getContext('2d')!;
      // Characters left visible in front of the ellipsis, for each name that is cut.
      const shownOfCut = [...document.querySelectorAll<HTMLElement>('.arcade-slot-name')].flatMap(name => {
        if (name.scrollWidth <= name.clientWidth) return [];
        const style = getComputedStyle(name);
        canvas.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
        const text = (name.textContent ?? '').toUpperCase();
        const room = name.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
          - canvas.measureText('…').width;
        let shown = 0;
        while (shown < text.length && canvas.measureText(text.slice(0, shown + 1)).width <= room) shown++;
        return [shown];
      });
      return {
        firstRow: slots.filter(rect => Math.abs(rect.top - firstRowTop) < 2).length,
        lowestBottom: Math.max(...slots.map(rect => rect.bottom)),
        widest: Math.max(...slots.map(rect => rect.right)),
        shownOfCut,
      };
    });
    expect(layout.firstRow).toBe(5);
    expect(layout.lowestBottom).toBeLessThanOrEqual(844);
    expect(layout.widest).toBeLessThanOrEqual(390);
    // Linux CI fonts set about one letter fewer than macOS; the old seven-per-row layout kept only 4-5.
    expect(Math.min(...layout.shownOfCut, Infinity)).toBeGreaterThanOrEqual(7);
  });
});
