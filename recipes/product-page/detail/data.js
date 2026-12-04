// Change only these words and numbers. Every one of them is yours: never put a number here that is not real.
// The numbers, ingredients and reviews below are SAMPLES: replace them with your product's real ones, then set sample: false.
// The product is drawn in code (no photo needed): pick its shape with draw.
window.DATA = {
  look: "dark",                          // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "ONGYEOL",                      // your brand, top left and in the footer
  badge: "NEW",                          // a small word top right ("" hides it)
  draw: "jar",                           // the product drawing: "jar" (cream jar) | "box" (gift box) | "tube" (tube)

  // 1 hero
  kicker: "JEJU GREEN TEA CREAM",        // small English line above the name (caps)
  name: "제주 녹차 수분 크림",              // the product name: the biggest words on the page
  tagline: "자기 전에 바르면 아침까지 촉촉해요",  // one line under the name
  chips: ["50ml", "모든 피부", "비건 인증"],  // up to 3 short facts under the line ([] for none)

  // 2 three key points, each with a number that counts as you scroll
  pointsKicker: "WHY ONGYEOL",
  pointsTitle: "온결 크림을 고르는 이유",
  points: [
    { number: 72, suffix: "시간", title: "보습이 오래가요", text: "한 번 바르면 다음 날 아침까지 촉촉함이 남아요" },
    { number: 98, suffix: "%", title: "자연 유래 성분", text: "제주에서 기른 녹차 잎을 그대로 담았어요" },
    { number: 5, suffix: "가지", title: "넣지 않았어요", text: "파라벤, 인공 향료, 색소 등 5가지를 뺐어요" }
  ],

  // 3 ingredients (amount in %, draws a bar) and a spec table
  ingKicker: "INGREDIENTS",
  ingTitle: "무엇이 들었나요",
  ingredients: [
    { name: "제주 녹차 추출물", role: "진정과 보습", amount: 32 },
    { name: "히알루론산", role: "수분 채움", amount: 12 },
    { name: "세라마이드", role: "피부 장벽", amount: 5 }
  ],
  specs: [
    { k: "용량", v: "50ml" },
    { k: "피부 타입", v: "모든 피부" },
    { k: "사용 기한", v: "제조일로부터 24개월" },
    { k: "제조국", v: "대한민국" }
  ],

  // 4 how to use, 3 steps
  useKicker: "HOW TO USE",
  useTitle: "이렇게 써요",
  steps: [
    { title: "세안 후 덜어요", text: "토너 다음에 콩알만큼 덜어요" },
    { title: "얼굴에 펴 발라요", text: "안쪽에서 바깥쪽으로 부드럽게 펴요" },
    { title: "손바닥으로 감싸요", text: "10초 감싸 주면 더 깊이 스며들어요" }
  ],

  // 5 reviews: the score, how many, and 3 short reviews
  reviewKicker: "REVIEWS",
  score: 4.9,
  reviewCount: 1284,
  reviewCountLabel: "개의 후기",
  reviews: [
    { stars: 5, text: "다음 날 아침까지 촉촉해서 놀랐어요", name: "김*지 님" },
    { stars: 5, text: "건조한 사무실에서도 당김이 없어요", name: "박*현 님" },
    { stars: 5, text: "끈적임 없이 금방 스며들어요", name: "이*수 님" }
  ],

  // 6 the close: price and the button
  priceNote: "출시 기념가",                 // small line above the price
  was: 38000,                            // the old price, a number (struck through; 0 hides it)
  now: 29000,                            // the price now, a number (counts down from was as it comes in)
  unit: "원",
  cta: "지금 구매하기",                     // the button
  ctaHref: "#",                          // where the button goes (your store page)
  notes: ["오후 2시까지 주문하면 오늘 보내요", "3만 원 이상 무료 배송"],   // up to 2 small lines under the button
  footer: "© 2026 ONGYEOL",               // the last line of the page
  sample: true                           // true shows a small SAMPLE mark; set false when every number is yours
};
