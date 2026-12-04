// Change only these words and numbers. Every one of them is yours.
// The event, times, Wi-Fi and host below are SAMPLES: put in your own, then set sample: false.
window.DATA = {
  look: "dark",                       // "dark" (near black x gold) or "white" (white x gold accents x black)
  kicker: "LIVE SEMINAR",             // English caps, top left
  date: "2026.12.13 SUN",             // top right
  title: "AI로 1인 기업\n시작하는 법",   // the event title; \n starts a new line
  notes: [                            // one at a time under the title, each for about 5 seconds
    "잠시 후 시작해요. 편한 자리에 앉아 주세요",
    "질문은 채팅창에 언제든 남겨 주세요",
    "오늘 자료는 끝나고 메일로 보내 드려요"
  ],
  startsLabel: "STARTS IN",           // the small word over the clock
  startsIn: 600,                      // seconds until the start: 600 shows 10:00 and counts down (up to 5999)
  startAt: "19:00",                   // used only when live is true
  live: false,                        // true: on a TV page the clock counts down to startAt by the computer's real time

  agendaKicker: "TODAY",
  agendaTitle: "오늘의 순서",
  agenda: [                           // 3 to 5 items, time and title
    { time: "19:00", title: "오프닝과 인사" },
    { time: "19:10", title: "AI 에이전트 한 명 만들기" },
    { time: "19:50", title: "실습: 내 가게에 붙이기" },
    { time: "20:30", title: "질문과 답" }
  ],
  current: 0,                         // which item is lit (0 = the first one)
  currentTag: "곧 시작",               // the small tag on the lit item

  wifiLabel: "Wi-Fi",
  wifi: "ONDO_GUEST",                 // network name
  wifiPass: "ondo2026",               // password (leave "" to hide it)
  hostLabel: "HOSTED BY",
  host: "김온도, 카페 온도 대표",
  sample: true                        // true shows a small SAMPLE mark; set false when every word is yours
};
