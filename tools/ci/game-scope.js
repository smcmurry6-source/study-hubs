#!/usr/bin/env node
// Does this pull request need Crown Harbor played all the way through? (Sam, 2026-12-30: the question bank's batches were
// waiting about 15 minutes each on it.) No when it goes into claude/boards-hub and changes only questions and what they're
// built from: then the smoke job runs just the game's long-question fit check (game-play.js --only longest). Anything else,
// a pull request into main included, plays all of it. The game's rules, save and bank tests run either way, in "fast".
//   CI: BASE_REF=<the PR's base> node tools/ci/game-scope.js     (writes full=yes|no to GITHUB_OUTPUT)
//   local: node tools/ci/game-scope.js --files <file>...
'use strict';
const { execFileSync } = require('child_process');
const fs = require('fs'), path = require('path');
const QUESTIONS = [
  /^(docs|vault)\//, /\.md$/,
  /^src\/boards\/(units|facts|images)\//, /^src\/boards\/(topics|image-inventory)\.json$/,
  /^hubs\/boards\/content\/(core|facts|questions|notes|study)\.json$/, /^hubs\/boards\/content\/figures\.js$/, /^hubs\/boards\/img\//,
  /^tools\/question-ids\/boards\.txt$/,
];
let files, base = process.env.BASE_REF;
if (process.argv[2] === '--files') { files = process.argv.slice(3); base = 'claude/boards-hub'; }
else {
  try { files = execFileSync('git', ['diff', '--name-only', '--no-renames', 'HEAD^1', 'HEAD'], { cwd: path.resolve(__dirname, '../..'), encoding: 'utf8' }).split('\n').filter(Boolean); }
  catch (e) { files = []; }      // can't tell: play everything
}
const other = files.filter(f => !QUESTIONS.some(r => r.test(f)));
const full = base !== 'claude/boards-hub' || !files.length || other.length > 0;
if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, `full=${full ? 'yes' : 'no'}\n`);
console.log(full ? `Crown Harbor is played all the way through${other.length ? ` (${other.slice(0, 3).join(', ')})` : ''}.` : `Only questions changed (${files.length} files): just the long-question fit check.`);
