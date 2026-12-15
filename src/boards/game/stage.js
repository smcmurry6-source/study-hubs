// Navigation is drawn over the stage. Keep patient information in the chart.
const symbols = {
  back:'M20 12H4m7-7-7 7 7 7',
  next:'M4 12h16m-7-7 7 7-7 7',
  help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM9 9a3 3 0 1 1 4.5 2.6Q12 12.5 12 14m0 3v.2',
  silent:'M3 9h4l5-4v14l-5-4H3ZM16 10l5 5m0-5-5 5',
  sound:'M3 9h4l5-4v14l-5-4H3Zm13-1q4 4 0 8m3-11q7 7 0 14',
  expand:'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
  close:'M5 5l14 14M5 19 19 5',
  wings:'M3 21V6h6m6 0h6v15M8 21V3h8v18M1 21h22M11 8h2m-1-1v2m-1 12v-5h2v5',
  conviction:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6ZM7 11l4 4 6-6',
  hedge:'M12 3v18m-5 0h10M3 6h18M6 6l-4 8q4 4 8 0zm12 0-4 8q4 4 8 0Z',
  triage:'M9 3h6v6h6v6h-6v6H9v-6H3V9h6Z',
  recall:'M3 4v6h6M3 10a9 9 0 1 1 1 7M12 7v6l4 2',
  chart:'M4 3h16v18H4zM8 7h8M8 12h6M8 17h4',
  mentor:'M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1ZM12 5v15'
};
function glyph(key){
  return '<svg viewBox="0 0 24 24" aria-hidden="true" class="ch-glyph"><path d="'+symbols[key]+'"/></svg>';
}
function emblem(){
  return '<svg class="ch-emblem" viewBox="0 0 54 58" aria-hidden="true"><path d="M27 3 49 15v27L27 55 5 42V15Z M27 18c-11-7-17 1-12 11 4 8 3 12 6 12s2-11 6-11 3 11 6 11 2-4 6-12c5-10-1-18-12-11l4 2"/></svg>';
}
function sceneLayer(){
  return '<div class="ch-world" aria-hidden="true">'+skyline()+'</div>';
}
