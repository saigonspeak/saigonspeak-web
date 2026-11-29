/* Saigon Speak – cau hinh chung cho cac trang (doi link o 1 cho la xong).
   url de trong ("") = goi chua mo ban -> trang hien "Coming soon", khong hien nut mua.
   Chi duyet 29/11: moi goi theo ly do khach chon; ma chao mung 72 gio; mua 2 goi 22 USD; KHONG hoan tien (chi hoan khi loi file / mua trung). */
window.SS = {
  offers: {
    eat: {
      url: "",                 // link Payhip goi Eat & Shop (dien khi mo ban)
      price: "$9", welcomePrice: "$7", code: "WELCOME",
      badge: "WHILE YOU WAIT",
      title: "Order food like a Saigon local – tonight",
      intro: "The free guide gets people smiling. <b>Eat &amp; Shop like a Saigon Local</b> gets you through real life: street food stalls, coffee shops, supermarkets and markets.",
      points: [
        "~40 phrases you'll actually use – and what the seller will say back",
        "Listening practice for prices (\"ba chục\", \"trăm hai\"…) so you understand the first time",
        "3 real conversations, each at slow, normal and real speed",
        "Pocket card + phone wallpaper: \"20 Saigon dishes to try\", voiced by a native speaker",
        "Tone tips for the words foreigners get wrong (phở, gà…)"
      ],
      button: "Get Eat & Shop"
    },
    home: {
      url: "",                 // link Payhip goi 50 cau (dien khi mo ban)
      price: "$19", welcomePrice: "$12", code: "WELCOME",
      badge: "WHILE YOU WAIT",
      title: "Talk with your Vietnamese family – not just smile and nod",
      intro: "<b>Vietnamese at Home – 50 Everyday Phrases</b> is built for family life: meals, greetings, thank-yous and the right way to address everyone at the table.",
      points: [
        "50 family phrases in a 7-day plan – and what your family will say back",
        "Who's who: how to address má, ba, cô, chú, anh, chị without mistakes",
        "Real Saigon voice for every phrase (MP3), slow and natural speed",
        "Printable flashcards + a short quiz with answers",
        "Bonus: one-page family address cheat card"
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
  "26472850": "You're learning for someone you love – and their family. That's the best reason there is.",
  "26472851": "Reconnecting with your Vietnamese roots? Your family will hear the difference.",
  "26472852": "Living or working in Vietnam? These phrases will make daily life in Saigon so much easier.",
  "26472853": "Chatting with locals and travelling? A few real Saigon phrases go a long way."
};
