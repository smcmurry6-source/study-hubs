/* Timmy for the Semester in Review: widget/pet.js's own drawing (shPet.art, the same sandbox as tools/trailer/studio.mjs),
   in a Santa hat and a scarf (Sam: "Christmas look throughout"; he never says what he's wearing, tools/podcast/LORE.md),
   with the trailer's talking mouth (tools/trailer/studio.mjs's mouth(), redrawn every frame by compose.mjs).

   He is drawn in pet.js's frame ("0 -30 200 262": the tooth from x 48 to 152, his eyes at y 84, his mouth at 104, the
   gum cushion down to about y 222). Props are drawn in the same frame, so a scene places one <g> and scales it. */
import vm from "node:vm";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { INK, C } from "../figures/site/style.mjs";
import { HEADPHONES } from "../figures/site/spots.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const ink = (w) => `stroke="${INK}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"`;
export const RED = "#D9383E", RED_SHADE = "#A82730", FUR = "#FFFDF6", FUR_SHADE = "#E6DCCB", SCARF = "#2F8F5B", SCARF_SHADE = "#21704A";

function petArt(){
  const store = {};
  const el = () => ({ style: {}, setAttribute(){}, appendChild(){}, addEventListener(){}, classList: { add(){}, remove(){}, toggle(){}, contains(){ return false; } },
    querySelector(){ return null; }, querySelectorAll(){ return []; } });
  const win = {
    localStorage: { getItem: (k) => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = String(v); }, removeItem: (k) => { delete store[k]; } },
    matchMedia: () => ({ matches: false, addEventListener(){} }), addEventListener(){}, setTimeout, clearTimeout, setInterval(){}, console,
    document: { createElement: el, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [], addEventListener(){},
      head: el(), body: el(), documentElement: el(), readyState: "complete" },
    navigator: { userAgent: "node" }, location: { href: "http://localhost/", search: "", hostname: "localhost" }, Intl, Date, Math, JSON
  };
  win.window = win; win.self = win;
  vm.runInContext(fs.readFileSync(path.join(root, "widget/pet.js"), "utf8"), vm.createContext(win), { filename: "widget/pet.js" });
  return (state) => win.shPet.art(Object.assign({ hat: "", hp: 85 }, state), 200);
}
const pet = petArt();
const CLOSED = '<path d="M89 104 Q100 113 111 104" stroke="' + INK + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>';

