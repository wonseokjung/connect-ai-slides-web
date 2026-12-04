// Change only these words, pictures and numbers. Every visible word of the game comes from here.
// Put your own photo in media/ and write its name here (jpg, png, webp, svg).
window.DATA = {
  look: "dark",                     // "dark" or "white"
  brand: "아침 오븐",
  brandEn: "MORNING OVEN",
  logo: "",                         // "" = the brand name as text; or your logo: "media/logo.png"
  kicker: "BREAD QUIZ",
  title: "아침 오븐 빵 퀴즈",
  tagline: "아침 7시, 갓 구운 버터 향",
  character: { name: "온이", image: "", color: "#F1DDB5" },  // image "" = 온이 drawn in code; or your png with a transparent background: "media/my-character.png"
  seconds: 10,                      // time for each question when a person plays
  points: 100,                      // points for each right answer
  // 3 to 5 questions. answer = the number of the right choice, counted from 0. photo is optional ("" = no photo).
  // These sample questions are ours: replace them with true facts about your own shop.
  quiz: [
    { q: "아침 오븐은 몇 시에 문을 열까요?", choices: ["아침 7시", "아침 9시", "오전 11시"], answer: 0,
      why: "갓 구운 빵을 아침 7시부터 만나요", photo: "media/photo-table.jpg" },
    { q: "버터 크루아상 반죽은 몇 겹일까요?", choices: ["9겹", "27겹", "81겹"], answer: 1,
      why: "버터를 감싸 세 번 접으면 27겹이 돼요", photo: "media/photo-croissant.jpg" },
    { q: "크루아상이 가장 맛있는 때는 언제일까요?", choices: ["구운 뒤 한 시간 안", "다음 날 저녁", "일주일 뒤"], answer: 0,
      why: "버터 향이 가장 진한 때는 갓 구운 첫 한 시간이에요", photo: "media/photo-tea.jpg" }
  ],
  // the line on the result screen, by the share of right answers (1 = all right)
  ranks: [
    { min: 1, line: "온이가 인정한 크루아상 박사예요" },
    { min: 0.6, line: "아침 오븐 단골 자격 충분해요" },
    { min: 0, line: "내일 아침, 버터 향 맡으러 와요" }
  ],
  cta: "예약 주문하기",
  href: "https://example.com/order", // your order or booking page
  // the small words on buttons and labels
  ui: { start: "시작하기", howto: "온이와 함께 풀어 봐요", next: "다음 문제", finish: "결과 보기", restart: "다시 하기",
        question: "QUESTION", score: "SCORE", result: "RESULT", correctOf: "{total}문제 중 {n}문제 정답" },
  sample: true                      // true shows a small "SAMPLE" mark; set false when the questions are yours
};
