import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { spawn, type ChildProcess } from 'node:child_process';
import { mkdtempSync, rmSync, symlinkSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

// Accessibility ratchet. Every visitor-facing page is scanned with axe
// (WCAG 2.0 and 2.1, levels A and AA) and each violation is keyed
//   ruleId | page | target selector
// against the committed a11y-baseline.json.
//
//   - A key that is not in the baseline fails: new code made things worse.
//   - A baseline key that no longer occurs fails too: remove it, so the
//     baseline only shrinks.
//   - A11Y_UPDATE=1 rewrites the baseline from the current scan.
//
// The pages run against their own server started in a temp folder with an
// empty database, so the scan sees only the five seeded band members whatever
// is in ./data or whichever other e2e specs have created badges.
//
// badge-back.html and k-calibration.html are not scanned: they are print
// templates the server renders itself, never pages a visitor is sent to.

const REPO = resolve(import.meta.dirname, '../..');
const BASELINE_PATH = join(REPO, 'tests/e2e/a11y-baseline.json');
const ADMIN_TOKEN = 'test-e2e-token';
const UPDATE = process.env.A11Y_UPDATE === '1';
const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];

interface Finding {
  key: string;
  ruleId: string;
  page: string;
  target: string;
  help: string;
  helpUrl: string;
}

// Replaces Math.random with a fixed-seed generator (mulberry32) before any page
// script runs. The editor, the directory tickers and the presentation all pick
// random values on load, and a contrast failure that depends on which
// access level came up would make the scan flap.
const SEEDED_RANDOM = `(() => {
  let seed = 20240601;
  Math.random = () => {
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
})();`;

let server: ChildProcess;
let baseUrl = '';
let workDir = '';
const findings = new Map<string, Finding>();
const scannedPages = new Set<string>();

/** Starts the real server in a temp working folder and resolves with its URL. */
async function startServer(): Promise<void> {
  workDir = mkdtempSync(join(tmpdir(), 'hdbadge-a11y-'));
  symlinkSync(join(REPO, 'public'), join(workDir, 'public'));
  server = spawn('bun', [join(REPO, 'tests/helpers/real-server.ts')], {
    cwd: workDir,
    env: { ...process.env, HDBADGE_REPO: REPO, ADMIN_TOKEN },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  baseUrl = await new Promise<string>((resolveUrl, reject) => {
    let seen = '';
    const timer = setTimeout(() => reject(new Error(`server did not start:\n${seen}`)), 30_000);
    const onData = (chunk: Buffer) => {
      seen += chunk.toString();
      const match = seen.match(/READY (\d+)/);
      if (match) {
        clearTimeout(timer);
        resolveUrl(`http://127.0.0.1:${match[1]}`);
      }
    };
    server.stdout!.on('data', onData);
    server.stderr!.on('data', (chunk: Buffer) => { seen += chunk.toString(); });
    server.on('exit', () => reject(new Error(`server exited early:\n${seen}`)));
  });
}

/**
 * Waits until the page has stopped changing: fonts loaded, every finite
 * animation and transition finished, and no DOM change for a quiet stretch.
 * Looping animations are left running; axe reads the colours they show.
 */
async function settle(page: Page): Promise<void> {
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.getAnimations().every(animation => {
    const timing = animation.effect?.getComputedTiming();
    return timing?.iterations === Infinity || animation.playState !== 'running';
  }), undefined, { timeout: 15_000 });
  await page.evaluate(() => new Promise<void>(done => {
    let quietTimer = setTimeout(finish, 500);
    const give_up = setTimeout(finish, 5_000);
    const observer = new MutationObserver(() => {
      clearTimeout(quietTimer);
      quietTimer = setTimeout(finish, 500);
    });
    observer.observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
    function finish() {
      observer.disconnect();
      clearTimeout(quietTimer);
      clearTimeout(give_up);
      done();
    }
  }));
}

/** Scans the current page and records each violation under `pageName`. */
async function scan(page: Page, pageName: string): Promise<void> {
  await settle(page);
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
  for (const violation of results.violations) {
    for (const node of violation.nodes) {
      const target = node.target.join(' >> ');
      const key = `${violation.id} | ${pageName} | ${target}`;
      findings.set(key, {
        key,
        ruleId: violation.id,
        page: pageName,
        target,
        help: violation.help,
        helpUrl: violation.helpUrl,
      });
    }
  }
  scannedPages.add(pageName);
}

/** Opens the directory and picks `label` from the view menu. */
async function openDirectoryView(page: Page, mode: string): Promise<void> {
  await page.goto(`${baseUrl}/orgchart`);
  await page.locator('#viewDropdownBtn').waitFor();
  if (mode !== 'grid') {
    await page.locator('#viewDropdownBtn').click();
    await page.locator(`.view-dropdown-item[data-mode="${mode}"]`).click();
    await expect(page.locator('body')).toHaveClass(new RegExp(`view-${mode}`));
  }
  await expect(page.locator('.public-orgchart')).not.toBeEmpty();
}

test.describe.configure({ mode: 'serial' });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(SEEDED_RANDOM);
});

