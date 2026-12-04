// Bar chart race: change only these words and numbers. SAMPLE numbers below are made up so you can see the motion;
// replace every one with your own and set sample: false.
//
// Your own numbers from a spreadsheet (the agent does this, no parser runs in the page):
//   sample.csv in this folder shows the shape: one row per period, one column per item.
//     period,시그니처 원두,드립백 세트,콜드브루,...
//     2026.01,280,350,80,...
//   1. Export your sheet as CSV (Google Sheets: File > Download > CSV; Excel: Save as CSV UTF-8).
//      A POS or shop export with one row per sale: add it up per month and per product first (a pivot table).
//   2. Agent: the header after "period" becomes `items` (same order), each row becomes one `frames` entry:
//      { period: "<first cell>", values: [<the other cells as plain numbers, no commas>] }. Keep the rows in time order.
//   3. Monthly numbers (sales per month)? keep accumulate: true and the page adds them up (a running total race).
//      Already running totals, or a level such as subscribers or users? set accumulate: false.
//   6 to 8 items and 6 to 12 periods read best (up to 10 items and 24 periods work).
window.DATA = {
  look: "dark",                     // "dark" (near black x gold) or "white" (white x gold accents x black)
  kicker: "SALES RACE 2026",        // small caps line above the title
  title: "상품별 누적 매출",          // the title
  sub: "1월부터 쌓아 올린 순위예요",    // one line under the title ("" to hide)
  unit: "만원",                      // drawn small after every number ("" for none)
  decimals: 0,                      // digits after the point in the numbers
  accumulate: true,                 // true = frames hold one period each and the race shows the running total
  items: ["시그니처 원두", "드립백 세트", "콜드브루", "선물 세트", "바닐라 라떼 베이스", "디카페인 원두", "머그컵", "텀블러"],
  frames: [                         // one entry per period, oldest first. values follow the order of items
    { period: "2026.01", values: [280, 350,  80, 420, 120,  90,  60,  70] },
    { period: "2026.02", values: [290, 380,  90, 150, 130, 100,  60,  70] },
    { period: "2026.03", values: [300, 400, 180,  90, 150, 110,  70,  80] },
    { period: "2026.04", values: [320, 420, 320,  80, 170, 120,  70, 100] },
    { period: "2026.05", values: [340, 400, 520,  90, 190, 130,  80, 130] },
    { period: "2026.06", values: [360, 360, 680, 100, 210, 140,  80, 150] },
    { period: "2026.07", values: [380, 330, 740,  90, 220, 150,  90, 160] },
    { period: "2026.08", values: [410, 300, 690, 110, 230, 160,  90, 150] },
    { period: "2026.09", values: [450, 280, 420, 520, 230, 170, 100, 120] },
    { period: "2026.10", values: [500, 270, 200, 140, 240, 190, 110, 100] },
    { period: "2026.11", values: [560, 260, 120, 380, 250, 210, 150, 110] },
    { period: "2026.12", values: [640, 250, 100, 820, 260, 230, 220, 160] }
  ],
  step: 0.8,                        // seconds from one period to the next
  totalLabel: "전체 누적",            // bottom right: the sum of every bar, counting ("" to hide)
  source: "예시 매출 데이터",     // small line at the bottom left ("" to hide)
  sample: true                      // true shows a small SAMPLE mark; set false when every number is yours
};
