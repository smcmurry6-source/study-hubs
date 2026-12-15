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
function honest(p,flow){
  if(p<=1/3) return 'guess';
  const stake = 3 + 1.5*Math.floor(flow/2);
  return stake*(2*p-1) >= 1.5*p-.5 ? 'sure' : 'unsure';
}
for (const k of [3,4,5]) {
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
        const flow = flows[i], conf = policy(p,flow);
        const r = score({conf,correct,flow});
        flows[i]=r.flow;
        totals[i]+=r.care;
      });
      state = transition(state,'RECORDED').state;
      state = transition(transition(state,'NEXT').state,'OPEN_ITEM').state;
    }
  }
  assert(totals.slice(1).every(t=>t<totals[0]), k+' choices: '+totals);
}
console.log('Chairside scoring, visits and 30,000 mixed shifts passed');
