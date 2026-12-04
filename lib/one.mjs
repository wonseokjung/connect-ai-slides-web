// One content file -> many outputs. content.js holds your shop or product once (words, photos, character, numbers,
// quiz); `one` turns it into a vertical video, a character video, a landing page, a PowerPoint deck and a small game,
// all from the same words and the same photos. `pack` turns a recipe folder into ONE html file (photos and code inside)
// that opens anywhere, also on a phone, and can be sent as a file. MIT, CONNECT AI LAB.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import {KIT} from './tools.mjs';
import {make, getRecipe} from './recipes.mjs';

const SAMPLE_MEDIA = ['photo-croissant.jpg', 'photo-cake.jpg', 'photo-tea.jpg', 'photo-table.jpg'];

export const SAMPLE_CONTENT = `// One content file for everything: change the words and put your own photos in media/, then run \`one\` again.
// Every output (video, character video, landing page, PowerPoint, game) reads only this file.
// The numbers, price and quiz answers below are examples (sample: true shows a small SAMPLE mark). Replace them with yours.
window.CONTENT = {
  look: "dark",                          // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "아침 오븐",                      // your shop or brand
  brandEn: "MORNING OVEN",               // the same name in English capitals ("" for none)
  logo: "",                              // "" = the brand name as text; or your logo in media/: "media/logo.png"
  kicker: "FRESH FROM THE OVEN",         // a small English line (caps)
  product: "버터 크루아상",                // what you sell: the title of every output
  tagline: "아침 7시, 갓 구운 버터 향",      // one line under the title
  price: "4,800원",                       // as you want it written
  cta: "예약 주문하기",                     // the button
  href: "https://example.com/order",     // where the button goes (your order page)
  date: "2026.12.18",                    // a launch or open date (the landing page chip)

  // your photos: put them in media/ and write their names here (3 to 6). caption = one short line each,
  // *one word* in stars turns gold. focus = which part of a wide photo stays in a tall crop (0 left .. 1 right).
  // points (first photo only): where the landing page's 3 feature lines point, [x, y] from 0 to 1 of that photo.
  photos: [
    { src: "media/photo-croissant.jpg", caption: "겹겹이 접은 *버터* 크루아상", focus: 0.64, points: [[0.48, 0.42], [0.86, 0.52], [0.6, 0.63]] },
    { src: "media/photo-cake.jpg",      caption: "매일 굽는 *당근* 케이크",     focus: 0.30 },
    { src: "media/photo-tea.jpg",       caption: "따뜻한 *차* 한 잔과 함께",    focus: 0.40 },
    { src: "media/photo-table.jpg",     caption: "창가 자리에서 *천천히*",      focus: 0.56 }
  ],

  // your character: image "" = 온이, a bread-bun character drawn in code. Your own: a png with a transparent
  // background in media/, e.g. "media/my-character.png".
  character: { name: "온이", image: "", color: "#D6892A" },
  lines: [                               // what the character says in the character video (3 or 4 short lines)
    "안녕하세요, 아침 오븐의 온이예요",
    "아침 7시, 갓 구운 버터 향이 나요",
    "오늘의 빵은 버터 크루아상이에요",
    "지금 예약하면 따뜻하게 받아요"
  ],

  points: [                              // exactly 3: why it is good (landing page lines, a deck slide)
    { title: "27겹의 결", text: "버터를 감싸 세 번 접어요" },
    { title: "프랑스산 버터", text: "향이 오래 남아요" },
    { title: "하루 60개만", text: "아침마다 그날 만큼만 구워요" }
  ],
  numbers: [                             // exactly 3 numbers (sample: replace with your real ones)
    { number: 7, suffix: "시", label: "문 여는 시간" },
    { number: 60, suffix: "개", label: "하루에 굽는 크루아상" },
    { number: 12, suffix: "석", label: "창가 자리" }
  ],
  statement: "매일 먹는 빵일수록 가장 좋은 걸로 골라요",   // one big line (landing page, a deck slide)
  statementGold: "가장",                  // one word of it that turns gold ("" for none)

  quiz: [                                // the game: 3 to 5 questions, answer = the number of the right choice (0, 1, 2)
    { q: "아침 오븐은 몇 시에 문을 열까요?", choices: ["아침 7시", "아침 9시", "오전 11시"], answer: 0,
      why: "갓 구운 빵을 아침 7시부터 만나요", photo: "media/photo-table.jpg" },
    { q: "버터 크루아상 반죽은 몇 겹일까요?", choices: ["9겹", "27겹", "81겹"], answer: 1,
      why: "버터를 감싸 세 번 접으면 27겹이 돼요", photo: "media/photo-croissant.jpg" },
    { q: "크루아상이 가장 맛있는 때는 언제일까요?", choices: ["구운 뒤 한 시간 안", "다음 날 저녁", "일주일 뒤"], answer: 0,
      why: "버터 향이 가장 진한 때는 갓 구운 첫 한 시간이에요", photo: "media/photo-tea.jpg" }
  ],

  footer: "© 2026 아침 오븐",
  sample: true,

  // optional: change one output only, with that recipe's own keys, e.g. game: { title: "빵 퀴즈" }, web: { priceNote: "오픈 기념가" }
  reel: {}, character_video: {}, web: {}, game: { title: "아침 오븐 빵 퀴즈", kicker: "BREAD QUIZ" },
  deck: { pointsTitle: "이래서 달라요", photosTitle: "오늘의 빵", numbersTitle: "숫자로 보면" }
};
`;

