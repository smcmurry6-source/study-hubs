'use strict';
const assert = require('node:assert/strict');
const {score, rushed} = require('../../src/boards/game/score');
const {schedule, tally, outcome} = require('../../src/boards/game/shift');
const {transition} = require('../../src/boards/game/core/fsm');
const {rng} = require('../../src/boards/game/core/rng');

for(let flow=0;flow<=8;flow++){
  const stake = 3 + 1.5*Math.floor(flow/2);
  for (const correct of [true,false]) {
    const play = (conf,skim=false)=>score({conf,correct,flow,skim});
    assert.deepEqual(play('sure'),{care:correct?stake:-stake,flow:correct?Math.min(8,flow+1):0});
    assert.deepEqual(play('unsure'),{care:correct?1:-0.5,flow});
    assert.deepEqual(play('guess'),{care:0,flow});
    assert.deepEqual(play('sure',true),{care:correct?0:-stake,flow:correct?flow:0});
    assert.equal(play('unsure',true).care,correct?0:-0.5);
  }
}
const q = {stem:'Pick one',choices:['a','b','c']};
assert(rushed(q,1999)); assert(!rushed(q,2000));
q.stem = 'one '.repeat(57);
assert(rushed(q,3999)); assert(!rushed(q,4000));

const set = {items:['missed','due','fresh','sample','due'].map((why,i)=>({why,id:i%4})), res:{2:0}};
const bank = new Map(set.items.map(it=>[it.id,{case:'A'}]));
assert.deepEqual(schedule(set,bank),[{kind:'Callback',ids:[0]},{kind:'Recall',ids:[1]},{kind:'Recall',ids:[3]}]);
assert.deepEqual(schedule({...set,done:true},bank),[]);
const rows = [{correct:true,care:3},{correct:false,care:-.5},{correct:true,care:1}];
assert.deepEqual(tally(rows),{right:2,care:3.5});
assert.equal(outcome(rows),'Stable');
assert.equal(outcome(rows.slice(0,1)),'Delighted');
assert.equal(outcome(rows.slice(1)),'Complication');

// Honest means maximizing immediate expected Care at the current stake. Guess
// ties Unsure at 1/3. At homogeneous high accuracy, Sure IS the honest policy.
// Compare on the same seeded mixed shifts, never assert a strict win on a tie.
const {protocols,draft,clinicPool,sheetChoices,attending,attendingBonus,practice} = require('../../src/boards/game/clinic');
function honest(p,flow,perks){
  if(p<=1/3) return 'guess';
  const stake = (perks.includes('conviction')?4:3)*(1+Math.floor(flow/2)/2);
  return stake*(2*p-1) >= (1.5*p-.5)*(perks.includes('hedge')?1.5:1) ? 'sure' : 'unsure';
}
for (const perks of [[],...Object.keys(protocols).map(k=>[k])]) for (const k of [3,4,5]) {
  const random = rng('chairside-'+k);
  const policies = [honest,()=>'sure',()=>'unsure',()=>'guess'];
  const totals = policies.map(()=>0);
  for(let trial=0;trial<10000;trial++){
    const flows = policies.map(()=>0);
    let state = 'ITEM';
    for (const p of random.shuffle([1/k, .25,.30,.35,.40,.45,.50,.55,.60,.65,.70,.75,.80,.85,.90,.95])){
      const correct = random.next()<p;
      state = transition(state,'LOCK').state;
      policies.forEach((policy,i)=>{
        const flow = flows[i], conf = policy(p,flow,perks);
        const r = score({conf,correct,flow,perks,kind:'Recall'});
        flows[i]=r.flow;
        totals[i]+=r.care;
      });
      state = transition(state,'RECORDED').state;
      state = transition(transition(state,'NEXT').state,'OPEN_ITEM').state;
    }
  }
  assert(totals.slice(1).every(t=>t<totals[0]), k+' choices: '+totals);
}
assert.equal(score({conf:'sure',correct:false,flow:4,perks:['conviction','recall'],kind:'Recall'}).care,-16);
assert.equal(score({conf:'unsure',correct:false,flow:4,perks:['hedge']}).care,-.75);
assert.equal(score({conf:'sure',correct:true,skim:true,flow:4,perks:['conviction','recall'],kind:'Recall'}).care,0);
const offered = draft('ci',[],rng);
assert.equal(offered.length,3);
assert(!draft('ci',[offered[0]],rng).includes(offered[0]));
const items = require('../../hubs/boards/content/questions.json'), cases = require('../../hubs/boards/content/core.json').cases;
const unbooked = items.filter(q=>!q.case);
const first = unbooked[0].id, second = unbooked[1].id;
const pool=clinicPool(items,cases,{[first]:{total:8,correct:3},[second]:{total:7,correct:1}},[]);
assert.deepEqual(pool.referrals,[{kind:'Referral',ids:[first]}]);
assert(!JSON.stringify([...pool.meta.values()]).includes('answer'));
assert(!JSON.stringify(pool).includes('choices'));
for(let trial=0;trial<100;trial++){
  const run={seed:String(trial),visits:[],perks:trial%2?['triage']:[]};
  for(run.at=0;run.at<5;run.at++){
    const options=sheetChoices(pool,run,rng);
    assert.equal(options.length,trial%2?3:2);
    assert.deepEqual(options,sheetChoices(pool,run,rng));
    run.visits.push(options[trial%options.length]);
  }
  const final=attending(pool,run.visits);
  assert(final && final.kind==='Attending');
  const ids=run.visits.flatMap(v=>v.ids).concat(final.ids);
  assert.equal(new Set(ids).size,ids.length);
}
const high=Array.from({length:5},(_,i)=>({correct:i<3,conf:'unsure'}));
assert.equal(attendingBonus(high),15);
high[0].conf='guess';assert.equal(attendingBonus(high),0);
high[0].conf='sure';high[0].skim=true;assert.equal(attendingBonus(high),0);
const date=n=>new Date(Date.UTC(2026,0,5+n)).toISOString().slice(0,10);
const days=Array.from({length:16},(_,i)=>i*7).flatMap(n=>[date(n),date(n+1),date(n+3),date(n+5)]);
assert.equal(practice(days,date(111),4).rest,3);
const after=practice(days,date(119),4);
assert.equal(after.streak,16);assert.equal(after.rest,2);assert(after.away);
assert.equal(practice(days,date(140),4).streak,0);
assert.equal(practice([date(0),date(0),date(1)],date(1),2).count,2);
console.log('Chairside visits, six protocols, 210,000 mixed shifts, attending cases and practice weeks passed');
