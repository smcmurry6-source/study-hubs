// The boards game's bundler (tools/build-boards.js): one script from a tree of small CommonJS modules. Each file keeps its
// own scope and runs once, in the order it's required, so Node's tests load the same files the page gets. Only relative
// require('./x.js') is allowed: nothing from outside src/boards/pocket/ ends up in the page.
'use strict';
const fs = require('node:fs'), path = require('node:path');

/* what a page needs of it: without the comments that have lines of their own sit in one, or end one (after four spaces or more), or the space each line starts with. About a sixth of the download */
const bare = text => text.replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*\n?/gm, '').replace(/^[ \t]*\/\/.*\n/gm, '').replace(/\/\*[^*\n]*\*\/ ?/g, '').replace(/ {4,}\/\/ .*$/gm, '').replace(/^[ \t]+/gm, '').replace(/\n{2,}/g, '\n');

/* has: a Set that is given the files the script holds. after: { name, has } of a script the page has already run: a file it holds isn't put in this one again, but taken from it; or a list of them. parts: a later script takes from this one. late: it's a function, run once everything it takes from has, so they can all be fetched at once. root: where the files' names start from, when the entry isn't at the top of the tree. instead: what goes in for a file, by its name, where a page gets another form of it (frames.cjs) */
function bundle(entry, name, { has = new Set(), after = null, parts = false, late = false, root = path.dirname(entry), instead = {} } = {}) {
  const ids = new Map(), out = [], open = [], before = [].concat(after || []);
  const key = f => path.relative(root, f).split(path.sep).join('/');
  (function add(file) {
    if (ids.has(file) || before.some(a => a.has.has(key(file)))) return;
    if (open.includes(file)) throw new Error(`${key(file)} requires itself, through ${open.map(key).join(' > ')}`);
    open.push(file);
    const src = (file.endsWith('.json') ? 'module.exports = ' : '') + (instead[key(file)] || fs.readFileSync(file, 'utf8')).replace(/\r\n/g, '\n').trim(), found = [];
    const code = src.replace(/\brequire\(\s*(['"])([^'"]+)\1\s*\)/g, (m, q, want) => {
      if (!/^\.\.?\//.test(want)) throw new Error(`${key(file)} requires ${want}: only files beside it can go in the page`);
      const f = path.resolve(path.dirname(file), want); if (!fs.existsSync(f)) throw new Error(`${key(file)} requires ${want}, which doesn't exist`);
      found.push(f); return `require("${key(f)}")`;
    });
    found.forEach(add); open.pop(); ids.set(file, true); has.add(key(file));
    out.push(`def(${JSON.stringify(key(file))}, function(module, require){\n${bare(code)}\n});`);
  })(entry);
  return `(function(){\n${late ? `window.${name} = function(){\n` : ''}var made = {};\nfunction require(k){ return made[k]${before.map(a => ` || window.${a.name}Parts(k)`).join('')}; }\nfunction def(k, f){ var m = { exports: {} }; f(m, require); made[k] = m.exports; }\n${out.join('\n')}\n${late ? 'return' : `window.${name} =`} require(${JSON.stringify(key(entry))});${late ? '\n};' : after && !parts ? '' : `\nwindow.${name}Parts = function(k){ return made[k]; };`}\n})();\n`;
}
// Strip horizontal padding at punctuation in the initial download. Use token
// boundaries so dialogue, regular expressions and template text stay intact.
const TIGHT = new Set([',', ':', '=', '{', '}', ';', '=>', '(', ')', '[', ']', '?', '&&', '||', '??', '===', '!==', '==', '!=', '<', '>', '<=', '>=', '*']);
function compact(source) {
  const acorn = require('../bundle/vendor/acorn.cjs');
  const tokens = [];
  let out = '', last = 0, prev = '';
  for (const t of acorn.tokenizer(source, { ecmaVersion: 'latest' })) {
    const gap = source.slice(last, t.start), word = source.slice(t.start, t.end);
    if (gap !== ' ' || !TIGHT.has(prev) && !TIGHT.has(word)) out += gap;
    tokens.push(word);
    out += word;
    last = t.end;
    prev = word;
  }
  out += source.slice(last);
  let i = 0;
  for (const t of acorn.tokenizer(out, { ecmaVersion: 'latest' })) {
    if (out.slice(t.start, t.end) !== tokens[i++]) throw new Error('Crown Harbor: compact changed token ' + i);
  }
  if (i !== tokens.length) throw new Error('Crown Harbor: compact dropped tokens');
  return out;
}
module.exports = { bundle, bare, compact };
