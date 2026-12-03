// Pages whose path ends in ".html" (e.g. /hue9-legal/privacy.html, linked from the apps) are
// built as "privacy.html/index.html". Move them to "privacy.html" so the old URLs keep working.
import { readdir, rename, rm, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

async function walk(dir) {
  for (const name of await readdir(dir)) {
    const p = join(dir, name);
    if (!(await stat(p)).isDirectory()) continue;
    if (name.endsWith('.html')) {
      const tmp = `${p}.tmp`;
      await rename(join(p, 'index.html'), tmp);
      await rm(p, { recursive: true });
      await rename(tmp, p);
    } else await walk(p);
  }
}

export default () => ({
  name: 'html-files',
  hooks: { 'astro:build:done': ({ dir }) => walk(fileURLToPath(dir)) },
});
