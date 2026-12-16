// Copies the static site into dist/ for hosts that expect a build step.
import { cpSync, rmSync, mkdirSync } from 'node:fs';

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of ['index.html', 'preapproval.html']) cpSync(f, 'dist/' + f);
cpSync('assets', 'dist/assets', { recursive: true });
console.log('Built static site into dist/');
