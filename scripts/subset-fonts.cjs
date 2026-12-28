/*
 * Build-time-only helper: regenerates the self-hosted, subsetted variable fonts
 * in public/fonts/ from the @fontsource-variable packages.
 *
 *   npm i --no-save subset-font
 *   node scripts/subset-fonts.cjs
 *
 * Outputs (all variable weight, wght axis kept):
 *   public/fonts/inter-latin-wght.woff2     Inter Variable - Latin + punctuation used by the site
 *   public/fonts/inter-rupee-wght.woff2     Inter Variable - Indian Rupee sign only (U+20B9)
 *   public/fonts/manrope-latin-wght.woff2   Manrope Variable - Latin + punctuation used by the site
 *   public/fonts/manrope-rupee-wght.woff2   Manrope Variable - Indian Rupee sign only (U+20B9)
 *
 * The fonts are SIL Open Font License licensed (see the @fontsource-variable packages).
 * Font files are the only thing needed at runtime; this script is not part of the build.
 */
const fs = require('fs');
const path = require('path');
const subsetFont = require('subset-font');

const ROOT = path.resolve(__dirname, '..');
const OUT = path.join(ROOT, 'public', 'fonts');
const SRC_INTER = path.join(ROOT, 'node_modules', '@fontsource-variable', 'inter', 'files');
const SRC_MANROPE = path.join(ROOT, 'node_modules', '@fontsource-variable', 'manrope', 'files');

// Printable ASCII + the typographic characters that appear in site copy.
const LATIN_TEXT = (() => {
  let s = '';
  for (let cp = 0x20; cp <= 0x7e; cp += 1) s += String.fromCodePoint(cp);
  return s + '\u00A9\u2013\u2014\u2026\u2018\u2019\u201C\u201D\u2022';
})();
const RUPEE_TEXT = '\u20B9';

async function make(srcDir, srcFile, text, outFile) {
  const input = fs.readFileSync(path.join(srcDir, srcFile));
  const buffer = await subsetFont(input, text, { targetFormat: 'woff2' });
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, outFile), buffer);
  console.log(`${outFile}: ${buffer.length} bytes (from ${srcFile})`);
}

async function main() {
  await make(SRC_INTER, 'inter-latin-wght-normal.woff2', LATIN_TEXT, 'inter-latin-wght.woff2');
  await make(SRC_INTER, 'inter-latin-ext-wght-normal.woff2', RUPEE_TEXT, 'inter-rupee-wght.woff2');
  await make(SRC_MANROPE, 'manrope-latin-wght-normal.woff2', LATIN_TEXT, 'manrope-latin-wght.woff2');
  await make(SRC_MANROPE, 'manrope-latin-ext-wght-normal.woff2', RUPEE_TEXT, 'manrope-rupee-wght.woff2');
}

main().catch((err) => { console.error(err); process.exit(1); });
