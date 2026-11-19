import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
import path from 'node:path';

const names = ['index', 'about', 'services', 'vision', 'solutions', 'faqs', 'contact'];
for (const name of names) {
  const html = await readFile(`dist/${name}.html`, 'utf8');
  assert(!html.includes('\u2014'), `${name} contains an em dash`);
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, `${name} needs one main heading`);
  const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(ids).size, ids.length, `${name} contains duplicate IDs`);
  for (const [, target] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(target)) continue;
    const [resource, anchor] = target.split('#');
    const local = resource.split('?')[0] || `${name}.html`;
    await access(path.join('dist', local));
    if (anchor) {
      const linked = await readFile(path.join('dist', local), 'utf8');
      assert(linked.includes(`id="${anchor}"`), `Missing anchor ${target}`);
    }
  }
}
console.log('Seven pages checked: local assets, links, anchors, headings, IDs, and no em dashes.');
