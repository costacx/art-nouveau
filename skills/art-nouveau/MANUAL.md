# Mini manual

## 1. Make your first garden

Copy the `assets` folder, and replace `scene.js` with this. It is also in `examples/moth.js`:

```js
// moth.js: second example. A moth that is made of flowers opens its wings in front of the moon. Copy it over assets/scene.js to see it.
import { run, ease, ramp, pop, sway } from './stage.js';
import { at, mirror, layer, show, tone, form, circle, stem, leaf, star, lily, petal, halo, stipple, scroll, NAVY, SILVER, GOLD, RUST, OLIVE, SAGE, CREAM, TEAL, ROSE } from './whiplash.js';
const { sin, PI } = Math; let back;
run({ dur: 6, sounds: [[0.2, 'wave', 0.4], ...[60, 64, 67, 71, 72, 76, 79].map((n, i) => [0.6 + i * 0.2, 'pluck', 0.5, n]), [2.4, 'bell', 0.4], ...[48, 55, 64].map((n) => [2.4, 'pad', 0.7, n])], draw(t) {
  back ||= layer(() => { form((q) => q.rect(0, 0, 720, 1280), '#efe4c8', 0); stipple((q) => q.rect(28, 28, 664, 1224), SILVER[1]); form((q) => q.rect(28, 28, 664, 1224), null, 4); form((q) => { q.moveTo(80, 1190); q.lineTo(80, 420); q.arc(360, 420, 280, PI, 0); q.lineTo(640, 1190); q.closePath(); }, NAVY, 5); });
  show(back); halo(360, 470, 215, pop(t, 0.3, 0.8), t * 0.15, { tiles: 36 }); const open = ease(ramp(t, 0.9, 1.4)) * (0.9 + 0.1 * sin(t * 3)), y = 640 + 8 * sin(t * 1.5);
  mirror(360, () => { stem([[366, 1190], [440, 1060], [580, 1040], [590, 920], [540, 890]], 10, OLIVE, ease(ramp(t, 0.2, 1.4)), { curl: 22 }); leaf([[366, 1190], [470, 1160], [560, 1170], [610, 1100]], 20, SAGE, ease(ramp(t, 0.4, 1.2))); scroll([[60, 1170], [52, 900], [66, 620], [60, 380]], 14, GOLD, ease(ramp(t, 0.3, 1.5)), 24); at(440, 1045, 0.3, pop(t, 1.5, 0.5), () => lily(74, RUST, ease(ramp(t, 1.8, 0.7))));
    at(360, y, 0, [open, 1], () => { for (const [a, l, w, c] of [[2.15, 250, 130, TEAL], [1.75, 300, 150, RUST], [1.32, 330, 170, GOLD], [0.92, 345, 165, CREAM]]) at(0, 0, a, 1, () => { petal(l, w, c, 40, 9); at(18, -l * 0.66, 0, 1, () => star(l * 0.12, c === GOLD ? TEAL : ROSE, 1, { n: 8 })); }); }); stem([[362, y - 90], [385, y - 170], [440, y - 200], [462, y - 170]], 6, GOLD, ease(ramp(t, 1.2, 0.8)), { curl: 14 }); });
  form((q) => q.ellipse(360, y + 30, 30, 120, 0, 0, 7), tone(GOLD, 330, y, 390, y + 60, true), 4); circle(360, y - 82, 33, tone(RUST, 340, y - 115, 385, y - 50), 4); for (const s of [-1, 1]) circle(360 + s * 15, y - 86, 9, CREAM[0], 3);
} });
```

Look at it: `python3 scripts/capture.py FOLDER sheet 1 3.7 4.6 7.9 13`. Render it: `python3 scripts/capture.py FOLDER video`.

**The picture is 720 × 1280 units:** x goes to the right and y goes down. Angles are in radians: 0 looks up, and they turn as a clock. In all the tools, `k` is how much has grown, from 0 to 1.

## 2. The tools

