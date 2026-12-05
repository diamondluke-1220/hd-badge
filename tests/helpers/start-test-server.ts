// Starts the real server for a Playwright spec, in a temp working folder with
// its own empty database, so a spec sees only the five seeded band members
// whatever is in ./data or whichever other specs have created badges.
//
// Uses Node's child_process because the Playwright runner runs under Node.
// The server takes each request's client address from the `x-test-peer`
// header (tests/helpers/real-server.ts), so specs can spread badge creation
// over several addresses and stay under the per-address rate limit.

import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, symlinkSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const REPO = resolve(import.meta.dirname, '../..');

export const TEST_ADMIN_TOKEN = 'test-e2e-token';

export interface TestServer {
  baseUrl: string;
  stop: () => void;
}

/** Starts the server and resolves once it prints its READY line; rejects after 30s or on early exit. */
export async function startTestServer(): Promise<TestServer> {
  const workDir = mkdtempSync(join(tmpdir(), 'hdbadge-e2e-'));
  symlinkSync(join(REPO, 'public'), join(workDir, 'public'));
  const server = spawn('bun', [join(REPO, 'tests/helpers/real-server.ts')], {
    cwd: workDir,
    env: { ...process.env, HDBADGE_REPO: REPO, ADMIN_TOKEN: TEST_ADMIN_TOKEN },
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  const stop = () => {
    server.kill();
    rmSync(workDir, { recursive: true, force: true });
  };
  try {
    const baseUrl = await new Promise<string>((resolveUrl, reject) => {
      let seen = '';
      const timer = setTimeout(() => reject(new Error(`server did not start:\n${seen}`)), 30_000);
      server.stdout!.on('data', (chunk: Buffer) => {
        seen += chunk.toString();
        const match = seen.match(/READY (\d+)/);
        if (match) {
          clearTimeout(timer);
          resolveUrl(`http://127.0.0.1:${match[1]}`);
        }
      });
      server.stderr!.on('data', (chunk: Buffer) => { seen += chunk.toString(); });
      server.on('exit', () => {
        clearTimeout(timer);
        reject(new Error(`server exited early:\n${seen}`));
      });
    });
    return { baseUrl, stop };
  } catch (err) {
    stop();
    throw err;
  }
}
