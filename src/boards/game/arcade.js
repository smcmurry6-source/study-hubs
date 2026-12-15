window.SH_ARCADE = function(engine){
  let active;
  function stopAll(){
    if (active) active.stopped = true;
    if (window.BoardsGameSfx && window.BoardsGameSfx.enabled) window.BoardsGameSfx.enable(false);
    active = null;
  }
  function startGame(){
    stopAll();
    const root = document.getElementById('panel-arcade');
    const session = active = { stopped: false };
    root.innerHTML = '<p role="status">Opening the clinic…</p>';
    engine.loadScript('game/chairside.js?v=@hash').then(() => {
      if (!session.stopped) window.Chairside(root, engine, session);
    }).catch(() => {
      if (!session.stopped) root.innerHTML = '<p>Couldn’t open the clinic. Check your connection and try again.</p><button class="btn" data-back>Back to Arcade</button>';
    });
  }
  return { arcade: { startGame, stopAll, current: () => active ? 'chairside/' + (active.area || 'home') : null } };
};