function readWindowVar(file, name) {
  const ctx = {window: {}};
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), ctx, {filename: file, timeout: 2000});
  const v = ctx.window[name];
  if (!v || typeof v !== 'object') throw new Error(`${path.basename(file)} does not set window.${name} = {...}.`);
  return JSON.parse(JSON.stringify(v));
}

const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
function merge(base, over) {
  const out = {...base};
  for (const [k, v] of Object.entries(over || {})) {
    if (v === undefined) continue;
    out[k] = isObj(v) && isObj(base[k]) ? merge(base[k], v) : v;
  }
  return out;
}
const plain = (s) => String(s || '').replace(/\*/g, '');

// content -> the data of each recipe (only the keys that recipe reads; the rest stays as the recipe's default)
export const TARGETS = [
  {dir: 'reel', recipe: 'photo/story-reel', what: 'vertical video (9:16) from your photos', key: 'reel',
    map: (c) => ({look: c.look, brand: c.brand, brandEn: c.brandEn, logo: c.logo, kicker: c.kicker, title: c.product, tagline: c.tagline,
      price: c.price, cta: c.cta, sample: c.sample, photos: (c.photos || []).slice(0, 6).map((p) => ({src: p.src, caption: p.caption || '', focus: p.focus ?? 0.5}))})},
  {dir: 'character', recipe: 'character/mascot', what: 'your character talks and points at the product (9:16)', key: 'character_video',
    map: (c) => ({look: c.look, brand: c.brand, brandEn: c.brandEn, logo: c.logo, tagline: c.tagline, character: c.character, lines: c.lines,
      cta: c.cta, sample: c.sample, card: {photo: (c.photos || [])[0]?.src || '', title: c.product, price: c.price}})},
  {dir: 'web', recipe: 'landing/product-launch', what: 'landing page (scrolls, phone and desktop)', key: 'web',
    map: (c) => {
      const p0 = (c.photos || [])[0];
      return {look: c.look, brand: c.brandEn || c.brand, kicker: c.kicker, name: c.product, tagline: c.tagline, launch: c.date,
        features: c.points, specs: c.numbers, statement: c.statement, statementGold: c.statementGold, price: c.price, cta: c.cta,
        ctaHref: c.href, footer: c.footer, sample: c.sample, photo: p0 ? p0.src : '', photoPoints: p0 && p0.points ? p0.points : []};
    }},
  {dir: 'game', recipe: 'game/quiz', what: 'quiz game (tap to play, phone and desktop)', key: 'game',
    map: (c) => ({look: c.look, brand: c.brand, brandEn: c.brandEn, logo: c.logo, tagline: c.tagline, character: c.character && {name: c.character.name, image: c.character.image || ''},
      quiz: c.quiz, cta: c.cta, href: c.href, sample: c.sample})},
];

export function deckMarkdown(c) {
  const d = c.deck || {}, photos = c.photos || [], L = [];
  L.push(`# ${c.product}`, `${c.brand}${c.tagline ? ', ' + c.tagline : ''}`, '');
  if (photos[0]) L.push(`![${plain(photos[0].caption) || c.product}](${photos[0].src})`, '');
  if (c.statement) L.push(`## ${c.tagline || c.product}`, c.statementGold ? c.statement.replace(c.statementGold, `**${c.statementGold}**`) : c.statement, '');
  if ((c.points || []).length) { L.push(`## ${d.pointsTitle || 'Why it is good'}`); for (const p of c.points) L.push(`- **${p.title}** ${p.text || ''}`.trim()); L.push(''); }
  if (photos.length > 1) { L.push(`## ${d.photosTitle || 'Photos'}`); for (const p of photos.slice(0, 4)) L.push(`![${plain(p.caption)}](${p.src})`); L.push(''); }
  if ((c.numbers || []).length) { L.push(`## ${d.numbersTitle || 'In numbers'}`); for (const n of c.numbers) L.push(`**${n.number}${n.suffix || ''}** ${n.label || ''}`.trim()); L.push(''); }
  L.push(`## ${c.price || c.product}`, c.cta || c.tagline || '', '');
  if (c.sample) L.push('Note: 예시 숫자예요. 진짜 숫자로 바꿔 주세요.', '');
  return L.join('\n');
}