/* the Santa hat: a fur brim that follows his crown, a red cone that flops to his left, a pompom */
export function hat(){
  let s = `<path d="M58 50 C56 14 82 -12 114 -12 C140 -12 160 4 174 30 C166 26 154 22 144 24 C148 32 148 42 144 52 Z" fill="${RED}" ${ink(4.5)}/>`;
  s += `<path d="M128 -8 C146 -2 160 10 170 26 C162 23 152 20 144 22 C140 12 136 2 128 -8 Z" fill="${RED_SHADE}"/>`;
  s += `<path d="M74 4 C82 -4 92 -8 102 -9" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".55"/>`;
  s += `<path d="M48 52 C48 38 70 32 100 32 C130 32 152 38 152 52 C153 62 147 66 140 64 C126 59 112 57 100 57 C88 57 74 59 60 64 C53 66 47 62 48 52 Z" fill="${FUR}" ${ink(4.5)}/>`;
  s += `<path d="M120 58 C132 59 142 61 148 60 C151 56 151 50 149 45 C146 54 136 56 120 58 Z" fill="${FUR_SHADE}"/>`;
  s += `<g fill="${FUR_SHADE}"><circle cx="66" cy="48" r="2.4"/><circle cx="84" cy="43" r="2.2"/><circle cx="104" cy="45" r="2.4"/><circle cx="124" cy="43" r="2.2"/><circle cx="140" cy="48" r="2.2"/></g>`;
  s += `<circle cx="176" cy="32" r="14" fill="${FUR}" ${ink(4.5)}/><path d="M182 40 C186 36 188 32 187 27 C190 33 188 41 182 44 Z" fill="${FUR_SHADE}"/>`;
  return `<g class="tm-hat">${s}</g>`;
}
/* the scarf: wrapped once around him below his smile, one end hanging down his front, fringed */
export function scarf(cls = ""){
  let s = `<path d="M46 118 C70 130 130 130 154 118 L156 138 C130 152 70 152 44 138 Z" fill="${SCARF}" ${ink(4.5)}/>`;
  s += `<path d="M120 140 C134 138 146 134 155 129 L156 138 C146 143 134 146 120 147 Z" fill="${SCARF_SHADE}"/>`;
  s += `<path d="M58 126 C80 134 120 134 142 126" stroke="${FUR}" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/>`;
  s += `<g class="tm-scarf-tail ${cls}"><path d="M62 134 L54 196 L80 199 L84 140 Z" fill="${SCARF}" ${ink(4.5)}/>` +
    `<path d="M59 158 L82 161 M57 175 L81 178" stroke="${FUR}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M56 198 l-2 9 M63 199 l-1 9 M70 199 l0 9 M77 200 l1 8" ${ink(3.5)}/></g>`;
  return `<g class="tm-scarf">${s}</g>`;
}
/* a mug of cocoa in his right hand (our left), with steam */
export function mug(){
  let s = `<g class="tm-steam"><path d="M172 84 c-8 -12 8 -18 0 -32 M188 86 c-8 -12 8 -18 0 -32" fill="none" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity=".75"/></g>`;
  s += `<path d="M196 108 C214 106 214 132 194 130" fill="none" ${ink(12)}/><path d="M196 108 C214 106 214 132 194 130" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>`;
  s += `<path d="M160 96 H200 L197 138 C197 144 163 144 163 138 Z" fill="${RED}" ${ink(4.5)}/><path d="M188 99 L186 140 C192 140 196 139 197 136 L199 99 Z" fill="${RED_SHADE}"/>`;
  s += `<ellipse cx="180" cy="97" rx="20" ry="5" fill="#6B3A22" ${ink(4)}/>`;
  s += `<g fill="${FUR}" ${ink(2.5)}><rect x="168" y="88" width="9" height="9" rx="2" transform="rotate(-12 172 92)"/><rect x="180" y="87" width="9" height="9" rx="2" transform="rotate(10 184 91)"/></g>`;
  /* a snowflake on the mug */
  s += `<path d="M178 112 v20 M169 117 l18 10 M169 127 l18 -10" stroke="${FUR}" stroke-width="2.6" stroke-linecap="round"/>`;
  s += `<path d="M166 104 V128" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".5"/>`;
  return `<g class="tm-mug">${s}</g>`;
}
/* a headset over the hat for the war room: the Timmy Time headphones and a boom mic to his mouth */
export function headset(){
  return `<g class="tm-headset">${HEADPHONES.replace(/class="sp-tint-line"/g, 'stroke="#3A3A44"').replace(/class="sp-tint"/g, 'fill="#3A3A44"')}` +
    `<path d="M40 112 C44 132 64 124 82 110" fill="none" ${ink(7)}/><path d="M40 112 C44 132 64 124 82 110" fill="none" stroke="#56565F" stroke-width="3" stroke-linecap="round"/>` +
    `<ellipse cx="85" cy="108" rx="7" ry="6" fill="#2A2A30" ${ink(3)}/></g>`;
}
/* the beard he grows brushing for 157 years: drawn at full length; compose.mjs grows it with a scale from his chin */
export function beard(){
  const d = "M56 104 C52 132 62 164 80 186 C88 196 94 208 100 222 C106 208 112 196 120 186 C138 164 148 132 144 104 C132 116 122 122 114 116 C108 112 104 110 100 110 C96 110 92 112 86 116 C78 122 68 116 56 104 Z";
  return `<g class="tm-beard"><path d="${d}" fill="${FUR}" ${ink(4.5)}/>` +
    `<path d="M74 140 C80 160 92 176 98 196 M126 140 C120 160 108 176 102 196 M100 130 V200" stroke="${FUR_SHADE}" stroke-width="4" fill="none" stroke-linecap="round"/>` +
    `<path d="M78 112 C86 106 94 104 100 106 C106 104 114 106 122 112 C114 116 106 116 100 113 C94 116 86 116 78 112 Z" fill="${FUR}" ${ink(3.5)}/></g>`;
}

/* Timmy: { id (keeps his gradients apart on a page), mood ("ok", "happy", "scared", "sleep"...), talk (an empty
   tm-mouth the page redraws), hat, scarf, extra: markup over him in his frame, under: markup behind his arms } */
export function timmy(o = {}){
  let s = pet({ mood: o.mood || "ok", hp: o.sparkle ? 100 : 85 }).replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replace(/shpt\d+-/g, "tr" + (o.id || "a") + "-");
  if (o.talk) {
    if (!s.includes(CLOSED)) throw new Error("timmy.mjs: widget/pet.js draws Timmy's mouth differently now; update CLOSED");
    s = s.replace(CLOSED, '<g class="tm-mouth">' + CLOSED + "</g>");
  }
  if (o.noShadow) s = s.replace(/<ellipse cx="100" cy="226" rx="78" ry="7" fill="#000" opacity=".13"\/>/, "");
  s = s.replace('class="shpet-arm shpet-arm-r"', 'class="shpet-arm shpet-arm-r tm-arm-r"').replace('class="shpet-arm shpet-arm-l"', 'class="shpet-arm shpet-arm-l tm-arm-l"');
  if (o.rightHand) s = s.replace(/(<g class="shpet-arm shpet-arm-r tm-arm-r">[\s\S]*?<\/g>)/, (m) => m.replace(/<\/g>$/, o.rightHand + "</g>"));
  if (o.leftHand) s = s.replace(/(<g class="shpet-arm shpet-arm-l tm-arm-l">[\s\S]*?<\/g>)/, (m) => m.replace(/<\/g>$/, o.leftHand + "</g>"));
  const top = (o.scarf === false ? "" : scarf()) + (o.beard ? beard() : "") + (o.headset ? headset() : "") + (o.hat === false ? "" : hat()) + (o.extra || "");
  return `<g class="tm ${o.cls || ""}">${o.under || ""}${s}${top}</g>`;
}
export { INK, C };
