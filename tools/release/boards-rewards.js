// Run by xp.js against its throwaway database. Use the game's real save encoder.
'use strict';
module.exports = function rewards({ sql, q, anon, anonJson, json, num, one, ok, eq, raises, S, harbor }){
  const { fresh, packed } = require('../../src/boards/pocket/save');
  const { REGIONS } = require('../../src/boards/pocket/data/regions');
  const { GERMS } = require('../../src/boards/pocket/data/germs');
  const rooms = require('../../src/boards/pocket/data/rooms');
  const friends = Object.keys(GERMS).filter(k => GERMS[k].help), kits = Object.keys(require('../../src/boards/pocket/data/kits'));
  const items = harbor.items, v = 'xp-Harbor', claim = (who=v) => anonJson(`claim_boards_rewards(${q(who)})`);
  const won = r => [...r.pieces.map(x=>x.id), ...r.badges.map(b=>b.split(':')[0])].sort();
  const check = (ids, msg, who) => eq(won(claim(who)), ids.sort(), 'Crown Harbor: '+msg);
  const own = who => sql(`select item_id from sh_owned(${q(who)}) where how='earned' order by 1`).flat();
  eq(num('select count(*) from shop_items where earned'),26,'26 earned items');
  eq(num('select count(*) from xp_test_shop s join shop_items i on s.item_id=i.id where i.earned'),0,'never sold in three years of shelves');
  eq(num("select count(*) from sh_box_pool(null) s join shop_items i on s.item_id=i.id where i.earned"),0,'no mystery box');
  raises(()=>sql("update shop_items set rotates=true where earned"),'23514','cannot rotate an earned item');
  raises(()=>anon("select * from sh_boards_progress('xp-Harbor')"),'42501','progress helper is private');
  for (const {id,n,kind,rarity} of items) {
    eq(one(`select name from shop_items where earned and price=0 and collection='crownharbor' and id='${id}' and kind='${kind}' and rarity='${rarity}'`),n,id+' matches its art');
    eq(anonJson(`buy_item('${v}','${id}','purchase-${id}')`).error,'earned',id+' cannot be bought');
    eq(anonJson(`equip_item('${v}','outfit','${id}')`).error,'not-owned',id+' starts locked');
  }
  const units = ['pharm','medcx','anat','infect','perio','endo','anes','prof','pubh','oper','pros','ortho','peds','oms','physio','micro','gpath','rad','opath'];
  const keys = units.flatMap(unit=>Array.from({length:20},(_,i)=>({id:'b-'+unit+'-'+i,kind:'one',answer:[1]})));
  anon(`select admin_load_question_keys(${S},'boards',${q(JSON.stringify(keys))}::jsonb,true)`);
  const folded = (who,start,n) => sql(`insert into item_state(visitor_id,hub,qid,answers,correct,last_ok,last_at)
    values ${keys.slice(start,start+n).map(k=>`('${who}','boards','${k.id}',1,1,true,now()-interval '45 days')`).join(',')}`);
  // No game save. The first three units cross 80% on the sixteenth of twenty.
  const bank = 'xp-OnlyBank';
  for (let i=0;i<15;i++) {
    folded(bank,20*i,15);
    check([], 'one below strong unit '+(i+1), bank);
    folded(bank,20*i+15,1);
    check(({2:['ch-books'],3:['dp-round'],7:['ch-coat'],14:['ch-gown']})[i]||[], 'strong unit '+(i+1), bank);
  }
  folded(bank,300,9);
  check([], '249 different right',bank);
  const answer = (who,id,right,sid) => anonJson(`record_answer_v2('${who}','boards','${id}',${right?1:0},p_ctx=>'${sid?'mock':'bank'}',p_session=>${sid?q(sid):'null'})`);
  answer(bank,keys[0].id,false);
  eq(anonJson(`get_my_collections('${bank}')`).boards['ch-gown'],14,'latest miss beats folded right');
  answer(bank,keys[309].id,true);
  check(['ch-pack'],'250 including recent and folded',bank);
  function paper(who,from,to){
    const sizes=[100,100,100,60,70,70];
    for(let i=from;i<to;i++){
      const sid=anon(`select xp_session_start('${who}','boards','mock','full-12345-${i+1}')`)[0][0];
      answer(who,keys[350+i].id,false,sid);
      anon(`select xp_session_finish('${who}','${sid}',0,${sizes[i]})`);
    }
  }
  paper(bank,0,5); check([],'five sections',bank);
  paper(bank,5,6); check(['dp-full','ch-desk'],'all six, at zero correct',bank);
  eq(own(bank).length,5,'bank only keeps five after progress drops');
  const s=fresh(), b=s.best, a=s.purse.a={n:1}, d=s.purse.b={n:2};
  const save=(data=s,who=v)=>sql(`insert into game_saves(visitor_id,save) values ('${who}',${q(JSON.stringify(packed(data)))}::jsonb)
    on conflict(visitor_id) do update set save=excluded.save`);
  save(); check([],'before first night');
  a.wins=1; save(); check(['ch-lamp','dp-first'],'first night');
  folded(v,0,29);
  for (const r of REGIONS) { b['story:'+r.id]=2; b['depth:'+r.id+':student']=2; }
  save(); check([],'two nights and Depth 2 everywhere');
  b['story:gumwood']=3; save(); check([],'29 server answers');
  folded(v,29,1); check(['ch-hygienist'],'30 server answers');
  folded(v,30,220);
  const study=claim();
  eq(won(study),['ch-books','ch-coat','ch-pack','dp-round'],'bank rewards with a save');
  for(const [i,r] of REGIONS.entries()){
    b['story:'+r.id]=3; b['depth:'+r.id+':guardian']=3;
    save();
    const expect=[items[i*2+1].id]; if(i) expect.push(items[i*2].id);
    if(i===2) expect.push('ch-dusk');
    if(i===7) expect.push('lights-on');
    check(expect,r.name+' third story night and Depth 3 with Guardian');
  }
  for(const id of friends.slice(0,9)) b['friend:'+id]=1;
  for(const id of kits.slice(0,5)) b['kit:'+id]=1;
  const built=Object.keys(rooms).filter(k=>!rooms[k].own);
  for(const id of built.slice(0,11)) s.bought[id+':1']=200;
  Object.assign(a,{cases:24,good:24,pets:24,sure:199,right:169,back:49});
  b['depth:fair:guardian']=5; save(); check([],'below practice and trophy thresholds');
  b['friend:'+friends[9]]=1; b['kit:'+kits[5]]=1; s.bought[built[11]+':1']=200;
  Object.assign(d,{cases:1,pets:1,sure:1,back:1});
  b['depth:fair:guardian']=6; save();
  check(['ch-glass','ch-mason','dp-cat','dp-hats','dp-house','dp-six','dp-comeback'],'split across two devices, only 169 of 200 sure');
  b['friend:'+friends[10]]=1; b['depth:fair:guardian']=11; d.cases=26; d.good=25; save(); check([],'11 helpers, 49 good cases and Depth 11');
  b['friend:'+friends[11]]=1; b['depth:fair:guardian']=12; d.good=26; d.right=1;
  b.last=b.again=b.clean=79000; save();
  check(['dp-neighbor','dp-chair','dp-honest','dp-bottom','dp-again','dp-clean','ch-practice','night-shift'],'all remaining game thresholds and exactly 85%');
  const week=i=>sql(`insert into game_weeks(week,seed,region,kit,mood,qids) values('2020-01-06'::date+${14*i},1,'gumwood','student','x','{}');
    insert into game_week_scores(week,visitor_id,done_at,total_n,right_n) values('2020-01-06'::date+${14*i},'${v}',now(),16,0)`);
  for(let i=0;i<9;i++) week(i);
  check([],'nine different weeks'); sql("select sh_game_sweep(now())"); week(9); check(['dp-regular'],'ten weeks across retention');
  folded(v,250,46); check(['ch-gown'],'15 strong units');
  paper(v,0,6);
  const prior=json(`sh_wallet('${v}')`), last=claim();
  eq([won(last),last.xp],[['ch-desk','dp-full'],1000],'all 26, bonus once');
  eq(json(`sh_wallet('${v}')`).trophies-prior.trophies,1,'last boards trophy pays as one trophy');
  eq([claim().xp,anonJson(`claim_collections_v2('${v}')`).xp],[0,0],'no duplicate through either path');
  eq(num(`select count(*) from achievements where visitor_id='${v}' and hub='boards' and kind like 'dp-%'`),15,'15 on the boards shelf');
  ok(!anonJson(`claim_trophies_v2('${v}')`).won.some(k=>k.startsWith('dp-')),'no extra main-case prize');
  for(const [k,h] of sql(`select kind,hub from achievements where visitor_id='${v}' and (kind like 'dp-%' or kind in ('night-shift','lights-on'))`))
    eq(anon(`select record_achievement('xp-Forged','${k}','${h}')`)[0][0],'f','page cannot grant '+k);
  save(fresh()); check([],'reset'); eq(own(v).length,26,'new practice keeps all pieces');
  const linked='xp-KeepHarbor';
  const code=anon(`select create_link_code('${linked}')`)[0][0];
  eq(anon(`select redeem_link_code('${code}','${v}')`)[0][0],linked,'link earned pieces');
  eq(own(linked),items.map(it=>it.id).sort(),'linked device keeps every piece');
  eq(claim(linked).xp,0,'link does not pay twice');
  const visit=q(one(`select sh_visit_key('${linked}')`));
  for(const it of items){
    const slot=it.kind==='yard'?'yard-left':it.kind;
    eq(anonJson(`equip_item('${linked}','${slot}','${it.id}')`).ok,true,'equip '+it.id);
    eq(anonJson(`get_place(${visit})`).equipped[slot],it.id,'visit '+it.id);
  }
};
