// Change only these words and numbers. Every one of them is yours.
// The prices, dates and address below are SAMPLES: replace them with your shop's real ones, then set sample: false.
window.DATA = {
  look: "dark",                       // "dark" (near black x gold) or "white" (white x gold accents x black)
  shop: "성수동 작은 빵집",             // your shop name, top left of every slide
  shopEn: "SEONGSU PETIT BAKERY",     // a short English line under it (leave "" for none)

  // slide 1: the hook, one big line
  hook: {
    kicker: "THIS WEEK ONLY",
    top: "이번 주만",
    big: "버터 크루아상",
    sub: "매일 아침 구운 그대로 드려요",
    swipe: "SWIPE"
  },

  // slide 2: the product, drawn in gold line art. draw: "croissant" | "cup" | "bag"
  product: {
    kicker: "SIGNATURE",
    draw: "croissant",
    name: "버터 크루아상",
    line: "프랑스 버터로 겹겹이 접었어요"
  },

  // slide 3: the offer. was and now are numbers (no commas); the stamp works out the % from them
  offer: {
    kicker: "SPECIAL PRICE",
    item: "크루아상 1개",
    was: 4500,
    now: 3600,
    unit: "원",
    stamp: "auto",                // "auto" = worked out from was and now (4500 -> 3600 = 20%), or your own word like "1+1"
    stampSub: "OFF",
    ring: "THIS WEEK ONLY  SEONGSU PETIT BAKERY  ",
    note: "한 분당 4개까지 담아 드려요"   // one small line under the price ("" hides it)
  },

  // slide 4: when and where, and what to do next
  visit: {
    kicker: "VISIT US",
    title: "이번 주, 이렇게 만나요",
    rows: [
      { k: "WHEN", v: "12.08 - 12.14" },
      { k: "HOURS", v: "매일 08:00 - 20:00" },
      { k: "WHERE", v: "성수역 3번 출구, 걸어서 5분" }
    ],
    cta: "프로필 링크에서 예약해요"
  },

  sample: true                        // true shows a small SAMPLE mark; set false when every price and date is yours
};
