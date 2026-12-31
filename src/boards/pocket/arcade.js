/* The hub's side of Crown Harbor: the arcade opens this, and it fetches the game the first time it's played. */
window.SH_ARCADE = function(engine){
  var FILES = @files, active = null, ready = null;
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
  function css(){
    return ready || (ready = new Promise(function(ok, no){
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = url('pocket.css');
      l.onload = ok; l.onerror = function(){ ready = null; l.remove(); no(new Error('pocket.css')); };
      document.head.appendChild(l);
    }));
  }
  function stopAll(){
    if (!active) return;
    var a = active; active = null;
    if (a.game) a.game.close();
    a.root.classList.remove('dp-stage'); a.root.innerHTML = '';
    requestAnimationFrame(function(){ var b = document.querySelector('[data-game="deep-pocket"]'); if (!active && b) b.focus({ preventScroll: true }); });
  }
  // What opens first, on its way while the hub's own opening plays (hubs/boards/card.js)
  function warm(){
    ['load.js', 'pocket.js', 'pocket.css', 'load.webp'].forEach(function(f){
      if (document.querySelector('link[data-dp="' + f + '"]')) return;
      var l = document.createElement('link'); l.rel = 'preload'; l.as = /js$/.test(f) ? 'script' : /css$/.test(f) ? 'style' : 'image'; l.href = url(f); l.setAttribute('data-dp', f); document.head.appendChild(l);
    });
  }
  // after: a promise the game itself waits for, so starting it doesn't make what's still moving stutter
  function startGame(id, after){
    stopAll();
    var a = active = { root: document.getElementById('panel-arcade'), game: null };
    a.root.classList.add('dp-stage');
    a.root.innerHTML = '<div style="position:absolute;inset:0;z-index:20;display:grid;place-content:center;background:#0a0720;color:#ffc861;text-align:center" role="status">Lighting the lanterns…</div>';
    // The loading screen (src/boards/pocket/load.js) takes that over as soon as it's here. Without it the words stay up until the game is ready.
    var plain = a.root.firstChild, step = 'start', loader = null;
    url.loader = {
      step: function(k){ step = k; if (loader) loader.step(k); },
      arrive: function(to){ if (loader) return loader.arrive(to); plain.remove(); },
      drop: function(){ if (loader) loader.drop(); plain.remove(); }
    };
    engine.loadScript(url('load.js')).then(function(){ if (active === a && plain.isConnected) { loader = window.BoardsPocketLoad(plain, url); loader.step(step); } }).catch(function(){});
    var styled = css().then(function(){ if (step === 'start') url.loader.step('css'); });
    Promise.all([styled, Promise.resolve(after).then(function(){ return engine.loadScript(url('pocket.js')); })]).then(function(){
      if (active === a) a.game = window.BoardsPocket(a.root, engine, url);
    }).catch(function(e){
      if (window.console) console.error(e);
      if (active === a) a.root.innerHTML = '<div style="display:grid;place-content:center;gap:16px;height:100%;padding:20px;color:#fff1d6;text-align:center"><p>Couldn’t open the game. Check your connection and try again.</p><button class="btn" type="button" data-back>Back to Crown Harbor</button></div>';
    });
  }
  return { arcade: { warm: warm, startGame: startGame, stopAll: stopAll, current: function(){ return active ? 'deep-pocket/' + (active.game ? active.game.phase : 'load') : null; }, game: function(){ return active && active.game; } } };
};