// a picture path from content.js or data.js: media/<name>, no "..", no absolute path (spaces and sub folders are fine)
const MEDIA_RE = /^media\/(?!.*(?:^|\/)\.\.(?:\/|$))[^"'<>\\:*?|]+\.(jpe?g|png|webp|svg|gif|mp4|webm)$/i;
function mediaRefs(v, out = new Set()) {
  if (typeof v === 'string') { if (MEDIA_RE.test(v)) out.add(v); }
  else if (Array.isArray(v)) v.forEach((x) => mediaRefs(x, out));
  else if (isObj(v)) Object.values(v).forEach((x) => mediaRefs(x, out));
  return out;
}
const inside = (root, f) => { const r = path.resolve(root) + path.sep, x = path.resolve(f); return x.startsWith(r); };
const realInside = (root, f) => { try { return inside(fs.realpathSync(root), fs.realpathSync(f)); } catch { return false; } };
const hash = (f) => { try { return crypto.createHash('sha1').update(fs.readFileSync(f)).digest('hex'); } catch { return null; } };

// one: content.js -> reel/ character/ web/ game/ deck.md (folders you can open, record, check and pack).
// .one.json remembers what one wrote; a file you changed by hand is never written over without --force.
export function one(dir, {force = false, only = null} = {}) {
  dir = path.resolve(dir);
  const names = [...TARGETS.map((t) => t.dir), 'deck'];
  if (only) { const bad = only.filter((x) => !names.includes(x)); if (bad.length) throw new Error(`--only takes ${names.join(', ')} (you gave ${bad.join(', ')}).`); }
  fs.mkdirSync(dir, {recursive: true});
  const cf = path.join(dir, 'content.js');
  const made = [];
  if (!fs.existsSync(cf)) {
    fs.writeFileSync(cf, SAMPLE_CONTENT);
    fs.mkdirSync(path.join(dir, 'media'), {recursive: true});
    for (const f of SAMPLE_MEDIA) {
      const s = path.join(KIT, 'examples', 'media', f), d = path.join(dir, 'media', f);
      if (fs.existsSync(s) && !fs.existsSync(d)) fs.copyFileSync(s, d);
    }
    made.push({dir: 'content.js', what: 'the sample content (a small bakery) and 4 sample photos in media/ (CC0)'});
  }
  const c = readWindowVar(cf, 'CONTENT');
  const refs = [...mediaRefs(c)];
  const missing = refs.filter((m) => !fs.existsSync(path.join(dir, m)));
  if (missing.length) throw new Error(`content.js names pictures that are not in ${path.relative(process.cwd(), dir) || '.'}/media: ${missing.join(', ')}`);
  const outside = refs.filter((m) => !realInside(dir, path.join(dir, m)));
  if (outside.length) throw new Error(`These pictures point outside ${path.basename(dir)}/ (a link to another folder): ${outside.join(', ')}. Copy the files into media/.`);
  // what one wrote last time; anything else in the way is yours
  const mf = path.join(dir, '.one.json');
  let mem = {}; try { mem = JSON.parse(fs.readFileSync(mf, 'utf8')).files || {}; } catch {}
  const plan = [];
  for (const t of TARGETS) if (!only || only.includes(t.dir)) plan.push({t, files: [t.dir + '/data.js', t.dir + '/index.html']});
  if (!only || only.includes('deck')) plan.push({deck: true, files: ['deck.md']});
  const conflicts = [];
  for (const p of plan) for (const f of p.files) { const full = path.join(dir, f); if (fs.existsSync(full) && mem[f] !== hash(full)) conflicts.push(f); }
  if (conflicts.length && !force) throw new Error(`You changed these by hand (or one did not make them): ${conflicts.join(', ')}. Keep them: move them away first. Write over them: add --force.`);
  const wrote = {...mem};
  for (const p of plan) {
    if (p.deck) {
      fs.writeFileSync(path.join(dir, 'deck.md'), deckMarkdown(c));
      wrote['deck.md'] = hash(path.join(dir, 'deck.md'));
      made.push({dir: 'deck.md', what: 'the talk for the PowerPoint deck (ppt deck.md makes deck.pptx and a website)'});
      continue;
    }
    const t = p.t, td = path.join(dir, t.dir), r = getRecipe(t.recipe);
    make(t.recipe, td, {force: true});
    const base = readWindowVar(path.join(r.dir, 'data.js'), 'DATA');
    const data = merge(merge(base, t.map(c)), c[t.key] || {});
    const head = `// Made by \`one\` from ../content.js (recipe ${t.recipe}). Change ../content.js and run one again.\n// A change made here is kept: one stops and asks for --force before it writes over this file.\n`;
    fs.writeFileSync(path.join(td, 'data.js'), head + 'window.DATA = ' + JSON.stringify(data, null, 2) + ';\n');
    for (const m of mediaRefs(data)) {
      const s = path.join(dir, m), d = path.join(td, m);
      if (!fs.existsSync(s) || !realInside(dir, s) || !inside(td, d)) continue;
      fs.mkdirSync(path.dirname(d), {recursive: true}); fs.copyFileSync(s, d);
    }
    for (const f of p.files) wrote[f] = hash(path.join(dir, f));
    made.push({dir: t.dir + '/', what: t.what, recipe: t.recipe});
  }
  fs.writeFileSync(mf, JSON.stringify({note: 'what `one` wrote (so it never writes over your own changes)', files: wrote}, null, 1) + '\n');
  return {dir, content: c, made};
}

// pack: a recipe folder -> one html file with the code, styles and pictures inside
export function pack(dir, out) {
  dir = path.resolve(dir);
  const idx = path.join(dir, 'index.html');
  if (!fs.existsSync(idx)) throw new Error(`There is no index.html in ${dir}.`);
  out = path.resolve(out || dir.replace(/[\\/]$/, '') + '.html');
  if (inside(dir, out)) throw new Error(`Write the one file next to the folder, not inside it (${path.relative(process.cwd(), out)} would sit among the files it packs).`);
  const mime = {jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml', gif: 'image/gif', mp4: 'video/mp4', webm: 'video/webm'};
  const missing = [];
  const local = (base, rel) => { const f = path.resolve(base, decodeURI(rel)); return inside(dir, f) && realInside(dir, f) && fs.existsSync(f) ? f : null; };
  const uri = (f) => `data:${mime[f.split('.').pop().toLowerCase()]};base64,${fs.readFileSync(f).toString('base64')}`;
  const MEDIA = /(["'(])((?:\.\/|\.\.\/)*media\/[^"'()<>]+?\.(?:jpe?g|png|webp|svg|gif|mp4|webm))(["')])/gi;
  // a name that is not there (an example in a comment, an optional logo) stays as it is
  const inlineMedia = (s, base) => s.replace(MEDIA, (all, a, rel, b) => { const f = local(base, rel); return f ? a + uri(f) + b : all; });
  // keep the script text exactly; only stop the html reader from ending the script early
  const safeScript = (s) => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');
  const attr = (tag, name) => { const m = tag.match(new RegExp(`\\b${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i')); return m ? (m[1] ?? m[2] ?? m[3]) : null; };
  let html = fs.readFileSync(idx, 'utf8');
  html = html.replace(/<link\b[^>]*>/gi, (tag) => {
    if (!/\brel\s*=\s*["']?stylesheet/i.test(tag)) return tag;
    const href = attr(tag, 'href'); const f = href && !/^[a-z]+:/i.test(href) ? local(dir, href) : null;
    if (!f) { missing.push(href || tag); return tag; }
    return `<style>/* ${href} */\n${inlineMedia(fs.readFileSync(f, 'utf8'), path.dirname(f)).replace(/<\/(style)/gi, '<\\/$1')}\n</style>`;
  });
  html = html.replace(/<script\b([^>]*)>\s*<\/script>/gi, (all, attrs) => {
    const src = attr(attrs, 'src'); if (!src) return all;
    const f = !/^[a-z]+:/i.test(src) ? local(dir, src) : null;
    if (!f) { missing.push(src); return all; }
    let js = fs.readFileSync(f, 'utf8');
    if (path.basename(f) === 'data.js') js = inlineMedia(js, dir);
    const type = attr(attrs, 'type');
    return `<script${type ? ` type="${type}"` : ''}>/* ${src} */\n${safeScript(js)}\n</script>`;
  });
  html = inlineMedia(html, dir);
  const cr = path.join(dir, 'CREDITS.md');
  if (fs.existsSync(cr)) html = html.replace(/<head>/i, (h) => `${h}\n<!--\n${fs.readFileSync(cr, 'utf8').replace(/--/g, '- -')}-->`);
  if (missing.length) throw new Error(`pack could not put these inside the one file: ${[...new Set(missing)].join(', ')}`);
  fs.writeFileSync(out, html);
  return {out, bytes: fs.statSync(out).size};
}
