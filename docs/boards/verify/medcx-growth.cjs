// Input for check-items.mjs --unit medcx --items docs/boards/verify/medcx-growth.cjs.
// Single-file lint needs each case in this file. The two unchanged cross-unit
// questions belong to c-perio-0010 and are checked by the full build instead.
const { items, cases } = require('../../../src/boards/units/medcx/items.js');
module.exports = { items: items.filter(q => q.case !== 'c-perio-0010'), cases };
