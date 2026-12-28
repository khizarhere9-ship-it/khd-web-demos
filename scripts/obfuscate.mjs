// Post-build hardening: obfuscates KH Digital's own app + concept-engine chunks.
// Third-party chunks (react vendor, framer-motion, gsap/lenis/animejs) are left untouched
// so their internals keep working exactly as tested.
import { readFileSync, writeFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import path from 'node:path';
import JavaScriptObfuscator from 'javascript-obfuscator';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const assets = path.join(dist, 'assets');

if (!existsSync(assets)) {
  console.error('[obfuscate] dist/assets not found — run vite build first.');
  process.exit(1);
}

// 1) Locate the main entry chunk via dist/index.html
const html = readFileSync(path.join(dist, 'index.html'), 'utf8');
const entryMatch = html.match(/<script[^>]+src="\/?(assets\/[^"]+\.js)"/);
const targets = new Set();
if (entryMatch) targets.add(path.basename(entryMatch[1]));

// 2) Our concept-engine chunk(s) + lazy chooser chunk
for (const f of readdirSync(assets)) {
  if (!f.endsWith('.js')) continue;
  if (/^(concept|SelectionPage|SitePage|index2|data-)[^/]*\.js$/.test(f)) targets.add(f);
}

const OPTIONS = {
  compact: true,
  controlFlowFlattening: false,
  deadCodeInjection: false,
  debugProtection: false,
  disableConsoleOutput: false,
  identifierNamesGenerator: 'hexadecimal',
  log: false,
  numbersToExpressions: false,
  renameGlobals: false,
  selfDefending: false,
  simplify: true,
  splitStrings: false,
  stringArray: true,
  stringArrayCallsTransform: false,
  stringArrayEncoding: ['base64'],
  stringArrayIndexShift: true,
  stringArrayRotate: true,
  stringArrayShuffle: true,
  stringArrayWrappersCount: 2,
  stringArrayWrappersChainedCalls: true,
  stringArrayWrappersParametersMaxCount: 4,
  stringArrayWrappersType: 'variable',
  stringArrayThreshold: 0.8,
  unicodeEscapeSequence: false,
  sourceMap: false,
};

let done = 0;
let before = 0;
let after = 0;
for (const name of [...targets].sort()) {
  const file = path.join(assets, name);
  if (!existsSync(file)) continue;
  const code = readFileSync(file, 'utf8');
  // Skip tiny polyfill/helper chunks (< 2 KB) — nothing to hide there.
  if (code.length < 2048) continue;
  const t0 = Date.now();
  let out;
  try {
    out = JavaScriptObfuscator.obfuscate(code, OPTIONS).getObfuscatedCode();
  } catch (err) {
    console.warn(`[obfuscate] skipped ${name}: ${err.message}`);
    continue;
  }
  if (!out || out.length < 200) {
    console.warn(`[obfuscate] skipped ${name}: unexpectedly small output`);
    continue;
  }
  writeFileSync(file, out, 'utf8');
  before += code.length;
  after += out.length;
  done += 1;
  console.log(
    `[obfuscate] ${name.padEnd(28)} ${(code.length / 1024).toFixed(0).padStart(5)} KB → ${(out.length / 1024).toFixed(0).padStart(5)} KB  (${Date.now() - t0} ms)`
  );
}

console.log(
  `[obfuscate] done — ${done} chunk(s), ${(before / 1024).toFixed(0)} KB → ${(after / 1024).toFixed(0)} KB`
);

// 3) Make sure no stray .map files survive in dist
function walk(dir) {
  for (const f of readdirSync(dir)) {
    const p = path.join(dir, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.map')) {
      writeFileSync(p, '');
      console.log(`[obfuscate] neutralised leftover sourcemap ${path.relative(dist, p)}`);
    }
  }
}
walk(dist);
