// Channel dashboard: change only these words and numbers. SAMPLE numbers below are made up so you can see the motion;
// replace every one with your own (YouTube Studio > Analytics) and set sample: false.
//
// Your own daily views from YouTube Studio (the agent does this, no parser runs in the page):
//   1. YouTube Studio > Analytics > Advanced mode (top right) > pick the period (e.g. Last 28 days)
//   2. Export current view (the arrow icon) > Comma-separated values (.csv). The zip has "Chart data.csv" and
//      "Table data.csv". "Chart data.csv" has one row per day: Date, Views, Watch time (hours), Subscribers.
//   3. Agent: read Chart data.csv, keep the rows in date order, and write one {date, views} per row into `days` below
//      (date as "YYYY-MM-DD", views as a plain number without commas). Skip the "Total" row if there is one.
//      Then set the tiles from the same file: views = sum of Views, watch hours = sum of Watch time (hours),
//      subscribers gained = sum of Subscribers. "Table data.csv" (Content rows) gives the top 5 videos by Views.
//      sample.csv in this folder shows the shape: date,views (28 rows).
window.DATA = {
  look: "dark",                     // "dark" (near black x gold) or "white" (white x gold accents x black)
  kicker: "CHANNEL REPORT",         // small caps line above the channel name
  channel: "MY CHANNEL",            // your channel name
  period: "최근 28일",              // the chip at the top right
  range: "2026.11.06 ~ 12.03",      // the dates the numbers cover
  deltaNote: "이전 28일 대비",       // what the small +% chips compare with

  // four tiles that count up. prefix / unit are drawn smaller next to the number. delta = % change (minus for down)
  kpis: [
    { label: "조회수",       value: 413380,  prefix: "",  unit: "",    decimals: 0, delta: 12.4 },
    { label: "시청 시간",     value: 18640,   prefix: "",  unit: "시간", decimals: 0, delta: 8.1 },
    { label: "구독자 증가",   value: 3240,    prefix: "+", unit: "명",  decimals: 0, delta: 21.7 },
    { label: "예상 수익",     value: 2846000, prefix: "₩", unit: "",    decimals: 0, delta: -3.2 }
  ],

  chartTitle: "일별 조회수",         // the line chart
  chartTotalLabel: "합계",           // shown before the sum of the days
  days: [                           // one row per day, oldest first (from Chart data.csv, see the top of this file)
    {date:"2026-11-06",views:12290},{date:"2026-11-07",views:12180},{date:"2026-11-08",views:10630},{date:"2026-11-09",views:10720},
    {date:"2026-11-10",views:10730},{date:"2026-11-11",views:12430},{date:"2026-11-12",views:13090},{date:"2026-11-13",views:13860},
    {date:"2026-11-14",views:12800},{date:"2026-11-15",views:12300},{date:"2026-11-16",views:11460},{date:"2026-11-17",views:12460},
    {date:"2026-11-18",views:13030},{date:"2026-11-19",views:14880},{date:"2026-11-20",views:16310},{date:"2026-11-21",views:18610},
    {date:"2026-11-22",views:20230},{date:"2026-11-23",views:21870},{date:"2026-11-24",views:20250},{date:"2026-11-25",views:18750},
    {date:"2026-11-26",views:17050},{date:"2026-11-27",views:16800},{date:"2026-11-28",views:15340},{date:"2026-11-29",views:14580},
    {date:"2026-11-30",views:13610},{date:"2026-12-01",views:14650},{date:"2026-12-02",views:15360},{date:"2026-12-03",views:17110}
  ],

  topTitle: "인기 동영상 TOP 5",     // the bar chart, biggest first
  top: [
    { title: "AI 에이전트 다섯으로 회사 굴리기", views: 84200 },
    { title: "클로드로 세무 정리 끝내기",       views: 51600 },
    { title: "블렌더 AI 에이전트 첫 실습",      views: 38900 },
    { title: "코드로 만드는 모션그래픽",        views: 27300 },
    { title: "1인 기업 하루 루틴",              views: 19800 }
  ],

  source: "YouTube 스튜디오 내보내기 기준",  // small line at the bottom left
  sample: true                      // true shows a small SAMPLE mark; set false when every number is yours
};
