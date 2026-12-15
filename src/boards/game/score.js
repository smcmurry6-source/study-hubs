// Flow counts consecutive Sure wins. The current multiplier applies before a tier changes.
function score({conf, correct, flow, skim}){
  const mult = 1 + Math.floor(flow / 2) / 2;
  let care = 0;
  if (conf === 'sure') {
    care = (correct ? 3 : -3) * mult;
    flow = !correct ? 0 : skim ? flow : Math.min(8, flow + 1);
  } else if (conf === 'unsure') care = correct ? 1 : -0.5;
  else if (conf !== 'guess') throw new Error('Unknown confidence');
  return { care: skim ? Math.min(0, care) : care, flow };
}
function rushed(q, milliseconds){
  const words = [q.stem, ...q.choices].join(' ').trim().split(/\s+/).length;
  return milliseconds < Math.max(2000, words * 1000 / 15);
}
if (typeof module !== 'undefined') module.exports = {score, rushed};
