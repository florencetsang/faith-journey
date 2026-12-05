/*
 * ============================================================
 *  ALL PAGE CONTENT LIVES IN THIS FILE.
 *  Edit text, add entries or photos here — no other code changes needed.
 *  See README.md for a step-by-step guide.
 *
 *  Text fields can be:
 *    "plain text"                       (same in every language), or
 *    { en: "English", zh: "中文" }       (missing zh falls back to en)
 *  Use "\n\n" inside body text for a new paragraph.
 * ============================================================
 */
window.JOURNEY = {
  defaultLang: "en",

  meta: {
    title: { en: "Looking Up", zh: "仰望" },
    subtitle: {
      en: "A stargazer’s journey from curiosity to faith",
      zh: "一個觀星者從好奇到信心的旅程"
    },
    intro: {
      en: "Hi, I’m Florence — a software engineer, a lifelong stargazer, and a follower of Jesus. This is the story of two journeys that turned out to be one: looking up at the stars, and looking up to God.",
      zh: "你好，我是Florence——軟件工程師、一生的觀星者，也是一位跟隨耶穌的人。這是兩段旅程的故事，原來它們是同一段：仰望星空，也仰望上帝。"
    },
    keyVerse: {
      text: {
        en: "“Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.”",
        zh: "「你們祈求，就給你們；尋找，就找到；叩門，就給你們開門。」"
      },
      ref: { en: "Matthew 7:7", zh: "馬太福音 7:7" }
    }
  },

  // Labels used by the page itself.
  ui: {
    life: { en: "Life", zh: "人生" },
    faith: { en: "Faith", zh: "信仰" },
    all: { en: "All", zh: "全部" },
    show: { en: "Show", zh: "顯示" },
    threadsLabel: { en: "Connections", zh: "連結" },
    threadsHint: {
      en: "Tap a connection to trace it like a constellation across both journeys.",
      zh: "點選一個連結，像星座一樣把兩段旅程連起來。"
    },
    clear: { en: "Clear", zh: "清除" },
    present: { en: "Present", zh: "簡報模式" },
    timeline: { en: "The Journey", zh: "旅程" },
    reflections: { en: "Reflections", zh: "反思" },
    discuss: { en: "Let’s talk", zh: "一起分享" },
    exit: { en: "Exit", zh: "離開" },
    prev: { en: "Previous", zh: "上一頁" },
    next: { en: "Next", zh: "下一頁" },
    langToggle: { en: "中文", zh: "English" },
    presentHelp: {
      en: "← → to navigate · F for full screen · Esc to exit",
      zh: "← → 換頁 · F 全螢幕 · Esc 離開"
    }
  },

  // Recurring themes that link the Life and Faith journeys.
  // Entries reference these by id in their `threads` list.
  threads: [
    {
      id: "wonder", icon: "✦", color: "#f6d67a",
      label: { en: "Wonder & peace", zh: "驚嘆與平安" },
      desc: {
        en: "The same Seattle summers gave me both the starry sky and the warmth of a praying family.",
        zh: "同一個西雅圖的暑假，給了我星空，也給了我一個祈禱家庭的溫暖。"
      }
    },
    {
      id: "reason", icon: "◈", color: "#8ec5ff",
      label: { en: "Faith & reason", zh: "信心與理性" },
      desc: {
        en: "Logic drew me to science — and logic also told me the Bible was too coherent to be merely human.",
        zh: "邏輯吸引我走進科學，邏輯也告訴我：聖經的連貫和準確，不是人能寫得出來的。"
      }
    },
    {
      id: "seeking", icon: "☾", color: "#c9a7ff",
      label: { en: "Seeking", zh: "尋求" },
      desc: {
        en: "“I didn’t understand everything, but that was the point — I wanted to.” True of black holes, and true of the gospel.",
        zh: "「我未必全都明白，但正因如此，我想明白。」對黑洞如是，對福音亦如是。"
      }
    },
    {
      id: "doors", icon: "⌂", color: "#ffb38a",
      label: { en: "Doors that open", zh: "打開的門" },
      desc: {
        en: "In science, doors opened when I followed my passion. In faith, the door opened after years of knocking — through a series of “angels”.",
        zh: "在科學路上，跟隨熱誠，門就打開；在信仰路上，叩門多年後，上帝藉一連串的「天使」為我開門。"
      }
    },
    {
      id: "sky", icon: "✶", color: "#7fe0c8",
      label: { en: "One sky, many places", zh: "同一片天空" },
      desc: {
        en: "We spoke different languages but shared the same night sky — and God reached me through friends in Sydney and Hong Kong alike.",
        zh: "我們說不同的語言，卻共享同一片星空；上帝也藉著悉尼和香港不同的朋友找到我。"
      }
    },
    {
      id: "vocation", icon: "✧", color: "#ff8fb1",
      label: { en: "Gifts & calling", zh: "恩賜與使命" },
      desc: {
        en: "Vocation is where passion, talent and opportunity align — and all three are gifts God invites me to use for Him.",
        zh: "熱誠、才能和機遇相遇之處，就是使命所在；而這三樣都是上帝的恩賜，邀請我為祂所用。"
      }
    },
    {
      id: "perseverance", icon: "✺", color: "#a3e37a",
      label: { en: "Perseverance", zh: "堅持" },
      desc: {
        en: "A stargazer keeps looking through long nights. Hard seasons — like my wrist injury — drew me closer to God.",
        zh: "觀星者在漫漫長夜中仍然仰望。艱難的日子——例如手腕受傷——反而令我與上帝更親近。"
      }
    }
  ],

  /*
   * Timeline entries.
   *  year     : label shown on the timeline. Entries with the SAME year label
   *             share one row (Life on the left, Faith on the right).
   *  sortKey  : number used for ordering (roughly the year).
   *  track    : "life" or "faith".
   *  threads  : ids from the `threads` list above (optional).
   *  quote    : highlighted quote (optional).
   *  images   : [{ src: "images/photo.jpg", alt: {en, zh}, caption: {en, zh} }] (optional)
   *  present  : false to leave out of presentation mode (default true).
   *  draft    : true to hide the entry everywhere (handy for work-in-progress).
   */
  entries: [
    // ---------- Childhood ----------
    {
      id: "seattle-sky", year: { en: "Childhood", zh: "童年" }, sortKey: 2000, track: "life",
      title: { en: "Summers under the Seattle sky", zh: "西雅圖星空下的暑假" },
      body: {
        en: "Almost every summer I visited my uncle’s family in Seattle. I spent those days hiking and looking up at the sky. The universe felt beautiful, magnificent and humbling.",
        zh: "差不多每年暑假，我都會到美國西雅圖探望舅父一家，在那裡遠足、仰望天空。宇宙既美麗、壯麗，又令人感到謙卑。"
      },
      threads: ["wonder"],
      images: []
    },
    {
      id: "church-with-mum", year: { en: "Childhood", zh: "童年" }, sortKey: 2000.1, track: "faith",
      title: { en: "Going to church with Mum", zh: "跟媽媽返教會" },
      body: {
        en: "My mum is a Christian, and I sometimes went to church with her. I mostly remember singing and playing games. From her children’s Bible I knew Creation, Noah’s Ark and the Tower of Babel — but I barely knew Jesus.\n\nIn fact, it wasn’t until university that I learned the “Christ” in “Christianity” refers to Jesus, the Son of God!",
        zh: "我媽媽是一位基督徒，我小時候間中跟她返教會，只依稀記得在聽歌、玩遊戲。媽媽講解兒童聖經時，我只對七天創造天地、諾亞方舟、巴別塔等舊約故事有印象，卻不太認識耶穌。\n\n我甚至到大學才知道，原來「基督教」裡的「基督」是指上帝的兒子耶穌！"
      },
      threads: []
    },
    {
      id: "seattle-prayer", year: { en: "Childhood", zh: "童年" }, sortKey: 2000.2, track: "faith",
      title: { en: "A warm, praying family", zh: "一個溫暖的祈禱家庭" },
      body: {
        en: "My uncle’s family in Seattle prayed together every day. With them I felt a warmth and peace I couldn’t quite explain. Back in Hong Kong, Mum sometimes prayed with me too — and it felt just as peaceful.",
        zh: "舅父一家是個基督教家庭，每天會一起祈禱，我在當中感覺很溫暖和平安。回港後，媽媽亦間中跟我祈禱，感覺也是很平安。"
      },
      threads: ["wonder"]
    },

    // ---------- Secondary school (2009 starts S1) ----------
    {
      id: "true-heart-mind", year: { en: "2009 · age 12 · S1", zh: "2009 · 12歲 · 中一" }, sortKey: 2009.1, track: "faith",
      title: { en: "True to the heart — and the mind", zh: "感性與理性上都覺得很真" },
      body: {
        en: "As a teenager I thought about faith a lot. I didn’t know Jesus well, yet Christianity felt true — emotionally, through the peace of prayer, and rationally too.\n\nIf it were false, how could anyone write a book so coherent, consistent with the world we’ve observed for thousands of years, and so life-changing, without a single flaw? That didn’t seem humanly possible. But I didn’t understand salvation, so I didn’t know how to actually become a believer.",
        zh: "少年時候，我經常思考信仰的問題。雖然我當時不太認識耶穌，卻在理性上和感性上都覺得基督教很真。\n\n假如基督教是假的，有人要寫出一本極具連貫性、幾千年來與人類觀測到的世界吻合、影響了不少人的生命、而且沒有破綻的聖經，又怎能做到？這應該不是人能做到的事！但由於我不太認識救恩和耶穌，所以不知道怎樣才算是一位信徒。"
      },
      quote: {
        en: "This shouldn’t be something humans could do.",
        zh: "這應該不是人能做到的事啊！"
      },
      threads: ["reason"]
    },

    // ---------- 2009–2012 ----------
    {
      id: "science-lectures", year: { en: "2009 · age 12 · S1", zh: "2009 · 12歲 · 中一" }, sortKey: 2009, track: "life",
      title: { en: "Falling in love with the universe", zh: "愛上宇宙" },
      body: {
        en: "I started going to popular-science lectures, stargazing events and camps — learning about our solar system, black holes and relativity.",
        zh: "我開始參加科普講座、觀星活動和營會，認識太陽系、黑洞和相對論。"
      },
      quote: {
        en: "I didn’t understand everything, but that was the point — I wanted to.",
        zh: "我未必全都明白，但正因如此，我想明白。"
      },
      threads: ["seeking", "wonder"]
    },
    {
      id: "yatc", year: { en: "2010 · age 13 · S2", zh: "2010 · 13歲 · 中二" }, sortKey: 2010, track: "life",
      title: { en: "Selected for YATC", zh: "入選 YATC" },
      body: {
        en: "When selections for the YATC were announced, I already had the knowledge needed. I hadn’t studied for this particular opportunity — I had simply followed my curiosity. I’m grateful to have been taught by top talents in the space industry.",
        zh: "YATC 公佈選拔時，我已具備所需的知識。我並不是為了這個機會而溫習，只是一直跟隨自己的好奇心。我很感恩能得到航天業頂尖人才的教導。"
      },
      quote: {
        en: "When we follow our passions, doors will open for us.",
        zh: "當我們跟隨熱誠，門就會為我們打開。"
      },
      threads: ["doors"]
    },
    {
      id: "olympiads", year: { en: "2011 · age 14 · S3", zh: "2011 · 14歲 · 中三" }, sortKey: 2011, track: "life",
      title: { en: "Olympiads begin", zh: "開始參加奧林匹克比賽" },
      body: {
        en: "My love for the mysteries of the universe led me into science, physics and maths olympiads. For the first time, I felt a strong passion to dedicate so much time to something — not because anyone else wanted me to.",
        zh: "對宇宙奧秘的熱愛，帶我走進科學、物理和數學奧林匹克。這是我第一次因自己的熱誠，而不是因別人的期望，願意投放大量時間在一件事上。"
      },
      threads: ["vocation"]
    },
    {
      id: "ijso", year: { en: "2012 · age 15 · S4", zh: "2012 · 15歲 · 中四" }, sortKey: 2012, track: "life",
      title: { en: "IJSO — silver medal", zh: "國際初中科學奧林匹克——銀牌" },
      body: {
        en: "I represented Hong Kong at the International Junior Science Olympiad and won a silver medal. One night we went stargazing with contestants from other countries and shared our thoughts about science under the stars.",
        zh: "我代表香港參加國際初中科學奧林匹克，獲得銀牌。有一晚，我們和其他國家的參賽者一起觀星，在星空下分享對科學的想法。"
      },
      quote: {
        en: "We spoke different languages, but we shared the same night sky.",
        zh: "我們說著不同的語言，卻共享同一片星空。"
      },
      threads: ["sky"]
    },

    // ---------- Secondary school (approximate) ----------
    {
      id: "seeking-school", year: { en: "2012 · age 15 · S4", zh: "2012 · 15歲 · 中四" }, sortKey: 2012.1, track: "faith",
      title: { en: "Knocking, but the door stayed shut", zh: "多次尋求，門好像仍未打開" },
      body: {
        en: "I tried Sunday school, transferred to a Christian secondary school in S4 and joined its fellowship. But as a newcomer I was often completely lost. I tried reading the Bible alone, from page one — after a page or two it felt too deep, and I stopped, confused.",
        zh: "我嘗試上主日學，在中四轉讀基督教學校，並參加學校團契。但由於我是插班生，經常聽得一頭霧水。我亦嘗試獨自從頭看聖經，翻了一兩頁，覺得內容很深，就沒有看下去，並且覺得很困惑。"
      },
      threads: ["seeking"]
    },
    {
      id: "cgmo", year: { en: "2015 · age 18 · S6", zh: "2015 · 18歲 · 中六" }, sortKey: 2015, track: "life",
      title: { en: "CGMO — bronze medal", zh: "中國女子數學奧林匹克——銅牌" },
      body: {
        en: "I represented Hong Kong at the China Girls’ Mathematical Olympiad and won a bronze medal.",
        zh: "我代表香港參加中國女子數學奧林匹克，獲得銅牌。"
      },
      threads: ["vocation"]
    },
    {
      id: "hearing-not-understanding", year: { en: "2015 · age 18 · S6", zh: "2015 · 18歲 · 中六" }, sortKey: 2015.1, track: "faith",
      title: { en: "Hearing, but not yet understanding", zh: "聽了很多遍，卻仍不明白" },
      body: {
        en: "I sought out Christian friends and teachers and heard the gospel many times. Yet I couldn’t grasp atonement — why sin has wages, or why Jesus paying for our sins means we aren’t punished.\n\nI knew human wisdom is limited, and that we don’t need to understand everything before believing. But salvation is the foundation: without it, I couldn’t know what Jesus had done for me. So I kept praying for God to open the door.",
        zh: "我主動找基督徒朋友、老師聊天，聽了福音很多遍，卻有許多不明白——例如什麼是贖罪，為什麼罪有工價，為何耶穌代我們贖了罪，我們便不用受懲罰……\n\n我明白人的智慧有限，不能等所有東西都明白才相信。但救恩是信仰的基礎，若連這部分也不明白，便等同不明白耶穌為我們做了什麼。所以我一直禱告，祈求上帝開門給我更認識祂。"
      },
      threads: ["seeking", "reason"]
    },

    // ---------- University ----------
    {
      id: "hubble-research", year: { en: "University", zh: "大學" }, sortKey: 2017, track: "life",
      title: { en: "Reading light from distant galaxies", zh: "解讀遙遠星系的光" },
      body: {
        en: "I did observational astronomy research on the evolution of brightest cluster galaxies, analysing images from the Hubble Space Telescope. I also joined coding challenges — and discovered that Computer Science blends my love of logical thinking with my passion to build and make an impact.",
        zh: "我進行觀測天文學研究，分析哈勃太空望遠鏡拍攝的影像，研究星系團最亮星系的演化。我亦參加編程比賽，發現電腦科學結合了我對邏輯思考的熱愛，以及建構事物、帶來影響的熱誠。"
      },
      threads: ["reason", "vocation"]
    },
    {
      id: "sydney-exchange", year: { en: "Age 21", zh: "21歲" }, sortKey: 2018, track: "life",
      title: { en: "Exchange in Sydney", zh: "悉尼交流" },
      body: {
        en: "I went on a university exchange to Sydney, Australia — a new city, a new sky.",
        zh: "大學時我到澳洲悉尼交流——新的城市，新的天空。"
      },
      threads: ["sky"]
    },
    {
      id: "sydney-friend", year: { en: "Age 21", zh: "21歲" }, sortKey: 2018.1, track: "faith",
      title: { en: "The first “angel”", zh: "第一位天使" },
      body: {
        en: "After years of praying, a series of “angels” finally appeared. In my residence hall I met a good friend who took me to church, studied the Bible with me, and patiently listened to and answered my questions. My understanding of faith grew enormously.",
        zh: "祈禱了多年，終於有一連串的天使出現。我在宿舍認識了一位好朋友，她帶我返教會，願意花時間跟我一起查經，並細心聆聽和解答我的問題，大大加深了我對信仰的認識。"
      },
      threads: ["doors", "sky"]
    },
    {
      id: "internship", year: { en: "Internship", zh: "實習" }, sortKey: 2019, track: "life",
      title: { en: "Software internship", zh: "軟件實習" },
      body: {
        en: "Back in Hong Kong, I started an internship in tech.",
        zh: "回到香港後，我開始在科技行業實習。"
      },
      threads: ["vocation"]
    },
    {
      id: "colleague", year: { en: "Internship", zh: "實習" }, sortKey: 2019.1, track: "faith",
      title: { en: "Someone who thinks like me", zh: "一位思維相近的同事" },
      body: {
        en: "A colleague brought me to church and a gospel class. Working in the same field, we thought alike, so he understood exactly what I didn’t get. He answered key questions about salvation — and things began to click.",
        zh: "實習時，一位同事帶我返教會和福音班。由於在同一行業工作，思維模式較接近，他能理解我不明白什麼，並解答了我一些關於救恩的關鍵問題，我開始漸覺開竅。"
      },
      threads: ["doors", "reason"]
    },
    {
      id: "rhenish-alpha", year: { en: "Soon after", zh: "之後" }, sortKey: 2020, track: "faith",
      title: { en: "Rhenish Church Kowloon & Alpha", zh: "禮賢會九龍堂與啟發課程" },
      body: {
        en: "Wanting to keep going to church, I joined Rhenish Church Kowloon through a friend of Mum’s, and took the Alpha course. Suddenly it all made sense — and I found myself hungry for God’s word. I could feel God opening the door, and I longed to draw near to Him and follow Him.",
        zh: "我想繼續返教會，便經媽媽朋友介紹到了禮賢會九龍堂，並參加了啟發課程（Alpha），覺得茅塞頓開。同時我突然很渴求上帝的話語。我漸漸覺得上帝在開門給我，於是十分渴望與上帝親近，並一直跟隨祂。"
      },
      threads: ["doors"]
    },

    // ---------- 2022 onward ----------
    {
      id: "baptism", year: "2022", sortKey: 2022, track: "faith",
      title: { en: "Baptism", zh: "受洗" },
      body: {
        en: "I was baptised and shared my testimony. Sometimes I wonder why God didn’t open the door sooner and spare me those years of confusion. I can’t know for sure — but what matters most is that I believe now. Perhaps God wants me to use my unusual path to share the gospel with people who think the way I do.\n\nI’ve learned to wait patiently for His timing. God always prepares the best for us.",
        zh: "我受洗了，並分享了見證。我有時會想，為什麼上帝沒有早一點開門給我，讓我不用經歷多年的迷惘。我無法知道原因，但最重要的是，我現在信了主。也許上帝希望我利用自己獨特的信主經過，為思維模式跟我差不多的人傳福音。\n\n我學會耐心等待祂的安排。上帝永遠都預備了最好的給我們。"
      },
      quote: {
        en: "“Ask and it will be given to you; seek and you will find; knock and the door will be opened to you.” — Matthew 7:7",
        zh: "「你們祈求，就給你們；尋找，就找到；叩門，就給你們開門。」（太 7:7）"
      },
      threads: ["doors"]
    },
    {
      id: "wrist-injury", year: "2022–2023", sortKey: 2022.5, track: "life",
      title: { en: "Wrist injury", zh: "手腕受傷" },
      body: {
        // TODO (Florence): add more details about this season when ready.
        en: "I injured my wrist. Recovery was a long and difficult journey.",
        zh: "我的手腕受傷了，康復是一段漫長而艱難的路。"
      },
      threads: ["perseverance"]
    },
    {
      id: "closer-to-god", year: "2022–2023", sortKey: 2022.6, track: "faith",
      title: { en: "Closer to God", zh: "與上帝更親近" },
      body: {
        // TODO (Florence): add more details — what helped, what you learned.
        en: "It was a tough season, but through it I grew closer to God — which, in the end, is what matters most.",
        zh: "那是一段艱難的日子，但我在當中與上帝更親近——這才是最重要的。"
      },
      threads: ["perseverance"]
    },
    {
      id: "island-ecc", year: "2025", sortKey: 2025, track: "faith",
      title: { en: "Island ECC", zh: "Island ECC" },
      body: {
        en: "I moved to Island ECC — a new church family for this new season.",
        zh: "我轉到 Island ECC，在新的階段加入新的教會家庭。"
      },
      threads: []
    },
    {
      id: "software-engineer", year: { en: "Today", zh: "現在" }, sortKey: 2026, track: "life",
      title: { en: "Software engineer — still a stargazer", zh: "軟件工程師——仍是觀星者" },
      body: {
        en: "I build technology tools for financial trading. I still carry the stargazer’s mindset: curiosity, perseverance, and the attitude to dig deeper.",
        zh: "我現在為金融交易開發科技工具，仍然保持觀星者的心態：好奇、堅毅，以及追根究底的態度。"
      },
      quote: {
        en: "Here lies your vocation: where your passion, talent and opportunity align.",
        zh: "當熱誠、才能和機遇相遇，那就是你的使命所在。"
      },
      threads: ["vocation", "perseverance"]
    },
    {
      id: "god-first", year: { en: "Today", zh: "現在" }, sortKey: 2026.1, track: "faith",
      title: { en: "Putting God first", zh: "把上帝放在首位" },
      body: {
        en: "I used to focus on my own achievements — sometimes so intensely that I neglected other things that mattered just as much. Now I’ve learned to put God first.\n\nWhen I seek His will before acting, He gives me wisdom and guidance in my career and in life. My work feels meaningful, like a calling, and my life feels abundant. Since God has given me gifts, I want Him to keep using me.",
        zh: "以前的我較重視自己的成就，有時會過於專注一件事而忽略其他同樣重要的事。信主後，我學會把上帝放在生命的第一位。\n\n當我學會先求上帝的旨意才去行，我感受到祂在事業和人生各種事情中給我智慧和帶領，令我很喜樂和平安，亦覺得工作很有意義、很有使命感。既然上帝在不同方面給了我恩賜，我更應讓祂繼續使用我。"
      },
      threads: ["vocation"]
    }
  ],

  // Short reflection cards shown after the timeline (and as slides).
  reflections: [
    {
      title: { en: "Two journeys, one pattern", zh: "兩段旅程，同一個模式" },
      body: {
        en: "Whether it was the universe or the gospel, I wanted to understand. I kept asking, seeking and knocking — and in both cases, in time, doors opened.",
        zh: "無論是宇宙還是福音，我都想明白。我不斷祈求、尋找、叩門——兩段旅程中，門最終都打開了。"
      }
    },
    {
      title: { en: "Why not sooner?", zh: "為什麼不早一點？" },
      body: {
        en: "I don’t know why God waited. But I’ve learned patience, and I hope my story can help others who, like me, need their questions taken seriously.",
        zh: "我不知道上帝為何要我等。但我學會了耐心，也希望我的故事能幫助那些像我一樣、需要有人認真回應他們疑問的人。"
      }
    },
    {
      title: { en: "God was walking with me all along", zh: "上帝一直與我同行" },
      body: {
        en: "Looking back, I can see God’s care through my whole life. He is a gracious Lord who helps us keep growing — and we can trust and depend on Him.",
        zh: "回望過去，我看見上帝一直看顧我。祂是充滿恩典的主，帶領我們不斷成長、變得更成熟，我們可以信靠和依賴祂。"
      }
    }
  ],

  // Discussion questions — shown at the end of the page and as the final slide.
  closing: {
    title: { en: "Let’s talk", zh: "一起分享" },
    questions: [
      { en: "What inspired you as a child? Does it still inspire you today?", zh: "小時候，什麼啟發了你？今天它仍然啟發你嗎？" },
      { en: "Where have you seen God open a door — maybe after a long wait?", zh: "你在哪裡經歷過上帝為你開門——也許是在漫長的等待之後？" },
      { en: "What gifts has God given you, and how might He be using them?", zh: "上帝給了你什麼恩賜？祂可能怎樣使用它們？" }
    ]
  }
};
