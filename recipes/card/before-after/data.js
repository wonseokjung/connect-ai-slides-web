// Change only these words and numbers. Every one of them is yours: never put a number here that is not real.
// The numbers below are SAMPLES: replace them with your own result, then set sample: false.
window.DATA = {
  look: "dark",                          // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "성수동 작은 빵집",               // who got this result (your shop or company), top left
  case: "CASE 01",                        // small English line top right ("" hides it)
  kicker: "BEFORE / AFTER",               // small English line above the title (caps)
  title: "주문 정리 시간",                  // what changed: the biggest words
  sub: "AI 에이전트를 쓰기 전과 후, 하루 기준이에요",   // one line under the title ("" hides it)

  // the two numbers. value is a number (no commas). after counts from countFrom to value
  // (here 360 minutes = 6 hours, so the number falls while you watch; leave countFrom out to count up from 0)
  before: { label: "BEFORE", value: 6, unit: "시간", note: "엑셀에 손으로 옮겨 적었어요" },
  after:  { label: "AFTER", value: 20, unit: "분", countFrom: 360, note: "AI 에이전트가 정리해요" },

  // one small line under the AFTER number: an arrow and a number that counts ("" for number hides it)
  change: { number: 94, suffix: "%", text: "줄었어요", down: true },

  // 2 or 3 short lines about what else changed
  points: [
    "주문 확인부터 송장 입력까지 자동으로 해요",
    "한 달 동안 입력 실수가 0건이었어요",
    "남은 시간엔 새 메뉴를 만들어요"
  ],
  source: "2026년 11월, 우리 가게 기록",    // where the numbers come from, small at the bottom ("" hides it)
  sample: true                            // true shows a small SAMPLE mark; set false when every number is yours
};
