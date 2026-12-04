// Change only these words and pictures. Every one of them is yours.
// The photos below are CC0 samples (our Blender renders of Poly Haven models). Put your own photo in media/ and write
// its name here. The price is a SAMPLE: replace it with your real one, then set sample: false.
window.DATA = {
  look: "dark",                        // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "아침 오븐",                    // your shop or brand name, top left and on the end card
  brandEn: "MORNING OVEN",             // a short English line next to it ("" for none)
  logo: "",                            // "" shows the brand name as text; or your logo file, e.g. "media/logo.png" (shown small)
  kicker: "FRESH FROM THE OVEN",       // small English line, top right (caps)

  // 3 to 6 photos, each one full screen for about 3 seconds. Tall (9:16) photos fit best; wide ones are panned across.
  // put your own photo in media/ and write its name here.
  // caption: one short line per photo; wrap ONE word in *stars* to make it gold.
  // focus (optional, 0 = left edge, 0.5 = middle, 1 = right edge): where the tall crop of a wide photo looks.
  // The first photo comes back on the end card.
  photos: [
    { src: "media/photo-croissant.jpg", caption: "겹겹이 접은 *버터* 크루아상", focus: 0.64 },
    { src: "media/photo-cake.jpg",      caption: "매일 굽는 *당근* 케이크",     focus: 0.30 },
    { src: "media/photo-tea.jpg",       caption: "따뜻한 *차* 한 잔과 함께",    focus: 0.40 },
    { src: "media/photo-table.jpg",     caption: "창가 자리에서 *천천히*",      focus: 0.56 }
  ],

  // the end card
  title: "버터 크루아상",
  tagline: "아침 7시, 갓 구운 버터 향",
  price: "4,800원",                     // SAMPLE price, replace with yours
  cta: "예약 주문하기",

  sample: true                         // true shows a small SAMPLE mark; set false when the price is yours
};