| Tool | What it does |
|---|---|
| `stem([[x, y], …], w, color, k, {curl, tip})` | a stem through those points. It gives back its end and its angle |
| `leaf([[x, y], …], w, color, k, {curl})` | a long leaf with two sides |
| `tulip(s, color, open)` `lily(s, color, open)` | flowers that look up |
| `star(s, color, open, {n, heart, turn})` | a flower that looks at you |
| `petal(L, w, color, bend, lines)` | one petal, to make your own flowers, wings or feathers |
| `at(x, y, turn, size, f)` `mirror(x, f)` `inside(path, f)` | puts, repeats or cuts what `f` draws |
| `halo(x, y, r, k, turn, {tiles})` `arch(x, y, r, w, k)` | a golden disc, and an arch with glass |
| `scroll([[x, y], …], w, color, k, curl)` `ribbon(x, y, w, h, k, color, wave)` | gold that rolls, and a ribbon for words |
| `words(text, x, y, h, {c, k, wide})` | letters. `k` can be a function of the number of the letter |
| `form(path, fill, ink)` `circle(…)` `tone(color, x0, y0, x1, y1, bands)` | your own shapes, and soft or metal colour |
| `stipple(path, color)` `layer(f)` `show(layer)` | paper with dots, and things that are drawn only once |

**Colours** have three tones, light, middle and dark: `GOLD` `RUST` `OLIVE` `SAGE` `CREAM` `TEAL` `ROSE` `SILVER`. And `INK` `PAPER` `NAVY` are only one.

**Time:** `sway(t, seconds, late)` swings from -1 to 1 · `ramp(t, start, dur)` and `ease(x)` go from 0 to 1 · `pop(t, start, dur)` goes a little too far · `mix(a, b, k)` goes from one value to another

## 3. A stem with its flower

```js
const k = ease(ramp(t, 0.5, 1.2)), [end, angle] = stem([[360, 1100], [420, 900], [330, 700], [380, 520]], 9, OLIVE, k);
if (k > 0.7) at(...end, angle * 0.5, ease(ramp(t, 1.4, 0.4)), () => lily(80, GOLD, ease(ramp(t, 1.8, 0.8))));
```

## 4. Your own creature

Petals are not only for flowers. A moth is four pairs of petals and two stems with a spiral: see `examples/moth.js`. A peacock is thirty petals with a `star` near the end of each one.

## Prompts to copy

**A perfume shop**
> Use the art-nouveau skill. Vertical 10-second art nouveau video: a drop falls from a bottle, and from it grows a garden that becomes the frame of the shop's name. No prices.

**A florist**
> Use the art-nouveau skill. A tired woman with very long hair passes a window. Her hair becomes stems, and the stems become flowers.

**A music school**
> Use the art-nouveau skill. The lines of a staff bend, grow leaves and carry the notes to a violin made of lilies.

**A chocolate maker**
> Use the art-nouveau skill. A cocoa plant grows on empty paper, gives one fruit, and the fruit opens as a golden box.

**A still**
> Use the art-nouveau skill. One vertical art nouveau panel: an owl in front of a full moon, between two columns of ivy, in blue, silver and gold. No words.

To correct a result, name the piece and the change: "Too heavy":: Fewer leaves, and more blue panel. Then a smaller `w` in the stems.
"It looks modern":: Tired colours, `stipple` behind, and thin lines inside the shapes.
"More gold":: `GOLD` in the frame, not in the flowers. And use `tone(…, true)`.
"The curves look nervous":: Remove points. Four are enough for a long stem.
"More elegant letters":: Smaller letters with more space: `gap: 0.15`.
"I want it like a famous poster":: Ask for its colours, its light or its composition, with your own character..

## If it does not look right

| You see | Do this |
|---|---|
| Black page| Open it from a server, not as a file. The capture script does this. |
| A leaf crosses itself| Its bend is too strong for its width. Make `w` smaller, or move the points away. |
| A flower is not at the end of its stem| Use the place that `stem` gives back in that same picture. |
| A layer is not clear| `layer` keeps the size of the canvas. Make it inside `draw`, and only once. |
| The left side is wrong| Inside `mirror` everything is turned over, letters too. Write words outside. |
