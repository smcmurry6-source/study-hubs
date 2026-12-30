// The 32 repaired drafts of QB-03 in one list, so one audit batch can mix units:
// check-items.mjs --unit <any> --items docs/boards/verify/qb-03-items.cjs --ids <ids> --passes 1 --out <dir>
const IDS = {
  anes: [149, 158, 159, 168], endo: [179], medcx: [214, 228], micro: [187], oms: [162, 164, 166, 167, 176, 181],
  opath: [189, 205, 208], oper: [193, 196, 206], ortho: [159, 160, 164], physio: [139, 145], prof: [216],
  pros: [191, 197, 210], pubh: [198], rad: [167, 172],
};
const items = Object.entries(IDS).flatMap(([u, ns]) => {
  const all = require(`../../../src/boards/units/${u}/items.js`).items;
  return ns.map(n => all.find(q => q.id === `b-${u}-0${n}`));
}).filter(Boolean);
module.exports = { items, cases: [] };
