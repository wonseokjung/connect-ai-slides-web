// Recipes: motion graphics for things that are not a video (a social card, a carousel, an email banner, a sign in a
// shop, a dashboard, UI motion, a landing page). One recipe = one folder with index.html + data.js. `make` copies it
// into a project of yours with the motion runtime and GSAP next to it (so the folder opens by double click and can be
// hosted anywhere), `shot` records it frame by frame into mp4 / png / gif, `check` measures it on the real screen.
// MIT, CONNECT AI LAB.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {KIT, pkgDir, fileUrl, findFfmpeg, openBrowser, closeBrowser} from './tools.mjs';
import {recordStage, ffmpeg, contactSheet} from './shoot.mjs';

export const RECIPES = path.join(KIT, 'recipes');
const VENDOR = ['gsap.min.js', 'ScrollTrigger.min.js', 'SplitText.min.js', 'DrawSVGPlugin.min.js', 'MotionPathPlugin.min.js', 'CustomEase.min.js', 'Flip.min.js'];

export function listRecipes() {
  const out = [];
  for (const lane of fs.readdirSync(RECIPES)) {
    if (lane.startsWith('_') || lane.startsWith('.')) continue;
    const ld = path.join(RECIPES, lane);
    if (!fs.statSync(ld).isDirectory()) continue;
    for (const name of fs.readdirSync(ld)) {
      const f = path.join(ld, name, 'recipe.json');
      if (!fs.existsSync(f)) continue;
      try { out.push({...JSON.parse(fs.readFileSync(f, 'utf8')), dir: path.join(ld, name)}); } catch (e) { out.push({id: `${lane}/${name}`, problem: 'recipe.json does not read: ' + e.message, dir: path.join(ld, name)}); }
    }
  }
  return out.sort((a, b) => (a.order || 99) - (b.order || 99) || a.id.localeCompare(b.id));
}
export function getRecipe(id) {
  const r = listRecipes().find((x) => x.id === id || x.id.endsWith('/' + id));
  if (!r) throw new Error(`No recipe called ${id}. See them all: recipes`);
  return r;
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, {recursive: true});
  for (const e of fs.readdirSync(src, {withFileTypes: true})) {
    if (e.name === '.DS_Store') continue;
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
}

export function vendorInto(dir) {
  const gs = pkgDir('gsap');
  const vd = path.join(dir, 'vendor');
  fs.mkdirSync(vd, {recursive: true});
  for (const f of VENDOR) { const s = path.join(gs, 'dist', f); if (fs.existsSync(s)) fs.copyFileSync(s, path.join(vd, f)); }
  const lic = ['LICENSE.md', 'LICENSE', 'README.md'].map((f) => path.join(gs, f)).find((f) => fs.existsSync(f));
  if (lic) fs.copyFileSync(lic, path.join(vd, 'GSAP-' + path.basename(lic)));
  copyDir(path.join(RECIPES, '_runtime'), path.join(dir, 'mp'));
}

// make: a recipe -> a project folder of yours
export function make(id, dir, {look = null, force = false} = {}) {
  const r = getRecipe(id);
  if (look && !['dark', 'white'].includes(look)) throw new Error(`--look is "dark" or "white" (you gave "${look}").`);
  if (fs.existsSync(path.join(dir, 'index.html')) && !force) throw new Error(`${dir}/index.html is already there. Pick another folder, or add --force to start that folder again.`);
  if (!fs.existsSync(path.join(RECIPES, '_runtime'))) throw new Error('The recipe runtime is missing. Install again: npx github:wonseokjung/connect-ai-slides-web install');
  vendorInto(dir);
  copyDir(r.dir, dir);
  if (look) {
    const f = path.join(dir, 'data.js');
    const s = fs.readFileSync(f, 'utf8');
    if (!/look:\s*"[a-z]+"/.test(s)) throw new Error(`${r.id} has one look only; leave out --look.`);
    fs.writeFileSync(f, s.replace(/look:\s*"[a-z]+"/, `look: "${look}"`));
  }
  const credits = (r.credits || []).filter(Boolean);
  const lines = [`# ${r.title} (${r.id})`, '', `Made with connect-ai-slides-web, recipe ${r.id}. MIT, CONNECT AI LAB.`, `GSAP (gsap.com, free for commercial use under its own licence: vendor/GSAP-*) plays the motion.`];
  if (credits.length) { lines.push('', '## Ideas this recipe learned from (credit)', ''); for (const c of credits) lines.push(`- ${c.who}: ${c.what} ${c.url}${c.licence ? ' (' + c.licence + ')' : ''}`); }
  fs.writeFileSync(path.join(dir, 'CREDITS.md'), lines.join('\n') + '\n');
  return r;
}

