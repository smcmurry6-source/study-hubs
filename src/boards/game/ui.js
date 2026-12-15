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
  const title = {daily:"Today's shift", quick:'Quick visit', booked:'Booked patient',half:'Half shift',full:'Full shift',welcome:'Welcome back'};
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
      const validVisit=v=>['Attending','Booked','Walk-in','Referral','Recall','Callback'].includes(v.kind) &&
        Array.isArray(v.ids) && v.ids.length && v.ids.every(id=>bank.has(id));
      if (r && Object.hasOwn(title,r.mode) && Number.isInteger(r.at) && Number.isInteger(r.flow) &&
          (!r.perks || r.perks.every(k=>Object.hasOwn(protocols,k))) &&
          r.day === engine.day(0) && ['ITEM','FEEDBACK','ROUNDS','SHEET'].includes(r.state) &&
          (r.visits[r.at] || (r.state==='SHEET' && r.options?.length && r.options.every(validVisit))) && r.visits.every(validVisit) &&
          r.rows.every(a => Number.isFinite(a.care) && Object.hasOwn(confidence,a.conf) && bank.has(a.id) && bank.get(a.id).choices[a.pick] != null)) return {perks:[],...r};
      localStorage.removeItem(key);
      saved = null;
    } catch { canSave = false; }
    return null;
  }
  function save(){
    try {
      saved = run && JSON.stringify(run,(k,v)=>k==='pending'?undefined:v);
      if (run) localStorage.setItem(key, saved);
      else localStorage.removeItem(key);
    } catch { canSave = false; }
  }
  function step(event, ctx){ run.state = transition(run.state, event, ctx).state; }
  function show(html,area='home'){
    session.area=area;
    if(!find('.ch-world')) root.innerHTML=sceneLayer()+'<section class="chairside" aria-label="Chairside" tabindex="-1"></section>';
    const page=find('.chairside');
    root.dataset.scene=area;
    page.innerHTML=html+`<dialog class="ch-dialog" aria-labelledby="ch-heading">
      <header><h2 id="ch-heading"></h2><button aria-label="Close" data-close>${glyph('close')}</button></header><div class="ch-info"></div></dialog>`;
    const dialog=find('dialog');
    const openInfo=(title,content)=>{
      find('#ch-heading').textContent=title;
      find('.ch-info').innerHTML=content;
      dialog.showModal();
      dialog.scrollTop=0;
    };
    find('[data-close]').onclick=()=>dialog.close();
    find('[data-help]').onclick=()=>openInfo('How to play',help);
    const stats=find('[data-progress]');
    if(stats) stats.onclick=()=>{
      sound.play('window');
      openInfo('Practice record',progress());
      wireProgress();
    };
    const expand=find('[data-expand]');
    if(expand) expand.onclick=async()=>{
      try {
        if(document.fullscreenElement){
          await document.exitFullscreen();
          session.fullscreen=false;
        }
        else {
          await document.documentElement.requestFullscreen();
          session.fullscreen=true;
          if(stopped() && document.fullscreenElement) await document.exitFullscreen();
        }
      } catch { expand.hidden=true; }
    };
    page.onkeydown=e=>{
      if(dialog.open || e.altKey || e.metaKey || e.ctrlKey) return;
      const choices=Array.from(page.querySelectorAll('[data-start],.ch-pick'));
      if(!choices.length || !['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) return;
      const i=choices.indexOf(document.activeElement);
      const step=['ArrowDown','ArrowRight'].includes(e.key)?1:-1;
      e.preventDefault();
      choices[i<0?0:(i+step+choices.length)%choices.length].focus();
    };
    const toggle=find('[data-sound]');
    toggle.onclick=()=>{
      const on=sound.enable(!sound.enabled);
      toggle.innerHTML=glyph(on?'sound':'silent');
      toggle.setAttribute('aria-pressed',String(on));
      if(on) sound.play('select');
    };
    find('.chairside').focus({preventScroll:true});
    root.scrollTop=0;
  }
  const help = `<div class="ch-help">
    <p>Click an answer or press its letter, then lock it in. Choose Sure when you’re confident, Unsure when you can rule some choices out, and Guess when you can’t.</p>
    <p>Sure earns 3 Care or costs 3. Unsure earns 1 or costs ½. Guess is worth zero either way. Every two Sure wins brighten the light and raise both Sure stakes by 50% of the base, up to triple. A Sure miss resets them.</p>
    <p>Take time to read. Skimming earns no positive Care. Every answer counts toward your study record. A miss comes back for review. Booked patients get feedback together in Rounds.</p>
    <p>Half and Full shifts end with an attending’s case. Get at least 60% right without guessing or skimming for 15 extra Care. Full shifts offer two protocol choices.</p>
    <p>Study on any days from Monday through Sunday. Four kept weeks bank a rest week, up to three. A rest week covers a missed week automatically.</p></div>`;
  const sound = window.BoardsGameSfx;
  const units = engine.lectures.filter(l=>l.status==='taught');
  const pool = ()=>clinicPool(engine.questions,available,engine.stats(),daily);
  const unit = id=>engine.lectureById[bank.get(id).lec];
  function patientArt(seed,id){
    const question=bank.get(id);
    const patient=(cases.get(question.case)?.box || question.pbox || []).find(row=>row[0]==='Patient')?.[1] || '';
    const age=patient.match(/\b(\d+)[ -]years?[ -]old/i);
    const gender=patient.match(/\b(female|male)\b/i);
    const options={age:age?.[1],female:gender?gender[1].toLowerCase()==='female':undefined};
    return '<span class="ch-face" aria-hidden="true">'+window.BoardsGamePortrait.portraitSvg(seed,options)+'</span>';
  }
  const goal = ()=>Math.min(7,Math.max(2,Number(engine.state.nx.clinicGoal)||4));
  const week = ()=>practice(engine.studyDays(),engine.day(0),goal());
  function award(id){
    try {
      const key = 'sh_boards_'+id;
      if(localStorage.getItem(key)) return false;
      localStorage.setItem(key,'1');
      return true;
    } catch {return false;}
  }
  function progress(){
    const w = week(), levels = {}, rows = [];
    if(w.kept) award('cs-week');
    for(const lec of units){
      const r=engine.readiness(lec.id);
      const pct=r.seen ? Math.round(r.likely*100) : 0;
      levels[lec.id]=pct;
      rows.push(`<li><a href="#notes/${esc(lec.id)}">${esc(lec.short || lec.title)}</a><span>${r.seen}/${r.total} seen</span><b>${r.seen ? pct+'%' : '—'}</b></li>`);
    }
    const days = w.chairs.map((on,i)=>`<span class="${on?'filled':''}" aria-label="${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'][i]} ${on?'practiced':'open'}">
      <svg viewBox="0 0 30 26" aria-hidden="true"><path d="M4 4q2-2 4 0l6 9h10q4 2 0 5H12q-2 0-3-2L3 8Q2 5 4 4Zm12 14v5m-6 0h13" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>${'MTWTFSS'[i]}</span>`).join('');
    return `<div class="ch-week"><div><b>${w.count} of ${goal()} practice days</b><p>${w.streak} weeks kept · ${w.rest} rest weeks</p></div>
      <div class="ch-chairs">${days}</div>
      <label>Weekly goal <select data-goal>${[2,3,4,5,6,7].map(n=>`<option ${n===goal()?'selected':''}>${n}</option>`).join('')}</select></label></div>
      <details open class="ch-wing"><summary>Clinic windows · Readiness by unit</summary>
        <div><div class="ch-facade">${window.BoardsGameFacade.facadeSvg(units.map(l=>({...l,title:l.short||l.title})),levels)}</div>
        <div><p>Brighter windows mean you’re more likely to answer questions you’ve seen correctly today.</p><ul>${rows.join('')}</ul></div></div>
      </details><p class="note" data-reach></p>`;
  }
  function wireProgress(){
    find('[data-goal]').onchange = e=>{
      engine.state.nx.clinicGoal = Number(e.target.value);
      engine.save();
      find('.ch-info').innerHTML=progress();
      wireProgress();
      find('[data-goal]').focus();
    };
    const reach=find('[data-reach]');
    if (window.shGame && window.shGame.ask) window.shGame.ask('get_today_reach',{}).then(n=>{
      if (reach.isConnected && Number.isInteger(n) && n>=5) reach.textContent = n+" students completed today's shift.";
    });
  }
  function badges(){
    return run.perks.map(k=>`<span class="ch-tag">${protocols[k][0]}</span>`).join('');
  }
  function sheet(){
    const {at,slots,perks,seed} = run;
    const drafting = run.mode==='full' && (at===0 && !perks.length || at===3 && perks.length===1);
    const route = Array.from({length:slots+1},(_,i)=>`<li class="${i<at?'past':i===at?'now':''}" ${i===at?'aria-current="step"':''}><b>${i<at?'✓':i===slots?'★':i+1}</b><span>${i===slots?'Attending':i<at?esc(run.visits[i].kind):'Visit '+(i+1)}</span></li>`).join('');
    const done = run.visits.map((v,i)=>`<li><span>${i+1}</span> ${esc(v.kind)} · ${esc(unit(v.ids[0]).short)}<b>${outcome(run.rows.filter(r=>v.ids.includes(r.id)))}</b></li>`).join('');
    const cards = drafting ? draft(seed,perks,rng).map(k=>`<button class="ch-pick" data-perk="${k}"><span class="ch-token">${glyph(k)}</span><b>${protocols[k][0]}</b><small>${protocols[k][1]}</small></button>`).join('') :
      run.options.map((v,i)=>`<button class="ch-pick" data-slot="${i}">${patientArt(seed+'/'+at+'/'+i,v.ids[0])}<b>${esc(v.kind)}</b>
        <small>${esc(unit(v.ids[0]).title)}</small><span>${v.ids.length} question${v.ids.length===1?'':'s'} →</span></button>`).join('');
    show(strip(title[run.mode],false)+`<div class="ch-sheet"><header class="ch-patient"><div><small>Day sheet · ${at} of ${slots} visits complete</small>
      <h2>${drafting?'Choose a protocol':'Choose your next patient'}</h2></div><strong>${tally(run.rows).care} Care</strong></header>
      <ol class="ch-route" aria-label="Shift progress">${route}</ol>
      <div class="ch-tags">${badges()}</div><p>${drafting?'Choose one benefit for the rest of this shift.':'Your attending will bring a final case after these visits.'}</p>
      <div class="ch-picks ${drafting?'ch-perks':''}">${cards}</div>
      ${done?'<details class="ch-log"><summary>Previous visits</summary><ol>'+done+'</ol></details>':''}</div>`,'sheet');
    find('[data-desk]').onclick=desk;
    root.querySelectorAll('[data-perk]').forEach(b=>b.onclick=()=>{
      if(changed()) return desk();
      perks.push(b.dataset.perk);
      sound.play('select');
      prepareSheet();
    });
    root.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{
      if(changed()) return desk();
      sound.play('select');
      const v=run.options[Number(b.dataset.slot)];
      run.visits.push({...v,face:seed+'/'+at+'/'+b.dataset.slot});
      delete run.options;
      step('PICK');step('OPEN_ITEM');save();render();
    });
  }
  function prepareSheet(){
    if(run.at===run.slots){
      run.visits.push(attending(pool(),run.visits));
      step('ATTENDING');
      step('START_CASE');
    } else run.options=sheetChoices(pool(),run,rng);
    save();render();
  }
  function readingList(rows){
    const links = new Map();
    for(const row of rows.filter(r=>!r.correct)){
      const q=bank.get(row.id), doc=document.createElement('template');
      doc.innerHTML=engine.readings[q.lec]||'';
      const section=Array.from(doc.content.querySelectorAll('section')).find(s=>s.dataset.sec===q.sec);
      const heading=section && section.querySelector('h2');
      const name=unit(q.id).short+' · '+(heading ? heading.textContent : q.sec || 'Notes');
      links.set(name,`<li><a href="#notes/${esc(q.lec)}">${esc(name)}</a></li>`);
    }
    return links.size ? '<h3>Chart review</h3><ul>'+[...links.values()].join('')+'</ul>' : '';
  }
  function strip(label, last){
    return `<nav class="ch-bar" aria-label="Game controls">
      <button type="button" ${last?'data-back':'data-desk'}>${glyph('back')} ${last?'Arcade':'Clinic'}</button>
      <span>${emblem()} ${label}</span>
      <button data-help aria-label="How to play" title="How to play">${glyph('help')}</button>
      <button data-sound aria-label="Sound" title="Sound" aria-pressed="${sound.enabled}">${glyph(sound.enabled?'sound':'silent')}</button>
      ${document.fullscreenEnabled?`<button data-expand aria-label="Toggle full screen" title="Toggle full screen">${glyph('expand')}</button>`:''}</nav>`;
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
        <span><b>${title[mode]}</b><small>${text}</small></span>${glyph('next')}</button>`;
      const intro = run ? `<div class="ch-resume"><b>${title[run.mode]}</b><p>${run.rows.length} answered · Saved for today</p>
        <button class="ch-main" data-resume>Resume visit →</button><button data-end>End shift</button></div>` :
        `<div class="ch-options">
        ${button('daily',daily.length,daily.length ? daily.length + ' left in your daily drill' : !drill ? 'Drill unavailable' : set ? 'Daily drill complete' : 'Nothing due today','M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2M7 3v4m10-4v4M3 10h18M8 15l3 3 5-5')}
        ${button('quick',singles.length,'One walk-in · Instant feedback','M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2Z')}
        ${button('booked',available.length,'One case · Review in Rounds','M9 5H6a2 2 0 0 0-2 2v13h16V7a2 2 0 0 0-2-2h-3M9 3h6v4H9ZM8 12h8m-8 4h5')}
        ${button('half',available.length>=4 && singles.length>=6,'Three visits + attending','M12 3a9 9 0 1 0 9 9M12 3v9h9')}
        ${button('full',available.length>=6 && singles.length>=9,'Five visits + attending','M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M12 6v6l4 2')}
        ${week().away && daily.length ? button('welcome',true,'Up to six priority visits','M3 11h18M12 2v18M5 5l14 14') : ''}
        </div>`;
      show(strip('Evening clinic',true) + `<div class="ch-menu"><header class="ch-hero">
        <small>INBDE &nbsp; / &nbsp; Clinical practice</small><h2>Chairside</h2></header>
        ${intro}<button data-progress>${glyph('wings')} Practice record ${glyph('next')}</button></div>`);
      if(week().kept) award('cs-week');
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
    sound.play('select');
    const seed = Date.now() + '-' + (engine.state.arcade.plays.chairside || 0), random = rng(seed);
    const slots=mode==='half'?3:mode==='full'?5:0;
    let visits = slots ? [] : mode==='welcome' ? daily.slice(0,6) : daily;
    if (mode === 'booked') visits = [{kind:'Booked', ids:random.pick(available).items}];
    if (mode === 'quick') visits = [{kind:'Walk-in', ids:[random.pick(singles).id]}];
    run = {state:'HOME', day:engine.day(0), seed, mode, visits, slots, at:0, rows:[], flow:0, perks:[]};
    step('START');step('READY');
    if(slots) return prepareSheet();
    if(mode==='daily' && window.shGame){
      const active=run;
      active.pending=window.shGame.startSession('arcade','chairside').then(id=>{
        if(id && active===run && !stopped() && !changed()){ run.sessionId=id;save(); }
        return id;
      });
    }
    step('PICK');step('OPEN_ITEM');
    save();
    render();
  }
  function render(){
    if (stopped()) return;
    if(changed()) return desk();
    if (run.day !== engine.day(0)) { run = null; save(); desk(); return; }
    const {mode, visits, at, rows, state} = run, visit = visits[at];
    if(state==='SHEET') return sheet();
    const final=visit.kind==='Attending';
    const review=state!=='ITEM', booked=final || visit.kind==='Booked';
    const current=rows.filter(r=>visit.ids.includes(r.id));

    const id = visit.ids[booked && !review ? current.length : 0];
    const q = bank.get(id), c = cases.get(q.case);
    const portrait = visit.face || run.seed + '-' + at;
    const name = rng(portrait).pick(['Alex','Casey','Drew','Jordan','Taylor','Sam','Robin','Avery','Morgan','Jamie','Blair','Lee']);
    const tag = final ? 'Attending’s case' : booked ? 'Booked patient' : visit.kind + (c ? ' · Follow-up' : '');
    const count = booked ? visit.ids.length : run.slots || visits.length;
    const index = booked ? Math.min(current.length + 1,count) : at + 1;
    const visible = booked && !review ? rows.slice(0,rows.length-current.length) : rows;
    const result = tally(visible), bonus=final && review ? attendingBonus(current) : 0;
    const flow=booked && !review ? 0 : Math.floor(run.flow/2);
    const chart = !booked ? '' : `<details class="cs-box" ${current.length ? '' : 'open'}><summary><b>Patient box</b> · ${esc(c.box[0][1])}</summary>
      <div class="pbox">${engine.parts.rowsHTML(engine.parts.caseRows(c))}${engine.parts.caseFigsHTML(c)}</div></details>`;
    let status = c ? tag : name + ' · ' + tag;
    if (visit.kind === 'Recall') status = name + (c ? ' · Recall follow-up' : ' · Back for recall');
    if (review && booked) status = final ? 'Attending’s rounds' : 'Rounds';
    const subtitle = review && booked ? outcome(current) + ' · ' + tally(current).right + ' of ' + count + ' right' :
      (booked ? 'Question ' : 'Patient ') + index + ' of ' + count + (booked && current.length ? ' · Recorded' : '');
    show(strip(title[mode],false) + `<div class="ch-visit"><div class="ch-sitter" style="--shine:${flow}">
      ${patientArt(portrait,visit.ids[0])}</div><div class="ch-chart"><header class="ch-patient">
      <div><small>${subtitle}</small><h2>${status}</h2></div>
      <strong style="--shine:${flow}">${result.care+bonus} Care</strong>
      <progress max="${count}" value="${index}"></progress></header>
      ${run.perks.length ? '<div class="ch-tags">'+badges()+'</div>' : ''}
      ${final ? '<p class="ch-bonus">'+(review ? bonus ? '+15 Care · Attending’s bonus' : 'No attending bonus this time' : 'Earn 15 Care for 60% right without guessing or skimming.')+'</p>' : ''}
      ${chart}<div class="ch-cards"></div>
      ${canSave ? '' : '<p role="status">Storage unavailable. Keep this tab open to continue.</p>'}`,review ? booked?'rounds':'feedback' : final?'attending':'item');
    find('[data-desk]').onclick = desk;
    const host = find('.ch-cards');
    if (!review) {
      const locks = document.createElement('div');
      locks.className = 'ch-lock';
      locks.innerHTML = '<b>How sure are you?</b>' + Object.entries(confidence).map(([k,v]) =>
        `<button type="button" id="lock-${k}" disabled>${v}</button>`).join('');
      const card = engine.card(q,{ctx:'game',own:booked,hold:true,onPick(){
        sound.play('tap');
        locks.classList.add('ch-ready');
        for (const b of locks.querySelectorAll('button')) b.disabled = false;
      }});
      host.append(card, locks);
      // Letters select only. Confidence always takes a separate action.
      find('.chairside').onkeydown=e=>{
        if(e.altKey || e.ctrlKey || e.metaKey || e.repeat || find('dialog[open]') ||
           !/^[a-f]$/i.test(e.key) || e.target.matches('input,select,textarea,[contenteditable]')) return;
        const answer=card.querySelectorAll('.qc-choices [data-i]')[e.key.toUpperCase().charCodeAt(0)-65];
        if(answer){
          e.preventDefault();
          answer.focus();
          answer.click();
        }
      };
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
        const {care, flow} = score({correct, conf, skim, flow:run.flow, perks:run.perks, kind:visit.kind});
        rows.push({id, pick, fix:card.__fix, correct, conf, skim, care});
        run.flow = flow;
        step('RECORDED',{booked,patientComplete:current.length+1 === count});
        save();
        engine.record(id,q.lec,correct,'game',pick,null,{conf,session:run.sessionId});
        sound.play(booked ? 'lock' : correct ? 'correct' : 'wrong',{tier:Math.floor(run.flow/2)});
        if (mode === 'daily' || mode==='welcome') drill.mark(id,correct);
        render();
      };
      return;
    }
    if(current.length>1){
      host.innerHTML=`<nav class="ch-tabs" aria-label="Review questions">${current.map((r,i)=>
        `<button data-review="${i}" aria-pressed="${!i}" aria-label="Question ${i+1}, ${r.correct?'correct':'incorrect'}">${i+1} ${r.correct?'✓':'×'}</button>`).join('')}</nav>`;
      for(const tab of host.querySelectorAll('[data-review]')) tab.onclick=()=>{
        for(const other of host.querySelectorAll('[data-review]')) other.setAttribute('aria-pressed',String(other===tab));
        host.querySelectorAll('.ch-review').forEach((item,i)=>item.hidden=i!==Number(tab.dataset.review));
      };
    }
    for (const r of current) {
      const item=document.createElement('div');
      item.className='ch-review';
      item.hidden=r!==current[0];
      host.append(item);
      const label = document.createElement('div');
      label.className = 'ch-verdict';
      label.textContent = (r.correct?'Correct':'Incorrect') + ' · ' + confidence[r.conf] + ' · ' + (r.care > 0 ? '+' : '') + r.care + ' Care' +
        (r.skim ? ' · Take your time' : '') + (!r.correct && r.conf === 'sure' ? ' · Callback tomorrow' : '');
      item.append(label);
      if (r === rows.find(a => a.conf === 'guess')) label.insertAdjacentHTML('beforeend',"<p>On the real exam, always answer. Guess when you’d guess.</p>");
      const card = engine.card(bank.get(r.id),{ctx:'game',own:booked,noAgain:true,review:{p:r.pick},fix:r.fix});
      item.append(card);
      card.__play();
      const box=card.querySelector('.pbox');
      if(box){
        const fold=document.createElement('details');
        fold.className='cs-box';
        fold.innerHTML='<summary>Patient box</summary>';
        box.replaceWith(fold);
        fold.append(box);
      }
      const cue=bank.get(r.id).cue;
      if (cue && r.correct && (booked || (r.conf==='unsure' && run.perks.includes('mentor'))))
        card.querySelector('.qc-result').insertAdjacentHTML('afterbegin','<p class="qc-cue">'+esc(cue)+'</p>');
      if (r.conf === 'sure' && !r.correct && card.querySelector('.why')) card.querySelector('.why').open = true;
    }
    const last = run.slots ? final : at + 1 === visits.length;
    host.insertAdjacentHTML('beforeend',`<button class="ch-main" data-next>${last ? 'Shift summary' : 'Continue'} →</button>`);
    find('[data-next]').onclick = () => {
      if (changed()) return desk();
      if (last) { step('FINISH'); summary(); }
      else if(run.slots){ step('SHEET'); run.at++; prepareSheet(); }
      else { step('NEXT'); run.at++; step('OPEN_ITEM'); save(); render(); }
    };
  }
  function summary(){
    const {rows,mode,perks,visits}=run, last=visits.at(-1);
    const bonus=last.kind==='Attending'?attendingBonus(rows.filter(r=>last.ids.includes(r.id))):0;
    const {right}=tally(rows), care=tally(rows).care+bonus;
    if(mode==='daily' && window.shGame) Promise.resolve(run.sessionId || run.pending).then(id=>{
      if(id) window.shGame.finishSession(id,null);
    });
    const awards=[];
    if(award('cs-shift')) awards.push('First Shift');
    if(week().kept && award('cs-week')) awards.push('Kept Week');
    sound.play('flow',{tier:Math.floor(run.flow/2)});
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
    show(strip(title[mode],true) + `<div class="ch-menu"><header class="ch-hero"><div><small>Shift summary</small>
      <h2>${care} Care</h2><p>${right} of ${rows.length} right${mode === 'daily' ? ' · Daily drill complete' : ''}</p></div></header>
      ${awards.length ? '<p class="ch-bonus">Trophy earned · '+awards.join(' · ')+'</p>' : ''}
      <ul class="ch-recap">${recap}${bonus?'<li><b>Attending’s bonus</b><b>+15 Care</b></li>':''}</ul>
      ${perks.includes('chart') ? readingList(rows) : ''}
      ${right < rows.length ? '<p>Review your <a href="#questions/missed">missed questions</a> or look for callbacks tomorrow.</p>' : ''}
      <button class="ch-main" data-again-clinic>Back to clinic →</button></div>`,'summary');
    find('[data-again-clinic]').onclick = desk;
  }
  desk();
};
