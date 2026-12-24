// The boards game's bundler (tools/build-boards.js): one script from a tree of small CommonJS modules. Each file keeps its
// own scope and runs once, in the order it's required, so Node's tests load the same files the page gets. Only relative
// require('./x.js') is allowed: nothing from outside src/boards/pocket/ ends up in the page.
'use strict';
const fs = require('node:fs'), path = require('node:path');

/* what a page needs of it: without the comments that have lines of their own. About a seventh of the download */
const bare = text => text.replace(/^[ \t]*\/\*[\s\S]*?\*\/[ \t]*\n?/gm, '').replace(/^[ \t]*\/\/.*\n/gm, '').replace(/\n{2,}/g, '\n');

function bundle(entry, name) {
  const root = path.dirname(entry), ids = new Map(), out = [], open = [];
  const key = f => path.relative(root, f).split(path.sep).join('/');
  (function add(file) {
    if (ids.has(file)) return;
    if (open.includes(file)) throw new Error(`${key(file)} requires itself, through ${open.map(key).join(' > ')}`);
    open.push(file);
    const src = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').trim(), found = [];
    const code = src.replace(/\brequire\(\s*(['"])([^'"]+)\1\s*\)/g, (m, q, want) => {
      if (!/^\.\.?\//.test(want)) throw new Error(`${key(file)} requires ${want}: only files beside it can go in the page`);
      const f = path.resolve(path.dirname(file), want); if (!fs.existsSync(f)) throw new Error(`${key(file)} requires ${want}, which doesn't exist`);
      found.push(f); return `require("${key(f)}")`;
    });
    found.forEach(add); open.pop(); ids.set(file, true);
    out.push(`/* ---- ${key(file)} ---- */\ndef(${JSON.stringify(key(file))}, function(module, require){\n${bare(code)}\n});`);
  })(entry);
  return `(function(){\nvar made = {};\nfunction require(k){ return made[k]; }\nfunction def(k, f){ var m = { exports: {} }; f(m, require); made[k] = m.exports; }\n${out.join('\n')}\nwindow.${name} = require(${JSON.stringify(key(entry))});\n})();\n`;
}
module.exports = { bundle, bare };
