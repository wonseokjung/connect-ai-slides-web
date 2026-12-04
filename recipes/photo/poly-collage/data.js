// Change only these words and pictures. Every word on screen comes from here.
// The photos below are CC0 samples (our Blender renders of Poly Haven models). Put your own photo in media/ and write
// its name here. sample: true shows a small SAMPLE mark; set it false when the words and photos are yours.
window.DATA = {
  look: "dark",                        // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "아침 오븐",                    // your shop or brand name, top left
  brandEn: "MORNING OVEN",             // a short English line next to it ("" for none)

  kicker: "FRESH FROM THE OVEN",       // small English line above the title (caps)
  title: "버터 크루아상",                 // the big line
  caption: "오늘 아침 구운 빵 사진으로 빚은 온이예요", // one short line under the title

  character: {
    name: "온이"                        // the character's name, shown small next to it at the end ("" = none)
  },

  // Your own photos become the skin of the low-poly model: each part takes ONE small soft crop of one photo,
  // stretched once over that part (never tiled). Put your own photo in media/ and write its name here.
  // crop: [x, y, width, height] of the photo, each from 0 to 1 (0, 0 = top left corner; 1, 1 = bottom right).
  //   Pick an evenly lit patch: no hard shadow, no shiny spot, no logo. A bigger box = a calmer, smoother skin.
  // part: which piece of the model it covers
  //   body  = the round bun body of the character      limbs = its little hands and feet
  //   cake  = the sponge layers of the cake slice      cream = the cream layers on the cake
  //   cup   = the teacup and its saucer                tea   = the tea inside the cup
  //   stage = the round stone stand everything sits on
  // turn (optional): 90 turns the crop a quarter, so stripes that ran up and down run around the part.
  photos: [
    { src: "media/photo-croissant.jpg", crop: [0.58, 0.38, 0.16, 0.18], part: "body", turn: 90 },
    { src: "media/photo-croissant.jpg", crop: [0.74, 0.50, 0.06, 0.10], part: "limbs" },
    { src: "media/photo-cake.jpg",      crop: [0.07, 0.58, 0.46, 0.13], part: "cake" },
    { src: "media/photo-cake.jpg",      crop: [0.10, 0.32, 0.15, 0.10], part: "cream" },
    { src: "media/photo-tea.jpg",       crop: [0.55, 0.37, 0.045, 0.035], part: "cup" },
    { src: "media/photo-croissant.jpg", crop: [0.70, 0.55, 0.06, 0.07], part: "tea" },
    { src: "media/photo-table.jpg",     crop: [0.25, 0.43, 0.22, 0.10], part: "stage" }
  ],

  sample: true                         // true shows a small SAMPLE mark; set false when the words and photos are yours
};
