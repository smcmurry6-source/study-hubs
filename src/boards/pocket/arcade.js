/* The hub's side of Crown Harbor: the arcade opens this, and it fetches the game the first time it's played. */
(function(){
  var FILES = @files, dock = null, boat = null;
  function url(f){ return 'game/' + f + '?v=' + FILES[f]; }
  // Only the published site uses the asset host. A missing sheet falls back to this build.
  var sheets = @sheets;
  url.sheet = function(i, f){
    var local = url(f);
    if (location.hostname !== 'smcmurry6-source.github.io' || !sheets[f]) { i.src = local; return; }
    var fail = i.onerror;
    i.crossOrigin = 'anonymous';
    i.onerror = function(){ i.onerror = fail; i.src = local; };
    i.src = 'https://smcmurry6-source.github.io/study-hubs-audio/hubs/boards/game/' + sheets[f];
  };
  function ahead(f){ if (document.querySelector('link[data-dp="' + f + '"]')) return; var l = document.createElement('link'); l.rel = 'preload'; l.as = /js$/.test(f) ? 'script' : 'style'; l.href = url(f); l.setAttribute('data-dp', f); document.head.appendChild(l); }
window.SH_ARCADE = function(engine){
  var active = null, ready = null;
  function css(){
    return ready || (ready = new Promise(function(ok, no){
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = url('pocket.css');
      l.onload = ok; l.onerror = function(){ ready = null; l.remove(); no(new Error('pocket.css')); };
      document.head.appendChild(l);
    }));
  }
  /* The workshop (src/boards/pocket/dev.js): Settings opens it with a code. A practice of its own that counts nowhere, until the game is left; then the page starts afresh, so nothing it held back goes out later */
  var shop = false;
  url.workshop = function(){ shop = true; startGame(); };
  function stopAll(again){
    if (again !== startGame) shop = false;
    if (!active) return;
    var a = active; active = null;
    if (a.game) a.game.close();
    if (url.dev) { url.dev.close(); url.dev = null; if (again !== startGame) { location.reload(); return; } }
    a.root.classList.remove('dp-stage'); a.root.innerHTML = '';
    requestAnimationFrame(function(){ var b = document.querySelector('[data-game="deep-pocket"]'); if (!active && b) b.focus({ preventScroll: true }); });
  }
  function startGame(){
    stopAll(startGame);
    var a = active = { root: document.getElementById('panel-arcade'), game: null };
    a.root.classList.add('dp-stage');
    // The ferry that Timmy boarded on the hub's page (below) is the loading screen already: it moves in here and sails on
    var came = boat; boat = null; if (came) { a.root.innerHTML = ''; a.root.appendChild(came.el); } else
    a.root.innerHTML = '<div style="position:absolute;inset:0;z-index:20;display:grid;place-content:center;background:#0a0720;color:#ffc861;text-align:center" role="status">Lighting the lanterns…</div>';
    // The loading screen (src/boards/pocket/load.js) takes that over as soon as it's here. Without it the words stay up until the game is ready.
    var plain = a.root.firstChild, step = 'start', loader = came && came.loader;
    url.loader = {
      step: function(k){ step = k; if (loader) loader.step(k); },
      arrive: function(to){ if (loader) return loader.arrive(to); plain.remove(); },
      drop: function(){ if (loader) loader.drop(); plain.remove(); }
    };
    if (came) loader.aboard(); else engine.loadScript(url('load.js')).then(function(){ if (active === a && plain.isConnected) { loader = window.BoardsPocketLoad(plain, url); loader.step(step); } }).catch(function(){});
    var styled = css().then(function(){ if (step === 'start') url.loader.step('css'); });
    Promise.all([styled, engine.loadScript(url('pocket.js'))].concat(shop ? engine.loadScript(url('dev.js')) : [])).then(function(){
      if (active !== a) return;
      if (!shop) { a.game = window.BoardsPocket(a.root, engine, url); return; }
      var dev = url.dev = window.BoardsPocketDev({ again: startGame, leave: stopAll });
      a.game = window.BoardsPocket(a.root, dev.engine(engine), url); dev.join(a.game, a.root);
    }).catch(function(e){
      if (window.console) console.error(e);
      if (active === a) a.root.innerHTML = '<div style="display:grid;place-content:center;gap:16px;height:100%;padding:20px;color:#fff1d6;text-align:center"><p>Couldn’t open the game. Check your connection and try again.</p><button class="btn" type="button" data-back>Back to Crown Harbor</button></div>';
    });
  }
  return { arcade: { startGame: startGame, stopAll: stopAll, current: function(){ return active ? 'deep-pocket/' + (active.game ? active.game.phase : 'load') : null; }, game: function(){ return active && active.game; } } };
};
/* The opening: the ferry comes in over the hub's page and Timmy jumps aboard (load.js draws it). ready() fetches and draws what it needs, about 40 KB, once a page with a Play button is quiet.
   board(at, over) starts it from where Timmy stands on the page and answers how to end it: { over: go straight to the game, drop: call it off }, or nothing when it isn't ready. over() is called once, when night has fallen: open the game then, and it goes on from there. */
window.SH_ARCADE.ferry = {
  ready: function(loadScript){ return dock || (dock = loadScript(url('load.js')).then(function(){ return window.BoardsPocketLoad.dock(url); }).then(function(d){ return dock = d; }).catch(function(){ dock = null; })); },
  board: function(at, over){
    var d = dock, el, timer, done = false; if (!d || !d.view || boat) return null; dock = null; ahead('pocket.css'); ahead('pocket.js');
    el = document.createElement('div'); el.setAttribute('data-overlay', 'ferry'); document.body.appendChild(el); d.at = at; boat = { el: el, loader: window.BoardsPocketLoad(el, url, { board: d }) };
    function now(){ if (done) return; done = true; clearTimeout(timer); over(); }
    timer = setTimeout(now, window.BoardsPocketLoad.OFF * 1000);
    return { over: now, drop: function(){ done = true; clearTimeout(timer); if (boat && boat.el === el) { boat.loader.drop(); boat = null; } } };
  }
};
})();
