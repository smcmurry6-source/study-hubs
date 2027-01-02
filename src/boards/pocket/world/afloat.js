/* A boat or a raft is on the water, in front of the bank, but who's on it stands as deep as anyone on the path. So while there's one, the place itself is drawn further back, all by the
   same amount: nothing in it changes places, and whoever's in front (Timmy, the germs, what flies about) stays where it is. What a place draws with E here goes back; with w.E, it doesn't.
     set(on)  every frame, before anything's drawn      far()  how far back it is now      fog(e)  the same air as before      shade(T, X, Y)  Timmy's shadow, on the path where it is now */
'use strict';
module.exports = (w, FAR) => {
  let far = 0; const back = (f, z) => (...a) => { a[z] -= far; w.E[f](...a); };
  return { E: { get SPR() { return w.E.SPR; }, snap: x => w.E.snap(x), spr: back('spr', 4), fx: back('fx', 3), light: back('light', 2), shadow: back('shadow', 2) }, set(on) { far = on ? FAR : 0; }, far: () => far,
    fog: e => far ? { ...e, fog: [e.fog[0] - far, ...e.fog.slice(1)] } : e, shade(T, X, Y) { if (far && T) w.E.shadow(X(T.x), Y(-3) + 2, 16 - far, Math.max(8, 25 - T.y * .2)); } };
};
