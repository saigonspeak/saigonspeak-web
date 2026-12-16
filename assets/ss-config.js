/* Saigon Speak – cau hinh chung cho cac trang (doi link o 1 cho la xong).
   url de trong ("") = goi chua mo ban -> trang hien "Coming soon", khong hien nut mua.
   Chi duyet 29/11: moi goi theo ly do khach chon; ma chao mung 72 gio; mua 2 goi 22 USD; KHONG hoan tien (chi hoan khi loi file / mua trung). */
window.SS = {
  offers: {
    eat: {
      url: "https://payhip.com/b/7x6EK",  // link Payhip goi Eat & Shop (chi dua len web khi chi cho mo ban)
      price: "$9", welcomePrice: "$7", code: "EATSHOP", expiry: "until Jan 30, 2027", // cho chi xac nhan ma tren Payhip
      badge: "PAID PACK",
      title: "Eat & Shop like a Saigon Local",
      intro: "Street food · coffee · markets",
      points: [
        "9 easy steps, simple to harder",
        "What the staff says back",
        "Real Saigon voice (MP3) for every line",
        "Prices by ear: \"năm chục\", \"trăm hai\"",
        "3 conversations · 3 speeds",
        "Pocket card: 20 dishes to try",
        "Tone tips: phở, gà",
        "Quizzes with answers"
      ],
      button: "Get Eat & Shop"
    },
    home: {
      url: "",                 // link Payhip goi 50 cau (dien khi mo ban)
      price: "$19", welcomePrice: "$12", code: "WELCOME",
      badge: "PAID PACK",
      title: "Vietnamese at Home",
      intro: "Talk with your Vietnamese family",
      points: [
        "50 family situations",
        "7-day plan",
        "What your family says back",
        "Who's who: má, ba, cô, chú",
        "Real Saigon voice (MP3)",
        "Printable flashcards",
        "Short quiz + answers",
        "Bonus: family cheat card",
        "Free updates"
      ],
      button: "Get Vietnamese at Home"
    }
  },
  /* ly do (ma tag Kit) -> goi moi */
  offerByReason: { "26472850": "home", "26472851": "home", "26472852": "eat", "26472853": "eat", "26472854": "eat" },
  bundle: { url: "", price: "$22", text: "Get both packs for $22 (save $6)" },
  policy: "Digital product, instant download – all sales final. If a file doesn't work or you bought twice by mistake, just reply to our email and we'll fix it.",
  whatsappUrl: "",             // link kenh WhatsApp (dien khi chi tao xong)
  pdfUrl: "/free/SaigonSpeak-10-Phrases-Free-Guide.pdf",
  youtube: "https://www.youtube.com/@saigonspeak",
  shorts: "https://www.youtube.com/@saigonspeak/shorts",
  latestEpisode: "https://www.youtube.com/watch?v=lgmi6N_J5XA"
};
window.SS_REASON = {
  "26472850": "Learning for someone you love? Best reason there is.",
  "26472851": "Reconnecting with your roots? Your family will hear it.",
  "26472852": "Living in Vietnam? Daily life gets easier.",
  "26472853": "Travelling? A few Saigon phrases go a long way."
};
