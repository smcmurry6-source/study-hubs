/* Only in Crown Harbor's own artifact (play-link.mjs puts it there; the site never loads it): the page is the game and nothing else.
   The hub's engine still runs, unseen, because the game's questions are its cards and its memory (widget/hub.js, hubs/boards/content).
   It draws one view ("home", which the engine starts with), which opens the game on its start screen; leaving the game comes back to that start screen. */
window.SH_HUB_EXT = function(HX){
  'use strict';
  /* a missed question's "read this in the notes", and any other link into the hub, has nowhere to go here */
  Object.defineProperty(window, 'shNoteJump', { get: function(){}, set: function(){} });
  document.addEventListener('click', function(e){ var a = e.target.closest && e.target.closest('a[href^="#"]'); if (a) e.preventDefault(); }, true);
  var stage = null;
  function start(){
    HX.needArcade().then(function(){ HX.ARC.arcade.startGame('deep-pocket'); }).catch(function(e){
      if (window.console) console.error(e);
      stage.innerHTML = '<div class="only-wait"><p>Couldn’t open the game. Check your connection and try again.</p><button type="button" data-back>Try again</button></div>';
    });
  }
  function play(el){
    if (stage) return;
    el.innerHTML = '<div id="panel-arcade" class="arcade-stage dp-stage"><div class="only-wait" role="status">Lighting the lanterns…</div></div>'; stage = el.firstChild;
    stage.addEventListener('click', function(e){
      if (!e.target.closest('[data-back]')) return; e.stopPropagation(); e.preventDefault();
      var A = HX.ARC && HX.ARC.arcade; if (A && A.current() === 'deep-pocket/opening' && !e.target.closest('dialog')) return;      /* the start screen already */
      if (A) A.stopAll(); start();
    }, true);
    start();
  }
  return { tabs: [['home', 'Crown Harbor']], pages: { home: play }, alias: function(p){ return p.join('/') === 'home' ? '' : 'home'; }, section: function(){ return 'arcade/deep-pocket'; } };
};
/* until 2027-01-02 this page could put a story jump over the real practice, which was kept aside: it comes back */
try { (function(L, K){ var own = L.getItem(K + ':own'); if (own !== null) { if (own) L.setItem(K, own); else L.removeItem(K); L.removeItem(K + ':own'); } L.removeItem('dps-go'); L.removeItem('dps-go-at'); })(localStorage, 'boards-pocket-v1'); } catch (e) {}