function sizeOf(dir) {
  const f = path.join(dir, 'recipe.json');
  const r = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
  return {r, w: (r.size || [1920, 1080])[0], h: (r.size || [1920, 1080])[1]};
}

async function openPage(browser, dir, {w, h, dpr = 1, mobile = false, query = ''} = {}) {
  const page = await browser.newPage();
  await page.setViewport({width: w, height: h, deviceScaleFactor: dpr, isMobile: mobile, hasTouch: mobile});
  const log = {errors: [], external: [], failed: []};
  page.on('pageerror', (e) => log.errors.push(String(e.message || e)));
  page.on('console', (m) => { if (m.type() === 'error') log.errors.push(m.text()); });
  await page.setRequestInterception(true);
  page.on('request', (r) => { const u = r.url(); if (/^(https?|wss?):/.test(u)) { log.external.push(u); r.abort().catch(() => {}); } else r.continue().catch(() => {}); });
  page.on('requestfailed', (r) => { const u = r.url(); if (!/^https?:/.test(u)) log.failed.push(decodeURIComponent(u).replace(/^.*?\/([^/]+\/[^/]+)$/, '$1')); });
  await page.goto(fileUrl(path.join(dir, 'index.html')) + '?capture=1' + query, {waitUntil: 'load'});
  try { await page.waitForFunction('window.__mp_ready === true', {timeout: 30000}); }
  catch { await page.close(); throw new Error('The page did not start' + (log.errors.length ? ': ' + log.errors[0] : '') + '. Open index.html in a browser and look at the console.'); }
  const plan = await page.evaluate(() => CS.capture.prepare());
  return {page, plan, log, frame: {w, h, dpr}};
}

