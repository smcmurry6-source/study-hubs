/* ============ THE HUB ENGINE, on first use: the Cases set (widget/case-sets.js + widget/case-sets.css) ============
   A case set is 2 to 6 questions on one patient, in the order of the visit, sharing one patient box (core.json's cases:
   { id, box: [[label, value], ...], items: [qid, ...] } and optionally title, pcase (a drawn dental case, widget/cases.js)
   and stim (figure keys from the hub's figures); each of its questions carries the case's id as `case`). Built for the
   boards hub's INBDE-style cases (docs/boards/tasks/T-10.md on claude/boards-hub; ENGINE_PLAN section 2), for any hub
   that has case sets: a hub without them never shows the set, and nothing here loads.

   #questions/cases lists the cases; #questions/cases/<id> walks one, as on the exam: the box once at the top (on a phone,
   folded to its first line from question 2 on: a box could push question 1 a screen and a half down), then one
   question at a time with no feedback. Each pick is kept on the device (STATE.cases), so you come back to the question
   you left. After the last one, every answer is recorded through the one answer path in order, context "case" (one
   answered event each, the way the mock sends its answers at the end, so Timmy, the streak and the sounds react only
   when the feedback opens), and the questions come back with their verdicts and explanations, in order. A done case can
   be looked over again (nothing is recorded twice) or done again from question 1.

   The questions keep their place elsewhere: the bank, Missed and the drill show a case's question on its own card with
   the box and "Same patient · n of m" (widget/hub-bank.js) and never open this set.

   Every button carries a fixed data-cs name, so click counts never record a pick. hub-bank.js fetches this file and
   its stylesheet the first time Cases opens (window.SH_CASESETS(HX)), with the hub's figures when a case has a drawing.
   ============ */
