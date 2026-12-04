// Change only these words and numbers. Every one of them is yours.
// The menu, prices and time below are SAMPLES: put in your own menu and prices, then set sample: false.
window.DATA = {
  look: "dark",                     // "dark" (near black x gold) or "white" (white x gold accents x black)
  shop: "카페 온도",
  shopEn: "CAFE ONDO  SEONGSU",
  time: "08:41:20",                 // the clock starts here and ticks every second (on a live TV page it shows the real time)
  date: "12.04 THU",
  menuKicker: "MENU",
  menuTitle: "오늘 내리는 커피와 빵",
  pick: "오늘의 추천",                // the tag that walks with the gold highlight

  // 5 or 6 items. price is text, written the way your shop writes it
  items: [
    { name: "아메리카노", en: "AMERICANO", price: "4,500" },
    { name: "카페 라테", en: "CAFE LATTE", price: "5,000" },
    { name: "바닐라빈 라테", en: "VANILLA BEAN LATTE", price: "5,800" },
    { name: "핸드드립", en: "HAND DRIP  ETHIOPIA", price: "6,500" },
    { name: "버터 크루아상", en: "BUTTER CROISSANT", price: "4,200" },
    { name: "바스크 치즈케이크", en: "BASQUE CHEESECAKE", price: "6,800" }
  ],

  noticeLabel: "NOTICE",
  notices: [                        // one at a time at the bottom, each for about 3 seconds
    "모든 커피는 디카페인으로 바꿀 수 있어요",
    "크루아상은 오후 2시에 한 번 더 구워요",
    "개인 컵을 가져오시면 300원 빼 드려요",
    "주문은 카운터에서 도와드려요"
  ],
  live: false,                      // true: on a TV page the clock shows the computer's real time
  sample: true                      // true shows a small SAMPLE mark; set false when the menu and prices are yours
};
