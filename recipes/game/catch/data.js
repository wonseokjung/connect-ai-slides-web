// Change only these words, pictures and numbers. Every visible word of the game comes from here.
// Put your own photo in media/ and write its name here (jpg, png, webp, svg).
window.DATA = {
  look: "dark",                     // "dark" or "white"
  brand: "아침 오븐",
  brandEn: "MORNING OVEN",
  logo: "",                         // "" = the brand name as text; or your logo: "media/logo.png"
  kicker: "BREAD CATCH",
  title: "온이의 아침 빵 받기",
  tagline: "아침 7시, 갓 구운 버터 향",
  character: { name: "온이", image: "", color: "#F1DDB5" },  // image "" = 온이 drawn in code; or your png with a transparent background: "media/my-character.png"
  // what falls: your products. src "" = a small bread roll drawn in code.
  // focus = where the product sits in the photo (0 to 1 across, 0 to 1 down), zoom = how close the round crop is (1 = whole height)
  items: [
    { src: "media/photo-croissant.jpg", label: "크루아상", points: 10, focus: [0.64, 0.52], zoom: 1.45 },
    { src: "media/photo-cake.jpg", label: "당근 케이크", points: 20, focus: [0.32, 0.55], zoom: 1.6 },
    { src: "", label: "버터 롤", points: 30 }
  ],
  seconds: 30,                      // one round
  lives: 3,                         // misses before the round ends
  cta: "예약 주문하기",
  href: "https://example.com/order", // your order or booking page
  // the small words on buttons and labels
  ui: { start: "시작하기", howto: "좌우로 밀어서 빵을 받아요", score: "SCORE", time: "TIME", best: "BEST",
        timeUp: "TIME UP", over: "GAME OVER", restart: "다시 하기" },
  sample: true                      // true shows a small "SAMPLE" mark; set false when the products and words are yours
};
