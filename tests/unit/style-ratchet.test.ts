// The style ratchet: the stylelint rules it counts, run through stylelint with
// the repo's own config, and the baseline comparison.

import { describe, expect, test } from 'bun:test';
import { resolve } from 'node:path';
import stylelint from 'stylelint';
import { compareCounts, countWarnings } from '../../scripts/style-ratchet';

const REPO = resolve(import.meta.dirname, '../..');

/** Lints `code` as if it were the file at `path`, with .stylelintrc.json. */
async function lint(code: string, path = 'public/css/app.css') {
  const result = await stylelint.lint({ code, codeFilename: resolve(REPO, path), cwd: REPO });
  return result.results[0].warnings.map(warning => ({ rule: warning.rule, text: warning.text }));
}

describe('colour rule', () => {
  test('reports hex, colour functions and named colours', async () => {
    const warnings = await lint('.a { color: #fff; background: rgba(0,0,0,0.5); border-color: white; }');
    expect(warnings.filter(warning => warning.rule === 'hdbadge/no-raw-colour')).toHaveLength(3);
  });

  test('allows tokens, transparent and currentColor', async () => {
    const warnings = await lint('.a { color: var(--text-primary); background: transparent; fill: currentColor; }');
    expect(warnings).toEqual([]);
  });

  test('allows literals only in custom properties of the :root token block', async () => {
    expect(await lint(':root { --surface-base: #1C1C22; }')).toEqual([]);
    expect(await lint('.panel { --local: #1C1C22; }')).toHaveLength(1);
    expect(await lint(':root { color: #1C1C22; }')).toHaveLength(1);
  });

  test('does not read font family or animation names as colours', async () => {
    expect(await lint('.a { font-family: "White Rabbit", monospace; animation: tan 1s; }')).toEqual([]);
  });

  test('exempts access sticker colours by selector', async () => {
    expect(await lint('.card.card-access-pit { border-left: 5px solid #DC2626; }')).toEqual([]);
  });

  test('exempts badge artwork and themed-view files', async () => {
    expect(await lint('.a { color: #123456; }', 'public/css/arcade.css')).toEqual([]);
    expect(await lint('.a { color: #123456; }', 'public/css/badge.css')).toEqual([]);
  });

  test('checks inline <style> blocks in HTML pages', async () => {
    const page = '<html><head><style>.a { color: #123456; font-size: 12px; }</style></head></html>';
    const rules = (await lint(page, 'public/recover.html')).map(warning => warning.rule).sort();
    expect(rules).toEqual(['declaration-property-unit-disallowed-list', 'hdbadge/no-raw-colour']);
  });
});

describe('font size rule', () => {
  test('reports px font sizes everywhere, including exempt colour files', async () => {
    expect(await lint('.a { font-size: 14px; }')).toHaveLength(1);
    expect(await lint('.a { font: 700 14px/1.2 Barlow; }')).toHaveLength(1);
    expect(await lint('.a { font-size: 14px; }', 'public/css/arcade.css')).toHaveLength(1);
  });

  test('allows rem, em and tokens', async () => {
    expect(await lint('.a { font-size: 0.875rem; } .b { font-size: var(--type-body); }')).toEqual([]);
  });
});

describe('baseline comparison', () => {
  test('a count above its baseline is grown, one below is shrunk', () => {
    const baseline = { 'a.css': { colour: 3, 'font-px': 2 }, 'b.css': { colour: 1 } };
    const current = { 'a.css': { colour: 4, 'font-px': 1 }, 'c.css': { 'font-px': 1 } };
    const { grown, shrunk } = compareCounts(baseline, current);
    expect(grown).toEqual([
      { file: 'a.css', kind: 'colour', baseline: 3, current: 4 },
      { file: 'c.css', kind: 'font-px', baseline: 0, current: 1 },
    ]);
    expect(shrunk).toEqual([
      { file: 'a.css', kind: 'font-px', baseline: 2, current: 1 },
      { file: 'b.css', kind: 'colour', baseline: 1, current: 0 },
    ]);
  });

  test('matching counts give no drift', () => {
    const counts = { 'a.css': { colour: 3 } };
    expect(compareCounts(counts, counts)).toEqual({ grown: [], shrunk: [] });
  });

  test('a warning from a rule the ratchet does not count is refused', () => {
    const results = [{
      source: resolve(REPO, 'public/css/app.css'),
      warnings: [{ rule: 'color-no-invalid-hex', text: 'bad hex', line: 1, column: 1 }],
      invalidOptionWarnings: [],
      parseErrors: [],
    }];
    expect(() => countWarnings(results, REPO)).toThrow(/unexpected stylelint warning/);
  });
});