// shot: mp4 (+ poster png, + stills, + gif) of a recipe project
export async function shot(dir, {mp4 = true, gif = false, fps = 30, size = null, phone = false, crf = 18, at = null, onProgress = null} = {}) {
  dir = path.resolve(dir);
  if (!fs.existsSync(path.join(dir, 'index.html'))) throw new Error(`No index.html in ${dir}. Make one first: make <recipe> <folder>`);
  const {r} = sizeOf(dir);
  let {w, h} = sizeOf(dir);
  if (size) [w, h] = size;
  const frames = [];
  if (r.scroll || r.lane === 'landing') { frames.push({name: 'site', w: size ? w : 1440, h: size ? h : 900, dpr: 1}); if (phone || r.phone) frames.push({name: 'phone', w: 390, h: 844, dpr: 2, mobile: true}); }
  else frames.push({name: r.out || 'motion', w, h, dpr: 1});
  const out = path.join(dir, 'out');
  fs.mkdirSync(out, {recursive: true});
  const browser = await openBrowser();
  const res = {files: [], stills: [], problems: [], seconds: 0};
  try {
    for (const fr of frames) {
      const st = await openPage(browser, dir, fr);
      res.seconds = st.plan.duration;
      if (st.log.external.length) res.problems.push(`asks the internet for ${st.log.external.length} file(s): ${st.log.external[0]} (keep every file in the folder)`);
      // stills first (posters, carousel slides)
      let stills = st.plan.schedule.length ? st.plan.schedule : [{id: 'poster', t: st.plan.duration * 0.92}];
      if (at) stills = at.map((t) => ({id: 'at_' + String(t).replace('.', '_'), t}));
      for (const s of stills) {
        await st.page.evaluate((t) => CS.capture.seek(t), Math.min(s.t, st.plan.duration));
        const f = path.join(out, (frames.length > 1 ? fr.name + '_' : '') + s.id + '.png');
        await st.page.screenshot({path: f, type: 'png'});
        res.stills.push(f);
      }
      if (mp4) {
        if (!findFfmpeg()) throw new Error('ffmpeg was not found, so no video can be written. The png files are there. Install ffmpeg (macOS: brew install ffmpeg, Windows: winget install ffmpeg).');
        const f = path.join(out, fr.name + '.mp4');
        await recordStage(st, f, {fps, crf, onProgress: onProgress ? (a, n) => onProgress(fr.name, a, n) : null});
        res.files.push(f);
        if (gif) {
          const g = path.join(out, fr.name + '.gif'), pal = path.join(os.tmpdir(), 'mp-pal-' + process.pid + '.png');
          const gw = Math.min(fr.w * fr.dpr, 800);
          ffmpeg(['-i', f, '-vf', `fps=15,scale=${gw}:-1:flags=lanczos,palettegen=stats_mode=diff`, pal]);
          ffmpeg(['-i', f, '-i', pal, '-lavfi', `fps=15,scale=${gw}:-1:flags=lanczos[x];[x][1:v]paletteuse=dither=sierra2_4a`, g]);
          fs.rmSync(pal, {force: true});
          res.files.push(g);
        }
      }
      if (st.log.errors.length) res.problems.push('page error: ' + st.log.errors[0]);
      await st.page.close().catch(() => {});
    }
    // one sheet: six moments of the first frame size
    if (mp4 && res.files[0] && res.files[0].endsWith('.mp4')) {
      const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'mp-sheet-')), items = [];
      for (let i = 0; i < 6; i++) { const t = (res.seconds * (i + 0.5)) / 6, f = path.join(tmp, i + '.png'); ffmpeg(['-ss', t.toFixed(2), '-i', res.files[0], '-frames:v', '1', f]); items.push({file: f, caption: t.toFixed(1) + ' s'}); }
      const tall = frames[0].h > frames[0].w;
      contactSheet(items, path.join(out, 'sheet.jpg'), {cols: tall ? 6 : 3, cellW: tall ? 300 : 560, cellH: tall ? Math.round(300 * frames[0].h / frames[0].w) : Math.round(560 * frames[0].h / frames[0].w)});
      fs.rmSync(tmp, {recursive: true, force: true});
      res.sheet = path.join(out, 'sheet.jpg');
    }
  } finally { await closeBrowser(browser); }
  return res;
}

