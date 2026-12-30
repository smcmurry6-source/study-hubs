// Every unit's questions and cases in one list, so one QB-07 check can mix units (rad and endo):
// check-items.mjs --unit rad --items docs/boards/verify/qb-07-items.cjs --ids <ids> --passes 1 --batch 14 --out <dir>
module.exports = require('./qb-05-items.cjs');
