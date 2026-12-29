module.exports = async (p, take, dir, ids) => {
  const germs = await p.evaluate(() => get('data/germs.js').GERMS);
  for (const id of ids) {
    if (id.startsWith('day')) {
      await p.evaluate(async i => {
        const {
          STAFF,
          REGULARS
        } = get('data/town.js');
        const levels = Object.fromEntries(Object.keys(get('world/plan.js').ROOM).slice(0, [2, 5, 10, 14, 14, 14][
          i]).map(k => [k, i < 2 ? 1 : i === 2 ? 2 : 3]));
        Object.assign(when, {
          day: ['2027-04-22', '2027-07-12', '2027-10-13', '2027-01-13', '2027-07-12', '2027-10-13'][i],
          hour: [8, 13, 17, 20, 11, 19][i]
        });
        if (i === 3) when.weather.snow = .65;
        else when.weather.snow = 0;
        await W.season();
        W.scene('practice');
        W.showRooms(levels, {
          staff: Object.keys(STAFF).slice(0, i * 2),
          regulars: Object.keys(REGULARS).slice(0, 2 * i),
          waiting: [{
            id: 'a',
            n: 'folk0'
          }, {
            id: 'b',
            n: 'folk1'
          }],
          friends: i > 1 ? ['gingi', 'trep', 'fuso'] : []
        });
        W.rest();
        W.wide(true);
        for (let j = 0; j < 25; j++) await tick(85, true);
        if (i === 4) W.closer(W.desk('rosa') || [28, 0, 192], 3.4);
        if (i === 5) W.zoom(.75);
        for (let j = 0; j < 14; j++) await tick(85, true);
      }, +id.slice(3));
      await take(p, id, 6, async j => {
        if (j > 8 && j < 64) W.pan(0.68, -.09);
        await tick(1000 / 12);
        return read()
      });
      continue;
    }
    const last = id === 'finale',
      region = last ? id : germs[id].region;
    await p.evaluate(async ([id, region, last]) => {
      W.go(region);
      W.scene('fight');
      state.E.use(region);
      state.E.use('burrow');
      const g = last ? {} : get('data/germs.js').GERMS[id];
      W.enter([{
        id: last ? 'dust' : id,
        big: g.role !== 'small'
      }, ...(g.parts || []).map(id => ({
        id
      }))]);
      if (last) W.sprout('layer', 7);
      for (let j = 0; j < 9; j++) await tick(60, true);
      window.actor = id;
      window.move = g.moves?.[0];
      window.noise = [];
      W.onsound = (s, x, d) => noise.push([window.j / 12 + d, s]);
    }, [id, region, last]);
    await take(p, id, last ? 10 : 8, async j => {
      window.j = j;
      if (actor === 'finale') {
        if (j === 14) W.sprout('out');
        if (j === 36) W.sprout('sweep');
        if (j === 68) W.sprout('clear', 7);
      } else {
        if (j === 26) W.foeMove(0, move, Array.from({
          length: Math.max(1, move.hits)
        }, () => ({
          dmg: move.dmg,
          hp: 50,
          block: 0,
          blocked: 0
        })), () => {}, move.tartar || 0);
        if (j === 64) W.attack(['cavity', 'bruxa', 'gingi', 'storm'].includes(actor) ? 'handpiece' : 'light', [{
          foe: 0,
          dmg: 8
        }], true, () => {});
        if (j === 85 && actor === 'gingi') W.befriend(0, true);
      }
      for (let k = 0; k < 3; k++) await tick(1000 / 36, k < 2);
      return read()
    });
    const fs = require('fs'),
      file = dir + '/' + id + '.json';
    if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify(await p.evaluate(() => noise)));
  }
};
