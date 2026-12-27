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
