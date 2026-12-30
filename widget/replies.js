/* study-hubs replies + inbox. When a report ("Report an issue" / the Report button on a question) or a suggestion
   someone sent has been dealt with, they're told once in a pop-up, with the reply written when it was resolved (for a
   question report, what was fixed). Notices to everyone (site_notices, posted from the admin Inbox's "Tell everyone")
   pop up once per device (sh_notice_seen) while they're live, on whichever page is opened first. Everything also stays
   in one Inbox (replies 90 days, notices 60), the same on every hub and the dashboard; a notice's hub only labels it.
   Any [data-sh-inbox] element opens it; .sh-inbox-badge elements show the unread count. Data: get_my_inbox_v2 (the replies, notices and the idea board's status notes, kind "idea"); reading a reply calls mark_reply_seen.
   The live survey (get_my_survey) also waits at the top of the Inbox until it's answered, so "Later" on the dashboard's
   survey pop-up (or never seeing it) still leaves it one tap away; it counts as unread until the Inbox is opened
   (sh_survey_seen) and is answered right there (submit_survey_v2). shReplies.refresh() reloads after the pop-up is used.
   A new idea on the idea board (Sam, 2026-12-01) pops up once per device, after the replies and notices: the idea as the
   board's note (shIdeas.note, widget/ideas.js) and a button to the board, which opens on it. The bootstrap's ideas_new
   (migration_v107) lists the newest three someone else posted in 14 days; sh_idea_seen keeps the ones this device was
   told about, and a device's first look only notes what's there, so the notice is for coming back after an idea is
   posted. It stays out of the Inbox: the board is where ideas live.
   Used by widget/v3.js (hubs) and the dashboard:
     shReplies.start({ sb: supabaseClient, visitor: "..." or null, hub: "perio" | "dashboard" }) */
