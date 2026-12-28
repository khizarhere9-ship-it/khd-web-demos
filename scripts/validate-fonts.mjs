import { readFileSync } from 'node:fs';

const src = readFileSync(new URL('../src/sites/fonts.ts', import.meta.url), 'utf8');
const block = src.slice(src.indexOf('FONT_AXES'), src.indexOf('const loaded'));
const re = /'([^']+)':\s*'([^']*)'/g;
const fonts = [];
let m;
while ((m = re.exec(block))) fonts.push([m[1], m[2]]);
console.log('fonts:', fonts.length);
let bad = 0;
await Promise.all(
  fonts.map(async ([name, axis]) => {
    const fam = name.replace(/\s+/g, '+');
    const url = `https://fonts.googleapis.com/css2?family=${fam}${axis ? ':' + axis : ''}&display=swap`;
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120 Safari/537.36' } });
      if (!res.ok) {
        bad++;
        console.log('BAD', res.status, name, axis);
      }
    } catch (e) {
      bad++;
      console.log('ERR', name, String(e));
    }
  })
);
console.log('done, bad =', bad);
