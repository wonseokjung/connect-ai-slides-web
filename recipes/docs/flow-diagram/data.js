// Flow diagram: change only these words. 4 or 5 steps read best (3 to 6 work). Every word on the picture is here.
window.DATA = {
  look: "white",                    // "white" (default for docs, Notion, blogs, print) or "dark" (decks, video)
  path: "wave",                     // "wave" = a gentle S through the steps, "row" = one straight line
  kicker: "HOW IT WORKS",           // small caps line above the title
  title: "주문이 들어오면 AI 에이전트가 하는 일",  // the title
  sub: "사람은 마지막 확인만 해요",      // one line under the title ("" to hide)
  steps: [                          // number, short label, one-line note. The last step is the one that lights up
    { label: "접수",  note: "새 주문을 읽어요" },
    { label: "확인",  note: "재고와 주소를 확인해요" },
    { label: "포장",  note: "포장 목록을 보내요" },
    { label: "배송",  note: "송장 번호를 알려요" },
    { label: "후기",  note: "사흘 뒤 후기를 부탁해요" }
  ],
  foot: "MY SHOP",                  // small line at the bottom left: your name ("" to hide)
  sample: false                     // no numbers here; set true to show a small SAMPLE mark
};
