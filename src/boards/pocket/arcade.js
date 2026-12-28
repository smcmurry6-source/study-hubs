/* The hub's side of Crown Harbor: the arcade opens this, and it fetches the game the first time it's played. */
window.SH_ARCADE = function(engine){
  var FILES = @files, active = null, ready = null;
  function url(f){ return 'game/' + f + '?v=' + FILES[f]; }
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
  function startGame(){
    stopAll();
    var a = active = { root: document.getElementById('panel-arcade'), game: null };
    a.root.classList.add('dp-stage');
    a.root.innerHTML = '<div style="display:grid;place-content:center;height:100%;color:#ffc861;text-align:center" role="status">Lighting the lanterns…</div>';
    Promise.all([css(), engine.loadScript(url('pocket.js'))]).then(function(){
      if (active === a) a.game = window.BoardsPocket(a.root, engine, url);
    }).catch(function(e){
      if (window.console) console.error(e);
      if (active === a) a.root.innerHTML = '<div style="display:grid;place-content:center;gap:16px;height:100%;padding:20px;color:#fff1d6;text-align:center"><p>Couldn’t open the game. Check your connection and try again.</p><button class="btn" type="button" data-back>Back to the arcade</button></div>';
    });
  }
  return { arcade: { startGame: startGame, stopAll: stopAll, current: function(){ return active ? 'deep-pocket/' + (active.game ? active.game.phase : 'load') : null; }, game: function(){ return active && active.game; } } };
};
