/* The game's calls to the server (migration_v111), through the client the hub already has. Nothing here ever throws. */
'use strict';
/* dev mode (dev.js): nobody is asking, so nothing is asked and nothing is sent */
let off = false;
module.exports = {
  dev(on) { off = on; },
  who() { if (off) return ''; try { return localStorage.getItem('sh_visitor_id') || ''; } catch (e) { return ''; } },
  busy: () => !!(window.shDb && window.shDb.busy()),
  ask: (fn, args) => !off && window.shGame && (args.p_visitor || fn === 'get_game_clinic' && args.p_key) ? window.shGame.ask(fn, args) : Promise.resolve(null),
  /* one that goes even as the page closes */
  beacon(fn, args) {
    const c = window.shSupabase; if (!c || !c.supabaseUrl || window.shAutomated || !args.p_visitor) return; const body = JSON.stringify(args);
    try { fetch(c.supabaseUrl + '/rest/v1/rpc/' + fn, { method: 'POST', keepalive: body.length < 60000, headers: { apikey: c.supabaseKey, Authorization: 'Bearer ' + c.supabaseKey, 'Content-Type': 'application/json' }, body }).catch(() => {}); } catch (e) { /* the next page sends it */ }
  },
};
