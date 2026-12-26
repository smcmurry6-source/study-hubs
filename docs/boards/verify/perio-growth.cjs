// Single-file checker input. Case 0010 includes two questions owned by medcx.
const { items, cases } = require('../../../src/boards/units/perio/items');
const shared = cases.find(c => c.id === 'c-perio-0010');
const medcx = require('../../../src/boards/units/medcx/items');
module.exports = { items: items.concat(medcx.items.filter(q => shared.items.includes(q.id))), cases };
