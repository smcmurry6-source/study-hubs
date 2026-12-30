// Every question QB-03 publishes or rewrote: the 31 repaired drafts that were kept (b-anes-0149 was dropped), the 39 that waited for room, and the six
// published anesthesia questions its checks changed. For one audit or check batch that mixes units:
// check-items.mjs --unit <any> --items docs/boards/verify/qb-03-all.cjs --ids <ids> --passes 1 --out <dir>
const IDS = {
  anes: [111, 112, 137, 138, 147, 158, 159, 168], endo: [179], medcx: [214, 228], micro: [187], oms: [162, 164, 166, 167, 176, 181],
  opath: [189, 205, 208], oper: [193, 196, 206],
  ortho: [150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179],
  perio: [187, 188, 189, 190, 191, 192, 193, 194, 195, 196, 197, 198, 199], physio: [139, 145], prof: [216],
  pros: [191, 197, 210], pubh: [198], rad: [167, 172],
};
const unit = u => require(`../../../src/boards/units/${u}/items.js`);
const items = Object.entries(IDS).flatMap(([u, ns]) => ns.map(n => unit(u).items.find(q => q.id === `b-${u}-0${n}`))).filter(Boolean);
module.exports = { items, cases: unit('anes').cases.filter(c => c.id === 'c-anes-0003') };
