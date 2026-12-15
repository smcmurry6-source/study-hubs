window.SH_ARCADE = function(engine){
  let active;
  function stopAll(){
    if (!active) return;
    const {root,keys,trigger,fullscreen} = active;
    active.stopped = true;
    document.removeEventListener('keydown',keys);
    root.classList.remove('ch-live');
    delete root.dataset.scene;
    if (fullscreen && document.fullscreenElement===document.documentElement) document.exitFullscreen().catch(()=>{});
    if (window.BoardsGameSfx && window.BoardsGameSfx.enabled) window.BoardsGameSfx.enable(false);
    active = null;
    requestAnimationFrame(()=>{
      if(!active && trigger && trigger.isConnected) trigger.focus({preventScroll:true});
    });
  }
  function startGame(){
    stopAll();
    const root = document.getElementById('panel-arcade');
    const trigger = document.querySelector('[data-game="chairside"]');
    const session = active = {root,trigger,stopped:false};
    root.classList.add('ch-live');
    root.innerHTML = '<div class="ch-opening" role="status">Opening the clinic…</div>';
    session.keys = e=>{
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || !root.contains(e.target)) return;
      if(e.key==='Escape'){
        const drawer = root.querySelector('dialog[open]');
        if(drawer) return;
        e.preventDefault();
        root.querySelector('[data-desk],[data-back]')?.click();
      }
      if(e.key==='Tab' && !root.querySelector('dialog[open]')){
        const items=[...root.querySelectorAll('button:enabled,summary,select,a[href],[tabindex="0"]')].filter(b=>b.getClientRects().length);
        const first=items[0],last=items.at(-1);
        if((e.shiftKey && (e.target===first || e.target.matches('.chairside'))) || (!e.shiftKey && e.target===last)){
          e.preventDefault();
          (e.shiftKey?last:first)?.focus();
        }
      }
    };
    document.addEventListener('keydown',session.keys);
    engine.loadScript('game/chairside.js?v=@hash').then(() => {
      if (!session.stopped) window.Chairside(root, engine, session);
    }).catch(() => {
      if (!session.stopped) root.innerHTML = '<div class="ch-opening"><p>Couldn’t open the clinic. Check your connection and try again.</p><button class="btn" data-back>Back to Arcade</button></div>';
    });
  }
  return { arcade: { startGame, stopAll, current: () => active ? 'chairside/' + (active.area || 'home') : null } };
};
