/* ============ THE HUB ENGINE, on first use: the full-length exam (widget/mock-exam.js + widget/mock-exam.css) ============
   A hub whose core.json has mock.exam (the boards hub's INBDE: six sections over two days) offers the whole exam on the
   mock's page, and shorter ones at the same pace: { final, mix: [{ label, share, cc: [1, 15] }],
   sizes: [{ id, name, label, sections: [{ kind: "standalone" | "cases", n, min, day, brk }] }] }.
   tools/hub-next/build.mjs checks it; a hub without it never fetches this file.

   Every question is drawn when section 1 starts, so none comes up twice: whole cases first, then standalone questions
   that bring the paper to the published shares (mix, by each question's cc). Cases and questions not met yet go first, then
   the ones met longest ago (tools/boards/exam-forms.mjs draws papers by the hundred to check it). A section runs as
   a timed exam block (widget/hub-bank.js, startBlock) and is recorded, and paid, when it is handed in: no server session
   outlives six hours, and nothing is lost if the rest is never taken. Its score is held here until the last section, as
   on the exam. Each size keeps its own place on this device (STATE.exams[size id]), so a short one fits between two
   sections of the full one: { t0, secs: [[qid, ...], ...], done: [a handed-in section], end }.
   ============ */
window.SH_MOCKEXAM = function(HX){
  "use strict";
  var $ = HX.$, esc = HX.esc, icon = HX.icon, pl = HX.pl, track = HX.track, STATE = HX.STATE, QBY = HX.QBY, B = HX.mockPart;
  var X = HX.CORE.mock.exam, E = X.sizes[0];   /* E: the size on screen */
  function pickSize(id){ E = X.sizes.filter(function(s){ return s.id === id; })[0] || X.sizes[0]; }

  function eligible(q){ return !!q && HX.isExamLec(q.lec) && q.type === "mcq"; }
  function groupOf(q){
    var n = +String(q.cc || "").replace(/\D/g, ""), at = -1;
    (X.mix || []).forEach(function(g, i){ if (n >= g.cc[0] && n <= g.cc[1]) at = i; });
    return at;
  }
  function sum(a){ return a.reduce(function(x, y){ return x + y; }, 0); }

  /* ---------- the paper ---------- */
  function paper(){
    var mix = X.mix && X.mix.length ? X.mix : [{ share: 1 }], total = sum(E.sections.map(function(s){ return s.n; }));
    var g = function(id){ return Math.max(0, groupOf(QBY[id])); }, held = {}, last = {};
    /* another size's sections still to come: their questions go last, so they are still new when it gets to them */
    X.sizes.forEach(function(s){ var o = now(s.id); if (o && s !== E && !over(o)) o.secs.slice(o.done.length).forEach(function(ids){ ids.forEach(function(id){ held[id] = 1; }); }); });
    /* the sections handed in and still on this device: met after anything else answered that day */
    X.sizes.forEach(function(s){ var o = now(s.id); if (o) o.done.forEach(function(m){ (m.ids || []).forEach(function(id){ last[id] = 1; }); }); });
    /* when a question was last met, as text that sorts: "" never, "0" before days were kept, then the day, "~" about to be asked */
    var met = function(id){ var a = HX.ansOf(id); return held[id] ? "~" : a || last[id] ? (a && a.day || "0") + (last[id] ? "+" : "") : ""; };
    var got = mix.map(function(){ return 0; }), secs = E.sections.map(function(){ return []; });
    var nCase = sum(E.sections.map(function(s){ return s.kind === "cases" ? s.n : 0; }));
    var pool = HX.shuffled(HX.CORE.cases || []).filter(function(c){ return c.items.every(function(id){ return eligible(QBY[id]); }); });
    /* a case was last met when any question of it was */
    var age = {}; pool.forEach(function(c){ age[c.id] = c.items.map(met).sort().pop(); });
    /* which counts whole cases can still add up to, so a section comes out at exactly its number */
    function reach(cs, n){ var ok = [true]; cs.forEach(function(c){ for (var r = n; r >= c.items.length; r--) if (ok[r - c.items.length]) ok[r] = true; }); return ok; }
    E.sections.forEach(function(s, i){
      if (s.kind !== "cases") return;
      /* only as many patients as can fill the section exactly, never met or met longest ago: otherwise its last few
         questions can take a patient from the paper before */
      var ages = pool.map(function(c){ return age[c.id]; }).sort(), from = pool, ok = reach(pool, s.n), left = s.n;
      while (left > 0 && !ok[left]) left--;
      ages.some(function(a, k){
        if (a === ages[k + 1]) return false;
        var p = pool.filter(function(c){ return age[c.id] <= a; });
        return reach(p, left)[left] && (from = p);
      });
      while (left > 0) {
        var best = -1, top = -Infinity, first = "";
        from.forEach(function(c, k){
          var len = c.items.length; if (len > left) return;
          /* the patient met longest ago, or never; among those, how far behind its share each question's group is */
          var m = age[c.id], v = sum(c.items.map(function(id){ var x = g(id), w = nCase * mix[x].share; return w ? (w - got[x]) / w : -1; })) / len;
          if ((best < 0 || m < first || (m === first && v > top)) && reach(from.filter(function(o){ return o !== c; }), left - len)[left - len]) { top = v; first = m; best = k; }
        });
        if (best < 0) break;
        var c = from[best];
        from = from.filter(function(o){ return o !== c; }); pool = pool.filter(function(o){ return o !== c; });
        secs[i] = secs[i].concat(c.items); left -= c.items.length;
        c.items.forEach(function(id){ got[g(id)]++; });
      }
    });
    /* the standalone questions make up each group's total; a group that runs short is topped up from the others */
    var bags = mix.map(function(){ return []; });
    HX.shuffled(HX.QS.filter(function(q){ return eligible(q) && !q.case; })).forEach(function(q){ bags[g(q.id)].push(q.id); });
    bags.forEach(function(b){ b.sort(function(a, c){ var x = met(a), y = met(c); return x < y ? -1 : x > y ? 1 : 0; }); });
    var need = total - nCase, take = mix.map(function(){ return 0; });
    for (var k = 0; k < need; k++) {
      var at = -1, gap = -Infinity;
      mix.forEach(function(m, x){ var d = total * m.share - got[x] - take[x]; if (take[x] < bags[x].length && d > gap) { gap = d; at = x; } });
      if (at < 0) break;
      take[at]++;
    }
    /* dealt a group at a time to the section with the most room, so every section has the same spread */
    var alone = E.sections.map(function(s, i){ return { i: i, n: s.kind === "cases" ? 0 : s.n }; }).filter(function(s){ return s.n; });
    bags.forEach(function(b, x){ HX.shuffled(b.slice(0, take[x])).forEach(function(id){
      var to = alone.reduce(function(a, s){ return (s.n - secs[s.i].length) / s.n > (a.n - secs[a.i].length) / a.n ? s : a; });
      secs[to.i].push(id);
    }); });
    alone.forEach(function(s){ secs[s.i] = HX.shuffled(secs[s.i]); });
    return secs;
  }

  /* ---------- where it stands ---------- */
  function now(id){ var x = (STATE.exams || {})[id || E.id]; return x && Array.isArray(x.secs) && Array.isArray(x.done) ? x : null; }
  function over(x){ return !!x.end || x.done.length >= x.secs.length; }
  function name(i){ return "Section " + (i + 1); }
  function kind(s){ return s.kind === "cases" ? "case questions" : "standalone questions"; }
  function start(el){
    var x = now(), fresh = !x || over(x);
    if (fresh) x = (STATE.exams = STATE.exams || {})[E.id] = { t0: Date.now(), secs: paper(), done: [] };
    var i = x.done.length, s = E.sections[i];
    B.startBlock({ id: "exam", exam: E.id, label: E.name + " · " + name(i) + " of " + x.secs.length, lim: s.min * 60,
      ids: x.secs[i].filter(function(id){ return QBY[id]; }) });
    track("mock:start"); track("mock:exam=" + (fresh ? "start-" + E.id : "section"));
    HX.drawQuestions(el, "mock"); window.scrollTo(0, 0);
  }
  function finish(){
    var x = now(); if (!x || x.told) return;
    x.end = x.end || Date.now(); x.told = 1; HX.saveNow();
    var all = results(x), by = {};
    all.rows.forEach(function(r){ var b = by[r.q.lec] = by[r.q.lec] || { label: HX.lecName(r.q.lec), correct: 0, total: 0 }; b.total++; if (r.ok) b.correct++; });
    track("mock:exam=done");
    /* the server saved each section's score when it was handed in: this is only the card, and the trophies for the whole */
    document.dispatchEvent(new CustomEvent("sh:mock-done", { detail: { correct: all.right, total: all.rows.length, session: "exam",
      byLec: HX.LECS.filter(function(l){ return by[l.id]; }).map(function(l){ return by[l.id]; }) } }));
  }
  function results(x){
    var rows = [];
    x.done.forEach(function(m, i){ m.ids.forEach(function(id){ if (QBY[id]) rows.push({ q: QBY[id], ok: !!m.res[id], sec: i }); }); });
    return { rows: rows, right: rows.filter(function(r){ return r.ok; }).length };
  }
  /* every handed-in section as one, showing only the misses (the results card's "See what I missed" finds this button too) */
  function whole(x){
    var m = { block: "exam", exam: E.id, label: E.label, ids: [], order: {}, picks: {}, res: {}, submitted: true, onlyMissed: true, t0: 0, tEnd: 0, lim: 0 };
    x.done.forEach(function(d){
      m.ids = m.ids.concat(d.ids); m.tEnd += d.tEnd - d.t0; m.lim += d.lim;
      ["order", "picks", "res"].forEach(function(k){ Object.assign(m[k], d[k]); });
    });
    return m;
  }
  function pct(a, b){ return b ? Math.round(a / b * 100) + "%" : "–"; }
  function tally(rows){ var n = rows.filter(function(r){ return r.ok; }).length; return '<td class="r num">' + n + " of " + rows.length + '</td><td class="r num">' + pct(n, rows.length) + "</td>"; }
  function table(head, cols, body){
    return '<div class="tbl-wrap"><table><thead><tr><th scope="col">' + head + "</th>" + cols.map(function(c){ return '<th scope="col" class="r">' + c + "</th>"; }).join("") + "</tr></thead><tbody>" + body + "</tbody></table></div>";
  }

  /* ---------- the panel on the mock's page ---------- */
  function draw(slot, el){
    pickSize(STATE.ui.examSize);
    var x = now(), done = x ? x.done.length : 0, finished = !!x && over(x);
    if (finished && !x.told) finish();
    var n = sum(E.sections.map(function(s){ return s.n; })), mins = sum(E.sections.map(function(s){ return s.min; }));
    var head = '<h2 id="mkExam">' + esc(E.label) + "</h2>" + (X.sizes.length < 2 ? "" :
      '<span class="seg seg-size" role="group" aria-label="Exam length">' + X.sizes.map(function(s){
        return '<button type="button" data-mkx="size" data-size="' + esc(s.id) + '" aria-pressed="' + (s === E) + '">' + esc(s.name) + "</button>"; }).join("") + "</span>");
    if (finished) {
      var R = results(x);
      slot.innerHTML = '<section class="panel mk-exam" aria-labelledby="mkExam">' + head +
        '<p class="mk-exam-score num"><b>' + pct(R.right, R.rows.length) + "</b> " + R.right + " of " + pl(R.rows.length, "question") + " right" +
          (done < x.secs.length ? " in " + done + " of " + x.secs.length + " sections" : "") + "</p>" +
        (X.final ? '<p class="note">' + esc(X.final) + "</p>" : "") +
        "<h3>By section</h3>" + '<ol class="mk-exam-list">' + x.done.map(function(m, i){
          var rs = R.rows.filter(function(r){ return r.sec === i; }), k = rs.filter(function(r){ return r.ok; }).length;
          return '<li class="mk-exam-sec"><span><b>' + name(i) + "</b> " + kind(E.sections[i] || {}) + '</span><span class="num">' + k + " of " + rs.length + " · " + pct(k, rs.length) + " · " + B.clockTime(Math.round((m.tEnd - m.t0) / 1000)) + "</span>" +
            '<button class="btn" type="button" data-mkx="review" data-i="' + i + '" aria-label="Review section ' + (i + 1) + '">Review</button></li>'; }).join("") + "</ol>" +
        ((X.mix || []).length ? "<h3>By part of the exam</h3>" + table("Part", ["Right", "Score"], X.mix.map(function(g, k){
          return '<tr><th scope="row">' + esc(g.label) + "</th>" + tally(R.rows.filter(function(r){ return groupOf(r.q) === k; })) + "</tr>"; }).join("")) : "") +
        "<details><summary>By " + (HX.GROUPS ? "unit" : "lecture") + "</summary>" + table(HX.GROUPS ? "Unit" : "Lecture", ["Right", "Score"], HX.LECS.map(function(l){
          var rs = R.rows.filter(function(r){ return r.q.lec === l.id; });
          return rs.length ? '<tr><th scope="row">' + esc(HX.lecName(l.id)) + "</th>" + tally(rs) + "</tr>" : ""; }).join("")) + "</details>" +
        '<div class="qc-go">' + (R.right < R.rows.length ? '<button class="btn btn-primary" type="button" data-mkx="misses" data-onlymissed>Go over all ' + pl(R.rows.length - R.right, "miss", "misses") + "</button>" : "") +
          '<button class="btn" type="button" data-mkx="start">Start a new exam</button></div></section>';
    } else {
      var next = E.sections[done], brk = done && E.sections[done - 1].brk, newDay = done && next.day !== E.sections[done - 1].day;
      slot.innerHTML = '<section class="panel mk-exam" aria-labelledby="mkExam">' + head +
        "<p>" + pl(n, "question") + " in " + E.sections.length + " timed sections, " + Math.floor(mins / 60) + " h" + (mins % 60 ? " " + mins % 60 + " min" : "") + " of testing" + ((X.mix || []).length ? ", spread like the real exam" : "") + ".</p>" +
        '<ol class="mk-exam-list">' + E.sections.map(function(s, i){
          return '<li class="mk-exam-sec' + (i === done && x ? " is-next" : "") + '"><span><b>' + name(i) + "</b> " + s.n + " " + kind(s) + (s.day ? " · day " + s.day : "") + '</span><span class="num">' +
            (i < done ? icon("check", 16) + "Handed in" : s.min + " min") + "</span></li>"; }).join("") + "</ol>" +
        '<p class="note">' + (x ? (newDay ? "That's the end of day " + E.sections[done - 1].day + ". Come back for day " + next.day + " when you're ready." : brk ? "On the real exam you'd get a break of up to " + brk + " minutes here." : "") + " Nothing is timed between sections. Scores wait until the end."
          : "Take one section at a time, over as many days as you like. Once a section starts its clock keeps running, even if you leave, and it hands itself in at zero. Answers count toward your progress as each section is handed in; scores wait until the end.") + "</p>" +
        '<div class="qc-go"><button class="btn btn-primary" type="button" data-mkx="start">' + icon("clock", 18) + "Start section " + (done + 1) + " · " + B.clockTime(next.min * 60) + "</button>" +
          (done ? '<button class="btn btn-text" type="button" data-mkx="end">End here and see my score</button>' : "") + "</div></section>";
    }
    slot.onclick = function(e){
      var b = e.target.closest("[data-mkx]"); if (!b) return;
      var a = b.getAttribute("data-mkx"), y = now();
      if (a === "size") {
        STATE.ui.examSize = b.getAttribute("data-size"); HX.saveState(); draw(slot, el);
        var on = $('[data-mkx="size"][aria-pressed="true"]', slot); if (on) on.focus();
      } else if (a === "start") {
        if (finished && !b.hasAttribute("data-confirm")) { b.setAttribute("data-confirm", "1"); b.textContent = "This clears these results. Start?"; return; }
        b.disabled = true;
        HX.whenWidget("shGame", function(){ if (b.isConnected && !STATE.mock) start(el); });
      } else if (a === "end") {
        if (!b.hasAttribute("data-confirm")) { b.setAttribute("data-confirm", "1"); b.textContent = "Skip the other sections?"; return; }
        y.end = Date.now(); HX.saveNow(); track("mock:exam=early"); draw(slot, el); window.scrollTo(0, 0);
      } else if (a === "review" || a === "misses") {
        STATE.mock = a === "review" ? Object.assign({}, y.done[+b.getAttribute("data-i")]) : whole(y);
        track("mock:exam=review"); HX.drawQuestions(el, "mock"); window.scrollTo(0, 0);
      }
    };
  }
  return { draw: draw };
};