test.beforeAll(async () => {
  test.setTimeout(60_000);
  await startServer();
});

test.afterAll(() => {
  server?.kill();
  if (workDir) rmSync(workDir, { recursive: true, force: true });
});

test.describe('Accessibility scan', () => {
  test('badge editor', async ({ page }) => {
    await page.goto(`${baseUrl}/`);
    await expect(page.locator('#badgePreviewArea .badge')).toBeVisible();
    // The first-visit tour outlines each field in turn, the photo frame last,
    // and swaps in random values on the way. Scan once it is over.
    await expect(page.locator('.photo-frame.pulsing')).toHaveCount(1, { timeout: 20_000 });
    await expect(page.locator('.pulsing')).toHaveCount(0, { timeout: 20_000 });
    await scan(page, 'editor');

    // The access level colours the badge sticker and is picked at random on
    // load, so every level the editor offers is put on the preview in turn.
    const levels = await page.evaluate(() => FAN_ACCESS_LEVELS.map(level => level.label));
    expect(levels.length).toBeGreaterThan(0);
    for (const level of levels) {
      await page.evaluate(label => {
        state.accessLevel = label;
        refreshPreview();
      }, level);
      await scan(page, 'editor');
    }
  });

  for (const [mode, label] of [
    ['grid', 'Grid'],
    ['rack', 'Rack'],
    ['reviewboard', 'AI Review'],
    ['arcade', 'Arcade'],
  ]) {
    test(`directory, ${label} view`, async ({ page }) => {
      await openDirectoryView(page, mode);
      await scan(page, `directory-${mode}`);
    });
  }

  test('admin dashboard', async ({ page }) => {
    await page.addInitScript(token => sessionStorage.setItem('admin-token', token), ADMIN_TOKEN);
    await page.goto(`${baseUrl}/admin`);
    await expect(page.locator('table tbody tr').first()).toBeVisible();
    await scan(page, 'admin');
  });

  test('presentation', async ({ page }) => {
    await page.goto(`${baseUrl}/presentation`);
    await scan(page, 'presentation');
  });

  test('recovery page', async ({ page }) => {
    await page.goto(`${baseUrl}/recover`);
    await scan(page, 'recover');
  });

  test('table tent', async ({ page }) => {
    await page.goto(`${baseUrl}/table-tent.html`);
    await scan(page, 'table-tent');
  });

  test('not-found page', async ({ page }) => {
    const response = await page.goto(`${baseUrl}/no-such-page`);
    expect(response?.status()).toBe(404);
    await scan(page, 'not-found');
  });
});

test.describe('Accessibility ratchet', () => {
  test('violations match the committed baseline', () => {
    const baseline: string[] = JSON.parse(readFileSync(BASELINE_PATH, 'utf-8'));

    if (UPDATE) {
      // Keys of pages that were not scanned in this run are kept as they are,
      // so a run filtered to one page cannot wipe the others.
      const kept = baseline.filter(key => !scannedPages.has(key.split(' | ')[1]));
      const next = [...kept, ...findings.keys()].sort();
      writeFileSync(BASELINE_PATH, JSON.stringify(next, null, 2) + '\n');
      console.log(`a11y baseline rewritten: ${next.length} entries`);
      return;
    }

    const known = new Set(baseline);
    const added = [...findings.values()].filter(finding => !known.has(finding.key));
    const stale = baseline.filter(key => scannedPages.has(key.split(' | ')[1]) && !findings.has(key));

    const report: string[] = [];
    if (added.length) {
      report.push(`${added.length} new accessibility violation(s):`);
      for (const finding of added) {
        report.push(
          `  rule:    ${finding.ruleId} (${finding.help})`,
          `  page:    ${finding.page}`,
          `  element: ${finding.target}`,
          `  help:    ${finding.helpUrl}`,
          '',
        );
      }
    }
    if (stale.length) {
      report.push(
        `${stale.length} baseline entr${stale.length === 1 ? 'y no longer occurs' : 'ies no longer occur'}. ` +
        'Remove them from tests/e2e/a11y-baseline.json (or run with A11Y_UPDATE=1):',
        ...stale.map(key => `  ${key}`),
      );
    }
    if (report.length) throw new Error(`\n${report.join('\n')}`);
  });
});
