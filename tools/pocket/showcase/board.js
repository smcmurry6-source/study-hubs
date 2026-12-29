const {
  run
} = require('./camera'), fs = require('fs');
const dir = process.argv[2];
fs.mkdirSync(dir, {
  recursive: true
});
const list = {
  opening: [-1, 1, 4, 5, 7, 10, 11, 14, 15],
  gumwood: [0, 4, 8, 12],
  enamel: [0, 2],
  canals: [0, 8],
  bridgeworks: [0, 10],
  papilla: [0, 9],
  echo: [0, 7],
  redline: [0, 7],
  fair: [4, 6, 7, 8],
  home1: [1, 5, 10, 15],
  home2: [1, 3, 7, 10],
  home3: [0, 7, 8, 10, 15],
  home4: [3, 7, 9, 13],
  home5: [0, 4, 6, 9, 10]
};
run(async p => {
  for (let [id, beats] of Object.entries(list))
    for (let i of beats) {
      let data = await p.evaluate(async ([id, i]) => {
        roll(id, i, id === 'home5' && i === 10 ? 9 : 1.5);
        await tick(40);
        await tick(40);
        return read()
      }, [id, i]);
      fs.writeFileSync(dir + '/' + id + i + '.jpg', Buffer.from(data, 'base64'));
    }
});