(function(){
  "use strict";
  if (window.shReplies) return;
  function hubLabel(id){
    if (!id) return "";
    if (id === "dashboard") return "Study Hubs";
    var hub = window.SH_HUB, tints = window.SH_DASH_ART && window.SH_DASH_ART.tints;
    if (hub && hub.hub === id && hub.name) return hub.name;
    if (tints && tints[id] && tints[id].name) return tints[id].name;
    return String(id).split("-").map(function(w){ return /^exam\d+$/.test(w) ? "Exam " + w.slice(4) : w.charAt(0).toUpperCase() + w.slice(1); }).join(" ");
  }
  var SEEN_KEY = "sh_notice_seen", IDEA_SEEN = "sh_idea_seen";
  var TOKENS = "--r-bg:var(--surface,#fff);--r-ink:var(--ink,#15202A);--r-ink2:var(--ink-soft,var(--ink-2,#4A5864));" +
    "--r-line:var(--line,rgba(0,0,0,.12));--r-good:var(--good,#1F8A5B);--r-accent:var(--accent,var(--focus,#2F6FD6));" +
    "--r-bg2:var(--surface-2,rgba(127,127,127,.08));" +
    "font-family:var(--font-body,var(--sans,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif));font-size:14.5px;line-height:1.45;color:var(--r-ink);";
  var CSS =
    ".sh-reply,.sh-inbox{" + TOKENS + "}" +
    ".sh-reply *,.sh-inbox *{box-sizing:border-box;}" +
    /* bottom-right, like a notification: above the hub tools button (desktop) or the phone bar */
    ".sh-reply{position:fixed;right:16px;bottom:calc(var(--sh-tabbar-h,0px) + 16px + env(safe-area-inset-bottom,0px));z-index:10001;" +
    "width:min(400px,calc(var(--r-vw,100vw) - 32px));max-height:calc(var(--r-vh,100vh) - var(--sh-tabbar-h,0px) - 48px);overflow:hidden;display:flex;flex-direction:column;box-sizing:border-box;padding:16px 18px 14px;border-radius:16px;" +
    "background:var(--r-bg);border:1px solid var(--r-line);" +
    "box-shadow:0 2px 6px rgba(20,16,12,.08),0 18px 44px -14px rgba(20,16,12,.4);animation:shReplyIn .28s ease-out;}" +
    "@media (max-width:560px){.sh-reply{right:12px;left:12px;width:auto;}}" +
    "@keyframes shReplyIn{from{opacity:0;transform:translateY(10px);}to{opacity:1;transform:none;}}" +
    ".sh-reply-top{display:flex;align-items:center;gap:8px;margin:0 28px 8px 0;font-weight:700;font-size:15.5px;}" +
    ".sh-reply-top svg{flex:none;width:20px;height:20px;color:var(--r-good);}" +
    ".sh-reply-x{position:absolute;top:8px;right:8px;width:32px;height:32px;border:0;border-radius:50%;background:transparent;" +
    "color:var(--r-ink2);font-size:22px;line-height:1;cursor:pointer;}" +
    ".sh-reply-x:hover{background:var(--r-bg2);}" +
    ".sh-reply-meta{font-size:12.5px;color:var(--r-ink2);margin-bottom:8px;}" +
    ".sh-reply-you{font-size:13px;color:var(--r-ink2);border-left:3px solid var(--r-line);padding:2px 0 2px 10px;margin:0 0 10px;" +
    "white-space:pre-wrap;overflow-wrap:anywhere;}" +
    ".sh-reply-msg{white-space:pre-wrap;overflow-wrap:anywhere;margin:0 0 12px;}" +
    /* in the pop-up only the message scrolls, so the buttons stay on screen at any text size */
    ".sh-reply > *{flex:none;}.sh-reply > .sh-reply-msg{flex:0 1 auto;min-height:3em;overflow:auto;}" +
    ".sh-reply-row{display:flex;align-items:center;justify-content:flex-end;gap:10px;}" +
    ".sh-reply-count{margin-right:auto;font-size:12.5px;color:var(--r-ink2);}" +
    ".sh-reply-ok{border:0;border-radius:999px;padding:8px 16px;font:inherit;font-weight:600;font-size:14px;cursor:pointer;" +
    "background:var(--r-ink);color:var(--r-bg);}" +
    /* a new idea: the board's bulb on its sunny disc, the idea as the board's note (its own colors, from widget/ideas.css),
       which scrolls on a short screen with room above it for the pin, and a quiet Got it beside the button to the board */
    ".sh-reply-row{flex-wrap:wrap;}" +
    ".sh-reply-top .sh-reply-bulb{flex:none;display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--sun-ink,#7a5300);color:var(--sun,#ffe8a3);}" +
    ".sh-reply-top .sh-reply-bulb svg{width:18px;height:18px;color:inherit;}" +
    ".sh-reply > .sh-reply-idea{flex:0 1 auto;min-height:0;overflow:auto;margin:0 -4px 12px;padding:16px 4px 4px;}" +
    ".sh-reply-idea .sh-reply-msg{margin:0;}" +
    ".sh-reply-later{border:0;border-radius:999px;padding:8px 14px;font:inherit;font-weight:600;font-size:14px;cursor:pointer;background:transparent;color:var(--r-ink2);}" +
    ".sh-reply-later:hover{background:var(--r-bg2);color:var(--r-ink);}" +
    /* with a new idea in it, the pop-up sits in the middle of the screen over the Inbox's dimmed page (Sam, 2026-12-01:
       "Id rather it be centered on screen"); a tap on the dimmed page closes it, as the x does */
    ".sh-reply-scrim{position:fixed;inset:0;z-index:10001;background:rgba(10,14,18,.45);animation:shInboxFade .2s ease-out;}" +
    ".sh-reply.is-center{top:16px;right:16px;bottom:16px;left:16px;margin:auto;width:min(420px,calc(var(--r-vw,100vw) - 32px));" +
    "height:-webkit-fit-content;height:fit-content;max-height:calc(var(--r-vh,100vh) - 32px);border-radius:18px;}" +
    ".sh-reply.is-center:focus{outline:none;}" +
    /* inbox: centered sheet on desktop, bottom sheet on phones */
    ".sh-inbox{position:fixed;inset:0;z-index:10002;display:flex;align-items:center;justify-content:center;padding:16px;" +
    "background:rgba(10,14,18,.45);animation:shInboxFade .2s ease-out;}" +
    "@keyframes shInboxFade{from{opacity:0;}to{opacity:1;}}" +
    ".sh-inbox-card{position:relative;width:min(520px,100%);max-height:min(640px,100%);display:flex;flex-direction:column;" +
    "background:var(--r-bg);border:1px solid var(--r-line);border-radius:18px;box-shadow:0 18px 50px -12px rgba(0,0,0,.45);}" +
    ".sh-inbox-head{display:flex;align-items:center;gap:10px;padding:16px 18px 12px;border-bottom:1px solid var(--r-line);}" +
    ".sh-inbox-head h2{margin:0;font-size:18px;font-weight:700;font-family:inherit;flex:1;}" +
    ".sh-inbox-head .sh-reply-x{position:static;}" +
    ".sh-inbox-list{overflow:auto;padding:6px 18px 18px;}" +
    ".sh-inbox-item{padding:14px 0;border-bottom:1px solid var(--r-line);}" +
    ".sh-inbox-item:last-child{border-bottom:0;}" +
    ".sh-inbox-item .sh-reply-top{margin:0 0 4px;font-size:14.5px;}" +
    ".sh-inbox-item .sh-reply-top svg{width:18px;height:18px;}" +
    ".sh-inbox-new{flex:none;font-size:11px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;color:var(--accent-contrast,#fff);" +
    "background:var(--r-accent);border-radius:999px;padding:2px 7px;}" +
    ".sh-inbox-item .sh-reply-msg{margin:0;}" +
    ".sh-inbox-empty{padding:28px 4px;color:var(--r-ink2);text-align:center;}" +
    "@media (max-width:560px){.sh-inbox{align-items:flex-end;padding:0;}" +
    ".sh-inbox-card{width:100%;max-height:88%;border-radius:18px 18px 0 0;padding-bottom:env(safe-area-inset-bottom,0px);}}" +
    "@media (prefers-reduced-motion:reduce){.sh-reply,.sh-inbox,.sh-reply-scrim{animation:none;}}" +
    ".sh-inbox-badge[hidden]{display:none !important;}" +
    /* the survey, answered inside the Inbox */
    ".sh-sv-q{margin:12px 0 0;}.sh-sv-q p{margin:0 0 7px;font-weight:600;font-size:14px;}" +
    ".sh-sv-opts{display:flex;flex-wrap:wrap;gap:6px;}" +
    ".sh-sv-opt{font:inherit;font-size:13.5px;padding:6px 12px;border-radius:999px;border:1px solid var(--r-line);background:var(--r-bg);color:var(--r-ink);cursor:pointer;}" +
    ".sh-sv-opt[aria-pressed=\"true\"]{background:var(--r-ink);border-color:var(--r-ink);color:var(--r-bg);}" +
    ".sh-sv-scale .sh-sv-opt{min-width:40px;}" +
    ".sh-sv-ends{display:flex;justify-content:space-between;font-size:12px;color:var(--r-ink2);margin-top:4px;}" +
    ".sh-inbox textarea{width:100%;min-height:60px;font:inherit;font-size:14px;padding:8px 10px;border-radius:10px;border:1px solid var(--r-line);background:var(--r-bg2);color:var(--r-ink);resize:vertical;}" +
    ".sh-sv-other{margin-top:8px;}" +
    ".sh-sv-send{margin-top:14px;display:flex;justify-content:flex-end;align-items:center;gap:10px;}" +
    ".sh-sv-send .sh-reply-ok[disabled]{opacity:.45;cursor:default;}" +
    ".sh-sv-note{font-size:12.5px;color:var(--r-ink2);margin-right:auto;}" +
    "@media (max-width:560px){.sh-inbox textarea{font-size:16px;}}";
  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="m8 12.5 2.8 2.8L16.5 9.5"/></svg>';
  var CLIPBOARD = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4.5V3h6v1.5M9 10h6M9 14h6M9 18h3"/></svg>';
  /* the idea board's mark (widget/ideas.js, the banner's bulb) */
  var BULB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/></svg>';
  var MEGAPHONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';

  /* the widget appends "  — question <id> · <section>" to a report; show the student only what they typed */
  function ownWords(note){ return String(note || "").replace(/\s+—\s+(question\s+\S+|[a-z-]+\/[\w-]+)(\s+·\s+\S+)?\s*$/i, "").trim(); }
  function qidOf(note){ var m = /—\s+question\s+(\S+)/.exec(String(note || "")); return m ? m[1] : ""; }
  function esc(t){ return String(t == null ? "" : t).replace(/[&<>"']/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function track(k){ try { if (window.shTrack) window.shTrack(k); } catch (e) {} }
  function fmtDate(t){ try { return new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric" }); } catch (e) { return ""; } }
  /* The text-size setting zooms the whole page (html style.zoom), and 100vh/100vw inside a zoomed page are
     bigger than the screen, so the pop-up measures the real viewport in zoomed px instead. The inbox needs
     none of this: it sizes itself inside a fixed inset:0 layer, which always matches the screen. */
  function fitViewport(el){
    var z = 1;
    try { z = parseFloat(getComputedStyle(document.documentElement).zoom) || parseFloat(document.documentElement.style.zoom) || 1; } catch (e) {}
    el.style.setProperty("--r-vw", (window.innerWidth / z) + "px");
    el.style.setProperty("--r-vh", (window.innerHeight / z) + "px");
  }
  function injectCss(){
    if (document.getElementById("sh-reply-css")) return;
    var st = document.createElement("style"); st.id = "sh-reply-css"; st.textContent = CSS; document.head.appendChild(st);
  }

  var pendingOpen = false;
  var api = window.shReplies = { start: start, open: function(){ pendingOpen = true; }, refresh: function(){}, unread: 0, toBoard: false };

  function start(o){
    if (!o || !o.sb || api.started) return;
    api.started = true;
    var sb = o.sb, visitor = o.visitor || null, page = o.hub || "";
    var items = [], loading = null;
    /* the bootstrap's new ideas (migration_v107), or null: no bootstrap, or a server from before it */
    var ideasNew = null;
    var bootstrap = o.bootstrap || (window.shBootstrap && window.shBootstrap.ready) || null, bootstrapUsed = false;

    function seenList(key){ try { return JSON.parse(localStorage.getItem(key) || "[]") || []; } catch (e) { return []; } }
    function seenNotices(){ return seenList(SEEN_KEY); }
    function ideasSeen(){ return seenList(IDEA_SEEN).map(String); }
    function isUnread(r){ return r.kind === "notice" ? seenNotices().indexOf(r.id) < 0 : r.kind === "survey" ? seenList("sh_survey_seen").indexOf(r.id) < 0 : r.kind === "newidea" ? ideasSeen().indexOf(String(r.id)) < 0 : !r.seen; }
    function markSeen(r){
      if (r.kind === "newidea") {
        try { var n = ideasSeen(); if (n.indexOf(String(r.id)) < 0) n.push(String(r.id)); localStorage.setItem(IDEA_SEEN, JSON.stringify(n.slice(-80))); } catch (e) {}
        return;
      }
      if (r.kind === "notice" || r.kind === "survey") {
        var key = r.kind === "notice" ? SEEN_KEY : "sh_survey_seen";
        try { var d = seenList(key); if (d.indexOf(r.id) < 0) d.push(r.id); localStorage.setItem(key, JSON.stringify(d.slice(-80))); } catch (e) {}
      } else if (!r.seen) {
        r.seen = true;
        /* an idea's status note (the idea board, migration_v54) has its own table */
        try { (r.kind === "idea" ? sb.rpc("mark_idea_note_seen", { p_visitor: visitor, p_id: r.id }) : sb.rpc("mark_reply_seen", { p_visitor: visitor, p_kind: r.kind, p_id: r.id })).then(function(){}, function(){}); } catch (e) {}
      }
      updateBadges();
    }
    function updateBadges(){
      var n = items.filter(isUnread).length;
      api.unread = n;
      document.querySelectorAll(".sh-inbox-badge").forEach(function(b){
        b.hidden = !n;
        if (!b.classList.contains("sh-inbox-dot")) b.textContent = n > 9 ? "9+" : String(n);
      });
      try { document.dispatchEvent(new CustomEvent("sh:inbox", { detail: { unread: n } })); } catch (e) {}
    }
    function setItems(inbox, surveys){
      /* one inbox: the same list on every hub and the dashboard (a notice's hub is just its label); an unanswered survey first */
      var sv = (surveys || []).filter(function(x){ return x && Array.isArray(x.questions) && x.questions.length; })[0];
      items = (sv ? [{ kind: "survey", id: sv.id, title: sv.title, questions: sv.questions.slice(0, 5), at: sv.starts_at }] : []).concat(inbox || []);
      updateBadges();
      return items;
    }
    function loadRemote(){
      function rowsOf(res){ return res && !res.error && Array.isArray(res.data) ? res.data : []; }
      var none = Promise.resolve(null);
      return Promise.all([
        /* the game layer's Inbox (migration_v54: the idea board's status notes ride in it), on every page since the old
           single-file pages came down; the get_my_inbox fallback came out 2026-11-20 */
        sb.rpc("get_my_inbox_v2", { p_visitor: visitor }).then(rowsOf, function(){ return null; }),
        visitor ? sb.rpc("get_my_survey", { p_visitor: visitor }).then(rowsOf, function(){ return []; }) : none
      ]).then(function(r){
        if (!r[0]) return items;
        return setItems(r[0], r[1]);
      });
    }
    function load(){
      if (loading) return loading;
      if (!bootstrapUsed && bootstrap && typeof bootstrap.then === "function") {
        bootstrapUsed = true;
        loading = bootstrap.then(function(data){
          if (data && Array.isArray(data.inbox)) {
            ideasNew = Array.isArray(data.ideas_new) ? data.ideas_new : null;
            var surveys = Array.isArray(data.survey) ? data.survey : data.survey ? [data.survey] : [];
            return setItems(data.inbox, surveys);
          }
          loading = null;
          return load();
        }, function(){ loading = null; return load(); });
      } else loading = loadRemote();
      return loading;
    }
    api.refresh = function(){ loading = null; return load(); };

    /* ---------- a new idea on the board: the ones this device hasn't been told about, oldest first. Its first look (no
       sh_idea_seen yet: a new device, cleared data, a private window, or the first visit after this shipped) only notes
       what's on the board now, so the notice goes to people coming back after an idea is posted, as Sam asked ---------- */
    function freshIdeas(){
      if (!ideasNew) return [];
      var rows = ideasNew.filter(function(it){ return it && it.id != null && it.title && !it.own; }), raw;
      try { raw = localStorage.getItem(IDEA_SEEN); } catch (e) { return []; }
      if (raw == null) {
        try { localStorage.setItem(IDEA_SEEN, JSON.stringify(rows.map(function(it){ return String(it.id); }))); } catch (e) {}
        return [];
      }
      var seen = ideasSeen();
      return rows.filter(function(it){ return seen.indexOf(String(it.id)) < 0; })
        .sort(function(a, b){ return (+a.id || 0) - (+b.id || 0); })
        .map(function(it){ return { kind: "newidea", id: it.id, idea: it, at: it.at }; });
    }
    /* the note is drawn by the board's own file: on the dashboard it's in the page's bundle, on a hub it's fetched now
       (window.shLoadIdeas, widget/hub.js), with the board's drawings; the pop-up doesn't wait more than 4 s for them */
    function ideasReady(){
      var get = window.shIdeas ? Promise.resolve() : window.shLoadIdeas ? Promise.resolve().then(window.shLoadIdeas) : Promise.resolve();
      var wait = get.then(function(){ var I = window.shIdeas; return I && I.art ? I.art() : null; }).then(null, function(){});
      return Promise.race([wait, new Promise(function(ok){ setTimeout(ok, 4000); })]);
    }
    /* "See the idea board": a board on this page opens on the idea (the dashboard's #ideas); on a hub, More's Idea
       board, which shIdeas opens on it when it mounts */
    function toBoard(id){
      track("ideas:popup-board");
      api.toBoard = true;   /* the dashboard's check-in or survey, waiting for this pop-up, waits for the next visit instead */
      var I = window.shIdeas;
      if (I && I.show && I.show(id)) return;
      if (page === "dashboard") { var sec = document.getElementById("ideas"); if (sec) try { sec.scrollIntoView({ block: "start" }); } catch (e) {} return; }
      location.hash = "#more/ideas";
    }

    /* ---------- the survey, answered in the Inbox (same question kinds as the dashboard pop-up) ---------- */
    function surveyItem(el, r){
      var qs = r.questions, answers = {};
      var h = '<div class="sh-reply-top">' + CLIPBOARD + '<span>' + esc(r.title || "Quick survey") + '</span></div>' +
        '<div class="sh-reply-meta">Quick survey · ' + (qs.length === 1 ? "1 question" : qs.length + " questions") + '</div>';
      qs.forEach(function(q, qi){
        var id = String(q.id || ("q" + (qi + 1))), kind = q.kind || "choice";
        h += '<div class="sh-sv-q" data-sq="' + esc(id) + '" data-kind="' + esc(kind) + '"><p>' + esc(q.prompt || "") + '</p>';
        if (kind === "text") h += '<textarea maxlength="600" aria-label="' + esc(q.prompt || "Your answer") + '"></textarea>';
        else if (kind === "scale") {
          h += '<div class="sh-sv-opts sh-sv-scale">';
          for (var n = 1; n <= 5; n++) h += '<button type="button" class="sh-sv-opt" aria-pressed="false" data-sv="' + n + '">' + n + '</button>';
          h += '</div><div class="sh-sv-ends"><span>' + esc((q.ends && q.ends[0]) || "Not at all") + '</span><span>' + esc((q.ends && q.ends[1]) || "Very") + '</span></div>';
        } else {
          h += '<div class="sh-sv-opts">' + (q.options || []).map(function(o){ return '<button type="button" class="sh-sv-opt" aria-pressed="false" data-sv="' + esc(o) + '">' + esc(o) + '</button>'; }).join("") +
            (q.other ? '<button type="button" class="sh-sv-opt" aria-pressed="false" data-sv="Other" data-other>Other</button>' : '') + '</div>';
          if (q.other) h += '<textarea class="sh-sv-other" maxlength="300" hidden aria-label="Other: type your answer" placeholder="Type your answer"></textarea>';
        }
        h += '</div>';
      });
      h += '<div class="sh-sv-send"><span class="sh-sv-note"></span><button type="button" class="sh-reply-ok" disabled>Send</button></div>';
      el.innerHTML = h;
      var send = el.querySelector(".sh-reply-ok"), note = el.querySelector(".sh-sv-note");
      function refreshAnswers(){
        el.querySelectorAll("textarea").forEach(function(t){
          var id = t.closest(".sh-sv-q").getAttribute("data-sq"), other = t.classList.contains("sh-sv-other");
          if (other) id += "_other";
          var v = other && t.hidden ? "" : t.value.trim();
          if (v) answers[id] = v.slice(0, other ? 300 : 600); else delete answers[id];
        });
        send.disabled = !Object.keys(answers).length;
      }
      el.addEventListener("input", refreshAnswers);
      el.addEventListener("click", function(e){
        var opt = e.target.closest(".sh-sv-opt");
        if (!opt) return;
        var q = opt.closest(".sh-sv-q"), id = q.getAttribute("data-sq"), kind = q.getAttribute("data-kind");
        var on = opt.getAttribute("aria-pressed") !== "true";
        if (kind !== "multi") q.querySelectorAll(".sh-sv-opt").forEach(function(b){ b.setAttribute("aria-pressed", "false"); });
        opt.setAttribute("aria-pressed", String(on));
        var box = q.querySelector(".sh-sv-other");
        if (box) { box.hidden = !q.querySelector('.sh-sv-opt[data-other][aria-pressed="true"]'); if (!box.hidden && opt.hasAttribute("data-other")) box.focus(); }
        var picked = Array.prototype.map.call(q.querySelectorAll('.sh-sv-opt[aria-pressed="true"]'), function(b){ return b.getAttribute("data-sv"); });
        if (!picked.length) delete answers[id];
        else answers[id] = kind === "multi" ? picked : (kind === "scale" ? +picked[0] : picked[0]);
        refreshAnswers();
      });
      send.addEventListener("click", function(){
        if (send.disabled) return;
        send.disabled = true; note.textContent = "Sending…";
        /* submit_survey_v2 (migration_v60) answers { ok, xp, crowns }: the first answer to each survey pays 1,000 XP (migration_v61) and 1,000
           crowns */
        var args = { p_survey: r.id, p_visitor: visitor, p_answers: answers };
        sb.rpc("submit_survey_v2", args).then(function(res){
          var d = res && !res.error && res.data && typeof res.data === "object" ? res.data : null;
          return { ok: !!(d && d.ok), xp: d && d.xp | 0, crowns: d && d.crowns | 0 };
        }).then(function(res){
          if (!res.ok) { send.disabled = false; note.textContent = "That didn't send. Try again?"; return; }
          try { localStorage.setItem("sh_survey_done_" + r.id, "1"); } catch (e) {}
          items = items.filter(function(x){ return x !== r; });
          updateBadges();
          el.innerHTML = '<div class="sh-reply-top">' + CHECK + '<span>Thank you!</span></div><div class="sh-reply-msg">Your answers go straight into what gets built next.' +
            (res.xp > 0 ? ' <b>+' + Number(res.xp).toLocaleString() + ' XP</b> and <b>+' + Number(res.crowns).toLocaleString() + ' Shiny Gold Crowns</b> for sharing.' : '') + '</div>';
          try { document.dispatchEvent(new CustomEvent("sh:survey-done", { detail: { id: r.id } })); } catch (e) {}
          if (res.xp > 0) try { document.dispatchEvent(new CustomEvent("sh:reward", { detail: { xp: res.xp, crowns: res.crowns } })); } catch (e) {}
        }, function(){ send.disabled = false; note.textContent = "That didn't send. Try again?"; });
      });
    }

    /* one card's contents, shared by the pop-up and the inbox list */
    var CARD = '<div class="sh-reply-top"></div><div class="sh-reply-meta"></div><div class="sh-reply-you"></div><div class="sh-reply-msg"></div>';
    /* an idea's new status (the idea board): it goes to the idea's author and everyone who voted it up. The row's
       title is the idea's, its note the status, its message Sam's one line on why. */
    var IDEA_STATUS = { considering: ["under consideration", "Sam is thinking this one over."], planned: ["planned", "It's on the list to build."],
      shipped: ["shipped", "It's built. Thanks for the idea and the votes."], "not-doing": ["not being built", "This one won't be built."] };
    function fillIdea(el, r){
      var st = IDEA_STATUS[r.note] || ["updated", "Its status changed."];
      el.querySelector(".sh-reply-top").innerHTML = CHECK + "<span></span>";
      el.querySelector(".sh-reply-top span").textContent = "An idea you posted or voted for is " + st[0];
      el.querySelector(".sh-reply-meta").textContent = ["Idea board", hubLabel(r.hub) || "All hubs", r.at ? fmtDate(r.at) : ""].filter(Boolean).join(" · ");
      var t = String(r.title || "");
      el.querySelector(".sh-reply-you").textContent = "The idea: " + (t.length > 240 ? t.slice(0, 237) + "..." : t);
      el.querySelector(".sh-reply-msg").textContent = (r.message || "").trim() || st[1];
    }
    function fill(el, r){
      if (r.kind === "idea") { fillIdea(el, r); return; }
      var flag = r.kind === "flag", notice = r.kind === "notice";
      var yours = notice ? "" : ownWords(r.note), qid = flag ? qidOf(r.note) : "";
      var msg = (r.message || "").trim() || (flag
        ? "It's been looked at and fixed where needed. Thanks for flagging it."
        : "It's been looked at. Thanks for the idea.");
      el.querySelector(".sh-reply-top").innerHTML = (notice ? MEGAPHONE : CHECK) + "<span></span>";
      el.querySelector(".sh-reply-top span").textContent = notice ? r.title : flag ? "Your report was addressed" : "Your suggestion was addressed";
      var meta = [hubLabel(r.hub) || (notice ? "Everyone" : "")];
      if (qid) meta.push("question " + qid);
      if (r.at) meta.push(fmtDate(r.at));
      el.querySelector(".sh-reply-meta").textContent = meta.filter(Boolean).join(" · ");
      var you = el.querySelector(".sh-reply-you");
      if (yours) you.textContent = "You wrote: " + (yours.length > 240 ? yours.slice(0, 237) + "..." : yours);
      else you.remove();
      el.querySelector(".sh-reply-msg").textContent = msg;
    }

    /* a new idea: the board's bulb, a line on what to do, then the idea as the board draws it (plain words if the board's
       file couldn't come) */
    var IDEA_CARD = '<div class="sh-reply-top"></div><div class="sh-reply-meta"></div><div class="sh-reply-idea"></div>';
    function fillNewIdea(el, r){
      var it = r.idea || {}, I = window.shIdeas, host = el.querySelector(".sh-reply-idea");
      el.querySelector(".sh-reply-top").innerHTML = '<span class="sh-reply-bulb">' + BULB + "</span><span></span>";
      el.querySelector(".sh-reply-top span:last-child").textContent = "New on the idea board";
      el.querySelector(".sh-reply-meta").textContent = "A classmate posted an idea. Vote for it if you'd use it.";
      if (I && I.note) { host.innerHTML = I.note(it); return; }
      host.innerHTML = '<p class="sh-reply-msg"><b></b></p>';
      host.querySelector("b").textContent = String(it.title || "");
      if (it.body) host.firstChild.appendChild(document.createTextNode("\n" + it.body));
    }

    /* ---------- pop-up: unread replies and live notices, once ---------- */
    function popup(rows){
      injectCss();
      var i = 0;
      var box = document.createElement("div");
      box.className = "sh-reply"; box.setAttribute("role", "dialog"); box.setAttribute("aria-live", "polite");
      /* a new idea in it: in the middle of the screen, over a dimmed page, so it's a modal: focus goes in, Tab stays in,
         and comes back where it was on closing (unless the board takes it) */
      var center = rows.some(function(r){ return r.kind === "newidea"; }), scrim = null, opener = document.activeElement;
      if (center) {
        scrim = document.createElement("div"); scrim.className = "sh-reply-scrim";
        scrim.addEventListener("click", function(){ markSeen(rows[i]); close(); });
        document.body.appendChild(scrim);
        box.classList.add("is-center"); box.setAttribute("aria-modal", "true"); box.tabIndex = -1;
      }
      document.body.appendChild(box);
      fitViewport(box);
      function refit(){ fitViewport(box); }
      window.addEventListener("resize", refit);
      function close(){
        box.remove(); if (scrim) scrim.remove();
        document.removeEventListener("keydown", onKey); window.removeEventListener("resize", refit);
        if (center) try { if (opener && opener.focus && document.contains(opener)) opener.focus({ preventScroll: true }); } catch (e) {}
      }
      function onKey(e){
        if (e.key === "Escape") { markSeen(rows[i]); close(); return; }
        if (!center || e.key !== "Tab") return;
        var f = [].slice.call(box.querySelectorAll("button, a[href], input, textarea, select, [tabindex]:not([tabindex=\"-1\"])")).filter(function(x){ return !x.disabled && x.offsetParent; });
        if (!f.length) return;
        var a = document.activeElement;
        if (!box.contains(a) || a === box || (e.shiftKey ? a === f[0] : a === f[f.length - 1])) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
      }
      document.addEventListener("keydown", onKey);
      function render(){
        var idea = rows[i].kind === "newidea";
        box.innerHTML = '<button class="sh-reply-x" type="button" aria-label="Close">&times;</button>' + (idea ? IDEA_CARD : CARD) +
          '<div class="sh-reply-row"><span class="sh-reply-count"></span>' + (idea
            ? '<button class="sh-reply-later" type="button" data-shr="idea-ok"></button><button class="sh-reply-ok" type="button" data-shr="idea-board">See the idea board</button>'
            : '<button class="sh-reply-ok" type="button"></button>') + "</div>";
        if (idea) fillNewIdea(box, rows[i]); else fill(box, rows[i]);
        box.setAttribute("aria-label", box.querySelector(".sh-reply-top").textContent);
        box.querySelector(".sh-reply-count").textContent = rows.length > 1 ? (i + 1) + " of " + rows.length : idea ? "" : "Kept in your Inbox";
        var ok = box.querySelector(idea ? ".sh-reply-later" : ".sh-reply-ok");
        ok.textContent = i < rows.length - 1 ? "Next" : "Got it";
        if (idea) {
          track("ideas:popup");
          /* to the board: every new idea in this pop-up is on its New tab, so they're all told; a reply or notice still
             waiting stays for the next visit, and in the Inbox */
          box.querySelector('[data-shr="idea-board"]').addEventListener("click", function(){
            var id = rows[i].id;
            rows.forEach(function(x){ if (x.kind === "newidea") markSeen(x); });
            close(); toBoard(id);
          });
        }
        ok.addEventListener("click", function(){
          markSeen(rows[i]);
          if (i < rows.length - 1) { i++; render(); } else close();
        });
        /* closing marks only the one on screen as read; the others show next visit (and sit in the Inbox) */
        box.querySelector(".sh-reply-x").addEventListener("click", function(){ markSeen(rows[i]); close(); });
      }
      render();
      if (center) try { box.focus({ preventScroll: true }); } catch (e) {}
    }

    /* ---------- inbox ---------- */
    function openInbox(){
      injectCss();
      if (window.shCloseWidgetPanels) try { window.shCloseWidgetPanels(); } catch (e) {}
      var prev = document.querySelector(".sh-inbox"); if (prev) prev.remove();
      var pop = document.querySelector(".sh-reply"); if (pop) pop.remove();
      var dim = document.querySelector(".sh-reply-scrim"); if (dim) dim.remove();
      var opener = document.activeElement;
      var wrap = document.createElement("div");
      wrap.className = "sh-inbox";
      wrap.innerHTML = '<div class="sh-inbox-card" role="dialog" aria-modal="true" aria-labelledby="sh-inbox-h">' +
        '<div class="sh-inbox-head"><h2 id="sh-inbox-h">Inbox</h2><button class="sh-reply-x" type="button" aria-label="Close">&times;</button></div>' +
        '<div class="sh-inbox-list"><div class="sh-inbox-empty">Loading…</div></div></div>';
      document.body.appendChild(wrap);
      function close(){ wrap.remove(); document.removeEventListener("keydown", onKey); try { if (opener && opener.focus) opener.focus(); } catch (e) {} }
      function onKey(e){
        if (e.key === "Escape") { close(); return; }
        /* it says aria-modal: Tab and Shift+Tab go round its own controls (a survey in it has its own) */
        if (e.key !== "Tab") return;
        var card = wrap.querySelector(".sh-inbox-card"), a = document.activeElement;
        var f = [].filter.call(card.querySelectorAll("button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])"), function(x){ return !x.disabled && x.getClientRects().length; });
        if (!f.length) return;
        if (!card.contains(a) || (e.shiftKey ? a === f[0] : a === f[f.length - 1])) { e.preventDefault(); f[e.shiftKey ? f.length - 1 : 0].focus(); }
      }
      document.addEventListener("keydown", onKey);
      wrap.addEventListener("click", function(e){ if (e.target === wrap) close(); });
      wrap.querySelector(".sh-reply-x").addEventListener("click", close);
      wrap.querySelector(".sh-reply-x").focus();
      load().then(function(rows){
        var list = wrap.querySelector(".sh-inbox-list");
        if (!rows.length) {
          list.innerHTML = '<div class="sh-inbox-empty">Nothing here yet. When a problem you report or an idea you suggest is dealt with, the reply lands here, along with news for the whole class and any survey you haven\'t answered.</div>';
          return;
        }
        list.innerHTML = "";
        rows.forEach(function(r){
          var el = document.createElement("div");
          el.className = "sh-inbox-item";
          if (r.kind === "survey") surveyItem(el, r);
          else { el.innerHTML = CARD; fill(el, r); }
          if (isUnread(r)) {
            var tag = document.createElement("span"); tag.className = "sh-inbox-new"; tag.textContent = "New";
            el.querySelector(".sh-reply-top").appendChild(tag);
          }
          list.appendChild(el);
        });
        rows.forEach(function(r){ if (isUnread(r)) markSeen(r); });
      });
    }
    api.open = openInbox;
    document.addEventListener("click", function(e){
      var b = e.target.closest && e.target.closest("[data-sh-inbox]");
      if (b) { e.preventDefault(); openInbox(); }
    });
    if (pendingOpen) openInbox();

    setTimeout(function(){
      load().then(function(rows){
        var now = Date.now();
        var fresh = rows.filter(function(r){
          return r.kind !== "survey" && isUnread(r) && (r.kind !== "notice" || !r.expires_at || new Date(r.expires_at).getTime() > now);
        }).reverse();  /* oldest first */
        var ideas = freshIdeas();
        if (!fresh.length && !ideas.length) return;
        (ideas.length ? ideasReady() : Promise.resolve()).then(function(){
          /* on the dashboard, wait while the guided tour (widget/tour.js) is on screen */
          (window.shTour ? window.shTour.whenIdle : function(fn){ fn(); })(function(){
            if (!document.querySelector(".sh-inbox") && !document.querySelector(".sh-reply")) popup(fresh.slice(0, 10).concat(ideas));
          });
        });
      });
    }, 1500);
  }
})();