window.SH_CASESETS = function(HX){
  "use strict";
  var $ = HX.$, esc = HX.esc, h = HX.h, icon = HX.icon, pl = HX.pl, track = HX.track, STATE = HX.STATE, P = HX.qParts;

  /* the cases whose questions are all in the bank, in lecture order (by each case's first question), then as written */
  function all(){
    var pos = {}; HX.LECS.forEach(function(l, i){ pos[l.id] = i; });
    var at = function(c){ var q = HX.QBY[c.items[0]]; return q && pos[q.lec] != null ? pos[q.lec] : 1e9; };
    return (HX.CORE.cases || []).map(function(c, i){ return { c: c, i: i }; })
      .filter(function(x){ var c = x.c; return c && c.id && Array.isArray(c.items) && c.items.length && c.items.every(function(id){ return HX.QBY[id]; }); })
      .sort(function(a, b){ return at(a.c) - at(b.c) || a.i - b.i; }).map(function(x){ return x.c; });
  }
  function byId(id){ return all().filter(function(c){ return c.id === id; })[0] || null; }
  /* a case's progress on this device, STATE.cases[id]: a, each answered question's pick and how its card was shown
     (p: the choice, or the ticked ones; f: the card's version, statement order and choice order, so the feedback shows it
     the same way); done, its answers were recorded; res, which were right. at is worked out: the first question with no
     answer. A question the case no longer has is dropped; a done case that gained one is open again */
  function prog(c, make){
    var S = STATE.cases;
    if (!S || typeof S !== "object") { if (!make) return null; S = STATE.cases = {}; }
    var p = S[c.id];
    if (!p || typeof p !== "object") { if (!make) return null; p = S[c.id] = { a: {} }; }
    if (!p.a || typeof p.a !== "object") p.a = {};
    Object.keys(p.a).forEach(function(id){ if (c.items.indexOf(id) < 0) delete p.a[id]; });
    var at = 0; while (at < c.items.length && p.a[c.items[at]]) at++;
    p.at = at;
    if (p.done && at < c.items.length) p.done = 0;
    return p;
  }
  function rightOf(c, p){ return c.items.filter(function(id){ return p.res && p.res[id]; }).length; }
  function rows(c){ return P.caseRows(c) || []; }
  /* its name in the list: the case's title, or its box's first line ("Male, 58 years old") */
  function title(c){ var r = rows(c)[0]; return c.title || (r ? r[1] : "Case"); }
  function line(r){ return r ? r[0] + ": " + r[1] : ""; }
  function lecs(c){ var seen = {}; return c.items.map(function(id){ return HX.QBY[id].lec; }).filter(function(l){ if (seen[l]) return false; seen[l] = 1; return true; }); }
  function phone(){ try { return matchMedia("(max-width: 639px)").matches; } catch (e) { return false; } }

  /* the box, once, above the questions: open, or folded to its first line (tap to open) */
  function boxHTML(c, open){
    var r = rows(c), figs = P.caseFigsHTML(c);
    return '<details class="cs-box"' + (open ? " open" : "") + ' data-csbox><summary data-cs="box"><span class="cs-box-t">' + icon("notes", 18) + "<b>Patient box</b></span>" +
      '<span class="cs-box-s note">' + esc(line(r[0])) + '</span><span class="chev" aria-hidden="true">' + icon("chevron", 16) + "</span></summary>" +
      '<div class="pbox">' + (r.length ? P.rowsHTML(r) : "") + figs + "</div></details>";
  }
  function headHTML(c, what){
    return '<div class="cs-head"><a class="btn btn-text cs-back" href="#questions/cases" data-cs="back">' + icon("chevron", 16, "flip") + "All cases</a>" +
      '<h2 class="cs-title">' + esc(title(c)) + '</h2><p class="note cs-what">' + what + "</p></div>";
  }
  /* under a bar stuck to the top of the screen, as the bank's list does (toListTop in hub-bank.js) */
  function into(el, smooth){
    if (!el) return;
    var top = 0;
    Array.prototype.forEach.call(document.querySelectorAll(".hx-bar, .hx-strip"), function(b){ var r = b.getBoundingClientRect(); if (r.top <= 1 && r.bottom < innerHeight / 2) top = Math.max(top, r.bottom); });
    top += parseFloat(HX.docEl.style.getPropertyValue("--boss-h")) || 0;
    window.scrollTo({ top: Math.max(0, scrollY + el.getBoundingClientRect().top - top - 12), behavior: smooth && !HX.reduced ? "smooth" : "auto" });
  }

  /* ---------- the list ---------- */
  function drawList(host, el){
    var list = all(), sum = $(".qsum", el);
    if (!list.length) {
      if (sum) sum.innerHTML = "";
      host.innerHTML = P.emptyHTML("No cases yet", "Case sets show up here once a lecture that has them opens.", '<a class="btn btn-primary" href="#questions" data-cs="bank">Practice questions</a>');
      return;
    }
    if (sum) sum.innerHTML = '<p class="sumline"><b class="num">' + list.length + "</b> " + (list.length === 1 ? "case" : "cases") + ". Each is one patient with a few questions in the order of the visit. Answer them all, then see how you did and why, one by one.</p>";
    host.innerHTML = '<ul class="cs-list">' + list.map(function(c){
      var p = prog(c), n = c.items.length, href = "#questions/cases/" + encodeURIComponent(c.id), st, acts;
      if (p && p.done) {
        st = '<span class="cs-st is-done">' + icon("check", 16) + "Done · " + rightOf(c, p) + " of " + n + " right</span>";
        acts = '<a class="btn" href="' + href + '" data-cs="review">See how you did</a><button class="btn btn-primary" type="button" data-cs="again">' + icon("retry", 18) + "Do it again</button>";
      } else if (p && p.at > 0) {
        st = '<span class="cs-st is-on">Question ' + (p.at + 1) + " of " + n + "</span>";
        acts = '<a class="btn btn-primary" href="' + href + '" data-cs="continue">Continue' + icon("chevron", 18) + "</a>";
      } else {
        st = '<span class="cs-st">' + pl(n, "question") + "</span>";
        acts = '<a class="btn btn-primary" href="' + href + '" data-cs="start">Start the case' + icon("chevron", 18) + "</a>";
      }
      var r = rows(c);
      return '<li class="cs-item panel" data-case="' + esc(c.id) + '"><div class="cs-item-h"><h3>' + esc(title(c)) + "</h3>" + st + "</div>" +
        (r[c.title ? 0 : 1] ? '<p class="cs-item-l note">' + esc(line(r[c.title ? 0 : 1])) + "</p>" : "") +
        '<p class="cs-item-m">' + lecs(c).map(function(l){ return HX.lecChip(l); }).join("") + '</p><div class="qc-go">' + acts + "</div></li>";
    }).join("") + "</ul>";
    host.onclick = function(e){
      var b = e.target.closest("[data-cs]"); if (!b || !host.contains(b)) return;
      var k = b.getAttribute("data-cs"), it = b.closest("[data-case]"), c = it && byId(it.getAttribute("data-case"));
      if (k === "start" || k === "continue" || k === "review") track("bank:case-" + k);
      if (k === "again" && c) { again(c); HX.go("questions/cases/" + encodeURIComponent(c.id)); }
    };
  }
  function again(c){ if (STATE.cases) delete STATE.cases[c.id]; HX.saveNow(); track("bank:case-again"); }

  /* ---------- one case: a question at a time, held ---------- */
  function drawCase(host, el, c, moved){
    var p = prog(c, true), n = c.items.length, sum = $(".qsum", el);
    if (sum) sum.innerHTML = "";
    if (p.done) { drawDone(host, el, c, p); return; }
    /* every question answered but not recorded (the page closed on the last one): record them now */
    if (p.at >= n) { finish(host, el, c, p); return; }
    var at = p.at, last = at === n - 1, q = HX.QBY[c.items[at]];
    host.innerHTML = '<div class="cs">' + headHTML(c, "Question " + (at + 1) + " of " + n + " · no feedback until the last one") +
      boxHTML(c, !(phone() && at > 0)) + '<div class="cs-q" data-csq></div>' +
      '<div class="qc-go cs-go"><button class="btn btn-primary" type="button" data-cs="' + (last ? "finish" : "next") + '" disabled>' + (last ? "Finish the case" : "Next question") + icon("chevron", 18) + "</button>" +
      '<span class="note">' + (last ? "Then all " + n + " come back with how you did and why." : "Your answer is kept. You can't come back to it.") + "</span></div></div>";
    var nb = $("[data-cs=next], [data-cs=finish]", host);
    var cd = HX.card(q, { ctx: "case", hold: true, own: true, num: at + 1, of: n, onPick: function(pk){ nb.disabled = !pk.length; } });
    $("[data-csq]", host).appendChild(cd);
    nb.addEventListener("click", function(){
      var pk = cd.__picks ? cd.__picks() : []; if (!pk.length) return;
      p.a[q.id] = { p: q.type === "multi" ? pk : pk[0], f: cd.__fix || null };
      HX.saveNow();
      if (last) { finish(host, el, c, p); return; }
      drawCase(host, el, c, true);
    });
    /* after Next, the new question into view (on a phone the folded box is just above it), and keyboard focus to it */
    if (moved) {
      var r = cd.getBoundingClientRect();
      if (phone()) into($("[data-csbox]", host), true); else if (r.top < 0 || r.top > innerHeight * 0.6) into(cd, true);
      try { cd.setAttribute("tabindex", "-1"); cd.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  /* ---------- the feedback: every answer recorded in order, then shown with its explanation ---------- */
  function resultsHTML(c, what){
    return '<div class="cs">' + headHTML(c, what) + '<div class="cs-score panel" data-csscore tabindex="-1"></div>' + boxHTML(c, !phone()) +
      '<ol class="cs-res" data-csres></ol><div class="qc-go cs-go cs-end">' +
      '<button class="btn" type="button" data-cs="again">' + icon("retry", 18) + "Do it again</button>" +
      '<a class="btn btn-primary" href="#questions/cases" data-cs="list">All cases</a></div></div>';
  }
  function scoreHTML(got, n, xp, paid){
    var pct = Math.round(100 * got / n);
    return '<p class="cs-score-n"><b class="num">' + got + " of " + n + "</b> right<span class=\"num\"> · " + pct + "%</span>" + (paid ? '<span class="xp num">+' + xp + " XP</span>" : "") + "</p>" +
      '<p class="note">' + (got === n ? "Every question on this patient right." : got ? "Each question below says why, in the order of the visit." : "Each question below says why, in the order of the visit. Do it again once you've read them.") + "</p>";
  }
  function cards(host, el, c, p, o){
    var ol = $("[data-csres]", host), n = c.items.length;
    c.items.forEach(function(id, i){
      var q = HX.QBY[id], a = p.a[id] || {}, li = h('<li class="cs-r"></li>');
      ol.appendChild(li);
      var opt = { ctx: "case", fix: a.f, own: true, noAgain: true, num: i + 1, of: n };
      if (o.record) { opt.replay = a.p; opt.quiet = true; opt.onAnswer = o.onAnswer; } else opt.review = { p: a.p };
      var cd = HX.card(q, opt);
      li.appendChild(cd);
      if (cd.__play) cd.__play();
      /* "Find this in the notes" under a miss, as the bank's cards get it (widget/v3.js) */
      if (o.missed(id) && window.shNoteJump) { try { window.shNoteJump(cd, id); } catch (e) {} }
    });
    var end = $(".cs-end [data-cs=again]", host);
    if (end) end.addEventListener("click", function(){ again(c); drawCase(host, el, c); into(host); });
  }
  function finish(host, el, c, p){
    if (p.done) { drawDone(host, el, c, p); return; }
    /* marked done first and kept: a second tap or a reload never records the case twice */
    p.done = 1; p.res = {}; p.t = Date.now(); HX.saveNow();
    var n = c.items.length, got = 0, xp = 0, met = false, mult = 1;
    host.innerHTML = resultsHTML(c, "Done · your answers and why");
    cards(host, el, c, p, { record: true, missed: function(id){ return !p.res[id]; }, onAnswer: function(e, q, right, rec){
      p.res[q.id] = right ? 1 : 0; if (right) got++;
      if (rec) { xp += rec.xp || 0; met = met || !!rec.met; mult = Math.max(mult, rec.mult || 1); }
    } });
    HX.saveNow();
    var sc = $("[data-csscore]", host);
    sc.innerHTML = scoreHTML(got, n, xp, true);
    /* the case's XP flies once, from its score */
    if (HX.reward) HX.reward(sc, null, { xp: xp, met: met, mult: mult });
    track("bank:case-done");
    into(sc); try { sc.focus({ preventScroll: true }); } catch (e) {}
  }
  function drawDone(host, el, c, p){
    host.innerHTML = resultsHTML(c, "Done · " + (p.t ? "finished " + new Date(p.t).toLocaleDateString("en-US", { month: "short", day: "numeric" }) : "your answers and why"));
    cards(host, el, c, p, { record: false, missed: function(id){ return !(p.res && p.res[id]); } });
    $("[data-csscore]", host).innerHTML = scoreHTML(rightOf(c, p), c.items.length, 0, false);
  }

  function draw(host, el, id){
    var c = id ? byId(id) : null;
    if (id && !c) { HX.toast("That case isn't in this hub any more.", "info"); history.replaceState(null, "", "#questions/cases"); }
    if (c) drawCase(host, el, c); else drawList(host, el);
  }
  return { draw: draw, all: all };
};
