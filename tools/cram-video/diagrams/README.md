# The cram video's diagrams

Drawn illustrations for the chapters that the hub's own figures don't cover (the nephron, the heart, a cell wall...).
One module per diagram, `diagrams/<id>.mjs`, ids `dx` + a name (`dxNephron`). A chapter shows one with a `figure`
scene (`"fig": "dxNephron"`, FORMAT.md): the picture sits in a white panel on the left (about 830 x 560 pixels on
screen), the scene's items on the right, and each item's letter lights up in the picture (its disc turns gold, a ring
pulses, the panel eases in toward it) as Timmy names it. `index.mjs` loads them all; `check.mjs` and the renderer
know them by their id.

```js
export default {
  id: "dxNephron",                       // the file's name
  title: "The nephron and its diuretics", // what it is (not shown in the video; for the preview and the key)
  key: [["A", "Proximal tubule: ..."], ["B", "..."]],   // every letter in the drawing, A, B, C... in order, and what it is
  legend: ["The badges: **N** nicotinic, **M** muscarinic"],   // optional: what the drawing marks that isn't a lettered part (the Study guide lists it under the key)
  svg: `<svg class="rsf dx" viewBox="0 0 600 400" role="img" aria-label="...">...</svg>`
};
```

## Drawing rules

- **Size and shape**: `viewBox` about 600 wide and 380 to 420 high (the panel is about 1.5 : 1). Everything inside it,
  nothing cut off at the edges; leave about 16 units of margin.
- **The site's ink style** (`tools/figures/site/style.mjs`): flat fills with an ink outline (`stroke="#3B2E3A"`,
  width 2.5 to 3.5, `stroke-linejoin="round" stroke-linecap="round"`), one darker flat shade on the side away from the
  light (top left), a short white highlight stroke where it helps. No photos, no clip art, no emoji. Gradients only
  where a real gradient is the point (a concentration). Chunky and readable: this is seen on a laptop across a desk.
- **Colors**: the figures' own variables, so the picture matches the hub's figures: `var(--rsf-ink)`,
  `var(--rsf-mute)`, `var(--rsf-fill)`, `var(--rsf-line)`, pastels `var(--rsf-a)` to `var(--rsf-f)` (blue, peach, mint,
  pink, lilac, butter), `var(--rsf-bone)`, `var(--rsf-nerve)` (yellow), `var(--rsf-art)` (red), `var(--rsf-vein)`
  (blue), `var(--rsf-musc)`, `var(--rsf-gland)`, `var(--rsf-skin)`, `var(--rsf-enamel)`, `var(--rsf-dentin)`,
  `var(--rsf-pulp)`, `var(--rsf-gum)`; or plain hex from the site's palette (`#E5484D` red, `#3FA7E0` blue, `#3ECF7E`
  green, `#F59A1E` orange, `#FFE27A` yellow, `#F7A3BA` pink, `#8A76D6` violet, `#FFFDF6` enamel).
- **Labels**: every part a key item names gets one lettered label, exactly this markup (the renderer finds it by the
  class names and the letter):
  ```html
  <g class="rsf-lab"><path class="rsf-lead" d="M x1 y1 L x2 y2"/><circle class="rsf-dot" cx="x2" cy="y2" r="4"/><circle class="rsf-disc" cx="x1" cy="y1" r="17"/><text x="x1" y="y1+8">A</text></g>
  ```
  The disc sits in clear space (not over the drawing's lines), the lead runs from it to the dot on the part. Discs
  at least 40 units apart. Letters A, B, C... in reading order of the key. The lead and dot are optional when the disc
  sits on the part itself.
- **Words in the drawing**: few and short, only to orient (`Lumen`, `Blood`, `Cortex`, an arrow's `Na⁺`), as
  `<text class="rsf-note" x y>...</text>` (19 units, bold; add class `mute` for grey). The key and the scene's items
  carry the names, so don't write a part's name next to its letter.
- **Ids**: any `id` (a gradient, a marker, a clip path) starts with `__U__` (`id="__U__arrow"`, `url(#__U__arrow)`):
  the renderer makes them unique per scene. Arrowheads: a `<marker>` in `<defs>`.
- **Facts**: what the picture shows must agree with the chapter's notes (`out/src/<course>.md`) and standard
  anatomy and physiology. When a simplification is needed (a nephron drawn as one tube), keep the order and sides right.

## Look at it

```bash
node tools/cram-video/diagrams/preview.mjs dxNephron           # out/dx/dxNephron.png, as the video shows it
node tools/cram-video/diagrams/preview.mjs dxNephron --lit C   # with C lit
```

The preview also names any key letter missing from the drawing.
