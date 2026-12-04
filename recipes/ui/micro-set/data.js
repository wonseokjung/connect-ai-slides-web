// UI micro-interactions: change only these words and numbers. index.html plays all four as a video;
// components.html is the same four as live buttons you can click and copy into your own site.
window.DATA = {
  look: "dark",                          // "dark" (near black x gold) or "white" (white x gold accents x black)
  kicker: "UI MICRO INTERACTIONS",       // small caps line at the top
  title: "손끝에 닿는 작은 움직임",         // the title

  subscribe: {                           // card 1: a subscribe button that turns into "subscribed" and rings a bell
    caption: "구독 버튼",
    label: "구독",                        // before the click
    done: "구독중"                        // after the click
  },
  like: {                                // card 2: a heart that bursts and a count that rolls up by one
    caption: "좋아요",
    count: 1284,                         // the count before the click (it shows count + 1 after)
    plus: "+1"
  },
  dusk: {                                // card 3: a switch that sets the sun, the card goes from light to dark
    caption: "다크 모드 스위치",
    light: "라이트 모드",
    dark: "다크 모드"
  },
  upload: {                              // card 4: a progress bar that fills, then a check mark draws itself
    caption: "업로드",
    button: "올리기",
    file: "강의_08.mp4",
    size: "248 MB",
    busy: "업로드 중",
    done: "업로드 완료"
  },
  sample: false                          // the like count is a sample; set true to show a small SAMPLE mark
};
