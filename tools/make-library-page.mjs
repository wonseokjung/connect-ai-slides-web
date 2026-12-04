// Builds docs/motion/index.html: the recipes (with their real recordings) and the community library (who made it,
// licence, reuse / idea / prompt). Static, no internet, works on GitHub Pages. MIT, CONNECT AI LAB.
// node tools/make-library-page.mjs   (expects docs/motion/media/<recipe-id-with-dashes>.mp4 + .jpg)
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const KIT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const lib = JSON.parse(fs.readFileSync(path.join(KIT, 'catalog/library.json'), 'utf8'));
const recipes = [];
for (const lane of fs.readdirSync(path.join(KIT, 'recipes'))) {
  const d = path.join(KIT, 'recipes', lane); if (lane.startsWith('_') || !fs.statSync(d).isDirectory()) continue;
  for (const n of fs.readdirSync(d)) { const f = path.join(d, n, 'recipe.json'); if (fs.existsSync(f)) recipes.push(JSON.parse(fs.readFileSync(f, 'utf8'))); }
}
recipes.sort((a, b) => (a.order || 99) - (b.order || 99));
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const LANES = {deck: 'Decks', landing: 'Landing pages', 'product-page': 'Product pages', 'dashboard-data': 'Dashboards and data', 'ui-micro': 'UI motion', 'social-card': 'Social cards', 'signage-kiosk': 'Signs and kiosks', docs: 'Docs and diagrams', 'email-banner': 'Email banners', photo: 'Your photos', 'photo-motion': 'Photo motion', character: 'Characters', game: 'Games', 'one-to-many': 'One content, many outputs', showpiece: 'Showpieces', social: 'Social', card: 'Cards', banner: 'Banners', ui: 'UI motion', data: 'Data', signage: 'Signs'};
const LANES_KO = {deck: '발표', landing: '랜딩 페이지', 'product-page': '상품 페이지', 'dashboard-data': '대시보드', 'ui-micro': 'UI 움직임', 'social-card': '소셜 카드', 'signage-kiosk': '사이니지', docs: '문서 도식', 'email-banner': '이메일 배너', photo: '내 사진', 'photo-motion': '사진 모션', character: '캐릭터', game: '게임', 'one-to-many': '하나로 여러 개', showpiece: '쇼피스'};
const V = {reuse: ['REUSE', 'licence lets us adapt the code, with credit'], idea: ['IDEA', 'credited; we build our own'], prompt: ['PROMPT', 'the author shared the prompt'], mixed: ['MIXED', 'some linked repos reuse, the rest idea']};
const media = (id) => 'media/' + id.replace('/', '-');
const has = (id, ext) => fs.existsSync(path.join(KIT, 'docs/motion', media(id) + ext));
const RUN = 'npx github:wonseokjung/connect-ai-slides-web';
const cards = recipes.map((r) => {
  const tall = r.size && r.size[1] > r.size[0];
  const vid = has(r.id, '.mp4') ? `<video src="${media(r.id)}.mp4" poster="${media(r.id)}.jpg" muted loop playsinline preload="none"></video>` : has(r.id, '.jpg') ? `<img src="${media(r.id)}.jpg" alt="${esc(r.title)}" loading="lazy">` : '<div class="nomedia"></div>';
  const cred = (r.credits || []).map((c) => `<a href="${esc(c.url)}" rel="noopener">${esc(c.who)}</a>`).join(', ');
  return `<article class="recipe${tall ? ' tall' : ''}"><div class="frame">${vid}</div><div class="meta"><div class="k">${esc(String(r.order || '').padStart(2, '0'))} &nbsp;${esc(LANES[r.lane] || r.lane)}</div><h3>${esc(r.title)} <span class="ko">${esc(r.titleKo)}</span></h3><p>${esc(r.what)}</p><p class="ko">${esc(r.whatKo)}</p>${fs.existsSync(path.join(KIT, 'docs/motion/play', r.id.replace('/', '-') + '.html')) ? `<p><a class="play" href="play/${esc(r.id.replace('/', '-'))}.html">Play it (phone or desktop)</a></p>` : ''}<pre><code>${esc(RUN)} make ${esc(r.id)} my-${esc(r.id.split('/')[1])}</code><button class="copy" type="button">Copy</button></pre>${cred ? `<p class="cred">Learned from ${cred}</p>` : ''}</div></article>`;
}).join('\n');
const oneItems = [['one-reel', 'Vertical video', '세로 영상', 1], ['one-character', 'Character video', '캐릭터 영상', 1], ['one-web', 'Landing page', '랜딩 페이지', 0], ['one-deck', 'PowerPoint', 'PPT', 0], ['one-game', 'Game', '게임', 1]].filter(([f]) => fs.existsSync(path.join(KIT, 'docs/motion/media', f + '.jpg')));
const ONE = oneItems.length ? `<section><h2>One content, many outputs</h2><p>One <code>content.js</code> (your shop, product, price, photos, character, numbers and a quiz) becomes all of these at once. 내용 파일 하나로 세로 영상, 캐릭터 영상, 랜딩 페이지, PPT, 게임이 한 번에 나와요.</p><div class="install"><pre><code>${RUN} one my-shop --render</code><button class="copy" type="button">Copy</button></pre></div><div class="grid one">${oneItems.map(([f, en, ko, tall]) => `<article class="recipe${tall ? ' tall' : ''}"><div class="frame">${fs.existsSync(path.join(KIT, 'docs/motion/media', f + '.mp4')) ? `<video src="media/${f}.mp4" poster="media/${f}.jpg" muted loop playsinline preload="none"></video>` : `<img src="media/${f}.jpg" alt="${esc(en)}" loading="lazy">`}</div><div class="meta"><h3>${esc(en)} <span class="ko">${esc(ko)}</span></h3>${f === 'one-game' && fs.existsSync(path.join(KIT, 'docs/motion/play/one-game.html')) ? '<p><a class="play" href="play/one-game.html">Play it (phone or desktop)</a></p>' : ''}</div></article>`).join('')}</div></section>` : '';
const rows = lib.slice().sort((a, b) => (b.likes || 0) - (a.likes || 0)).map((w) => `<tr data-lane="${esc(w.lane)}" data-v="${esc(w.verdict)}" data-p="${w.prompt ? 1 : 0}"><td><span class="v v-${esc(w.verdict)}" title="${esc(V[w.verdict]?.[1])}">${esc(V[w.verdict]?.[0] || w.verdict)}</span></td><td class="who">${esc(w.author)}<span class="src">${esc(w.source)}</span></td><td><a href="${esc(w.url)}" rel="noopener">${esc(w.title)}</a><div class="ko">${esc(w.whatKo)}</div>${w.prompt ? '<div class="pr">prompt shared</div>' : ''}</td><td class="lane">${esc(LANES[w.lane] || w.lane)}</td><td class="num">${esc(w.source === 'github' ? (w.numbers || '') : [w.likes ? w.likes.toLocaleString('en-US') + ' likes' : '', w.views ? w.views.toLocaleString('en-US') + ' views' : ''].filter(Boolean).join(' · ') || (w.numbers || '').split(',').slice(0, 2).join(' ·'))}</td><td class="lic">${esc((w.repos || []).map((r) => r.licence).filter(Boolean).join(', ') || (w.source === 'github' ? '' : 'none stated'))}</td></tr>`).join('\n');
const count = (v) => lib.filter((w) => w.verdict === v).length;
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Motion beyond video · connect-ai-slides-web · CONNECT AI LAB</title>
<meta name="description" content="Motion graphics used beyond video: cards, carousels, email banners, shop signs, dashboards, UI motion, landing pages and decks. ${recipes.length} recipes, a PowerPoint deck and a library of ${lib.length} credited community works. Open source by CONNECT AI LAB.">
<style>
:root{--bg:#0B0A08;--bg2:#14110D;--ink:#F6F3EC;--dim:rgba(235,226,210,.72);--faint:rgba(235,226,210,.14);--gold:#D6892A;--gold2:#F2B45A;--sans:"Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Segoe UI","Noto Sans KR",sans-serif;--serif:"Bodoni 72","Didot","Bodoni MT",Georgia,serif;--mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace}
*{box-sizing:border-box}html{background:var(--bg)}body{margin:0;color:var(--ink);font-family:var(--sans);-webkit-font-smoothing:antialiased;word-break:keep-all;overflow-wrap:break-word}
a{color:var(--gold2);text-decoration:none}a:hover{text-decoration:underline}
header{padding:28px clamp(20px,5vw,72px);display:flex;justify-content:space-between;align-items:center;font:500 12px/1 var(--sans);letter-spacing:.32em;color:var(--dim)}
header b{color:var(--gold2);font-weight:500}
.hero{padding:clamp(48px,9vw,128px) clamp(20px,5vw,72px) clamp(40px,6vw,80px);max-width:1280px}
.kick{font:500 13px/1 var(--sans);letter-spacing:.38em;color:var(--gold2);text-transform:uppercase}
h1{font-family:var(--serif);font-weight:400;font-size:clamp(48px,8.4vw,128px);line-height:.98;letter-spacing:-.02em;margin:22px 0 0}
h1 i{color:var(--gold2)}
.lead{font-size:clamp(18px,1.6vw,24px);line-height:1.5;color:var(--dim);max-width:760px;margin:28px 0 0;font-weight:300}
.install{margin-top:36px;display:flex;flex-wrap:wrap;gap:12px;align-items:center}
pre{margin:0;position:relative;background:#000;border:1px solid var(--faint);border-radius:12px;padding:14px 84px 14px 16px;overflow-x:auto}
code{font:13.5px/1.5 var(--mono);color:var(--ink);white-space:pre}
.copy{position:absolute;right:8px;top:50%;transform:translateY(-50%);background:transparent;color:var(--gold2);border:1px solid rgba(214,137,42,.5);border-radius:999px;padding:6px 12px;font:500 12px/1 var(--sans);cursor:pointer}
.stats{display:flex;gap:clamp(20px,4vw,56px);margin-top:44px;flex-wrap:wrap}
.stats div{font:300 14px/1.4 var(--sans);color:var(--dim)}.stats b{display:block;font:400 44px/1 var(--serif);color:var(--ink);margin-bottom:6px}
section{padding:24px clamp(20px,5vw,72px) 72px}
h2{font:300 clamp(28px,3vw,44px)/1.1 var(--sans);letter-spacing:-.01em;margin:0 0 8px}h2+p{color:var(--dim);margin:0 0 32px;max-width:760px;line-height:1.55}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(340px,1fr));gap:22px}
.recipe{background:var(--bg2);border:1px solid var(--faint);border-radius:18px;overflow:hidden;display:flex;flex-direction:column}
.frame{position:relative;background:#000;aspect-ratio:16/10;overflow:hidden}.recipe.tall .frame{aspect-ratio:4/5}
.frame video,.frame img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block}
.meta{padding:18px 18px 20px;display:flex;flex-direction:column;gap:8px}
.meta .k{font:500 11px/1 var(--mono);letter-spacing:.18em;color:var(--gold2);text-transform:uppercase}
.meta h3{margin:0;font:400 22px/1.25 var(--sans)}.meta h3 .ko{color:var(--dim);font-size:16px;margin-left:6px}
.meta p{margin:0;color:var(--dim);font-size:14.5px;line-height:1.5}.meta p.ko{font-size:14px}
a.play{display:inline-block;padding:8px 16px;border:1px solid var(--gold);border-radius:999px;color:var(--ink);text-decoration:none;font-weight:600}a.play:hover{background:var(--gold);color:#000}.meta pre{margin-top:6px}.meta pre code{white-space:pre-wrap;word-break:break-all}.meta .cred{font-size:12.5px}
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 18px}
.filters button{background:transparent;color:var(--dim);border:1px solid var(--faint);border-radius:999px;padding:8px 14px;font:500 13px/1 var(--sans);cursor:pointer}
.filters button.on{color:var(--bg);background:var(--gold2);border-color:var(--gold2)}
.tablewrap{overflow-x:auto;border:1px solid var(--faint);border-radius:14px}
table{border-collapse:collapse;width:100%;min-width:880px;font-size:14px}
th{text-align:left;font:500 11px/1 var(--mono);letter-spacing:.14em;color:var(--dim);text-transform:uppercase;padding:14px 12px;border-bottom:1px solid var(--faint);position:sticky;top:0;background:var(--bg2)}
td{padding:12px;border-bottom:1px solid rgba(235,226,210,.07);vertical-align:top;line-height:1.45}
td .ko{color:var(--dim);font-size:13px;margin-top:3px}td .pr{display:inline-block;margin-top:5px;font:500 11px/1 var(--mono);color:var(--gold2);letter-spacing:.08em}
td.who{white-space:nowrap}.src{display:block;font:500 11px/1.6 var(--mono);color:var(--dim)}td.num,td.lic,td.lane{color:var(--dim);font-size:13px}
.v{display:inline-block;font:600 10.5px/1 var(--mono);letter-spacing:.12em;padding:5px 8px;border-radius:6px;border:1px solid var(--faint)}
.v-reuse{color:#0B0A08;background:var(--gold2);border-color:var(--gold2)}.v-prompt{color:var(--gold2);border-color:rgba(214,137,42,.6)}.v-idea,.v-mixed{color:var(--dim)}
.rules{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:16px}
.rules div{border-top:1px solid var(--gold);padding-top:14px;color:var(--dim);line-height:1.55;font-size:14.5px}.rules b{display:block;color:var(--ink);font-weight:500;margin-bottom:4px}
footer{padding:48px clamp(20px,5vw,72px);border-top:1px solid var(--faint);display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;color:var(--dim);font-size:13px}
@media (max-width:600px){.grid{grid-template-columns:1fr}.stats b{font-size:36px}}
</style></head><body>
<header><b>CONNECT AI LAB</b><span>AI MOTION DESIGN AGENT</span></header>
<div class="hero">
<div class="kick">Open source by CONNECT AI LAB</div>
<h1>Motion graphics,<br><i>beyond video.</i></h1>
<p class="lead">The same motion that makes a video also makes an Instagram card, an email banner, the menu on a shop TV, a dashboard, a button, a landing page, a PowerPoint file and a small game, from your own photos and your own character. Your AI agent picks a recipe, puts in your words and numbers, records it frame by frame and checks it on the real screen.<br><span style="font-size:.9em">영상에만 쓰던 모션그래픽을 카드뉴스, 메일, 가게 TV, 대시보드, 버튼, 랜딩 페이지, 발표자료로 꺼내요.</span></p>
<div class="install"><pre><code>${RUN} install</code><button class="copy" type="button">Copy</button></pre></div>
<div class="stats"><div><b>${recipes.length}</b>recipes</div><div><b>${lib.length}</b>community works, credited</div><div><b>${count('reuse')}</b>reuse (licence OK)</div><div><b>${lib.filter((w) => w.prompt).length}</b>prompts shared by authors</div></div>
</div>
<section><h2>Recipes</h2><p>Each one is a folder you own: <code>index.html</code> (the motion) and <code>data.js</code> (your words and numbers). Recorded by the kit at its real size. Numbers in these recordings are samples.</p>
<div class="grid">${cards}</div></section>
${ONE}
<section><h2>Community library</h2><p>What people made with code and shared on X, Threads and GitHub (posts from 2026-11-20 to 12-04, numbers recorded on 12-04), plus the repos AI Mentor Jay collected. REUSE: the licence lets us adapt the code with credit. IDEA: we credit it and build our own. PROMPT: the author shared the prompt; we write our own from the idea. Read only: we never like, follow or reply for you.</p>
<div class="filters" id="f"><button class="on" data-f="all">All ${lib.length}</button>${[...new Set(lib.map((w) => w.lane))].map((l) => `<button data-f="lane:${l}">${esc(LANES[l] || l)} ${lib.filter((w) => w.lane === l).length}</button>`).join('')}<button data-f="v:reuse">Reuse ${count('reuse')}</button><button data-f="p">Prompt shared ${lib.filter((w) => w.prompt).length}</button></div>
<div class="tablewrap"><table><thead><tr><th>Use</th><th>Who</th><th>What</th><th>Lane</th><th>Numbers</th><th>Licence</th></tr></thead><tbody id="rows">${rows}</tbody></table></div></section>
<section><h2>Rules the agent keeps</h2><p></p><div class="rules">
<div><b>Only your words and numbers</b>Sample numbers carry a small SAMPLE mark until you put in your own.</div>
<div><b>Credit, always</b>Every work it learned from goes into CREDITS.md in your folder.</div>
<div><b>Read only on X and Threads</b>Through your own browser (ELDO or Ego Lite). No likes, follows, replies or posts.</div>
<div><b>Nothing from the internet</b>No CDN, no web fonts, no hotlinked pictures: the folder opens by double click.</div>
<div><b>Checked on the real screen</b>Words cut off, words on top of words, sideways scroll, missing files: fixed before you see it.</div>
</div></section>
<footer><span>connect-ai-slides-web · MIT · CONNECT AI LAB · by AI Mentor Jay</span><span><a href="https://github.com/wonseokjung/connect-ai-slides-web">GitHub</a> · <a href="https://www.youtube.com/@CONNECT-AI-LAB">YouTube</a> · <a href="https://aicitybuilders.com/vibecoding">AI CITY BUILDERS</a></span></footer>
<script>
document.querySelectorAll('.copy').forEach(b=>b.addEventListener('click',()=>{const t=b.parentElement.querySelector('code').textContent;(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>{b.textContent='Copied';setTimeout(()=>b.textContent='Copy',1400)}).catch(()=>{})}));
const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting){v.play&&v.play().catch(()=>{})}else{v.pause&&v.pause()}}),{threshold:.3});document.querySelectorAll('video').forEach(v=>io.observe(v));
document.getElementById('f').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;document.querySelectorAll('#f button').forEach(x=>x.classList.toggle('on',x===b));const f=b.dataset.f;document.querySelectorAll('#rows tr').forEach(tr=>{let ok=f==='all';if(f.startsWith('lane:'))ok=tr.dataset.lane===f.slice(5);if(f.startsWith('v:'))ok=tr.dataset.v===f.slice(2);if(f==='p')ok=tr.dataset.p==='1';tr.style.display=ok?'':'none'})});
</script></body></html>`;
fs.mkdirSync(path.join(KIT, 'docs/motion'), {recursive: true});
fs.writeFileSync(path.join(KIT, 'docs/motion/index.html'), html);
console.log('docs/motion/index.html', recipes.length, 'recipes', lib.length, 'works');
