import { fileURLToPath } from 'node:url';
import { copyFile } from 'node:fs/promises';
import { build } from 'astro';
import { designNames, designPrefix } from '../src/lib/designs.mjs';

// Separate builds keep each design's global styles and fonts in its own bundle.
for (const design of designNames) {
  const base = design === 'receipt' ? '' : `${designPrefix}/${design}`;
  const outDir = new URL(`../dist${base}/`, import.meta.url);
  if (base) {
    process.env.SITE_DESIGN = design;
    process.env.SITE_DESIGN_BASE = base;
  } else {
    delete process.env.SITE_DESIGN;
    delete process.env.SITE_DESIGN_BASE;
  }
  await build({ outDir: fileURLToPath(outDir) });
  if (base) {
    await copyFile(new URL(`../src/designs/${design}/favicon.svg`, import.meta.url), new URL('favicon.svg', outDir));
  }
}
