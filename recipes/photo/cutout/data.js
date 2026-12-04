// Change only these words, numbers and pictures. Every one of them is yours: never put a number here that is not real.
window.DATA = {
  look: "dark",                          // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "아침 오븐",                     // your shop or brand (bottom left, small)
  brandEn: "MORNING OVEN",               // the small English line at the top (caps)
  logo: "",                              // "" = brandEn as text; or your logo file, e.g. "media/logo.png" (put it in media/)
  word: "CROISSANT",                     // the huge word that sits BEHIND your subject (one word, English caps reads best)
  // the cut-out: a png with a transparent background (your product, or a person you photographed).
  // Put your own picture in media/ and write its name here. The sample is our three.js render of the
  // Poly Haven croissant model (CC0, polyhaven.com), so the sample picture is CC0 too.
  cutout: "media/croissant-cut.png",
  tagline: "아침 7시, 갓 구운 버터 향",     // one line under the brand at the top
  points: [                              // 1 to 3 labels; a hairline leader line points at a spot on the cut-out
    // at: [x, y] = where on YOUR picture the line points, 0..1 from its left / top edge
    { title: "27겹의 결", text: "LAYERS", at: [0.16, 0.42] },
    { title: "프랑스산 버터", text: "BUTTER", at: [0.50, 0.58] },
    { title: "하루 60개만", text: "DAILY BATCH", at: [0.86, 0.66] }
  ],
  product: "버터 크루아상",                // the product name in the price line
  price: "4,800원",                       // the price, as you want it written (the number counts up)
  was: "",                                // an old price to strike through, or "" for none
  cta: "예약 주문하기",                    // the button
  sample: true                            // true shows a small "SAMPLE" mark (sample numbers above); set false when they are yours
};
