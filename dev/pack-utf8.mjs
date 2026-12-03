// UTF-8 (pure ASCII) packer v3: bijective base-124 digits (1..124) in a template literal.
// chars 1..127 minus CR \ ` ; digit = c-(c>13)-(c>92)-(c>96). Rejects any stream whose text holds "${".
// usage: node pk3.mjs <src.js> <out.ts> [legacyBuffer=1]
import { readFileSync, writeFileSync } from 'node:fs';
import { brotliCompressSync, constants as Z } from 'node:zlib';
const [src, out, legacy = '1'] = process.argv.slice(2);
let body = readFileSync(src, 'utf8');
if (!/^F=require\("fs"\)$/m.test(body)) body = 'F=require("fs")\n' + body;
const alpha = []; for (let c = 1; c < 128; c++) if (![13, 92, 96].includes(c)) alpha.push(c); // alpha[d-1] for digit d
const enc = (b) => {
  let n = BigInt('0x' + b.toString('hex')); const ds = [];
  while (n > 0n) { let d = n % 124n; if (d === 0n) d = 124n; ds.push(alpha[Number(d) - 1]); n = (n - d) / 124n; }
  return Buffer.from(ds.reverse());
};
const cands = [];
const P = Z;
for (const w of [10, 12, 14, 15, 16, 18, 20, 22, 24]) for (const m of [0, 1, 2]) for (const lb of [0, 16, 18, 20, 24]) for (const dl of [0, 1]) for (const np of [0, 1, 2, 3]) {
  const params = { [P.BROTLI_PARAM_QUALITY]: 11, [P.BROTLI_PARAM_LGWIN]: w, [P.BROTLI_PARAM_MODE]: m, [P.BROTLI_PARAM_DISABLE_LITERAL_CONTEXT_MODELING]: dl, [P.BROTLI_PARAM_NPOSTFIX]: np };
  if (lb) params[P.BROTLI_PARAM_LGBLOCK] = lb;
  let b; try { b = brotliCompressSync(Buffer.from(body), { params }); } catch { continue; }
  if (b[0] >= 16) cands.push(b);
}
cands.sort((a, b) => a.length - b.length);
let br = null, p = null;
for (const b of cands) { const q = enc(b); if (!q.includes('${')) { br = b; p = q; break; } }
const B = legacy === '1' ? 'Buffer(' : 'Buffer.from(';
const file = Buffer.concat([Buffer.from('eval(""+require("zlib").brotliDecompressSync(' + B + B + '`'), p, Buffer.from('`).reduce((n,c)=>n*124n+BigInt(c-(c>13)-(c>92)-(c>96)),0n).toString(16),"hex")))')]);
writeFileSync(out, file);
const s = file.toString('utf8');
const ok = s.isWellFormed() && Buffer.from(s).equals(file) && file.every((x) => x > 0 && x < 128);
console.log(`brotli ${br.length} (best of ${cands.length} streams) payload ${p.length} loader ${file.length - p.length} file ${file.length} ascii-utf8 ${ok}`);
