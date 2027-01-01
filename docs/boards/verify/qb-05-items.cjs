// Every unit's questions and cases in one list, so one QB-05 check or audit batch can mix units:
// check-items.mjs --unit <any> --items docs/boards/verify/qb-05-items.cjs --ids <ids> --passes 1 --out <dir>
const fs = require('fs'), path = require('path');
const root = path.join(__dirname, '../../../src/boards/units');
const all = fs.readdirSync(root).map(u => path.join(root, u, 'items.js')).filter(p => fs.existsSync(p)).map(p => require(p));
module.exports = { items: all.flatMap(m => m.items), cases: all.flatMap(m => m.cases || []) };
