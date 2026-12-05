import { test, expect, type Page, type APIRequestContext } from '@playwright/test';
import { startTestServer, type TestServer } from '../helpers/start-test-server';

// A fan on a phone at a show always has a clear next step: the main button is
// on screen, the editor says what to fix and opens the field to fix it, an
// accidental randomize can be undone, removal is labelled and described
// truthfully, themed directory views lead back to the editor, and a fan can
// find their own card in the directory.
//
// Runs against its own server on an empty database (start-test-server.ts).
// Every test sends its requests from a fresh client address, so badge
// creation never meets the per-address rate limit.

let server: TestServer | undefined;
let baseUrl = '';
let address = 0;
const nextAddress = () => `10.77.${Math.floor(address / 250)}.${(address++ % 250) + 1}`;

const DESKTOP = { width: 1440, height: 900 };
const PHONE = { width: 390, height: 844 };

test.beforeAll(async () => {
  test.setTimeout(60_000);
  server = await startTestServer();
  baseUrl = server.baseUrl;
});

test.afterAll(() => server?.stop());

test.beforeEach(async ({ page }) => {
  await page.context().setExtraHTTPHeaders({ 'x-test-peer': nextAddress() });
  // The first-visit boot animation covers the page for 2.5s; it is not under test here.
  await page.addInitScript(() => localStorage.setItem('hdbadge-boot-seen', '1'));
});

/** Opens the popover for a badge field by clicking it on the preview. */
async function openField(page: Page, selector: string) {
  await page.locator(`#badgePreviewArea ${selector}`).click();
  await expect(page.locator('.popover.visible')).toBeVisible();
}

async function closePopover(page: Page) {
  await page.locator('.popover-done').dispatchEvent('click');
  await expect(page.locator('.popover.visible')).toHaveCount(0);
}

async function typeName(page: Page, name: string) {
  await openField(page, '.name');
  await page.locator('#popName').fill(name);
  await closePopover(page);
}

async function typeTitle(page: Page, title: string) {
  await openField(page, '.title');
  await page.locator('#popTitleCustom').fill(title);
}

/** Creates a badge through the API from its own client address and returns its ID. */
async function createBadge(request: APIRequestContext, fields: Record<string, string>): Promise<string> {
  const res = await request.post(`${baseUrl}/api/badge`, {
    headers: { 'x-test-peer': nextAddress() },
    data: {
      name: 'Seed Fan',
      department: 'PRINTER JAMS',
      title: 'Senior Reboot Specialist',
      song: 'PLEASE HOLD',
      accessLevel: 'PAPER JAM CLEARANCE',
      accessCss: 'paper-jam',
      ...fields,
    },
  });
  expect(res.status()).toBe(200);
  return (await res.json()).employeeId;
}

