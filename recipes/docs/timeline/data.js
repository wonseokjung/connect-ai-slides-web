// Timeline: change only these words. 5 to 7 milestones read best. Every word on the picture is here.
// The numbers in the notes below are SAMPLE: replace them with your own story and set sample: false.
window.DATA = {
  look: "white",                    // "white" (default for docs, Notion, blogs, print) or "dark" (decks, video)
  kicker: "OUR STORY",              // small caps line above the title
  title: "작은 로스터리가 걸어온 길",    // the title
  sub: "창업부터 다음 목표까지예요",     // one line under the title ("" to hide)
  milestones: [                     // oldest first: date, short title, one short line. They sit above and below the line in turn
    { date: "2021.03", title: "첫 매장 오픈",     note: "열 평 로스터리에서 시작" },
    { date: "2022.09", title: "온라인 스토어",    note: "첫 달 주문 300건" },
    { date: "2023.11", title: "정기 구독",        note: "구독자 1,200명" },
    { date: "2025.04", title: "AI 에이전트 도입", note: "주문과 응대를 맡겼어요" },
    { date: "2026.12", title: "두 번째 매장",     note: "지금 여기예요" },
    { date: "2027.06", title: "해외 배송",        note: "일본과 대만부터" }
  ],
  now: 4,                           // which milestone is now (0 = the first). It pulses once; the line after it is dashed (the plan)
  nowLabel: "NOW",                  // the small tag on the now point ("" to hide)
  foot: "MY ROASTERY",              // small line at the bottom left: your name ("" to hide)
  sample: true                      // true shows a small SAMPLE mark; set false when every number is yours
};
