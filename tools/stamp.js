// Writes the first-place count from AWARDS into the meta description, which crawlers read without running JavaScript.
const fs = require('fs'), path = require('path');
const file = path.join(__dirname, '../index.html');
const html = fs.readFileSync(file, 'utf8');
const src = html.match(/const AWARDS = (\[[\s\S]*?\n {8}\]);/);
if (!src) throw new Error('AWARDS not found in index.html');
const awards = new Function('return ' + src[1])();
const first = awards.filter(a => a.place === 1).length;
let hits = 0;
const out = html
    .replace(/\d+ first-place finishes/g, () => { hits++; return `${first} first-place finishes`; })
    .replace(/(data-countup="first">)\d+/g, (m, a) => { hits++; return a + first; });
if (hits !== 3) throw new Error(`Expected 3 first-place counts, found ${hits}`);
if (out !== html) fs.writeFileSync(file, out);
console.log(`${awards.length} awards listed, ${first} first places`);