test.describe('Editor on a laptop screen', () => {
  test.use({ viewport: DESKTOP });

  test('Join the Org is on screen on first load', async ({ page }) => {
    await page.goto(`${baseUrl}/`);
    await expect(page.locator('#submitBadgeBtn')).toBeInViewport({ ratio: 1 });
  });

  test('Join with no name opens the Name field and says what to do', async ({ page }) => {
    await page.goto(`${baseUrl}/`);
    await page.locator('#submitBadgeBtn').click();
    await expect(page.locator('.popover.visible #popName')).toBeFocused();
    await expect(page.locator('.popover.visible .popover-problem')).toContainText(/name/i);
    await expect(page.locator('#privacyModal')).toHaveCount(0);
  });

  test('a reserved title is refused as it is typed, and Join opens Title instead of submitting', async ({ page }) => {
    await page.goto(`${baseUrl}/`);
    await typeName(page, 'Casey');
    await typeTitle(page, 'chief escalation officer');
    const problem = page.locator('.popover.visible .popover-problem');
    await expect(problem).toContainText(/band/i);
    await expect(page.locator('#popTitleCustom')).toHaveAttribute('aria-invalid', 'true');

    await page.locator('#popTitleCustom').fill('Circle Pit Liaison');
    await expect(problem).toHaveCount(0);
    await page.locator('#popTitleCustom').fill('Chief Escalation Officer');
    await expect(problem).toBeVisible();
    await closePopover(page);

    await page.locator('#submitBadgeBtn').click();
    await expect(page.locator('#privacyModal')).toHaveCount(0);
    await expect(page.locator('.popover.visible #popTitleCustom')).toBeVisible();
    await expect(page.locator('.popover.visible .popover-problem')).toContainText(/band/i);
  });

  test('a server refusal opens the field it names, with the reason and what to do', async ({ page }) => {
    // The editor cannot read the list, so only the server catches the title.
    await page.route('**/api/reserved', route => route.fulfill({ status: 500, body: '{}' }));
    await page.goto(`${baseUrl}/`);
    await typeName(page, 'Casey');
    await typeTitle(page, 'Chief Escalation Officer');
    await closePopover(page);
    await page.locator('#submitBadgeBtn').click();
    await page.locator('#privacySubmitBtn').click();

    const problem = page.locator('.popover.visible .popover-problem');
    await expect(problem).toContainText('reserved for executive staff');
    await expect(problem).toContainText(/pick another/i);
    await expect(page.locator('.popover.visible #popTitleCustom')).toBeVisible();
  });

  test('sudo randomize can be undone', async ({ page }) => {
    await page.goto(`${baseUrl}/`);
    await typeTitle(page, 'Night Shift Roadie');
    await closePopover(page);
    const title = page.locator('#badgePreviewArea .title');
    await expect(title).toHaveText('Night Shift Roadie');

    await page.locator('#rebootBtn').click();
    await expect(title).not.toHaveText('Night Shift Roadie');
    await page.getByRole('button', { name: 'Undo' }).click();
    await expect(title).toHaveText('Night Shift Roadie');
    await expect(page.getByRole('button', { name: 'Undo' })).toHaveCount(0);
  });

  test('the onboarding text describes removal as it works, and Remove is labelled', async ({ page }) => {
    await page.goto(`${baseUrl}/`);
    await typeName(page, 'Casey');
    await page.locator('#submitBadgeBtn').click();
    const modal = page.locator('#privacyModal');
    await expect(modal).toBeVisible();
    await expect(modal).not.toContainText(/secret link/i);
    await expect(modal).toContainText('Remove');

    await page.locator('#privacySubmitBtn').click();
    await expect(page.locator('#submitSuccess')).toBeVisible({ timeout: 20_000 });

    const remove = page.locator('#badgeStatusPill').getByRole('button', { name: /remove/i });
    await expect(remove).toHaveText(/remove/i);
    await expect(remove).toBeVisible();

    // Removing still asks first; dismissing keeps the badge.
    page.once('dialog', dialog => dialog.dismiss());
    await remove.click();
    await expect(page.locator('#badgeStatusPill')).toBeVisible();
  });

  test('Save Changes is muted until something changes', async ({ page }) => {
    await page.goto(`${baseUrl}/`);
    await typeName(page, 'Casey');
    await page.locator('#submitBadgeBtn').click();
    await page.locator('#privacySubmitBtn').click();
    await expect(page.locator('#submitSuccess')).toBeVisible({ timeout: 20_000 });

    const save = page.locator('#submitBadgeBtn');
    await expect(save).toBeDisabled();
    await typeTitle(page, 'Circle Pit Liaison');
    await closePopover(page);
    await expect(save).toBeEnabled();
    await expect(save).toContainText(/save changes/i);
  });
});

test.describe('Editor on a phone', () => {
  test.use({ viewport: PHONE, isMobile: true, hasTouch: true });

  test('the bottom sheet Done button is fully on screen and at least 44px tall', async ({ page }) => {
    await page.goto(`${baseUrl}/`);
    await openField(page, '.department');
    await page.waitForTimeout(300); // sheet slide-in
    const box = await page.locator('.popover.visible .popover-done').boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.y + box!.height).toBeLessThanOrEqual(PHONE.height);
  });
});

