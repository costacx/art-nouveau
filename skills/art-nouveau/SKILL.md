---
name: art-nouveau
description: >-
  Builds art nouveau animations and videos in code: whiplash stems and leaves that grow, lilies and tulips that open,
  golden halos with tiles, arches, scrolls, ribbons and ornamental letters with thick ink lines and old litho grain,
  exported as MP4 (vertical 9:16 or any size). Use when something should look art nouveau, jugendstil, modernista or like
  a poster of 1900 with flowers, or when the user asks for modernismo. Not for art deco, psychedelic posters, stained
  glass, or plain botanical drawings.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.0.0"
---

# Art Nouveau

In this style **the line is alive**: it starts with force, bends, and ends in a whip. `assets/whiplash.js` has the plants, the gold and the letters, `assets/stage.js` the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **One plant makes everything.** Frame, letters and character come from the same stems.
2. **Curves with one intention.** A long S is better than three small waves.
3. **Thick outside, thin inside.** The outline is 3 to 4 units, and the veins 1.
4. **Symmetry, and one thing that breaks it.** The two sides are the same, and the character is not.
5. **Few colours, and tired ones:** olive, rust, silver, cream, a deep blue, and gold only for what matters.
6. **A disc behind the head** of the one that matters.
7. **Leave a quiet place.** The blue panel lets you see all the rest.

## Steps

1. **Choose the plant,** and what it wants: to hide, to help, to steal.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Draw the architecture once** with `layer`, and put it in each picture with `show`.
4. **Write the stems of the right side** as lists of four or five points, and draw them inside `mirror`.
5. **Give each thing its second** to grow: first stems, then leaves, then flowers, then gold.
6. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
7. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts. `examples/moth.js` is that example, ready to copy over `assets/scene.js`.

## How it moves

- **Growing is fast in the middle.** `ease` on the number is enough.
- **The end of a stem is always a spiral** while it grows, and it opens when it arrives.
- **Flowers open later than their stem,** one after another, with the same distance on both sides.
- **Then everything breathes.** Add 1 or 2 units of slow movement to the points.
- **The joke needs a quiet page before it.**

## Before rendering

- [ ] Each stem begins somewhere: in the earth, in a pot or in another stem.
- [ ] No line stops with a square end.
- [ ] The character is in front of a quiet colour.
- [ ] Gold is less than a quarter of the picture.
- [ ] For vertical social video: the words are in the upper third, and nothing important touches the edges.

## Do not

- Copy a famous poster, a face or a font of a brand.
- Use straight stems, or thirty small curls.
- Give all lines the same width.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium, and ffmpeg. The font is included, so it works offline. It has the letters of the western European languages.
