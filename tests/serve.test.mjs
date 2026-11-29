import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

test('static preview serves the exported 404 page with a 404 status', async (t) => {
  const root = await mkdtemp(join(tmpdir(), 'guitarstudio-preview-'));
  await mkdir(join(root, 'out'));
  await writeFile(join(root, 'out', 'index.html'), 'home');
  await writeFile(join(root, 'out', '404.html'), 'song missing');
  const script = fileURLToPath(new URL('../scripts/serve.mjs', import.meta.url));
  const server = spawn(process.execPath, ['--preserve-symlinks', '--preserve-symlinks-main', script], { cwd: root, env: { ...process.env, PORT: '0' }, stdio: ['ignore', 'pipe', 'pipe'] });
  t.after(async () => {
    if (server.exitCode === null && server.signalCode === null) {
      const stopped = new Promise(resolve => server.once('exit', resolve));
      server.kill();
      await stopped;
    }
    await rm(root, { recursive: true, force: true });
  });
  const url = await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error('Preview did not start')), 5000);
    server.once('error', reject);
    server.once('exit', code => reject(new Error(`Preview exited early: ${code}`)));
    server.stdout.once('data', data => { clearTimeout(timeout); resolve(String(data).trim().replace('GuitarStudio: ', '')); });
  });
  const page = await fetch(`${url}/songs/missing/`);
  assert.equal(page.status, 404);
  assert.match(page.headers.get('content-type'), /text\/html/);
  assert.equal(await page.text(), 'song missing');
  const head = await fetch(`${url}/songs/missing/`, { method: 'HEAD' });
  assert.equal(head.status, 404);
  assert.equal(await head.text(), '');
});
