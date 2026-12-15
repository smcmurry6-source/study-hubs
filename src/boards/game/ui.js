window.Chairside = function(root, engine, session){
  const bank = new Map(engine.questions.map(q => [q.id, q]));
  const cases = new Map((engine.cases || []).map(c => [c.id, c]));
  const singles = engine.questions.filter(q => !q.case);
  const available = [...cases.values()].filter(c => c.items.length && c.items.every(id => bank.has(id)));
  const {transition} = window.BoardsGameCore.fsm;
  const {rng} = window.BoardsGameCore.rng;
  const esc = engine.esc, key = 'boards-chairside-v1';
  const find = selector => root.querySelector(selector);
  const stopped = () => session.stopped || !root.isConnected;
  const title = {daily:"Today's shift", quick:'Quick visit', booked:'Booked patient'};
  const confidence = {sure:'Sure', unsure:'Unsure', guess:'Guess'};
  let run, daily = [], drill, canSave = true;
  // A stale tab must not record a second lock or overwrite a newer shift.
  let saved;
  function changed(){
    try { return canSave && localStorage.getItem(key) !== saved; }
    catch { return false; }
  }
  function load(){
    try {
      saved = localStorage.getItem(key);
      const r = JSON.parse(saved);
      if (r && r.day === engine.day(0) && ['ITEM','FEEDBACK','ROUNDS'].includes(r.state) &&
          r.visits[r.at] && r.visits.every(v => v.ids.every(id => bank.has(id))) &&
          r.rows.every(a => bank.has(a.id) && bank.get(a.id).choices[a.pick] != null)) return r;
      localStorage.removeItem(key);
      saved = null;
    } catch { canSave = false; }
    return null;
  }
  function save(){
    try {
      saved = run && JSON.stringify(run);
      if (run) localStorage.setItem(key, saved);
      else localStorage.removeItem(key);
    } catch { canSave = false; }
  }
  function step(event, ctx){ run.state = transition(run.state, event, ctx).state; }
  function show(html){
    root.innerHTML = '<section class="chairside" aria-label="Chairside" tabindex="-1">' + html + '</section>';
    find('.chairside').focus({preventScroll:true});
    root.scrollIntoView({block:'start'});
  }
  const help = `<details class="ch-help"><summary>How to play</summary>
    <p>Pick an answer, then lock it in. Choose Sure when you’re confident, Unsure when you can rule some choices out, and Guess when you can’t.</p>
    <p>Sure earns 3 Care or costs 3. Unsure earns 1 or costs ½. Guess is worth zero either way. Every two Sure wins brighten the light and raise both Sure stakes by 50% of the base, up to triple. A Sure miss resets them.</p>
    <p>Take time to read. Skimming earns no positive Care. Every answer counts toward your study record. A miss comes back for review. Booked patients get feedback together in Rounds.</p></details>`;
  function strip(label, last){
    return `<div class="ch-bar"><button type="button" ${last ? 'data-back' : 'data-desk'}>‹ ${last ? 'Arcade' : 'Clinic'}</button>
      <span>${label}</span>${help}</div>`;
  }
  function desk(){
    engine.whenWidget('shDrill', d => {
      if (stopped()) return;
      drill = d;
      if (d) d.set(ready);
      else ready(null);
    });
    function ready(set){
      if (stopped()) return;
      daily = schedule(set, bank);
      run = canSave ? load() : run;
      if (run && run.mode === 'daily' && set) {
        // A student can move to the drill partway through a shift.
        const pending = new Set(daily.map(v => v.ids[0]));
        const keep = run.at + Number(run.state === 'FEEDBACK');
        run.visits = run.visits.filter((v,i) => i < keep || pending.has(v.ids[0]));
        if (!run.visits[run.at]) run = null;
        save();
      }
      const button = (mode, count, text, path) => `<button type="button" class="ch-option" data-mode-id="${mode}" ${count ? 'data-start' : 'disabled'}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>
        <span><b>${title[mode]}</b><small>${text}</small></span><span aria-hidden="true">›</span></button>`;
      const intro = run ? `<div class="ch-resume"><b>${title[run.mode]}</b><p>${run.rows.length} answered · Saved for today</p>
        <button class="ch-main" data-resume>Resume visit →</button><button data-end>End shift</button></div>` :
        `<div class="ch-options">
        ${button('daily',daily.length,daily.length ? daily.length + ' left in your daily drill' : !drill ? 'Drill unavailable' : set ? 'Daily drill complete' : 'Nothing due today','M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5')}
        ${button('quick',singles.length,'One walk-in · Instant feedback','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z')}
        ${button('booked',available.length,'One case · Review in Rounds','M9 5H6a2 2 0 0 0-2 2v13h16V7a2 2 0 0 0-2-2h-3M9 3h6v4H9ZM8 12h8m-8 4h5')}
        </div>`;
      show(strip('Evening clinic',true) + `<header class="ch-hero">${skyline()}<div><small>INBDE &nbsp; / &nbsp; Clinical practice</small>
        <h2>Chairside</h2><p>See a patient. Make your call. <br>Learn from each decision.</p></div></header>` + intro);
      for (const b of root.querySelectorAll('[data-mode-id]')) b.onclick = () => start(b.dataset.modeId);
      if (run) {
        find('[data-resume]').onclick = render;
        find('[data-end]').onclick = e => {
          if (changed()) return desk();
          if (!e.target.dataset.confirm) {
            e.target.dataset.confirm = '1';
            e.target.textContent = 'Discard shift? Answers stay saved.';
          } else { run = null; save(); desk(); }
        };
      }
    }
  }
  function start(mode){
    if (changed()) return desk();
    const seed = Date.now() + '-' + (engine.state.arcade.plays.chairside || 0), random = rng(seed);
    let visits = daily;
    if (mode === 'booked') visits = [{kind:'Booked', ids:random.pick(available).items}];
    if (mode === 'quick') visits = [{kind:'Walk-in', ids:[random.pick(singles).id]}];
    run = {state:'HOME', day:engine.day(0), seed, mode, visits, at:0, rows:[], flow:0};
    for (const event of ['START','READY','PICK','OPEN_ITEM']) step(event);
    save();
    render();
  }
  function render(){
    if (stopped()) return;
    if (run.day !== engine.day(0)) { run = null; save(); desk(); return; }
    const {mode, visits, at, rows, state} = run, visit = visits[at];
    const review = state !== 'ITEM', booked = mode === 'booked';

    const id = visit.ids[booked && !review ? rows.length : 0];
    const q = bank.get(id), c = cases.get(q.case);
    const portrait = run.seed + '-' + at;
    const name = rng(portrait).pick(['Alex','Casey','Drew','Jordan','Taylor','Sam','Robin','Avery','Morgan','Jamie','Blair','Lee']);
    const tag = booked ? 'Booked patient' : visit.kind + (c ? ' · Follow-up' : '');
    const count = booked ? visit.ids.length : visits.length;
    const index = booked ? Math.min(rows.length + 1,count) : at + 1;
    const visible = booked && !review ? [] : rows;
    const result = tally(visible);
    const chart = !booked ? '' : `<details class="cs-box" ${rows.length && !review ? '' : 'open'}><summary><b>Patient box</b> · ${esc(c.box[0][1])}</summary>
      <div class="pbox">${engine.parts.rowsHTML(engine.parts.caseRows(c))}${engine.parts.caseFigsHTML(c)}</div></details>`;
    let status = c ? tag : name + ' · ' + tag;
    if (visit.kind === 'Recall') status = name + (c ? ' · Recall follow-up' : ' · Back for recall');
    if (review && booked) status = 'Rounds';
    const subtitle = review && booked ? outcome(rows) + ' · ' + result.right + ' of ' + count + ' right' :
      (booked ? 'Question ' : 'Patient ') + index + ' of ' + count + (booked && rows.length ? ' · Recorded' : '');
    show(strip(title[mode],false) + `<header class="ch-patient">
      <div class="ch-face" aria-hidden="true">${window.BoardsGamePortrait.portraitSvg(portrait)}</div>
      <div><small>${subtitle}</small><h2>${status}</h2></div>
      <strong style="--shine:${booked && !review ? 0 : Math.floor(run.flow/2)}">${result.care} Care</strong>
      <progress max="${count}" value="${index}"></progress></header>
      <div class="${booked ? 'ch-split' : ''}">${chart}<div class="ch-cards"></div></div>
      ${canSave ? '' : '<p role="status">Storage unavailable. Keep this tab open to continue.</p>'}`);
    find('[data-desk]').onclick = desk;
    const host = find('.ch-cards');
    if (!review) {
      const locks = document.createElement('div');
      locks.className = 'ch-lock';
      locks.innerHTML = '<b>How sure are you?</b>' + Object.entries(confidence).map(([k,v]) =>
        `<button type="button" id="lock-${k}" disabled>${v}</button>`).join('');
      const card = engine.card(q,{ctx:'game',own:booked,hold:true,onPick(){
        for (const b of locks.querySelectorAll('button')) b.disabled = false;
      }});
      host.append(card, locks);
      const opened = performance.now();
      locks.onclick = e => {
        const b = e.target.closest('button');
        if (!b || b.disabled || stopped() || !locks.isConnected || run.state !== 'ITEM') return;
        if (changed()) return desk();
        if (run.day !== engine.day(0)) return render();
        const conf = b.id.slice(5), pick = card.__picks()[0];
        if (pick == null) return;
        step('LOCK');
        const correct = pick === q.answer, skim = rushed(q, performance.now()-opened);
        const {care, flow} = score({correct, conf, skim, flow:run.flow});
        rows.push({id, pick, fix:card.__fix, correct, conf, skim, care});
        run.flow = flow;
        step('RECORDED',{booked,patientComplete:rows.length === count});
        save();
        engine.record(id,q.lec,correct,'game',pick,null,{conf});
        if (mode === 'daily') drill.mark(id,correct);
        render();
      };
      return;
    }
    for (const r of booked ? rows : [rows[at]]) {
      const label = document.createElement('div');
      label.className = 'ch-verdict';
      label.textContent = confidence[r.conf] + ' · ' + (r.care > 0 ? '+' : '') + r.care + ' Care' +
        (r.skim ? ' · Take your time' : '') + (!r.correct && r.conf === 'sure' ? ' · Callback tomorrow' : '');
      host.append(label);
      if (r === rows.find(a => a.conf === 'guess')) label.insertAdjacentHTML('beforeend',"<p>On the real exam, always answer. Guess when you’d guess.</p>");
      const card = engine.card(bank.get(r.id),{ctx:'game',own:booked,noAgain:true,review:{p:r.pick},fix:r.fix});
      host.append(card);
      card.__play();
      if (r.conf === 'sure' && !r.correct && card.querySelector('.why')) card.querySelector('.why').open = true;
    }
    const last = at + 1 === visits.length;
    host.insertAdjacentHTML('beforeend',`<button class="ch-main" data-next>${last ? 'Shift summary' : 'Continue'} →</button>`);
    find('[data-next]').onclick = () => {
      if (changed()) return desk();
      if (last) { step('FINISH'); summary(); }
      else { step('NEXT'); run.at++; step('OPEN_ITEM'); save(); render(); }
    };
  }
  function summary(){
    const {rows, mode} = run, {care,right} = tally(rows);
    const {best, plays} = engine.state.arcade;
    best.chairside = Math.max(best.chairside || 0, care);
    plays.chairside = (plays.chairside || 0) + 1;
    engine.save();
    run = null;
    save();
    const recap = Object.entries(confidence).map(([k,v]) => {
      const group = rows.filter(r => r.conf === k);
      if (!group.length) return '';
      const t = tally(group);
      return `<li><b>${v}</b><span>${t.right} of ${group.length} right</span><b>${t.care} Care</b></li>`;
    }).join('');
    show(strip(title[mode],true) + `<header class="ch-hero">${skyline()}<div><small>Shift summary</small>
      <h2>${care} Care</h2><p>${right} of ${rows.length} right${mode === 'daily' ? ' · Daily drill complete' : ''}</p></div></header>
      <ul class="ch-recap">${recap}</ul>
      ${right < rows.length ? '<p>Review your <a href="#questions/missed">missed questions</a> or look for callbacks tomorrow.</p>' : ''}
      <button class="ch-main" data-again-clinic>Back to clinic →</button>`);
    find('[data-again-clinic]').onclick = desk;
  }
  desk();
};
