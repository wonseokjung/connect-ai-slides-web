# Recipes: motion graphics for things that are not a video

One recipe = one folder `recipes/<lane>/<name>/` with:

- `recipe.json`: `{id, lane, order, title, titleKo, what, whatKo, size: [w, h], outputs: [mp4|png|gif|html], say, sayKo, data: [keys], tags: [], credits: [{who, what, url, licence}], scroll?: true, phone?: true, out?: "name"}`
- `index.html`: the page. Loads `data.js`, `vendor/gsap.min.js` (+ any of `vendor/ScrollTrigger.min.js`, `SplitText.min.js`, `DrawSVGPlugin.min.js`, `MotionPathPlugin.min.js`, `CustomEase.min.js`, `Flip.min.js`), `mp/motion-page.js`, `mp/recipe.css`. `make` copies `mp/` and `vendor/` next to it.
- `data.js`: `window.DATA = {...}`: every word, number, colour choice and picture path the user changes. Comments say what each one is. `look: "dark" | "white"`. `sample: true` puts a small SAMPLE mark (numbers that are not the user's).

## The rule every page keeps (so it plays live AND records frame by frame)

1. Build the DOM from `window.DATA` (escape text with `MotionPage.esc`).
2. Build ONE GSAP timeline, `gsap.timeline({paused: true})`. Everything that moves is on it, or is drawn by `MotionPage.onSeek(t => ...)` as a pure function of time (canvas particles, a clock). No `setInterval`, no `Math.random()` (use `MotionPage.rand(seed)`), no CSS animations or transitions that run by themselves, no `repeat: -1` (loop is done by the runtime).
3. Call `MotionPage.ready({timeline, hold, stills: [{t, name}], scroll})`.
   - Fixed size (cards, banners, signs, dashboards, UI panels): `<body class="mp-fixed">` and one `<div class="mp-stage">` of exactly `size`. Live view scales it to the window.
   - A page that scrolls (landing): `scroll: {from: <s>, to: <s>}`. The intro timeline plays first; between from and to the recorder scrolls the page top to bottom (eased). Scroll motion uses `ScrollTrigger` with `scrub: true` (never a number, never `toggleActions`), so a scroll position always gives the same picture. Must read well at 1440x900 AND 390x844 (no sideways scroll).
   - `stills`: moments saved as png (a carousel's slides, a poster). Default: one poster near the end.
4. Nothing from the internet: no CDN, no web fonts, no hotlinked pictures. Pictures go in the folder (`media/`), CC0 or the user's own.

## Look

`mp/recipe.css` gives tokens: `--bg --bg2 --ink --ivory --dim --faint --gold --gold2 --card --line --good --bad --sans --serif --mono`, two looks (`dark` = near black x gold #D6892A, `white` = white x gold accents x black). Gold is an accent, not a fill. One hero element per screen, generous space, big type (cards: body text 34 px or more at 1080 wide). Korean lines break between words (`word-break: keep-all` is on).

## Check

`check <folder>` measures the real screen: page errors, files from the internet, missing files, sideways scroll, words cut off at the edge, words on top of words, words too small. Fix every ERROR.
