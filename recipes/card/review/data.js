// Change only these words and numbers. Every one of them is yours.
// The reviews below are SAMPLES: put your customers' real reviews here (with their OK), then set sample: false.
window.DATA = {
  look: "dark",                        // "dark" (near black x gold) or "white" (white x gold accents x black)
  brand: "온결",                        // your shop or brand name, top left
  brandEn: "ONGYEOL",                  // a short English line under it (leave "" for none)
  kicker: "CUSTOMER REVIEW",           // small English line above the stars (caps)
  product: "제주 녹차 수분 크림",          // the product, under the customer's name (each review can set its own product)

  // 1 to 3 reviews, shown one after another (each one is also saved as review_1.png, review_2.png, ...)
  //   stars: 1 to 5   text: the review in the customer's words (short is better: 2 to 4 lines)
  //   mark: a few words of the text that get a gold underline ("" for none)
  //   name: how the name shows (hide part of it, like 김*지)   tag: one small word in the corner ("" for none)
  reviews: [
    { stars: 5, text: "자기 전에 바르면 다음 날 아침까지 촉촉해요. 향이 은은해서 남편도 같이 써요.", mark: "다음 날 아침까지 촉촉해요", name: "김*지 님", tag: "재구매 3번째" },
    { stars: 5, text: "건조한 사무실에서도 당김이 없어요. 통이 작아서 파우치에 넣고 다녀요.", mark: "당김이 없어요", name: "박*현 님", tag: "한 달 사용" },
    { stars: 5, text: "끈적임 없이 금방 스며들어요. 엄마 선물로 하나 더 샀어요.", mark: "금방 스며들어요", name: "이*수 님", tag: "선물 구매" }
  ],

  sample: true                         // true shows a small SAMPLE mark; set false when every review is a real one
};
