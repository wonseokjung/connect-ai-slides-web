// AI company org chart: change only these words. One person on top, 2 to 4 teams, 1 to 3 AI agents per team
// (3 teams x 2 or 3 agents fits best). Every word on the picture is here. The names below are a SAMPLE company.
// Name every agent "○○ AI 에이전트" (what it works on first, e.g. 세무회계 AI 에이전트), never the bare word 직원.
// If a name does not end with 에이전트 / agent, the page adds " AI 에이전트" for you.
window.DATA = {
  look: "dark",                     // "dark" (near black x gold, default) or "white" (white x gold accents x black)
  kicker: "AI COMPANY",             // small caps line above the title
  title: "사람 한 명과 AI 에이전트 여덟",  // the title
  ceo: { name: "김온도", role: "대표", initial: "K" },  // the person on top: name, role, one letter in the gold ring
  teams: [                          // en = small caps line, name = team name, agents = 1 to 3 cards
    { en: "MARKETING", name: "마케팅 팀", agents: [
      { name: "글쓰기 AI 에이전트",   role: "블로그", on: true },
      { name: "숏폼 AI 에이전트",     role: "릴스",   on: true },
      { name: "광고 AI 에이전트",     role: "성과",   on: false } ] },
    { en: "OPERATIONS", name: "운영 팀", agents: [
      { name: "주문 AI 에이전트",     role: "배송",   on: true },
      { name: "고객응대 AI 에이전트", role: "문의",   on: true },
      { name: "재고 AI 에이전트",     role: "발주",   on: false } ] },
    { en: "FINANCE", name: "재무 팀", agents: [
      { name: "세무회계 AI 에이전트", role: "장부",   on: true },
      { name: "정산 AI 에이전트",     role: "매출",   on: true } ] }
  ],                                // role = one word. on: true = a gold dot (working now), false = an empty ring (waiting)
  statusOn: "일하는 중",             // legend for the gold dot ("" hides the legend)
  statusIdle: "대기",                // legend for the empty ring
  foot: "MY COMPANY",               // small line at the bottom right: your company name ("" to hide)
  sample: true                      // true shows a small SAMPLE mark; set false when this is your real company
};
