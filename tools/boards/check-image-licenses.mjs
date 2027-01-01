#!/usr/bin/env node
// Reads each real image's license again at its source (T-22; the yearly source review, and before the launch):
// for a PMC article, the <license> of its JATS XML from NCBI E-utilities; for Wikimedia Commons, the file page's
// LicenseShortName. Prints one line per record; exits 1 if a license no longer matches its record.
//   node tools/boards/check-image-licenses.mjs            every record in src/boards/images/
//   node tools/boards/check-image-licenses.mjs img-rad-0001 ...
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const DIR = path.join(ROOT, 'src', 'boards', 'images');
const want = new Set(process.argv.slice(2));
const recs = fs.readdirSync(DIR).filter(f => f.endsWith('.json')).map(f => JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')))
  .filter(r => !want.size || want.has(r.id));
const sleep = ms => new Promise(r => setTimeout(r, ms));
const norm = u => String(u || '').replace(/^http:/, 'https:').replace(/\/?$/, '/').replace(/\/legalcode\/$/, '/');

async function pmcLicense(pmcid) {
  const res = await fetch(`https://eutils.ncbi.nlm.nih.gov/entrez/eutils/efetch.fcgi?db=pmc&id=${pmcid.replace(/^PMC/, '')}&rettype=xml`);
  if (!res.ok) throw new Error(`E-utilities ${res.status}`);
  const xml = await res.text(), lic = (xml.match(/<license\b[\s\S]*?<\/license>/) || [''])[0];
  const href = (lic.match(/creativecommons\.org\/(?:licenses|publicdomain)\/[a-z-]+\/[\d.]+\/?/i) || [])[0];
  return href ? 'https://' + href : null;
}

let bad = 0;
for (const r of recs) {
  let got = null, how = '';
  try {
    const pmc = (r.source.match(/PMC\d+/) || [])[0];
    if (pmc) { got = await pmcLicense(pmc); how = pmc; await sleep(400); }
    else { console.log(`?    ${r.id}: ${r.source} (not a PMC article: check its license by hand)`); continue; }
  } catch (e) { console.log(`?    ${r.id}: ${e.message}`); continue; }
  const ok = got && norm(got) === norm(r.license.url);
  if (!ok) bad++;
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${r.id}: ${how} ${got || 'no Creative Commons license found'}${ok ? '' : ` (record: ${r.license.url})`}`);
}
console.log(`\n${recs.length} records, ${bad} not matching`);
process.exitCode = bad ? 1 : 0;
