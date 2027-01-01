/* Crown Harbor's name, as the title and the loading screen draw it: the outline round its letters, and the crest over them */
'use strict';
const EDGE = c => `3px 0 0 ${c},-3px 0 0 ${c},0 -3px 0 ${c},3px 3px 0 ${c},-3px 3px 0 ${c},3px 6px 0 ${c},-3px 6px 0 ${c},0 9px 0 ${c},3px 9px 0 ${c},-3px 9px 0 ${c}`;
/* A gold restoration over two ivory roots, drawn on the title's pixel grid. */
const crest = `<svg class="dp-crest" aria-hidden="true" viewBox="0 0 84 24" shape-rendering="crispEdges">
  <path fill="#ffcf69" d="M4 12h24v1H4zm8 3h17v1H12zm44-3h24v1H56zm-1 3h17v1H55zM1 11h2v3H1zm80 0h2v3h-2z"/>
  <path fill="#291532" d="M35 0h5v1h4V0h5v1h2v2h2v8h-1v3h-1v4h-1v3h-1v2h-2v1h-3v-2h-1v-4h-2v4h-1v2h-3v-1h-2v-2h-1v-3h-1v-4h-1v-3h-1V3h2V1h2z"/>
  <path fill="#c498ac" d="M34 11h16v5h-1v4h-1v2h-3v-5h-1v-2h-4v2h-1v5h-3v-2h-1v-4h-1z"/>
  <path fill="#fff7dc" d="M35 12h14v3h-1v4h-1v2h-1v-5h-1v-2h-6v2h-1v5h-1v-2h-1v-4h-1z"/>
  <path fill="#ac4923" d="M33 4h18v8h-3v1H36v-1h-3z"/>
  <path fill="#f09422" d="M34 3h2V2h4v1h4V2h4v1h2v2h1v5h-2v1H35v-1h-2V5h1z"/>
  <path fill="#ffda49" d="M34 4h2V2h4v1h5V2h3v2h1v4h-2v2H35V9h-1z"/>
  <path fill="#fff7a0" d="M36 3h4v1h5v1h-6v2h-2v2h-2V5h1zM46 3h2v2h-2zM34 10h5v1h-5zm10 0h5v1h-5z"/>
  <path fill="white" d="M37 2h1v6h-1zm-2 2h5v1h-5zM25 4h1v5h-1zm-2 2h5v1h-5zm33 1h1v5h-1zm-2 2h5v1h-5z"/>
</svg>`;
module.exports = { EDGE, crest };
