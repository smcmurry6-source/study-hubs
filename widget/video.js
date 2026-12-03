/* A hub's video (the Review of Systems cram session, 2026-12-02): window.shVideo.mount(el, V, opts).

   V is core.json's `video`: { title, sub, base (the audio site's folder), parts: [{ id, title, code, file, dur }] }, one
   part per chapter. Each part is its own mp4 on the audio site (base + file + ".mp4"), with English captions
   (".vtt", on by default) and a poster (".jpg"), so a phone starts one course quickly and a student can jump straight to a
   course. The chapters play one after another (the switch under the player); the chapter and the place in it are kept
   on the device (sh_video:<key>), so coming back resumes there. widget/hub.js fetches this file the first time More,
   Cram Session opens (#more/video); the styles are inside. opts: { key, track(kind) }. */
(function(){
  "use strict";
  if (window.shVideo) return;
  var CSS = ".shv{display:grid;gap:14px}" +
    ".shv-stage{position:relative;border-radius:18px;overflow:hidden;background:#140c26;border:3px solid var(--text,#3b2e3a);aspect-ratio:16/9}" +
    ".shv-stage video{display:block;width:100%;height:100%;background:#140c26}" +
    ".shv-now{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px}" +
    ".shv-now b{font-size:1.15rem}.shv-now small{color:var(--muted,#6e5f6c)}" +
    ".shv-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center}" +
    ".shv-bar .btn{display:inline-flex;align-items:center;gap:6px}" +
    ".shv-auto{display:inline-flex;align-items:center;gap:8px;margin-left:auto;color:var(--muted,#6e5f6c);font-size:.95rem}" +
    ".shv-list{list-style:none;margin:0;padding:0;display:grid;gap:6px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr))}" +
    ".shv-list button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;border:2px solid var(--rule,#e3dbe2);background:var(--panel,#fff);color:var(--text,#3b2e3a)}" +
    ".shv-list button:hover{border-color:var(--hub,#6b46a8)}" +
    ".shv-list button:focus-visible{outline:3px solid var(--hub,#6b46a8);outline-offset:2px}" +
    ".shv-list .c{flex:none;min-width:2.6em;text-align:center;font-weight:900;font-size:.8rem;letter-spacing:.06em;padding:3px 6px;border-radius:8px;background:var(--hub-light,#e8e0f5);color:var(--hub,#6b46a8)}" +
    ".shv-list .t{flex:1;font-weight:700;line-height:1.2}" +
    ".shv-list .d{flex:none;color:var(--muted,#6e5f6c);font-variant-numeric:tabular-nums;font-size:.9rem}" +
    ".shv-list li.on button{border-color:var(--hub,#6b46a8);background:var(--hub-light,#e8e0f5)}" +
    ".shv-list li.on .c{background:var(--hub,#6b46a8);color:#fff}" +
    ".shv-note{color:var(--muted,#6e5f6c);font-size:.95rem;margin:0}";
  function css(){ if (document.getElementById("shv-css")) return; var s = document.createElement("style"); s.id = "shv-css"; s.textContent = CSS; document.head.appendChild(s); }
  var esc = function(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var mmss = function(s){ s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  function load(k){ try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }
  function save(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function mount(el, V, opts){
    opts = opts || {};
    css();
    var parts = (V && V.parts) || [], base = String((V && V.base) || "").replace(/\/?$/, "/");
    var KEY = "sh_video:" + (opts.key || "video"), track = opts.track || function(){};
    if (!parts.length) { el.innerHTML = '<p class="shv-note">No video for this hub yet.</p>'; return; }
    var total = parts.reduce(function(n, p){ return n + (p.dur || 0); }, 0);
    el.innerHTML = '<div class="shv">' +
      '<div class="shv-stage"><video controls playsinline preload="metadata"></video></div>' +
      '<div class="shv-now" aria-live="polite"><b></b><small></small></div>' +
      '<div class="shv-bar"><button type="button" class="btn btn-ghost" data-shv="prev">Previous</button><button type="button" class="btn btn-ghost" data-shv="next">Next</button>' +
        (V.pdf ? '<a class="btn btn-ghost" data-shv="pdf" href="' + esc(base + V.pdf + ".pdf") + '" target="_blank" rel="noopener">PDF version</a>' : "") +
        '<label class="shv-auto"><input type="checkbox" data-shv="auto" checked> Play the next chapter</label></div>' +
      '<ol class="shv-list" aria-label="Chapters">' + parts.map(function(p, i){ return '<li><button type="button" data-shv="part" data-i="' + i + '"><span class="c">' + esc(p.code || i + 1) + '</span><span class="t">' + esc(p.title) + '</span><span class="d">' + mmss(p.dur) + "</span></button></li>"; }).join("") + "</ol>" +
      '<p class="shv-note">' + parts.length + " chapters, " + Math.round(total / 60) + " minutes in all. Captions are on; turn them off in the player. Your place is kept on this device.</p>" +
      "</div>";
    var v = el.querySelector("video"), now = el.querySelector(".shv-now"), lis = el.querySelectorAll(".shv-list li"), auto = el.querySelector('[data-shv="auto"]');
    var cur = -1, lastSave = 0;
    function show(i, at, play){
      i = Math.max(0, Math.min(parts.length - 1, i));
      var p = parts[i];
      cur = i;
      Array.prototype.forEach.call(v.querySelectorAll("track"), function(t){ t.remove(); });
      v.poster = base + p.file + ".jpg";
      v.src = base + p.file + ".mp4";
      var tr = document.createElement("track"); tr.kind = "captions"; tr.srclang = "en"; tr.label = "English"; tr.src = base + p.file + ".vtt"; tr.default = true;
      v.appendChild(tr);
      if (at) v.addEventListener("loadedmetadata", function seek(){ v.removeEventListener("loadedmetadata", seek); try { v.currentTime = Math.min(at, (v.duration || at) - 1); } catch (e) {} });
      now.querySelector("b").textContent = p.title;
      now.querySelector("small").textContent = "Chapter " + (i + 1) + " of " + parts.length + " · " + mmss(p.dur);
      Array.prototype.forEach.call(lis, function(li, k){ li.classList.toggle("on", k === i); });
      save(KEY, { i: i, t: at || 0 });
      if (play) { var pr = v.play(); if (pr && pr.catch) pr.catch(function(){}); }
    }
    el.addEventListener("click", function(e){
      var b = e.target.closest("[data-shv]"); if (!b) return;
      var k = b.getAttribute("data-shv");
      if (k === "part") { var i = +b.getAttribute("data-i"); track("video:part"); show(i, 0, true); v.scrollIntoView({ block: "nearest", behavior: "smooth" }); }
      else if (k === "prev") show(cur - 1, 0, true);
      else if (k === "next") show(cur + 1, 0, true);
    });
    v.addEventListener("play", function(){ track("video:play"); });
    v.addEventListener("timeupdate", function(){ var t = Date.now(); if (t - lastSave > 4000) { lastSave = t; save(KEY, { i: cur, t: v.currentTime }); } });
    v.addEventListener("ended", function(){ save(KEY, { i: Math.min(cur + 1, parts.length - 1), t: 0 }); if (auto.checked && cur < parts.length - 1) show(cur + 1, 0, true); });
    var was = load(KEY);
    show(was && was.i >= 0 && was.i < parts.length ? was.i : 0, was && was.t > 5 ? was.t : 0, false);
  }
  window.shVideo = { mount: mount };
})();
