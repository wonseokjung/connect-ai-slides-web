// The community library: motion work people made with code and shared on X, Threads and GitHub, plus the repos
// AI Mentor Jay collected, each with its author, link, licence and a verdict. reuse = the licence lets us adapt the
// code (MIT, Apache-2.0, BSD, ISC, CC0, Zlib, Unlicense) with credit; idea = we credit it and build our own version;
// prompt = the author shared the prompt, we write our own prompt from the idea, with credit. MIT, CONNECT AI LAB.
import fs from 'node:fs';
import path from 'node:path';
import {KIT} from './tools.mjs';
import {listRecipes} from './recipes.mjs';

export const LIBRARY = path.join(KIT, 'catalog', 'library.json');
export const loadLibrary = () => { if (!fs.existsSync(LIBRARY)) throw new Error('The community library is missing: ' + LIBRARY + '. Install the kit again.'); return JSON.parse(fs.readFileSync(LIBRARY, 'utf8')); };

// Korean words people say -> the English words the recipes and the library use
const KO = {
  '카드': 'card social', '카드뉴스': 'carousel card social instagram', '캐러셀': 'carousel social instagram', '인스타': 'instagram social card carousel', '인스타그램': 'instagram social card',
  '구독자': 'subscribers milestone youtube', '달성': 'milestone', '기념': 'milestone', '축하': 'milestone celebrate', '유튜브': 'youtube channel', '채널': 'channel youtube',
  '가게': 'shop store', '매장': 'shop store signage', '카페': 'cafe shop menu', '메뉴': 'menu signage', '메뉴판': 'menu signage', '홍보': 'promo shop', '할인': 'sale promo discount', '세일': 'sale promo',
  '이메일': 'email banner', '메일': 'email banner', '배너': 'banner', '뉴스레터': 'newsletter email banner', 'gif': 'gif banner',
  '사이니지': 'signage kiosk', '키오스크': 'kiosk signage', '모니터': 'signage screen wall', '전광판': 'signage',
  '대시보드': 'dashboard data', '통계': 'stats dashboard data', '데이터': 'data chart', '차트': 'chart data', '그래프': 'chart graph data', '매출': 'sales revenue dashboard', '조회수': 'views youtube stats',
  '버튼': 'button ui micro', '인터랙션': 'interaction ui micro', '마이크로': 'micro ui', '앱': 'app ui', '로딩': 'loading ui micro', '좋아요': 'like ui micro',
  '랜딩': 'landing page', '랜딩페이지': 'landing page', '홈페이지': 'website landing', '웹사이트': 'website landing', '사이트': 'website landing', '상세페이지': 'product detail page', '스마트스토어': 'store product detail page', '쿠팡': 'store product detail page', '쇼핑몰': 'store shop product page', '제품': 'product launch', '출시': 'launch product', '신제품': 'launch product',
  '강의': 'course landing', '강의 소개': 'course landing', '수강': 'course', '클래스': 'course',
  '발표': 'deck slides presentation', '발표자료': 'deck slides presentation', '피피티': 'ppt deck slides', 'ppt': 'ppt deck slides', '슬라이드': 'slides deck', '제안서': 'deck sales proposal', '영업': 'sales deck',
  '도식': 'diagram docs', '인포그래픽': 'infographic diagram', '문서': 'docs diagram', '노션': 'docs notion diagram', '흐름': 'flow diagram',
  '명언': 'quote text card', '한 줄': 'quote text card', '글귀': 'quote text card', '후기': 'review testimonial customer', '리뷰': 'review testimonial customer', '전후': 'before after result', '비교': 'before after compare', '성과': 'result before after',
  '스토리': 'story instagram countdown', '디데이': 'countdown story d-day', '카운트다운': 'countdown', '오픈': 'opening launch countdown',
  '연혁': 'timeline history', '로드맵': 'roadmap timeline', '타임라인': 'timeline', '조직도': 'org chart team agents', '레이스': 'bar race chart ranking', '순위': 'ranking bar race',
  '대기 화면': 'waiting screen seminar signage', '세미나': 'seminar event waiting screen', '행사': 'event seminar', '라이브': 'live waiting screen',
  '오프닝': 'opening intro', '지루한': 'boring', '평범한': 'boring plain',
  '사진': 'photo image picture', '이미지': 'image photo picture', '제품 사진': 'product photo', '누끼': 'cutout cut-out subject photo', '배경 제거': 'cutout cut-out',
  '릴스': 'reel vertical photo story', '쇼츠': 'shorts vertical reel', '세로': 'vertical reel story', '폰 화면': 'phone device frame screen', '노트북': 'laptop device frame', '목업': 'mockup device frame',
  '켄 번스': 'ken burns photo', '콜라주': 'collage photo low-poly', '로우폴리': 'low-poly lowpoly collage 3d', '입체': '3d three.js',
  '캐릭터': 'character mascot', '마스코트': 'mascot character', '말하는': 'talking character mascot', '애니메이션': 'animation character',
  '게임': 'game play', '퀴즈': 'quiz game', '받기 게임': 'catch game arcade', '미니게임': 'game mini arcade',
  '하나로': 'one content many outputs', '한 번에': 'one content many outputs', '원소스': 'one content many outputs',
};
const STOP = new Set('a an the and or of in on at to for with my our your me us it is be make made show give put let like as by from into over that this then one'.split(' '));
export function words(s) {
  s = String(s || '').toLowerCase();
  const out = new Set();
  for (const [k, v] of Object.entries(KO)) if (s.includes(k)) for (const w of v.split(' ')) out.add(w);
  for (const w of s.split(/[^a-z0-9]+/)) if (w.length > 2 && !STOP.has(w)) out.add(w.replace(/s$/, ''));
  return [...out];
}
function score(ws, text) {
  const t = String(text || '').toLowerCase();
  const toks = new Set(t.split(/[^a-z0-9]+/).filter(Boolean).map((w) => w.replace(/s$/, '')));
  let n = 0;
  for (const w of ws) {
    if (w.length <= 3) { if (toks.has(w)) n += 1; }          // short words (ui, gif, ppt) only as whole words
    else if (t.includes(w)) n += w.length > 4 ? 2 : 1;
  }
  return n;
}
export function findWorks(q, {lane = null, k = 8} = {}) {
  const ws = words(q);
  const recipes = listRecipes().map((r) => ({id: r.id, title: r.title, titleKo: r.titleKo, lane: r.lane, score: score(ws, [r.id, r.lane, r.title, r.what, r.say, (r.tags || []).join(' ')].join(' '))}))
    .filter((r) => r.score > 0 && (!lane || r.lane === lane)).sort((a, b) => b.score - a.score).slice(0, 3);
  const works = loadLibrary().map((w) => { const rel = score(ws, [w.lane, (w.lanes || []).join(' '), w.title, w.what, (w.tags || []).join(' ')].join(' ')); return {...w, rel, score: rel + (w.verdict === 'reuse' ? 0.5 : 0) + Math.min(2, Math.log10((w.likes || 1)) / 2)}; })
    .filter((w) => w.rel >= 1 && (!lane || w.lane === lane || (w.lanes || []).includes(lane))).sort((a, b) => b.score - a.score).slice(0, k)
    .map(({score, rel, ...w}) => ({...w, score: Math.round(score * 10) / 10}));
  return {query: q, words: ws, recipes, works};
}
