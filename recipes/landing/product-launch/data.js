// Change only these words and numbers. Every one of them is yours: never put a number here that is not real.
// The product itself is drawn in code (a dark glass bottle with a gold rim light), so no photo is needed.
// Or show your own product photo instead: put it in media/ and write its name in photo (see below).
window.DATA = {
  look: "dark",                          // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "AURUM LAB",                    // your brand, top left and in the footer
  kicker: "NEW LAUNCH",                  // small English line above the name (caps)
  name: "AURUM No.1",                    // the product name: the biggest words on the page
  tagline: "한 방울로 피부 결이 달라져요",   // one line under the name
  launch: "2026.12.18",                  // launch date (the chip in the hero)
  launchLabel: "출시",                    // the word after the date
  photo: "",                             // "" = the bottle drawn in code. Your product photo: put it in media/ and write its name here,
                                         // e.g. "media/my-product.jpg" (framed with a gold hairline, slow Ken Burns, in the hero and the features)
  photoPoints: [],                       // with a photo: where the 3 feature lines point, [x, y] from 0..1 of YOUR photo (left/top = 0),
                                         // e.g. [[0.48, 0.42], [0.86, 0.52], [0.6, 0.63]]; the photo is cropped around their middle
  featureKicker: "WHY IT WORKS",         // small line above the rotating product
  features: [                            // exactly 3: each draws a gold line to a part of the product (cap, shoulder, body)
    { title: "한 방울 펌프", text: "매번 같은 양이 나와요" },
    { title: "빛 차단 유리", text: "성분이 오래 살아 있어요" },
    { title: "72시간 보습", text: "아침에 바르면 다음 날까지 촉촉해요" }
  ],
  specs: [                               // 3 numbers that count up as you scroll (sample: replace with your real ones)
    { number: 30, suffix: "ml", label: "한 병 용량" },
    { number: 72, suffix: "시간", label: "보습 지속" },
    { number: 98, suffix: "%", label: "자연 유래 성분" }
  ],
  statement: "매일 쓰는 것일수록 가장 좋은 걸로 골라요",  // the big line that fills word by word as you scroll
  statementGold: "가장",                  // one word of the statement that turns gold (or "" for none)
  priceNote: "출시 기념 사전 예약가",       // small line above the price
  price: "89,000원",                      // the price, as you want it written
  cta: "사전 예약하기",                    // the button
  ctaHref: "#",                           // where the button goes (your order page)
  footer: "© 2026 AURUM LAB",             // the last line of the page
  sample: true                            // true shows a small "SAMPLE" mark; set false when the numbers are yours
};
