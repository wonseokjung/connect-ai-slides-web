// Change only these words, numbers and picture names. Every word on screen comes from here.
window.DATA = {
  look: "dark",                     // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "아침 오븐",                // your shop or brand name (the end card)
  brandEn: "MORNING OVEN",          // the same name in English capitals (top line + end card)
  logo: "",                         // "" = the brand name as text. Or put your logo in media/ and write its name here: "media/logo.png"
  tagline: "아침 7시, 갓 구운 버터 향", // one short line under the brand on the end card ("" = none)

  character: {
    name: "온이",                    // the character's name (shown on the speech bubble)
    image: "",                      // "" = the drawn bread-bun character 온이. Your own character: put a png with a
                                    // transparent background in media/ and write its name here: "media/my-character.png"
    color: "#D6892A"                // the character's small accent colour (bow tie, sparkles, the gold bits)
  },

  // what the character says, 3 or 4 short lines. The first two come before the card, the rest while it points at the card.
  lines: [
    "안녕하세요, 아침 오븐의 온이예요",
    "아침 7시, 갓 구운 버터 향이 나요",
    "오늘의 빵은 버터 크루아상이에요",
    "지금 예약하면 따뜻하게 받아요"
  ],

  kicker: "TODAY'S BAKE",           // a small English line on top of the card
  card: {
    photo: "media/photo-croissant.jpg", // put your own photo in media/ and write its name here ("" = a number card instead)
    title: "버터 크루아상",
    price: "4,800원",
    // no photo? leave photo "" and the card shows one big number instead:
    number: 1200,
    suffix: "개",
    label: "오늘 아침 구운 빵"
  },

  cta: "예약 주문하기",              // the button on the end card
  sample: true                      // the price and numbers are examples: replace them with your real ones, then set false
};