test.describe('Themed directory views', () => {
  test.use({ viewport: DESKTOP });

  for (const mode of ['rack', 'reviewboard', 'arcade']) {
    test(`a remembered ${mode} view offers a way back to the badge editor`, async ({ page }) => {
      await page.addInitScript(saved => localStorage.setItem('hd-view-mode', saved), mode);
      await page.goto(`${baseUrl}/orgchart`);
      await expect(page.locator('body')).toHaveClass(new RegExp(`view-${mode}`));
      const back = page.getByRole('link', { name: /back to badge/i });
      await expect(back).toBeVisible();
      await back.click();
      await expect(page).toHaveURL(`${baseUrl}/`);
    });
  }

  test('the grid view leaves the way back to the header nav', async ({ page }) => {
    await page.goto(`${baseUrl}/orgchart`);
    await expect(page.locator('body')).toHaveClass(/view-grid/);
    await expect(page.locator('.badge-grid-card').first()).toBeVisible();
    await expect(page.getByRole('link', { name: /back to badge/i })).toBeHidden();
    // A visitor with no badge of their own is not offered Find my badge.
    await expect(page.getByRole('button', { name: /find my badge/i })).toBeHidden();
  });
});

test.describe('Finding your own badge in the directory', () => {
  let ownId = '';

  test.beforeAll(async ({ playwright }) => {
    test.setTimeout(120_000);
    const request = await playwright.request.newContext();
    for (const [i, department] of ['PRINTER JAMS', 'MOSH PIT HR', 'WATERCOOLER SERVICES', 'MANDATORY FUN COMMITTEE'].entries()) {
      for (let n = 0; n < 4; n++) {
        await createBadge(request, { name: `Seed ${i}${n}`, department, title: 'Director of First Impressions' });
      }
    }
    // A custom department files the badge under the last division, below the fold.
    ownId = await createBadge(request, {
      name: 'Bartholomew Quinn',
      department: 'NIGHT SHIFT ROADIES',
      title: 'Head of Circle Pit Relations',
    });
    await request.dispose();
  });

  test.beforeEach(async ({ page }) => {
    await page.addInitScript(id => localStorage.setItem('hd-badge', JSON.stringify({ employeeId: id })), ownId);
  });

  test.describe('on a laptop', () => {
    test.use({ viewport: DESKTOP });

    test('your card is marked and Find my badge brings it on screen', async ({ page }) => {
      await page.goto(`${baseUrl}/orgchart`);
      const own = page.locator(`.badge-grid-card[data-employee-id="${ownId}"]`);
      await expect(own).toContainText(/you/i);
      await expect(own).not.toBeInViewport();
      await page.getByRole('button', { name: /find my badge/i }).click();
      await expect(own).toBeInViewport();
      // On screen and drawn: the highlight must not undo the card's fade-in.
      await expect(own).toHaveCSS('opacity', '1');
    });

    test('no name or title on a card is drawn below 11px', async ({ page }) => {
      await page.goto(`${baseUrl}/orgchart`);
      await expect(page.locator('.badge-grid-card').first()).toBeVisible();
      const smallest = await page.locator('.badge-grid-name, .badge-grid-title').evaluateAll(els =>
        Math.min(...els.map(el => parseFloat(getComputedStyle(el).fontSize))));
      expect(smallest).toBeGreaterThanOrEqual(11);
    });
  });

  test.describe('on a phone', () => {
    test.use({ viewport: PHONE, isMobile: true, hasTouch: true });

    test('cards show the title, at 11px or more', async ({ page }) => {
      await page.goto(`${baseUrl}/orgchart`);
      const title = page.locator(`.badge-grid-card[data-employee-id="${ownId}"] .badge-grid-title`);
      await page.getByRole('button', { name: /find my badge/i }).click();
      await expect(title).toBeVisible();
      const size = await title.evaluate(el => parseFloat(getComputedStyle(el).fontSize));
      expect(size).toBeGreaterThanOrEqual(11);
    });
  });
});
