// Day-sheet input deliberately excludes choices, explanations and keys.
const protocols = {
  conviction:['Conviction','Sure is worth +4 or −4 Care before Flow.'],
  hedge:['Hedge','Unsure earns 1.5 Care or costs 0.75.'],
  triage:['Triage Nurse','Choose from three patients at each stop.'],
  recall:['Recall Desk','Double Care gains and losses on recall visits.'],
  chart:['Chart Review','Get a reading list for your misses at checkout.'],
  mentor:['Mentor’s Ear','See memory cues on correct Unsure answers too.']
};
function draft(seed,owned,random){
  return random(seed + '/draft/' + owned.length).shuffle(Object.keys(protocols).filter(k=>!owned.includes(k))).slice(0,3);
}
function clinicPool(questions,cases,stats,daily){
  const meta = new Map(questions.map(({id,lec,cog})=>{
    const s = stats[id], n = s && (s.total || s.attempts);
    return [id,{lec,cog,accuracy:n>=8 ? s.correct/n : null}];
  }));
  const recall = daily.filter(v=>v.kind==='Recall' || v.kind==='Callback');
  const due = new Set(recall.map(v=>v.ids[0]));
  const walk = [], referrals = [];
  for (const q of questions) {
    if (q.case || due.has(q.id)) continue;
    const a = meta.get(q.id).accuracy;
    if (a != null && a < .55) referrals.push({kind:'Referral',ids:[q.id]});
    else walk.push({kind:'Walk-in',ids:[q.id]});
  }
  const booked = cases.map(c=>{
    const all = c.items.map(id=>meta.get(id));
    const known = all.map(x=>x.accuracy).filter(x=>x!=null);
    const mean = arr=>arr.reduce((a,b)=>a+b,0)/arr.length;
    return {kind:'Booked',ids:c.items,accuracy:known.length ? mean(known) : null,cog:mean(all.map(x=>x.cog))};
  });
  return {meta,walk,referrals,booked,recall};
}
function sheetChoices(pool,run,random){
  const used = new Set(run.visits.flatMap(v=>v.ids));
  const free = v=>v.ids.every(id=>!used.has(id));
  const rand = random(run.seed + '/row/' + run.visits.length);
  const due = pool.recall.filter(free);
  const referral = rand.pick(pool.referrals.filter(free));
  const booked = rand.pick(pool.booked.filter(free));
  const choices = [rand.pick(due), ...(run.at%2 ? [referral,booked] : [booked,referral]), ...rand.shuffle(pool.walk.filter(free))].filter(Boolean);
  const result = [], count = run.perks.includes('triage') ? 3 : 2;
  // Rotate the booked slot with walk-ins, while keeping a due patient in view.
  if (!due.length || run.at%2) choices.splice(due.length ? 1 : 0,0,rand.pick(pool.walk.filter(free)));
  for(const v of choices){
    if(!v || !free(v)) continue;
    result.push({kind:v.kind,ids:v.ids});
    v.ids.forEach(id=>used.add(id));
    if(result.length===count) break;
  }
  return result;
}
function attending(pool,visits){
  const used = new Set(visits.flatMap(v=>v.ids));
  const units = new Set([...used].map(id=>pool.meta.get(id).lec));
  const eligible = pool.booked.filter(c=>!c.ids.some(id=>used.has(id)));
  const inUnit = eligible.filter(c=>c.ids.some(id=>units.has(pool.meta.get(id).lec)));
  const best = (inUnit.length ? inUnit : eligible).sort((a,b)=>
    (a.accuracy ?? 1.01)-(b.accuracy ?? 1.01) || b.cog-a.cog)[0];
  return best && {kind:'Attending',ids:best.ids};
}
function attendingBonus(rows){
  // Blind or skimmed locks cannot earn the case bonus.
  return rows.length && rows.filter(r=>r.correct && !r.skim && r.conf!=='guess').length/rows.length>=.6 ? 15 : 0;
}
// Day strings are local calendar dates. Use whole UTC days for arithmetic across DST.
function practice(days,today,goal){
  const index = s=>Date.parse(s+'T00:00:00Z')/86400000;
  const monday = n=>n-(n+3)%7;
  const now = index(today), start = monday(now);
  const active = new Set(days.map(index).filter(n=>Number.isInteger(n) && n<=now && n>=0));
  let kept=0,rest=0,streak=0;
  const week = first=>Array.from({length:7},(_,i)=>active.has(first+i));
  for(let i=monday(Math.min(now,...active));i<=start;i+=7){
    if(week(i).filter(Boolean).length>=goal){
      kept++; streak++;
      if(kept%4===0) rest=Math.min(3,rest+1);
    } else if(i<start){
      if(rest) rest--;
      else streak=0;
    }
  }
  const chairs = week(start);
  return {chairs,count:chairs.filter(Boolean).length,rest,kept,streak,away:!!active.size && now-Math.max(...active)>=7};
}
if(typeof module !== 'undefined') module.exports={protocols,draft,clinicPool,sheetChoices,attending,attendingBonus,practice};
