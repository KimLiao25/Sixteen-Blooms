/* MBTI 16 types data — bilingual */

window.MBTI_TYPES = [
  // ===== NT 分析家 ANALYSTS =====
  {
    code: "INTJ",
    num: "01",
    group: "NT",
    groupNameCn: "分析家",
    groupNameEn: "Analysts",
    nameCn: "建築師",
    nameEn: "Architect",
    flowerCn: "鳶尾",
    flowerEn: "Iris",
    flowerKey: "iris",
    tagline: "用想像建造，用邏輯落實。",
    taglineEn: "Imaginative strategists with a plan for everything.",
    population: 2.1,
    dimensions: { EI: 30, SN: 88, TF: 82, JP: 72 }, // I=70, N=88, T=82, J=72
    description: {
      p1: "建築師是策略性的思考者，能看見遠方的可能性，並在腦中精細地拼湊每一步路徑。他們獨立、果斷、極度重視能力與知識，傾向以系統而非直覺解決問題。",
      p2: "在外人眼中他們安靜內斂，但內在世界豐富而複雜。建築師相信邏輯能解開大多數困境，而真正的自由來自於透徹的理解。"
    },
    pull: "「我不追隨潮流，我設計它的形狀。」",
    careers: [
      { cn: "策略顧問", en: "Strategist" },
      { cn: "科學研究員", en: "Researcher" },
      { cn: "系統架構師", en: "System Architect" },
      { cn: "投資分析師", en: "Investment Analyst" },
      { cn: "獨立創作者", en: "Independent Author" },
      { cn: "演算法工程師", en: "Algorithm Engineer" }
    ],
    compatible: [
      { code: "ENFP", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ENTP", relation: "靈感互補", relationEn: "Inspiring" },
      { code: "INFJ", relation: "深度共鳴", relationEn: "Deep Resonance" }
    ],
    flowerLanguageCn: "智慧、信念、希望的訊息",
    flowerLanguageEn: "Wisdom · Faith · Hope",
    flowerDesc: "鳶尾以六片花瓣分為內外兩層，象徵內心世界與外在表達的二元結構。希臘女神 Iris 是彩虹的化身，往返於神界與人間傳遞訊息——正如建築師連結遠大願景與現實實踐。"
  },
  {
    code: "INTP",
    num: "02",
    group: "NT",
    groupNameCn: "分析家",
    groupNameEn: "Analysts",
    nameCn: "邏輯學家",
    nameEn: "Logician",
    flowerCn: "毛地黃",
    flowerEn: "Foxglove",
    flowerKey: "foxglove",
    tagline: "對世界的每一個齒輪都好奇。",
    taglineEn: "Innovative inventors with an unquenchable thirst for knowledge.",
    population: 3.3,
    dimensions: { EI: 24, SN: 80, TF: 76, JP: 30 },
    description: {
      p1: "邏輯學家以好奇為生命底色，對概念與理論抱持近乎著迷的探究欲望。他們能花上整天思索一個問題的不同面向，並對既定答案保持警惕。",
      p2: "他們不善於繁文縟節，卻擅長從紛亂中找出底層結構。對邏輯學家而言，思考本身就是樂趣。"
    },
    pull: "「真理藏在質疑裡，不在權威中。」",
    careers: [
      { cn: "理論物理學家", en: "Theoretical Physicist" },
      { cn: "哲學研究者", en: "Philosopher" },
      { cn: "軟體開發者", en: "Software Developer" },
      { cn: "數學家", en: "Mathematician" },
      { cn: "大學教授", en: "Professor" },
      { cn: "資料科學家", en: "Data Scientist" }
    ],
    compatible: [
      { code: "ENTJ", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ESTJ", relation: "互補成長", relationEn: "Complementary" },
      { code: "INTJ", relation: "思想盟友", relationEn: "Mind Ally" }
    ],
    flowerLanguageCn: "創造力、坦率、深邃的洞察",
    flowerLanguageEn: "Creativity · Insight · Independence",
    flowerDesc: "毛地黃花朵呈鐘形垂掛，蘊含強烈藥性——美與危險並存。它生長於陰涼的林邊，獨立而沉靜，恰如邏輯學家於思想邊界探險的姿態。"
  },
  {
    code: "ENTJ",
    num: "03",
    group: "NT",
    groupNameCn: "分析家",
    groupNameEn: "Analysts",
    nameCn: "指揮官",
    nameEn: "Commander",
    flowerCn: "向日葵",
    flowerEn: "Sunflower",
    flowerKey: "sunflower",
    tagline: "決斷如風，方向如光。",
    taglineEn: "Bold, imaginative and strong-willed leaders.",
    population: 1.8,
    dimensions: { EI: 78, SN: 72, TF: 80, JP: 78 },
    description: {
      p1: "指揮官天生具備領導氣場，能在混亂中迅速建立秩序、定義目標、調度資源。他們相信效率，討厭瞎忙，會用最直接的路徑追求結果。",
      p2: "雖然外表強勢，但他們對團隊與長期願景同樣投入。指揮官追求的不只是個人成就，而是讓整個系統運作得更好。"
    },
    pull: "「定下方向，世界就會跟上來。」",
    careers: [
      { cn: "企業領導者", en: "Executive" },
      { cn: "管理顧問", en: "Management Consultant" },
      { cn: "創業家", en: "Entrepreneur" },
      { cn: "律師", en: "Lawyer" },
      { cn: "投資銀行家", en: "Investment Banker" },
      { cn: "政策制定者", en: "Policy Maker" }
    ],
    compatible: [
      { code: "INFP", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "INTP", relation: "深度合作", relationEn: "Deep Sync" },
      { code: "ENFP", relation: "活力激盪", relationEn: "Energetic" }
    ],
    flowerLanguageCn: "崇敬、忠誠、堅定的信念",
    flowerLanguageEn: "Adoration · Loyalty · Steadfast",
    flowerDesc: "向日葵終日追隨太陽，象徵清晰方向與不動搖的意志。它高大筆直，花盤上千朵小花有序排列為費氏數列——是領導氣質與精密結構的完美結合。"
  },
  {
    code: "ENTP",
    num: "04",
    group: "NT",
    groupNameCn: "分析家",
    groupNameEn: "Analysts",
    nameCn: "辯論家",
    nameEn: "Debater",
    flowerCn: "蒲公英",
    flowerEn: "Dandelion",
    flowerKey: "dandelion",
    tagline: "讓每個想法都飛得遠遠地。",
    taglineEn: "Smart and curious thinkers who cannot resist an intellectual challenge.",
    population: 3.2,
    dimensions: { EI: 68, SN: 84, TF: 70, JP: 26 },
    description: {
      p1: "辯論家熱愛思想的碰撞，他們能輕易看到事情的多個角度，並在對話中製造火花。對他們而言，反對不是攻擊，而是探索。",
      p2: "他們充滿能量、機智且善於應變，但厭惡重複與例行。辯論家在不斷的新挑戰中成長，把每個界線當作下一個出發點。"
    },
    pull: "「沒有什麼是不能再被想一次的。」",
    careers: [
      { cn: "創業家", en: "Entrepreneur" },
      { cn: "創意總監", en: "Creative Director" },
      { cn: "媒體製作人", en: "Media Producer" },
      { cn: "辯護律師", en: "Litigator" },
      { cn: "策略規劃師", en: "Strategist" },
      { cn: "顧問", en: "Consultant" }
    ],
    compatible: [
      { code: "INFJ", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "INTJ", relation: "智識互補", relationEn: "Mind Match" },
      { code: "ENFJ", relation: "願景同盟", relationEn: "Visionary Ally" }
    ],
    flowerLanguageCn: "自由、勇敢、無拘無束",
    flowerLanguageEn: "Freedom · Courage · Resilience",
    flowerDesc: "蒲公英在陽光下展開金黃花瓣，凋謝後化為千百朵絨毛，隨風飛散——每一根都是一個被帶到遠方的可能。這正是辯論家思考的形狀：自由、繁衍、永不安定。"
  },

  // ===== NF 外交官 DIPLOMATS =====
  {
    code: "INFJ",
    num: "05",
    group: "NF",
    groupNameCn: "外交官",
    groupNameEn: "Diplomats",
    nameCn: "提倡者",
    nameEn: "Advocate",
    flowerCn: "白百合",
    flowerEn: "White Lily",
    flowerKey: "lily",
    tagline: "安靜地，把世界往更好的方向推。",
    taglineEn: "Quiet and mystical, yet very inspiring and tireless idealists.",
    population: 1.5,
    dimensions: { EI: 22, SN: 86, TF: 28, JP: 70 },
    description: {
      p1: "提倡者是 16 型中最稀有的類型之一。他們對人心的洞察極深，對意義的追尋極執著——一切行動都來自於相信「事情可以變得更好」的內在使命。",
      p2: "外表溫和、內裡堅韌。他們不會張揚理念，但會以日復一日的行動，把抽象的價值落實到具體的人事物上。"
    },
    pull: "「最微小的善意，也能在世界中留下迴聲。」",
    careers: [
      { cn: "心理治療師", en: "Therapist" },
      { cn: "作家", en: "Writer" },
      { cn: "非營利倡議者", en: "Advocate" },
      { cn: "教育工作者", en: "Educator" },
      { cn: "輔導員", en: "Counselor" },
      { cn: "人權律師", en: "Human Rights Lawyer" }
    ],
    compatible: [
      { code: "ENTP", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ENFP", relation: "靈魂共鳴", relationEn: "Soul Match" },
      { code: "INTJ", relation: "深度理解", relationEn: "Deep Understanding" }
    ],
    flowerLanguageCn: "純潔、奉獻、靈魂的莊嚴",
    flowerLanguageEn: "Purity · Devotion · Soulfulness",
    flowerDesc: "白百合六瓣展開如星，從一根筆直花莖頂端綻放——是純粹與堅定的象徵。它在多種文化中都代表神聖與守護，呼應提倡者內在那份不容妥協的價值感。"
  },
  {
    code: "INFP",
    num: "06",
    group: "NF",
    groupNameCn: "外交官",
    groupNameEn: "Diplomats",
    nameCn: "調停者",
    nameEn: "Mediator",
    flowerCn: "紫羅蘭",
    flowerEn: "Violet",
    flowerKey: "violet",
    tagline: "用詩意理解這個世界。",
    taglineEn: "Poetic, kind and altruistic, always eager to help a good cause.",
    population: 4.4,
    dimensions: { EI: 28, SN: 78, TF: 18, JP: 26 },
    description: {
      p1: "調停者內心住著一座花園，柔軟、敏感、富有想像力。他們不喜歡衝突，卻為自己相信的價值願意承擔一切代價。",
      p2: "他們以情感與直覺感知世界，並透過創作、文字或服務他人，把那些難以言說的感受化為形體。"
    },
    pull: "「比起做對的事，我更想做溫柔的事。」",
    careers: [
      { cn: "詩人／作家", en: "Poet / Writer" },
      { cn: "藝術治療師", en: "Art Therapist" },
      { cn: "插畫家", en: "Illustrator" },
      { cn: "心理諮商師", en: "Counselor" },
      { cn: "圖書館員", en: "Librarian" },
      { cn: "社會工作者", en: "Social Worker" }
    ],
    compatible: [
      { code: "ENFJ", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ENTJ", relation: "互補成長", relationEn: "Complementary" },
      { code: "INFJ", relation: "靈魂共振", relationEn: "Soul Mate" }
    ],
    flowerLanguageCn: "謙遜、忠誠、永恆的愛",
    flowerLanguageEn: "Modesty · Loyalty · Eternal Love",
    flowerDesc: "紫羅蘭低調地生長在草地邊緣，花瓣輕薄如夢。它不爭豔，卻散發深沉的香氣——一如調停者，柔軟外表下蘊藏著難以動搖的價值核心。"
  },
  {
    code: "ENFJ",
    num: "07",
    group: "NF",
    groupNameCn: "外交官",
    groupNameEn: "Diplomats",
    nameCn: "主人公",
    nameEn: "Protagonist",
    flowerCn: "玫瑰",
    flowerEn: "Rose",
    flowerKey: "rose",
    tagline: "讓每個人都被看見。",
    taglineEn: "Charismatic and inspiring leaders, able to mesmerize their listeners.",
    population: 2.5,
    dimensions: { EI: 76, SN: 72, TF: 22, JP: 72 },
    description: {
      p1: "主人公是天生的引導者。他們能讀懂他人的情緒，懂得用最適合的方式激勵每個人。他們不只是領袖，更像是讓群體閃閃發光的催化劑。",
      p2: "他們真心關懷他人的成長，但也容易過度承擔。主人公要學會的，是在照顧別人的同時，也讓自己被照顧。"
    },
    pull: "「真正的領導，是讓他人也成為光。」",
    careers: [
      { cn: "教師", en: "Teacher" },
      { cn: "演說家", en: "Public Speaker" },
      { cn: "人資主管", en: "HR Director" },
      { cn: "政治家", en: "Politician" },
      { cn: "牧者／生命導師", en: "Life Coach" },
      { cn: "公益組織領導", en: "NGO Leader" }
    ],
    compatible: [
      { code: "INFP", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ISFP", relation: "深度連結", relationEn: "Deep Bond" },
      { code: "ENFP", relation: "活力激盪", relationEn: "Vibrant" }
    ],
    flowerLanguageCn: "熱情、奉獻、無條件的愛",
    flowerLanguageEn: "Passion · Devotion · Unconditional Love",
    flowerDesc: "玫瑰自古即是愛與承諾的象徵。它層層花瓣由中心向外展開，正如主人公的影響力——從內在熱忱出發，溫柔且堅定地擴散，觸及每一個願意靠近的人。"
  },
  {
    code: "ENFP",
    num: "08",
    group: "NF",
    groupNameCn: "外交官",
    groupNameEn: "Diplomats",
    nameCn: "競選者",
    nameEn: "Campaigner",
    flowerCn: "雛菊",
    flowerEn: "Daisy",
    flowerKey: "daisy",
    tagline: "每個今天，都值得驚喜。",
    taglineEn: "Enthusiastic, creative and sociable free spirits.",
    population: 8.1,
    dimensions: { EI: 72, SN: 82, TF: 24, JP: 22 },
    description: {
      p1: "競選者像一陣風，把熱情、好奇與創意吹進每個他們經過的地方。他們相信生命的可能性，並對人事物保持永遠的初心。",
      p2: "他們善於連結人與想法，總能在看似不相關的事物之間找到火花。對競選者來說，每一個對話都是一次冒險。"
    },
    pull: "「今天的微小好奇，是明天的整個世界。」",
    careers: [
      { cn: "創意總監", en: "Creative Director" },
      { cn: "記者", en: "Journalist" },
      { cn: "演員", en: "Actor" },
      { cn: "公關專業", en: "PR Specialist" },
      { cn: "活動策劃", en: "Event Planner" },
      { cn: "品牌行銷", en: "Brand Marketer" }
    ],
    compatible: [
      { code: "INTJ", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "INFJ", relation: "靈魂共振", relationEn: "Soul Match" },
      { code: "ENTJ", relation: "活力激盪", relationEn: "Energetic" }
    ],
    flowerLanguageCn: "純真、希望、新的開始",
    flowerLanguageEn: "Innocence · Hope · New Beginnings",
    flowerDesc: "雛菊在每個清晨重新展開——日出時綻放、日落時闔上，年復一年。它代表生命的純真與好奇心，正如競選者那永不耗盡的熱忱與重啟能力。"
  },

  // ===== SJ 守護者 SENTINELS =====
  {
    code: "ISTJ",
    num: "09",
    group: "SJ",
    groupNameCn: "守護者",
    groupNameEn: "Sentinels",
    nameCn: "物流師",
    nameEn: "Logistician",
    flowerCn: "鬱金香",
    flowerEn: "Tulip",
    flowerKey: "tulip",
    tagline: "把每一塊石頭都放對位置。",
    taglineEn: "Practical and fact-minded individuals, whose reliability cannot be doubted.",
    population: 11.6,
    dimensions: { EI: 26, SN: 22, TF: 76, JP: 80 },
    description: {
      p1: "物流師是社會的支柱。他們重承諾、講事實、嚴守秩序，並在背後撐起無數無聲卻關鍵的工作。",
      p2: "他們相信責任感是品格的核心。物流師不需要被催促，因為他們對自己的標準早已高於他人。"
    },
    pull: "「值得做的事，就值得做到最後。」",
    careers: [
      { cn: "會計師", en: "Accountant" },
      { cn: "稽核專員", en: "Auditor" },
      { cn: "軍官", en: "Military Officer" },
      { cn: "工程師", en: "Engineer" },
      { cn: "法官／法務", en: "Judge / Legal" },
      { cn: "資料庫管理", en: "Database Admin" }
    ],
    compatible: [
      { code: "ESFP", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ESTP", relation: "互補活力", relationEn: "Complementary" },
      { code: "ISFJ", relation: "穩固同盟", relationEn: "Reliable Ally" }
    ],
    flowerLanguageCn: "誠實、優雅、完美的承諾",
    flowerLanguageEn: "Honesty · Elegance · Perfect Love",
    flowerDesc: "鬱金香花型簡潔對稱，從緊閉花苞到完全綻放都保持優雅輪廓。它不喧嘩，但每一片花瓣都精準地各自就位——正是物流師對秩序與品質的內在標準。"
  },
  {
    code: "ISFJ",
    num: "10",
    group: "SJ",
    groupNameCn: "守護者",
    groupNameEn: "Sentinels",
    nameCn: "守衛者",
    nameEn: "Defender",
    flowerCn: "鈴蘭",
    flowerEn: "Lily of the Valley",
    flowerKey: "bellflower",
    tagline: "在你不知道的時刻，安靜地守著你。",
    taglineEn: "Very dedicated and warm protectors, always ready to defend their loved ones.",
    population: 13.8,
    dimensions: { EI: 28, SN: 26, TF: 22, JP: 76 },
    description: {
      p1: "守衛者用行動而非言語表達關愛。他們記得你的偏好、注意你的低落，並在你需要前就準備好支援。他們相信細節組成了真正的關懷。",
      p2: "外表溫順，但他們對所守護的人事物極為堅定。守衛者願意在背後付出，只為讓所愛之人安穩自在。"
    },
    pull: "「我做的不多，但每一件都是為你。」",
    careers: [
      { cn: "護理師", en: "Nurse" },
      { cn: "幼兒教師", en: "Early Educator" },
      { cn: "社工", en: "Social Worker" },
      { cn: "圖書館員", en: "Librarian" },
      { cn: "行政管理", en: "Administrator" },
      { cn: "家庭醫師", en: "Family Doctor" }
    ],
    compatible: [
      { code: "ESTP", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ESFP", relation: "互補成長", relationEn: "Complementary" },
      { code: "ISTJ", relation: "深度共信", relationEn: "Mutual Trust" }
    ],
    flowerLanguageCn: "謙遜的甜蜜、純真的守護",
    flowerLanguageEn: "Sweetness · Humility · Returning Happiness",
    flowerDesc: "鈴蘭垂掛著小小的白鐘，幾乎要被葉子遮住。它香氣濃郁卻外表低調，從不爭奪目光——這正是守衛者的姿態：愛意深長，存在卻安靜。"
  },
  {
    code: "ESTJ",
    num: "11",
    group: "SJ",
    groupNameCn: "守護者",
    groupNameEn: "Sentinels",
    nameCn: "總經理",
    nameEn: "Executive",
    flowerCn: "牡丹",
    flowerEn: "Peony",
    flowerKey: "peony",
    tagline: "規則讓人安心，效率讓事成行。",
    taglineEn: "Excellent administrators, unsurpassed at managing things or people.",
    population: 8.7,
    dimensions: { EI: 74, SN: 24, TF: 78, JP: 80 },
    description: {
      p1: "總經理擁有把模糊事務組織成清晰流程的天賦。他們直接、有效率、講求結果，是團隊裡那個「真的讓事情發生」的人。",
      p2: "他們重視傳統與秩序，但這並非保守，而是因為他們真心相信制度能讓更多人受益。"
    },
    pull: "「先把規則立好，再談如何超越。」",
    careers: [
      { cn: "高階經理人", en: "Senior Manager" },
      { cn: "營運長", en: "Operations Director" },
      { cn: "法官", en: "Judge" },
      { cn: "金融專業", en: "Finance Professional" },
      { cn: "工廠廠長", en: "Plant Manager" },
      { cn: "軍事領導", en: "Military Leader" }
    ],
    compatible: [
      { code: "ISFP", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "INFP", relation: "互補理解", relationEn: "Complementary" },
      { code: "ESFJ", relation: "穩固夥伴", relationEn: "Steady Partner" }
    ],
    flowerLanguageCn: "榮譽、富貴、繁盛的勇氣",
    flowerLanguageEn: "Honor · Prosperity · Bold Beauty",
    flowerDesc: "牡丹層層花瓣密實飽滿，從中心到外層都展現完整的氣度。它在東方文化中代表富貴與責任感——是總經理那種「站出來就要負起一切」的氣場。"
  },
  {
    code: "ESFJ",
    num: "12",
    group: "SJ",
    groupNameCn: "守護者",
    groupNameEn: "Sentinels",
    nameCn: "執政官",
    nameEn: "Consul",
    flowerCn: "康乃馨",
    flowerEn: "Carnation",
    flowerKey: "carnation",
    tagline: "把社群編織成家。",
    taglineEn: "Extraordinarily caring, social and popular people, always eager to help.",
    population: 12.0,
    dimensions: { EI: 76, SN: 28, TF: 24, JP: 76 },
    description: {
      p1: "執政官是社群的核心。他們記得每個人的生日、留意每個人的近況，總能把一群人聚在一起，讓彼此覺得「我們是被看見的」。",
      p2: "他們在乎和諧，也願意為了維持關係付出真實的努力。執政官的溫暖不是泛泛而論，而是落在具體的人身上。"
    },
    pull: "「沒有人被遺漏，是我能給的最大溫柔。」",
    careers: [
      { cn: "活動策劃", en: "Event Planner" },
      { cn: "教師", en: "Teacher" },
      { cn: "客戶經理", en: "Account Manager" },
      { cn: "公關專員", en: "PR Specialist" },
      { cn: "餐飲業經營", en: "Restaurateur" },
      { cn: "醫護人員", en: "Healthcare Worker" }
    ],
    compatible: [
      { code: "ISTP", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "INTP", relation: "互補成長", relationEn: "Complementary" },
      { code: "ESTJ", relation: "穩固夥伴", relationEn: "Steady Partner" }
    ],
    flowerLanguageCn: "母愛、敬意、永遠不忘的情誼",
    flowerLanguageEn: "Maternal Love · Admiration · Lasting Bond",
    flowerDesc: "康乃馨花瓣層次分明、花期長久，是禮物與祝福的常客。它的存在讓「關係」具象化——一束康乃馨，就是執政官送出的整個社群網絡。"
  },

  // ===== SP 探險家 EXPLORERS =====
  {
    code: "ISTP",
    num: "13",
    group: "SP",
    groupNameCn: "探險家",
    groupNameEn: "Explorers",
    nameCn: "鑑賞家",
    nameEn: "Virtuoso",
    flowerCn: "曇花",
    flowerEn: "Night-blooming Cereus",
    flowerKey: "cereus",
    tagline: "親手解開每一個機關。",
    taglineEn: "Bold and practical experimenters, masters of all kinds of tools.",
    population: 5.4,
    dimensions: { EI: 30, SN: 26, TF: 74, JP: 28 },
    description: {
      p1: "鑑賞家以雙手與感官理解世界。他們不愛抽象的討論，喜歡把東西拆開、研究、再裝回去——更好的版本。",
      p2: "他們冷靜、自足、行動取向。鑑賞家給人的安全感不來自於話語，而來自於他們真的能搞定眼前的問題。"
    },
    pull: "「給我工具，剩下的我自己想。」",
    careers: [
      { cn: "機械工程師", en: "Mechanical Engineer" },
      { cn: "外科醫師", en: "Surgeon" },
      { cn: "飛行員", en: "Pilot" },
      { cn: "建築工匠", en: "Master Craftsman" },
      { cn: "電腦修復師", en: "Tech Specialist" },
      { cn: "極限運動員", en: "Athlete" }
    ],
    compatible: [
      { code: "ESFJ", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ENFJ", relation: "互補成長", relationEn: "Complementary" },
      { code: "ESTP", relation: "活力同盟", relationEn: "Active Ally" }
    ],
    flowerLanguageCn: "稍縱即逝的美、剎那的永恆",
    flowerLanguageEn: "Fleeting Beauty · Inner Strength",
    flowerDesc: "曇花一生只在深夜短暫綻放幾小時，安靜、潔白、不為觀眾存在。它的美獨屬於自己——這正是鑑賞家：深刻的能力與專注，不需要任何人見證。"
  },
  {
    code: "ISFP",
    num: "14",
    group: "SP",
    groupNameCn: "探險家",
    groupNameEn: "Explorers",
    nameCn: "探險家",
    nameEn: "Adventurer",
    flowerCn: "櫻花",
    flowerEn: "Cherry Blossom",
    flowerKey: "sakura",
    tagline: "用美感，安靜地擁抱世界。",
    taglineEn: "Flexible and charming artists, always ready to explore something new.",
    population: 8.8,
    dimensions: { EI: 28, SN: 30, TF: 22, JP: 26 },
    description: {
      p1: "探險家對美與感受極度敏銳。他們不喧嘩，卻能用作品、姿態、選擇默默表達整個內在世界。",
      p2: "他們重視自由與真實，討厭被定義。探險家用「活著」回應這個世界——每一個當下，都是一首未經修飾的詩。"
    },
    pull: "「美不需要被解釋，只需要被感受。」",
    careers: [
      { cn: "藝術家", en: "Artist" },
      { cn: "設計師", en: "Designer" },
      { cn: "音樂家", en: "Musician" },
      { cn: "攝影師", en: "Photographer" },
      { cn: "獸醫", en: "Veterinarian" },
      { cn: "造型師", en: "Stylist" }
    ],
    compatible: [
      { code: "ENFJ", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ESFJ", relation: "深度照顧", relationEn: "Caring Bond" },
      { code: "ESTJ", relation: "互補成長", relationEn: "Complementary" }
    ],
    flowerLanguageCn: "短暫的美、生命的溫柔",
    flowerLanguageEn: "Ephemeral Beauty · Gentle Renewal",
    flowerDesc: "櫻花花期短促卻燦爛，整片山林一夜盛開、一週飄零。它教人珍惜當下——正如探險家以全部感官擁抱每一個此刻，不囤積，不回頭。"
  },
  {
    code: "ESTP",
    num: "15",
    group: "SP",
    groupNameCn: "探險家",
    groupNameEn: "Explorers",
    nameCn: "企業家",
    nameEn: "Entrepreneur",
    flowerCn: "罌粟",
    flowerEn: "Poppy",
    flowerKey: "poppy",
    tagline: "現在就動手，理由稍後補。",
    taglineEn: "Smart, energetic and very perceptive people who enjoy living on the edge.",
    population: 4.3,
    dimensions: { EI: 78, SN: 28, TF: 72, JP: 26 },
    description: {
      p1: "企業家活在當下。他們能在五分鐘內判讀局勢、抓住機會、做出行動。他們的能量像火，不點燃會悶燒。",
      p2: "他們不愛理論，但對人事物的觀察極為敏銳。企業家透過實做學習，用結果證明假設。"
    },
    pull: "「世界不會等你準備好。」",
    careers: [
      { cn: "業務銷售", en: "Sales Director" },
      { cn: "創業家", en: "Entrepreneur" },
      { cn: "急救醫師", en: "ER Doctor" },
      { cn: "警官", en: "Police Officer" },
      { cn: "運動員", en: "Professional Athlete" },
      { cn: "市場交易員", en: "Trader" }
    ],
    compatible: [
      { code: "ISFJ", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ISTJ", relation: "互補成長", relationEn: "Complementary" },
      { code: "ESFP", relation: "活力同盟", relationEn: "Energetic Ally" }
    ],
    flowerLanguageCn: "想像、行動、生命的高潮",
    flowerLanguageEn: "Imagination · Action · Vivid Life",
    flowerDesc: "罌粟花期短暫卻極為濃烈，鮮紅花瓣在風中顫動如火焰。它代表一種「燃燒型」的生命姿態——強度勝過長度，企業家為此而存在。"
  },
  {
    code: "ESFP",
    num: "16",
    group: "SP",
    groupNameCn: "探險家",
    groupNameEn: "Explorers",
    nameCn: "表演者",
    nameEn: "Entertainer",
    flowerCn: "扶桑",
    flowerEn: "Hibiscus",
    flowerKey: "hibiscus",
    tagline: "把每一刻都活成慶典。",
    taglineEn: "Spontaneous, energetic and enthusiastic people — life is never boring around them.",
    population: 8.5,
    dimensions: { EI: 80, SN: 24, TF: 26, JP: 24 },
    description: {
      p1: "表演者是一群會「點亮房間」的人。他們真心享受生活的每一個面向：聲音、顏色、味道、人。能量像光一樣自然散發。",
      p2: "他們不愛規矩，但對人極為敏感體貼。表演者讓周遭的人不只是「被娛樂」，而是真的感受到自己被看見、被歡迎。"
    },
    pull: "「快樂不是結果，是我選擇的當下。」",
    careers: [
      { cn: "演藝工作者", en: "Performer" },
      { cn: "活動主持", en: "Event Host" },
      { cn: "兒童教師", en: "Children's Teacher" },
      { cn: "美容造型", en: "Beauty Artist" },
      { cn: "旅遊規劃", en: "Travel Planner" },
      { cn: "餐廳主理", en: "Restaurant Owner" }
    ],
    compatible: [
      { code: "ISTJ", relation: "理想伴侶", relationEn: "Ideal Match" },
      { code: "ISFJ", relation: "深度照顧", relationEn: "Caring Bond" },
      { code: "ESTP", relation: "活力同盟", relationEn: "Energetic Ally" }
    ],
    flowerLanguageCn: "熱情、慷慨、燦爛的當下",
    flowerLanguageEn: "Passion · Generosity · Radiant Now",
    flowerDesc: "扶桑花碩大鮮豔，五片花瓣大方展開，毫不掩飾它的存在。它在熱帶陽光下短暫綻放一日——表演者就是這樣，把全部的能量放進此刻。"
  }
];

// Helper lookups
window.MBTI_BY_CODE = Object.fromEntries(window.MBTI_TYPES.map(t => [t.code, t]));
window.MBTI_GROUPS = {
  NT: { cn: "分析家", en: "Analysts", desc: "理性與想像力" },
  NF: { cn: "外交官", en: "Diplomats", desc: "理想與共感" },
  SJ: { cn: "守護者", en: "Sentinels", desc: "責任與秩序" },
  SP: { cn: "探險家", en: "Explorers", desc: "感官與行動" }
};