// check: measure the page on the real screen at a few moments. ERROR = fix before you show it; ADVICE = look again.
export async function checkPage(dir, {phone = true} = {}) {
  dir = path.resolve(dir);
  const {r, w, h} = sizeOf(dir);
  const isPage = !!(r.scroll || r.lane === 'landing');
  const views = isPage ? [{name: 'web 1440x900', w: 1440, h: 900}, ...(phone ? [{name: 'phone 390x844', w: 390, h: 844, dpr: 2, mobile: true}] : [])] : [{name: `${w}x${h}`, w, h}];
  const browser = await openBrowser();
  const lines = [];
  let errors = 0, advice = 0;
  const E = (m) => { errors++; lines.push('ERROR  ' + m); }, A = (m) => { advice++; lines.push('ADVICE ' + m); };
  try {
    for (const v of views) {
      const st = await openPage(browser, dir, v);
      const D = st.plan.duration;
      const moments = isPage ? [0.15, 0.35, 0.55, 0.75, 0.97].map((x) => x * D) : [...[0.12, 0.25, 0.4, 0.55, 0.7, 0.85, 0.97].map((x) => x * D), ...st.plan.schedule.map((s) => Math.min(s.t, D))];
      const seen = new Set();
      for (const t of moments) {
        await st.page.evaluate((t) => CS.capture.seek(t), t);
        const m = await st.page.evaluate((isPage, W, H) => {
          const out = {overflow: 0, outside: [], overlaps: [], tiny: [], lowContrast: []};
          const de = document.documentElement;
          out.overflow = Math.max(0, de.scrollWidth - innerWidth);
          const stage = document.querySelector('.mp-stage');
          const box = stage ? stage.getBoundingClientRect() : {left: 0, top: 0, right: innerWidth, bottom: innerHeight};
          // text leaves that can be seen now
          const leaves = [];
          const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
          while (walk.nextNode()) {
            const n = walk.currentNode; if (!n.textContent.trim()) continue;
            const el = n.parentElement; if (!el || el.closest('script,style,noscript,[aria-hidden="true"],.mp-sample')) continue;
            const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.display === 'none') continue;
            let o = 1, e2 = el; while (e2) { o *= +getComputedStyle(e2).opacity; e2 = e2.parentElement; } if (o < 0.6) continue;
            const rg = document.createRange(); rg.selectNodeContents(n); const rc = rg.getBoundingClientRect();
            if (rc.width < 2 || rc.height < 2) continue;
            if (isPage && (rc.bottom < 0 || rc.top > innerHeight)) continue;
            leaves.push({el, rc, text: n.textContent.trim().slice(0, 40), size: parseFloat(cs.fontSize), color: cs.color});
          }
          for (const L of leaves) {
            const r = L.rc;
            if (r.left < box.left - 2 || r.right > box.right + 2 || (!isPage && (r.top < box.top - 2 || r.bottom > box.bottom + 2))) out.outside.push(L.text);
            const minPx = isPage ? (innerWidth < 500 ? 11 : 12) : Math.max(12, Math.min(W, H) * 0.016);
            if (L.size < minPx) out.tiny.push(L.text + ' (' + Math.round(L.size) + ' px)');
          }
          for (let i = 0; i < leaves.length; i++) for (let j = i + 1; j < leaves.length; j++) {
            const a = leaves[i], b = leaves[j]; if (a.el.contains(b.el) || b.el.contains(a.el)) continue;
            const x = Math.min(a.rc.right, b.rc.right) - Math.max(a.rc.left, b.rc.left), y = Math.min(a.rc.bottom, b.rc.bottom) - Math.max(a.rc.top, b.rc.top);
            if (x > 4 && y > 4 && x * y > 0.2 * Math.min(a.rc.width * a.rc.height, b.rc.width * b.rc.height)) out.overlaps.push(a.text + ' / ' + b.text);
          }
          return out;
        }, isPage, w, h);
        const key = (k, s) => { const id = v.name + k + s; if (seen.has(id)) return false; seen.add(id); return true; };
        if (m.overflow > 1 && key('ov', '')) E(`${v.name}: the page is ${m.overflow} px wider than the screen (sideways scroll).`);
        for (const s of m.outside.slice(0, 3)) if (key('out', s)) E(`${v.name} at ${t.toFixed(1)} s: words cut off at the edge: "${s}"`);
        for (const s of m.overlaps.slice(0, 3)) if (key('lap', s)) E(`${v.name} at ${t.toFixed(1)} s: words on top of words: "${s}"`);
        for (const s of m.tiny.slice(0, 3)) if (key('tiny', s)) A(`${v.name}: small words, hard to read on a phone: "${s}"`);
      }
      const probs = await st.page.evaluate(() => (window.CS && CS.problems ? CS.problems.slice() : []));
      if (probs.length) E(`${v.name}: ${probs[0]}`);
      if (st.log.errors.length) E(`${v.name}: page error: ${st.log.errors[0]}`);
      if (st.log.external.length) E(`${v.name}: asks the internet for ${st.log.external[0]} (put the file in the folder)`);
      if (st.log.failed.length) E(`${v.name}: a file is missing: ${st.log.failed[0]}`);
      await st.page.close().catch(() => {});
    }
    const data = fs.existsSync(path.join(dir, 'data.js')) ? fs.readFileSync(path.join(dir, 'data.js'), 'utf8') : '';
    if (/["']?sample["']?:\s*true/.test(data)) A('sample: true is still on in data.js (a small SAMPLE mark shows). Set it to false when every number is yours.');
  } finally { await closeBrowser(browser); }
  const verdict = errors ? 'FAIL' : 'PASS';
  const report = [`check: ${verdict} ${errors} error, ${advice} advice`, ...lines].join('\n');
  fs.mkdirSync(path.join(dir, 'out'), {recursive: true});
  fs.writeFileSync(path.join(dir, 'out', 'report.md'), '# check\n\n```\n' + report + '\n```\n');
  return {verdict, errors, advice, lines, report};
}
