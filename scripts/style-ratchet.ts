// Style ratchet: runs stylelint over the app's stylesheets and inline <style>
// blocks, counts its warnings per file and per kind, and compares the counts
// with tests/style-baseline.json.
//
//   - A file whose count for a kind is above its baseline fails: new code
//     added a raw colour or a raw px font size. Its warnings are printed.
//   - A file whose count is below its baseline fails too, and says to lower
//     the baseline, so the baseline only shrinks.
//   - STYLE_UPDATE=1 rewrites the baseline from the current counts.
//
// Kinds:
//   colour   - hdbadge/no-raw-colour (scripts/stylelint/no-raw-colour.js)
//   font-px  - declaration-property-unit-disallowed-list on font-size and font
// Which files and selectors are exempt from the colour check is set in
// .stylelintrc.json. To see every line: bunx stylelint "public/css/*.css" "public/*.html"
//
// Needs: bun, and stylelint and postcss-html installed (devDependencies).
// Exit code 0 when the counts match the baseline, 1 otherwise.

import { relative, resolve } from 'node:path';

export const KINDS = {
  'hdbadge/no-raw-colour': 'colour',
  'declaration-property-unit-disallowed-list': 'font-px',
} as const;

export type Kind = (typeof KINDS)[keyof typeof KINDS];
/** file path (repo-relative) -> kind -> warning count; zero counts are left out. */
export type Counts = Record<string, Partial<Record<Kind, number>>>;

export interface Drift {
  file: string;
  kind: Kind;
  baseline: number;
  current: number;
}

export const LINTED_GLOBS = ['public/css/*.css', 'public/*.html'];

const REPO = resolve(import.meta.dirname, '..');
const BASELINE_PATH = resolve(REPO, 'tests/style-baseline.json');

interface StylelintWarning {
  rule: string;
  text: string;
  line: number;
  column: number;
}
interface StylelintFileResult {
  source: string;
  warnings: StylelintWarning[];
  invalidOptionWarnings: { text: string }[];
  parseErrors: unknown[];
}

/** Counts stylelint warnings per repo-relative file and kind. Unknown rules throw. */
export function countWarnings(results: StylelintFileResult[], repoRoot: string): Counts {
  const counts: Counts = {};
  for (const fileResult of results) {
    const file = relative(repoRoot, fileResult.source);
    for (const warning of fileResult.warnings) {
      const kind = KINDS[warning.rule as keyof typeof KINDS];
      if (!kind) throw new Error(`${file}:${warning.line}: unexpected stylelint warning: ${warning.text}`);
      counts[file] ??= {};
      counts[file][kind] = (counts[file][kind] ?? 0) + 1;
    }
  }
  return counts;
}

/** Splits the differences between baseline and current counts into grown and shrunk. */
export function compareCounts(baseline: Counts, current: Counts): { grown: Drift[]; shrunk: Drift[] } {
  const grown: Drift[] = [];
  const shrunk: Drift[] = [];
  const files = new Set([...Object.keys(baseline), ...Object.keys(current)]);
  for (const file of [...files].sort()) {
    for (const kind of Object.values(KINDS)) {
      const before = baseline[file]?.[kind] ?? 0;
      const now = current[file]?.[kind] ?? 0;
      if (now > before) grown.push({ file, kind, baseline: before, current: now });
      if (now < before) shrunk.push({ file, kind, baseline: before, current: now });
    }
  }
  return { grown, shrunk };
}

/** Sorts files and kinds so the baseline file diffs cleanly. */
export function sortCounts(counts: Counts): Counts {
  const sorted: Counts = {};
  for (const file of Object.keys(counts).sort()) {
    sorted[file] = {};
    for (const kind of Object.values(KINDS)) {
      const value = counts[file][kind];
      if (value) sorted[file][kind] = value;
    }
  }
  return sorted;
}

async function runStylelint(): Promise<StylelintFileResult[]> {
  // stylelint prints its JSON report on stderr when it finds problems and on
  // stdout when it finds none; read both and take whichever holds the report.
  const child = Bun.spawn(['bunx', 'stylelint', ...LINTED_GLOBS, '--formatter', 'json'], {
    cwd: REPO,
    stdout: 'pipe',
    stderr: 'pipe',
  });
  const [stdout, stderr] = await Promise.all([new Response(child.stdout).text(), new Response(child.stderr).text()]);
  await child.exited;
  const report = [stdout, stderr].map(text => text.trim()).find(text => text.startsWith('['));
  if (!report) throw new Error(`stylelint gave no report (exit ${child.exitCode}):\n${stderr || stdout}`);
  const results: StylelintFileResult[] = JSON.parse(report);
  const broken = results.filter(result => result.invalidOptionWarnings.length || result.parseErrors.length);
  if (broken.length) {
    throw new Error(`stylelint could not check every file:\n${JSON.stringify(broken, null, 2)}`);
  }
  return results;
}

async function main(): Promise<number> {
  const results = await runStylelint();
  const current = sortCounts(countWarnings(results, REPO));

  if (process.env.STYLE_UPDATE === '1') {
    await Bun.write(BASELINE_PATH, JSON.stringify(current, null, 2) + '\n');
    console.log(`style baseline rewritten: ${summarise(current)}`);
    return 0;
  }

  const baseline: Counts = JSON.parse(await Bun.file(BASELINE_PATH).text());
  const { grown, shrunk } = compareCounts(baseline, current);
  if (!grown.length && !shrunk.length) {
    console.log(`style ratchet: counts match the baseline (${summarise(current)})`);
    return 0;
  }

  const report: string[] = [];
  if (grown.length) {
    report.push(`${grown.length} count(s) grew. Use a token instead of the literal:`);
    for (const drift of grown) {
      report.push(`  ${drift.file}  ${drift.kind}: ${drift.baseline} -> ${drift.current}`);
    }
    const files = [...new Set(grown.map(drift => drift.file))].join(' ');
    report.push(`  Every line, with the ones you added among them: bunx stylelint ${files}`);
  }
  if (shrunk.length) {
    report.push(
      `${shrunk.length} count(s) went down. Lower the baseline in tests/style-baseline.json ` +
      '(or run STYLE_UPDATE=1 bun run lint:style) and commit it:',
      ...shrunk.map(drift => `  ${drift.file}  ${drift.kind}: ${drift.baseline} -> ${drift.current}`),
    );
  }
  console.error(report.join('\n'));
  return 1;
}

function summarise(counts: Counts): string {
  const totals: Record<string, number> = {};
  for (const perKind of Object.values(counts)) {
    for (const [kind, value] of Object.entries(perKind)) totals[kind] = (totals[kind] ?? 0) + (value ?? 0);
  }
  return Object.values(KINDS).map(kind => `${kind} ${totals[kind] ?? 0}`).join(', ');
}

if (import.meta.main) process.exit(await main());
