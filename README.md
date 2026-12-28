# Art Nouveau

**An art nouveau skill for AI agents.** Lines that begin thick and end as a whip, flowers that open, golden discs behind the heads, columns made of tulips, and a line of ink round everything. All of it can grow, from nothing to the whole ornament. With the grain of an old printing stone. All in code: no image generator and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

<p align="center"><img src="media/demo.webp" width="300" alt="A robot waters a small plant on empty paper. The plant grows at once, fills the page with colour, flowers and gold, lifts the robot, steals its watering can and waters it. A flower opens on its antenna"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. On an empty page with only thin lines, a robot waters a plant that does not want to grow. One more drop, and the plant explodes: colour goes out from its foot and stems lift the robot into the air. In the second row there is a garden with an arch, columns of tulips and a golden disc. A stem steals the watering can and waters the robot. A flower opens on its antenna, and the signature grows above.

## Install

```bash
npx skills add costacx/art-nouveau
```

Or copy `skills/art-nouveau/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the art-nouveau skill. Vertical 10-second art nouveau video: a drop falls from a bottle, and from it grows a garden that becomes the frame of the shop's name. No prices.

> Use the art-nouveau skill. A tired woman with very long hair passes a window. Her hair becomes stems, and the stems become flowers.

More prompts, and a step-by-step guide, in the [mini manual](skills/art-nouveau/MANUAL.md).

## What it does

- **The whip:** stems and leaves from a few points, thick at the foot and with a spiral at the end.
- **Everything grows.** One number, from 0 to 1, for each stem, leaf, flower, arch and letter.
- **Four flowers:** tulip, lily, a flower that looks at you, and single petals for your own.
- **Gold with hard lights,** as polished metal.
- **Halos with tiles,** arches with glass, scrolls and ribbons.
- **A thick line of ink** outside and thin lines inside.
- **The left side for free:** `mirror` repeats the right one.
- **Old paper** and the grain of the stone.
- **MP4 export** in any size, with a harp, drops and bells.

## Frames

| | | |
|---|---|---|
| ![The plant wakes up](media/frame-1.jpg) | ![The garden is complete, and a stem is a thief](media/frame-2.jpg) | ![The signature grows](media/frame-3.jpg) |

## A second example

![Five frames of a moth made of petals that opens its wings in front of a golden disc](media/example-2.jpg)

A moth made of petals opens its wings in front of a golden moon. The scene is in [`examples/moth.js`](skills/art-nouveau/examples/moth.js), and the manual explains it.

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/art-nouveau/scripts/requirements.txt
python3 skills/art-nouveau/scripts/capture.py skills/art-nouveau/assets sheet   # contact sheet
python3 skills/art-nouveau/scripts/capture.py skills/art-nouveau/assets video   # 1080x1920 MP4
```

To play it live, without sound, run `python3 -m http.server -d skills/art-nouveau/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |
| [post-impressionism](https://github.com/costacx/post-impressionism) | thick strokes that follow a current, painted live |
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
