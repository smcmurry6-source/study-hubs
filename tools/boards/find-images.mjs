#!/usr/bin/env node
// Finds openly licensed figures in PubMed Central for the boards hub (QB-06; what may be used: src/boards/images/README.md).
//   node tools/boards/find-images.mjs search "taurodontism" [--caption "radiograph|panoramic"] [--max 40]
//        every figure whose caption matches, with its article's license as its own XML states it
//   node tools/boards/find-images.mjs get PMC12239431 Fig2 --out <folder>
//        the figure file, and the article's title, authors, year and license to copy into the record
// Only CC0, CC BY and CC BY-SA are listed. A hit is a lead: open the picture, read the caption for "reproduced from", and look for marks.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/', BUCKET = 'https://pmc-oa-opendata.s3.amazonaws.com/';
const FILTER = '("cc by license"[filter] OR "cc0 license"[filter] OR "cc by-sa license"[filter])';
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(url, tries = 6) {
  for (let i = 1; ; i++) {
    const res = await fetch(url, { signal: AbortSignal.timeout(60000) }).catch(e => ({ ok: false, status: e.message }));
    if (res.ok) return res;
    if (i === tries || res.status === 404) throw new Error(`${res.status} ${url.slice(0, 120)}`);
    await sleep(700 * i + Math.random() * 600);   // NCBI allows 3 requests a second
  }
}
export const text = xml => xml.replace(/<[^>]+>/g, ' ').replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

// { name, url } when the license is one we may use, else null. Read from the article's own <license>, never from a search result.
export function license(xml) {
  const block = (xml.match(/<permissions\b[\s\S]*?<\/permissions>/) || [''])[0];
  const m = /creativecommons\.org\/(?:licenses\/(by(?:-[a-z]+)*)\/(\d\.\d)|publicdomain\/zero\/(1\.0))/i.exec(block);
  if (!m) return null;
  if (m[3]) return { name: 'CC0 1.0', url: 'https://creativecommons.org/publicdomain/zero/1.0/' };
  const kind = m[1].toLowerCase();
  if (kind !== 'by' && kind !== 'by-sa') return null;
  return { name: `CC ${kind.toUpperCase()} ${m[2]}`, url: `https://creativecommons.org/licenses/${kind}/${m[2]}/` };
}

export function figures(xml) {
  return (xml.match(/<fig\b[\s\S]*?<\/fig>/g) || []).map((f, i) => ({
    id: (f.match(/<fig\b[^>]*\bid="([^"]+)"/) || [])[1] || 'fig' + (i + 1), label: text((f.match(/<label>([\s\S]*?)<\/label>/) || ['', ''])[1]),
    caption: text((f.match(/<caption\b[\s\S]*?<\/caption>/) || [''])[0]), files: [...f.matchAll(/<graphic\b[^>]*xlink:href="([^"]+)"/g)].map(m => m[1]),
  }));
}

export function article(xml) {
  const meta = (xml.match(/<article-meta>[\s\S]*?<\/article-meta>/) || [''])[0];
  const names = [...meta.matchAll(/<contrib\b[^>]*contrib-type="author"[\s\S]*?<\/contrib>/g)].map(m => text((m[0].match(/<surname>[\s\S]*?<\/surname>/) || [''])[0]) + ' ' +
    text((m[0].match(/<given-names\b[\s\S]*?<\/given-names>/) || [''])[0]).split(/[\s.-]+/).map(w => w[0] || '').join('')).map(s => s.trim()).filter(Boolean);
  return { pmcid: 'PMC' + ((xml.match(/pub-id-type="pmc(?:id|aid)?">(?:PMC)?(\d+)</) || [])[1] || '?'), title: text((meta.match(/<article-title\b[\s\S]*?<\/article-title>/) || [''])[0]),
    author: names.length > 3 ? names.slice(0, 3).join(', ') + ', et al.' : names.join(', '), date: (meta.match(/<pub-date\b[\s\S]*?<year>(\d{4})<\/year>/) || [])[1], license: license(xml) };
}

async function main(argv) {
  const opt = k => { const i = argv.indexOf('--' + k); return i < 0 ? null : argv.splice(i, 2)[1]; };
  const caption = opt('caption'), max = +(opt('max') || 40), out = opt('out'), [cmd, a, b] = argv;
  if (cmd === 'search' && a) {
    const q = `(${a}[Figure/Table Caption]) AND ${FILTER}`;
    const { esearchresult: r } = await (await get(`${EUTILS}esearch.fcgi?db=pmc&retmode=json&sort=relevance&retmax=${max}&term=${encodeURIComponent(q)}`)).json();
    console.log(`${r.count} articles, reading ${r.idlist.length}`);
    const batches = []; for (let i = 0; i < r.idlist.length; i += 10) batches.push(r.idlist.slice(i, i + 10));
    const re = new RegExp(caption || a.replace(/["()]/g, '').split(/\s+(?:AND|OR)\s+/).join('|'), 'i');
    const docs = (await Promise.all(batches.map(async (ids, i) => { await sleep(400 * i); return (await get(`${EUTILS}efetch.fcgi?db=pmc&rettype=xml&id=${ids.join(',')}`)).text(); })))
      .flatMap(x => x.match(/<article\b[\s\S]*?<\/article>/g) || []);
    for (const xml of docs) {
      const art = article(xml); if (!art.license) continue;
      for (const f of figures(xml)) if (re.test(f.caption) && f.files.length) console.log(`${art.pmcid} | ${f.id} | ${art.license.name} | ${f.caption.slice(0, 260)}`);
    }
  } else if (cmd === 'get' && /^PMC\d+$/.test(a || '') && b && out) {
    const xml = await (await get(`${EUTILS}efetch.fcgi?db=pmc&rettype=xml&id=${a.slice(3)}`)).text(), art = article(xml);
    if (!art.license) throw new Error(`${a}: no license we may use`);
    const f = figures(xml).find(x => x.id === b); if (!f) throw new Error(`${a} has no figure ${b}`);
    const keys = [...(await (await get(`${BUCKET}?list-type=2&prefix=${a}.`)).text()).matchAll(/<Key>([^<]+)<\/Key>/g)].map(m => m[1]);
    fs.mkdirSync(out, { recursive: true });
    for (const name of f.files) {
      const key = keys.filter(k => path.basename(k).replace(/\.\w+$/, '') === name.replace(/\.(jpe?g|png|gif|tiff?|webp)$/i, '') && /\.(jpe?g|png|gif|webp)$/i.test(k)).pop();
      if (!key) { console.log(`${name}: not in the bucket`); continue; }
      const to = path.join(out, `${a}-${b}${f.files.length > 1 ? '-' + (f.files.indexOf(name) + 1) : ''}${path.extname(key)}`);
      fs.writeFileSync(to, Buffer.from(await (await get(BUCKET + key.split('/').map(encodeURIComponent).join('/'))).arrayBuffer()));
      console.log(to);
    }
    console.log(JSON.stringify({ ...art, source: `https://pmc.ncbi.nlm.nih.gov/articles/${a}/`, figure: `${f.label}: ${f.caption}` }, null, 1));
  } else { console.error('usage: find-images.mjs search "<terms>" [--caption <regex>] [--max 40] | get PMC123 <figure id> --out <folder>'); process.exitCode = 1; }
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) await main(process.argv.slice(2));
