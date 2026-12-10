// 2027 大阪・名古屋 阿翰+好姐妹乖乖聽話之旅 - 核心資料與互動邏輯

const ITINERARY_DATA = [
  {
    day: 1,
    date: "1/16 (六)",
    city: "大阪",
    title: "抵達關西 ➔ 入住鶴橋 ➔ 黑門市場美食巡禮",
    stay: "✅ 已訂妥：ESLEAD HOTEL Osaka Tsuruhashi（鶴橋站 4 號出口步行 1 分鐘）",
    highlight: "搭機抵達大阪！從關西機場搭「JR 關空快速」可免轉車直達鶴橋站放行李，再搭地鐵千日前線 2 站（3 分鐘）就到黑門市場＆黑門中川超市買大草莓！",
    note: "出地鐵鶴橋站 4 號出口走 1 分鐘就到飯店，順路就有「FamilyMart 鶴橋駅前店」與「Lawson Store 100」生鮮百元超商可買牛奶早餐。",
    stops: [
      {
        time: "上午 / 中午",
        name: "關西國際機場 (KIX) ➔ 鶴橋站（ESLEAD 飯店寄放行李）",
        desc: "推薦搭「JR 關空快速」一班車免換車直達 JR 鶴橋站（約 65 分鐘），或搭南海 Rapi:t 至難波轉千日前線（3 站即達鶴橋）",
        mapQuery: "ESLEAD HOTEL Osaka Tsuruhashi"
      },
      {
        time: "下午",
        name: "黑門市場 ＆ 黑門中川市場 (24H 生鮮超市)",
        desc: "從鶴橋搭千日前線僅 2 站（3 分鐘）至「日本橋站」！現烤海鮮、和牛串，並在黑門中川買冬季草莓回公寓大冰箱冰",
        mapQuery: "黒門中川"
      },
      {
        time: "晚上",
        name: "返回鶴橋站（大阪知名燒肉／韓式料理街）＆ 超商補給",
        desc: "ESLEAD 全室超過 40㎡ 附廚房與洗衣機，兩個家庭第一晚就能輕鬆洗衣服休息",
        mapQuery: "鶴橋駅"
      }
    ]
  },
  {
    day: 2,
    date: "1/17 (日)",
    city: "京都・大阪",
    title: "One Day Tour：勝尾寺・嵐山・清水寺 ＋ 道頓堀",
    stay: "✅ 已訂妥：ESLEAD HOTEL Osaka Tsuruhashi（第 2 晚）",
    highlight: "從難波／日本橋集合搭一日遊專車（鶴橋搭千日前線 5 分鐘直達集合區），輕鬆跑完勝尾寺達摩、嵐山與清水寺，晚上逛道頓堀！",
    note: "勝尾寺在箕面山區，1 月氣溫比市區低 3–4°C，記得幫 5 位小朋友戴毛帽與手套。",
    stops: [
      {
        time: "上午",
        name: "勝尾寺（滿山滿谷求勝達摩不倒翁）",
        desc: "園區有超有趣的「6 色疊印紀念章明信片」尋寶活動，6～10 歲小朋友邊走邊蓋章超開心！",
        mapQuery: "勝尾寺"
      },
      {
        time: "中午",
        name: "京都 嵐山（渡月橋・竹林小徑）",
        desc: "散步渡月橋與嵐山大街，品嚐熱騰騰湯葉可樂餅、豆腐料理與烤糰子",
        mapQuery: "嵐山 渡月橋"
      },
      {
        time: "下午",
        name: "清水寺 ＆ 二三年坂",
        desc: "世界遺產清水舞台遠眺京都市景，逛石坂老街買京都伴手禮",
        mapQuery: "清水寺"
      },
      {
        time: "晚上",
        name: "道頓堀逛街 ➔ 千日前線 5 分鐘回鶴橋飯店",
        desc: "拍固力果跑跑人、吃章魚燒；回程從「難波站」搭千日前線 3 站（5 分鐘）直達鶴橋站！",
        mapQuery: "道頓堀 グリコサイン"
      }
    ]
  },
  {
    day: 3,
    date: "1/18 (一)",
    city: "大阪",
    title: "心齋橋親子放電日（寶可夢餐廳・中心・扭蛋）",
    stay: "✅ 已訂妥：ESLEAD HOTEL Osaka Tsuruhashi（第 3 晚）",
    highlight: "6～10 歲小朋友最愛的一天！大丸心齋橋 9F 寶可夢中心與餐廳、PARCO 動漫層與大型扭蛋店全在室內不怕冷。",
    note: "⏰ 務必設鬧鐘：2026/12/18 台灣時間 17:00 準時上網搶 1/18 寶可夢咖啡廳（建議分 4人＋5人 兩帳號同時訂）！",
    stops: [
      {
        time: "上午 / 中午",
        name: "大丸心齋橋 9F：寶可夢中心 DX ＆ 寶可夢餐廳",
        desc: "從鶴橋搭千日前線至難波（或長堀鶴見綠地線）即達心齋橋！享用皮卡丘餐點與主廚皮卡丘見面會",
        mapQuery: "ポケモンカフェ 大阪・心斎橋"
      },
      {
        time: "下午",
        name: "心齋橋 PARCO ＆ ガシャポンのデパート扭蛋森林",
        desc: "6F 有吉伊卡哇、橡子共和國、樂高店，還有數百台扭蛋機讓 5 個孩子一次扭個過癮",
        mapQuery: "心斎橋PARCO"
      },
      {
        time: "晚上",
        name: "心齋橋商店街採買 ＆ 回 ESLEAD 整理大行李",
        desc: "今晚在 ESLEAD 把衣服洗烘乾淨、行李打包好，隔天早上前往新大阪搭新幹線去名古屋",
        mapQuery: "ESLEAD HOTEL Osaka Tsuruhashi"
      }
    ]
  },
  {
    day: 4,
    date: "1/19 (二)",
    city: "大阪 ➔ 名古屋",
    title: "新幹線 50 分鐘抵名古屋！名古屋城・味噌豬排・綠洲21",
    stay: "🏨 名古屋第 1 晚（19 間實惠住宿請見「住宿＆地圖」分頁）",
    highlight: "從鶴橋前往新大阪轉乘東海道新幹線 Nozomi 號，50 分鐘抵達 JR 名古屋站！寄放行李後逛名古屋城、吃矢場味噌豬排、看綠洲21夜景。",
    note: "鶴橋 ➔ 新大阪走法：搭地鐵千日前線至難波轉御堂筋線直達「新大阪」（或搭 JR 大阪環狀線至大阪轉 JR 京都線 1 站即達新大阪，約 22 分鐘）。",
    stops: [
      {
        time: "上午",
        name: "鶴橋 ➔ 新大阪 ➔ JR 名古屋站（新幹線 50 分鐘）",
        desc: "抵達 JR 名古屋站後，先走去名古屋站周邊飯店寄放行李（住太閤通口走路僅 3–8 分鐘超輕鬆！）",
        mapQuery: "JR名古屋駅"
      },
      {
        time: "中午前",
        name: "名古屋城（本丸御殿金箔壁畫 ＆ 屋頂金鯱）",
        desc: "日本三大名城之一，金碧輝煌的本丸御殿非常壯觀，戶外廣場平坦寬闊",
        mapQuery: "名古屋城"
      },
      {
        time: "午餐",
        name: "🍽️ 矢場味噌豬排（矢場とん 名古屋城金鯱橫丁店）",
        desc: "走出名古屋城正門就是「金鯱橫丁」！必點鐵板味噌豬排，白飯可免費續碗超適合發育期小朋友",
        mapQuery: "矢場とん 名古屋城金シャチ横丁店"
      },
      {
        time: "傍晚 / 晚上",
        name: "綠洲21（Oasis 21 水之宇宙船）＆ 電視塔夜景",
        desc: "免費登上玻璃屋頂步道欣賞點燈美景，回飯店路上順路逛超商買宵夜點心",
        mapQuery: "オアシス21"
      }
    ]
  },
  {
    day: 5,
    date: "1/20 (三)",
    city: "岐阜・名古屋",
    title: "牧歌之里（冰雪樂園玩雪盆・雪上泛舟・動物互動）",
    stay: "🏨 名古屋第 2 晚",
    highlight: "前往岐阜縣蛭野高原「牧歌之里」玩雪一整天！長距離雪盆滑道、雪地橡皮艇泛舟對 6～10 歲孩子來說好玩又安全。",
    note: "一日遊巴士多在「名古屋站太閤通口（新幹線口）」集合出發，住在名古屋站太閤通口／太閤通站旁早上可以多睡 20 分鐘！",
    stops: [
      {
        time: "08:00 前後",
        name: "JR 名古屋站太閤通口 集合出發",
        desc: "出發前可在飯店 1 樓或順路超商買熱飲與飯糰在車上補充體力（車程約 2 小時）",
        mapQuery: "名古屋駅 太閤通口"
      },
      {
        time: "10:15 – 15:30",
        name: "❄️ 牧歌之里（ひるがの高原 牧歌の里）",
        desc: "打雪仗、堆雪人、滑雪盆、雪上泛舟，園內有熱呼呼澤西牛乳火鍋與溫泉「牧華」",
        mapQuery: "ひるがの高原 牧歌の里"
      },
      {
        time: "18:00 前後",
        name: "返回名古屋站 ＆ 地下街晚餐（手羽先炸雞翅／棊子麵）",
        desc: "在太閤通口地下街「エスカ ESCA」吃名古屋名物，走幾分鐘就回飯店泡澡休息",
        mapQuery: "エスカ地下街 名古屋"
      }
    ]
  },
  {
    day: 6,
    date: "1/21 (四)",
    city: "長久手・名古屋",
    title: "吉卜力公園（大倉庫・魔女之谷・龍貓森林）",
    stay: "🏨 名古屋第 3 晚",
    highlight: "走進宮崎駿動畫世界！6～10 歲正是最有共鳴的年紀：吉卜力大倉庫兒童街與貓巴士、魔女之谷霍爾移動城堡與旋轉木馬。",
    note: "🎫 2027 年 1 月門票已於 11/10 開賣！小學生買兒童票（半價）超划算，記得留意「大倉庫」指定入場時間。",
    stops: [
      {
        time: "08:30",
        name: "名古屋站 ➔ 愛・地球博記念公園（吉卜力公園）",
        desc: "① 名鐵巴士中心搭直達巴士免換車；或 ② 搭地鐵東山線至「藤が丘」轉乘日本少見的磁浮列車 Linimo！",
        mapQuery: "愛・地球博記念公園駅"
      },
      {
        time: "全日",
        name: "🌱 吉卜力公園暢遊",
        desc: "吉卜力大倉庫全室內溫暖舒適；魔女之谷「琪琪麵包店」現烤麵包記得排隊買來當點心",
        mapQuery: "ジブリパーク"
      },
      {
        time: "晚上",
        name: "返回名古屋市區晚餐（備長炭烤鰻魚飯三吃）",
        desc: "推薦名古屋站或榮商圈享用香脆鰻魚飯三吃（ひつまぶし）",
        mapQuery: "名古屋駅"
      }
    ]
  },
  {
    day: 7,
    date: "1/22 (五)",
    city: "名古屋",
    title: "花車本店果醬吐司 ➔ 名古屋海洋博物館（＆破冰船）➔ 榮商圈逛街",
    stay: "🏨 名古屋第 4 晚",
    highlight: "早上吃名古屋名店「KAKO 花車本店」四色果醬鮮奶油紅豆吐司，白天去名古屋港「名古屋海洋博物館」體驗開大船＆登破冰船探險，傍晚榮商圈大採購！",
    note: "KAKO 花車本店座位較溫馨，9 人建議開店 07:00 去或分兩桌（走路 3 分鐘另有座位較多的 KAKO 柳橋店）；名古屋港推薦買 4 設施共通券（大人 ¥710／中小學生 ¥400）。",
    stops: [
      {
        time: "早餐",
        name: "🍞 コーヒーハウス かこ 花車本店（Coffee House KAKO）",
        desc: "從名古屋站步行約 9 分鐘（國際中心站走 4 分鐘）！招牌四色自家製水果果醬＋紅豆鮮奶油厚片吐司",
        mapQuery: "コーヒーハウス かこ 花車本店"
      },
      {
        time: "上午 / 下午",
        name: "⚓ 名古屋海洋博物館 ＆ 南極觀測船富士號（名古屋港）",
        desc: "地鐵「名古屋港站」3號口出站即達！6～10 歲小孩超愛大型操船模擬器、港口貨櫃模型與登上真實南極破冰船探險（隔壁就是水族館）",
        mapQuery: "名古屋海洋博物館"
      },
      {
        time: "傍晚 / 晚上",
        name: "🛍️ 市區逛街（榮商圈 Sakae：松坂屋・PARCO・唐吉訶德）",
        desc: "從名古屋港搭地鐵名港線一班車免換車直達「榮站」，採買藥妝與小朋友禮物",
        mapQuery: "栄駅 名古屋"
      }
    ]
  },
  {
    day: 8,
    date: "1/23 (六)",
    city: "名古屋",
    title: "科學博物館（名古屋市科學館：世界最大星象儀）➔ 大須觀音商店街",
    stay: "🏨 名古屋第 5 晚",
    highlight: "小學生免門票的科學天堂！白天在「名古屋市科學館（科學博物館）」暢玩 7 層樓互動實驗、9 公尺人工龍捲風與世界最大星象儀，下午散步去大須觀音商店街尋寶吃美食！",
    note: "科學博物館（名古屋市科學館）小學生以下展示室＋星象儀完全免費！建議 09:30 開館先抽星象儀與極寒實驗室場次；今晚早點休息迎接明天 1/24 合掌村點燈！",
    stops: [
      {
        time: "上午 / 中午",
        name: "🔬 名古屋市科學館（科學博物館｜伏見站步行 5 分鐘）",
        desc: "小學生以下展示室與 35m 巨蛋星象儀「免費」！（大人僅 ¥400–¥800），必玩 9 公尺龍捲風、高壓放電秀與 -30°C 極寒體驗室",
        mapQuery: "名古屋市科学館"
      },
      {
        time: "下午",
        name: "🏮 大須觀音 ＆ 大須拱廊商店街（水曜日的愛麗絲・唐揚炸雞・扭蛋）",
        desc: "從科學館散步 8 分鐘（或伏見站搭鶴舞線 1 站）即達！全拱廊遮雨防風，小朋友超愛鑽進『水曜日的愛麗絲』小門與逛玩具扭蛋街",
        mapQuery: "大須観音商店街"
      },
      {
        time: "晚上",
        name: "🍽️ 名古屋市區晚餐 ＆ 超商採買明日合掌村保暖補給",
        desc: "準備足底暖暖包、防滑手套與車上點心，早點回飯店泡澡睡飽",
        mapQuery: "名古屋駅"
      }
    ]
  },
  {
    day: 9,
    date: "1/24 (日)",
    city: "白川鄉・高山",
    title: "【2027 全年僅 4 場】白川鄉合掌村冬季點燈（17:30–19:30）＆ 飛驒高山",
    stay: "🏨 名古屋第 6 晚（約 22:00 返抵名古屋站，住太閤通口走 3–7 分秒回房！）",
    highlight: "整趟旅程最夢幻重頭戲！2027 年第 41 屆白川鄉合掌村冬季點燈全年僅辦 4 場，1/24 (日) 正是第 3 場！白天漫步飛驒高山老街吃飛驒牛，入夜見證童話雪國薑餅屋在 17:30 點亮溫暖燈火！",
    note: "⚠️ 【極重要・100% 完全預約制】1/24 點燈日嚴格交通管制，無預約車輛與散客無法入場！你們 4大5小剛好 9 人，最推薦直接訂「KKday／Klook 名古屋出發合掌村點燈一日遊專車」或「含點燈停車證之 9 人座包車」（免搶巴士抽籤，車上可放孩子厚外套，回程一路睡回名古屋站）！",
    stops: [
      {
        time: "08:30 – 09:00",
        name: "🚌 JR 名古屋站【太閤通口】集合出發（點燈一日遊專車／9人包車）",
        desc: "住太閤通口 ①～⑥ 下樓平路走 3–5 分鐘即上車（若訂飯店接送 9 人包車更可直接從飯店門口上車！）",
        mapQuery: "名古屋駅 太閤通口"
      },
      {
        time: "中午",
        name: "🥩 飛驒高山・上三之町古街（飛驒牛握壽司・飛驒牛包・烤五平餅）",
        desc: "散步江戶木造老街，品嚐入口即化的 A5 飛驒牛串燒與熱騰騰味噌湯暖身",
        mapQuery: "飛騨高山 古い町並"
      },
      {
        time: "下午 – 19:30",
        name: "🏮 白川鄉荻町合掌村・冬季限定點燈（17:30–19:30 夢幻點燈！）",
        desc: "白天先拍銀白合掌造屋群與和田家，17:30 準時亮燈宛如童話薑餅屋！（入夜約 -3°C～-8°C，務必穿防水防滑靴＋貼暖暖包）",
        mapQuery: "白川郷 荻町合掌造り集落"
      },
      {
        time: "22:00 – 22:30",
        name: "🏨 返抵 JR 名古屋站太閤通口 ➔ 順路超商買熱湯宵夜秒回房",
        desc: "5 個小朋友在暖氣專車上熟睡回市區，住太閤通口／太閤通站下車走幾分鐘直接進房躺平免轉地鐵！",
        mapQuery: "JR名古屋駅太閤通口"
      }
    ]
  },
  {
    day: 10,
    date: "1/25 (一)",
    city: "名古屋 ➔ 台灣",
    title: "睡飽收行李・名古屋站伴手禮採買 ➔ 名鐵 μ-SKY 直達中部機場返台",
    stay: "🏠 溫暖的家（若您們機票為其他回程日期，隨時可微調天數！）",
    highlight: "昨晚看合掌村點燈比較晚回來，今天早上讓 5 位小朋友睡飽自然醒！在名古屋站買齊蝦仙貝與小倉吐司餅乾，再搭全車對號座「名鐵 μ-SKY 特急」28 分鐘直達中部國際機場！",
    note: "中部國際機場第 1 航廈 4F 藍天城與「FLIGHT OF DREAMS 波音 787 實機主題館（免費入場）」超好逛，建議提早 3 小時到機場放電吃美食！",
    stops: [
      {
        time: "上午",
        name: "🛍️ 自然醒退房 ➔ JR 名古屋站高島屋／名鐵百貨伴手禮大採購",
        desc: "一次買齊坂角總本舖蝦餅、小倉紅豆吐司夾心餅乾、青蛙饅頭與手羽先伴手禮",
        mapQuery: "ジェイアール名古屋タカシマヤ"
      },
      {
        time: "中午 / 下午",
        name: "✈️ 名鐵名古屋站 ➔ 中部國際機場 (NGO) ＆ 787 飛機館 ➔ 平安返台",
        desc: "搭乘全車對號座「名鐵 μ-SKY 特急」最快 28 分鐘直達航廈，帶著滿滿回憶平安返台",
        mapQuery: "中部国際空港 セントレア"
      }
    ]
  }
];

// ==================== 名古屋 19 間符合條件實惠住宿 ＋ 大阪 1 間已訂妥（共 20 間） ====================
const HOTELS_DATA = [
  // -------------------- ZONE A: 名古屋站・太閤通口／太閤通站／龜島站（共 10 間） --------------------
  {
    id: "comfort",
    recOrder: 1,
    city: "nagoya",
    zone: "taiko",
    category: "hotel",
    minPriceYen: 22000,
    primaryWalkMin: 5,
    rankBadge: "🥇 第 1 推｜含 9 人免費早餐＋新幹線口平路 5 分鐘",
    name: "① Comfort Hotel 名古屋新幹線口",
    jpName: "コンフォートホテル名古屋新幹線口",
    priceRange: "約 ¥22,000–¥30,000 / 晚（約台幣 4,700–6,400 元包 9 人含早！）",
    primaryStation: "🥇 最近優先：JR 名古屋站【太閤通口（西口）】步行 5 分鐘（380m）",
    secondaryStation: "🥈 次近地鐵：東山線【龜島站 3號口】西北走 9 分 ・ 櫻通線【太閤通站 2號口】西南走 10 分",
    stationInfo: "🥇JR名古屋站太閤通口走5分 ｜ 🥈龜島站走9分・太閤通站走10分",
    roomPlan: "照「4大＋2小算佔床＝6人計費」：訂 3 間雙床房（共 6 張 123cm 床，可併成大床）＋ 3 位小學生免費同床！享 3 間獨立衛浴",
    kidRule: "小學 6 年級（12歲）以下同床免費（1床1名），且同床小學生也免費吃自助早餐！",
    konbiniRoute: "出太閤通口順路先經「Lawson 名駅太閤通口店」，飯店斜對面步行 1 分鐘（80m）就是 24H「7-Eleven 名古屋則武1丁目店」與「FamilyMart」！",
    walkSteps: {
      from: "JR名古屋站 太閤通口",
      via: "🏪 7-11 ＆ Lawson (1分)",
      to: "🏨 Comfort 新幹線口 (共5分)"
    },
    embedQuery: "コンフォートホテル名古屋新幹線口",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅太閤通口&destination=コンフォートホテル名古屋新幹線口&waypoints=セブンイレブン名古屋則武1丁目店&travelmode=walking",
    bestAppTip: "首推「飯店日本官網（免費會員現折）」或「12/4 樂天旅遊 Super SALE」，比國際網含早更便宜！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Comfort+Hotel+Nagoya+Shinkansenguchi&hl=zh-TW",
      official: "https://www.choice-hotels.jp/hotel/nagoyashinkansenguchi/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/176905/176905.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Comfort%20Hotel%20Nagoya%20Shinkansenguchi",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Comfort%20Hotel%20Nagoya%20Shinkansenguchi"
    }
  },
  {
    id: "chisun",
    recOrder: 2,
    city: "nagoya",
    zone: "taiko",
    category: "hotel",
    minPriceYen: 16000,
    primaryWalkMin: 4,
    rankBadge: "💸 極致平價王｜太閤通口 4 分＋兒童上下舖房型",
    name: "② Chisun Inn 名古屋（チサンイン名古屋）",
    jpName: "チサンイン名古屋",
    priceRange: "約 ¥16,000–¥25,000 / 晚（約台幣 3,400–5,300 元 / 3間超殺價！）",
    primaryStation: "🥇 最近優先：JR 名古屋站【太閤通口】步行 4 分鐘（320m，醒目橘色圓柱建築）",
    secondaryStation: "🥈 次近地鐵：東山線【龜島站 3號口】西北走 9 分 ・ 櫻通線【太閤通站 2號口】西南走 10 分",
    stationInfo: "🥇JR名古屋站太閤通口走4分 ｜ 🥈龜島站走9分・太閤通站走10分",
    roomPlan: "招牌「雙人床＋兒童上下舖（Standard Double + Bunk Bed）」孩子超愛！訂 3 間房輕鬆住滿 4大5小，總價常不到台幣 4 千多元！",
    kidRule: "小學生（12歲以下）不佔床免費同住！名古屋站旁預算最低、CP 值爆表的老牌連鎖",
    konbiniRoute: "出太閤通口往北走 3 分鐘，飯店斜對面步行 1 分鐘（70m）就是 24H「7-Eleven 名古屋則武1丁目店」與「Lawson」！",
    walkSteps: {
      from: "JR名古屋站 太閤通口",
      via: "🏪 斜對面 7-11 則武店 (1分)",
      to: "🏨 Chisun Inn 名古屋 (共4分)"
    },
    embedQuery: "チサンイン名古屋",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅太閤通口&destination=チサンイン名古屋&waypoints=セブンイレブン名古屋則武1丁目店&travelmode=walking",
    bestAppTip: "用「Google Maps 飯店比價」點進 Agoda / Trip.com 或「樂天旅遊」常出現每間 ¥5,500 起的超狂早鳥價！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Chisun+Inn+Nagoya&hl=zh-TW",
      official: "https://www.solarehotels.com/hotel/aichi/chisuninn-nagoya/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/14669/14669.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Chisun%20Inn%20Nagoya",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Chisun%20Inn%20Nagoya"
    }
  },
  {
    id: "toyoko-shinkansen",
    recOrder: 3,
    city: "nagoya",
    zone: "taiko",
    category: "hotel",
    minPriceYen: 19000,
    primaryWalkMin: 4,
    rankBadge: "🍙 國民省錢神店｜JR太閤通口 4 分・太閤通站 6 分＋免費早餐",
    name: "③ 東橫INN 名古屋站新幹線口",
    jpName: "東横INN名古屋駅新幹線口",
    priceRange: "約 ¥19,000–¥26,000 / 晚（約台幣 4,000–5,500 元包 9 人含早！）",
    primaryStation: "🥇 最近優先：JR 名古屋站【太閤通口】步行 4 分鐘（300m）",
    secondaryStation: "🥈 次近地鐵：櫻通線【太閤通站 2號口】沿大馬路西走 6 分鐘 ・ 東山線【龜島站】北走 10 分",
    stationInfo: "🥇JR名古屋站太閤通口走4分 ｜ 🥈地鐵太閤通站走6分",
    roomPlan: "訂 3 間雙床房（共 6 張床＝4大+2小佔床計費，另 3 位小學生免費同床），9 人全部享免費日式飯糰味噌湯早餐！",
    kidRule: "小學生（12歲以下）與大人同床免費（1床1名），且兒童早餐也完全免費！",
    konbiniRoute: "從太閤通口走回飯店順路 1 分鐘即經過「7-Eleven 名古屋椿町店」與「MiniStop」冰淇淋超商！",
    walkSteps: {
      from: "JR名古屋站 太閤通口",
      via: "🏪 7-11 椿町店 (順路1分)",
      to: "🏨 東橫INN 新幹線口 (共4分)"
    },
    embedQuery: "東横INN名古屋駅新幹線口",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅太閤通口&destination=東横INN名古屋駅新幹線口&travelmode=walking",
    bestAppTip: "「東橫INN 官網」加入會員再享 5% 折扣且價格固定不亂漲，熱門日期建議提早卡位 3 間雙床房！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Toyoko+Inn+Nagoya+Station+Shinkansen+Side&hl=zh-TW",
      official: "https://www.toyoko-inn.com/search/detail/00246/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/147551/147551.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Toyoko%20Inn%20Nagoya%20Station%20Shinkansen",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Toyoko%20Inn%20Nagoya%20Shinkansen"
    }
  },
  {
    id: "sotetsu-shinkansen",
    recOrder: 4,
    city: "nagoya",
    zone: "taiko",
    category: "hotel",
    minPriceYen: 21000,
    primaryWalkMin: 4,
    rankBadge: "🚪 有連通房互通！｜JR太閤通口 4 分・太閤通站 6 分",
    name: "④ 相鐵 Fresa Inn 名古屋站新幹線口",
    jpName: "相鉄フレッサイン 名古屋駅新幹線口",
    priceRange: "約 ¥21,000–¥31,000 / 晚（約台幣 4,500–6,600 元 / 2–3間合計）",
    primaryStation: "🥇 最近優先：JR 名古屋站【太閤通口】步行 4 分鐘（300m）",
    secondaryStation: "🥈 次近地鐵：櫻通線【太閤通站 2號口】西走 6 分鐘 ・ 近鐵【米野站】南走 8 分鐘",
    stationInfo: "🥇JR名古屋站太閤通口走4分 ｜ 🥈地鐵太閤通站走6分",
    roomPlan: "獨家亮點：設有「連通房（Connecting Room，兩間房室內開門互通＋雙衛浴）」！兩家人小朋友串門子超方便又保有各自衛浴",
    kidRule: "小學生（12歲以下）同床免費（1床1名），全館搭載良水工房淨水系統與 Serta 名床",
    konbiniRoute: "飯店隔壁步行 1 分鐘就是「7-Eleven（大和魯內1F）」與正對面「Lawson 椿町店」，機能滿分！",
    walkSteps: {
      from: "JR名古屋站 太閤通口",
      via: "🏪 隔壁 7-11 ＆ Lawson (1分)",
      to: "🏨 相鐵 Fresa 新幹線口 (共4分)"
    },
    embedQuery: "相鉄フレッサイン 名古屋駅新幹線口",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅太閤通口&destination=相鉄フレッサイン名古屋駅新幹線口&travelmode=walking",
    bestAppTip: "想訂「連通房」建議先看「相鐵官網」或「樂天旅遊／Jalan」連通房確約方案，一般雙床用 Google 比價最甜！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Sotetsu+Fresa+Inn+Nagoya+Shinkansenguchi&hl=zh-TW",
      official: "https://sotetsu-hotels.com/fresa-inn/nagoya-shinkansenguchi/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/177069/177069.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Sotetsu%20Fresa%20Inn%20Nagoya-Shinkansenguchi",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Sotetsu%20Fresa%20Inn%20Nagoya%20Shinkansenguchi"
    }
  },
  {
    id: "daiwa-shinkansen",
    recOrder: 5,
    city: "nagoya",
    zone: "taiko",
    category: "hotel",
    minPriceYen: 24000,
    primaryWalkMin: 3,
    rankBadge: "⚡ 離新幹線口最近僅 3 分鐘｜拖大行李＋5小孩最輕鬆",
    name: "⑤ Daiwa Roynet Hotel 名古屋新幹線口",
    jpName: "ダイワロイネットホテル名古屋新幹線口",
    priceRange: "約 ¥24,000–¥35,000 / 晚（約台幣 5,100–7,400 元 / 2間合計）",
    primaryStation: "🥇 最近優先：JR 名古屋站【太閤通口】步行僅 3 分鐘（220m，Bic Camera 旁！）",
    secondaryStation: "🥈 次近地鐵：東山線【龜島站 3號口】西北走 9 分 ・ 櫻通線【太閤通站 2號口】西南走 9 分",
    stationInfo: "🥇JR名古屋站太閤通口走3分 ｜ 🥈龜島站走9分・太閤通站走9分",
    roomPlan: "訂 2 間（雙床房＋加床三人房，共 5 張床＝僅 1 小算佔床，4 小免費同床）或 3 間雙床房，價格比太閤通口館更親民！",
    kidRule: "小學生（12歲未滿）每張床可免費同睡 1 名！Day 5 去牧歌之里巴士集合下樓 2 分鐘就到",
    konbiniRoute: "走出太閤通口 1 分鐘順路即經過「Lawson 名駅太閤通口店」與「7-Eleven」，買早餐零食零繞路！",
    walkSteps: {
      from: "JR名古屋站 太閤通口",
      via: "🏪 Lawson ＆ 7-11 (順路1分)",
      to: "🏨 大和魯內新幹線口 (共3分)"
    },
    embedQuery: "ダイワロイネットホテル名古屋新幹線口",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅太閤通口&destination=ダイワロイネットホテル名古屋新幹線口&travelmode=walking",
    bestAppTip: "用「Travelko トラベルコ」搜日本樂天／Jalan 常比國際網便宜 10%–15%！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Daiwa+Roynet+Hotel+Nagoya+Shinkansenguchi&hl=zh-TW",
      official: "https://www.daiwaroynet.jp/nagoya-shinkansenguchi/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/106198/106198.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Daiwa%20Roynet%20Hotel%20Nagoya-Shinkansenguchi",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Daiwa%20Roynet%20Nagoya%20Shinkansenguchi"
    }
  },
  {
    id: "daiwa-taiko",
    recOrder: 6,
    city: "nagoya",
    zone: "taiko",
    category: "hotel",
    minPriceYen: 26000,
    primaryWalkMin: 4,
    rankBadge: "🛁 1樓直通 7-11＋全室日式乾濕分離浴缸｜太閤通口 4 分",
    name: "⑥ Daiwa Roynet Hotel 名古屋太閤通口",
    jpName: "ダイワロイネットホテル名古屋太閤通口",
    priceRange: "約 ¥26,000–¥38,000 / 晚（約台幣 5,500–8,000 元 / 2間合計）",
    primaryStation: "🥇 最近優先：JR 名古屋站【太閤通口】步行 4 分鐘（280m）",
    secondaryStation: "🥈 次近地鐵：櫻通線【太閤通站 2號口】沿大馬路西走 7 分鐘 ・ 近鐵【米野站】南走 9 分",
    stationInfo: "🥇JR名古屋站太閤通口走4分 ｜ 🥈地鐵太閤通站走7分",
    roomPlan: "訂 2 間：1 間標準雙床房（2床＝2大+2小免費）＋ 1 間 Deluxe Twin 三人房（3床＝2大+1小計費+2小免費），僅需 1 小算佔床！",
    kidRule: "小學生（12歲未滿）每張床可免費同睡 1 名！全室 21㎡ 以上、浴室有獨立洗身體區幫小孩洗澡超方便",
    konbiniRoute: "飯店「正 1 樓直接併設 7-Eleven」（室內通道免吹冷風），過馬路對面還有「Lawson 椿町店」與「FamilyMart」！",
    walkSteps: {
      from: "JR名古屋站 太閤通口",
      via: "🏪 飯店 1F 室內直通 7-11",
      to: "🏨 大和魯內太閤通口 (共4分)"
    },
    embedQuery: "ダイワロイネットホテル名古屋太閤通口",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅太閤通口&destination=ダイワロイネットホテル名古屋太閤通口&travelmode=walking",
    bestAppTip: "推薦用「Travelko トラベルコ」與「12/4 樂天旅遊 Super SALE」領優惠券訂連泊方案！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Daiwa+Roynet+Hotel+Nagoya+Taiko+dori+Side&hl=zh-TW",
      official: "https://www.daiwaroynet.jp/nagoya-taikodoriguchi/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/153417/153417.html",
      agoda: "https://www.agoda.com/zh-tw/daiwa-roynet-hotel-nagoya-taiko-dori-side/hotel/nagoya-jp.html",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Daiwa%20Roynet%20Hotel%20Nagoya%20Taiko"
    }
  },
  {
    id: "richmond-shinkansen",
    recOrder: 7,
    city: "nagoya",
    zone: "taiko",
    category: "hotel",
    minPriceYen: 24000,
    primaryWalkMin: 5,
    rankBadge: "⭐ 4.5高分親子口碑｜龜島站 5 分・JR太閤通口直走 7 分",
    name: "⑦ Richmond Hotel 名古屋新幹線口",
    jpName: "リッチモンドホテル名古屋新幹線口",
    priceRange: "約 ¥24,000–¥34,000 / 晚（約台幣 5,100–7,200 元 / 2–3間合計）",
    primaryStation: "🥇 最近優先：地鐵東山線【龜島站 3號出口】步行 5 分鐘（380m，1站直達名古屋站/榮站）",
    secondaryStation: "🥈 次近大站：JR 名古屋站【太閤通口】沿新幹線直走 7 分鐘 ・ 櫻通線【太閤通站】走 12 分",
    stationInfo: "🥇地鐵龜島站3號口走5分 ｜ 🥈JR名古屋站太閤通口走7分",
    roomPlan: "訂 3 間雙床房（6床＝4大+2小佔床＋3小免費同床）或 2 間雙床＋1 間單人，全室「浴廁完全三分離」高質感新穎房型！",
    kidRule: "小學生以下同床免費（雙床房最多免費帶 2 名小學生），贈送兒童專屬盥洗包與繪本借閱",
    konbiniRoute: "從 JR 太閤通口沿新幹線往北走回飯店，順路經過「7-Eleven 名古屋則武1丁目店」與「Daily Yamazaki」現烤麵包超商！",
    walkSteps: {
      from: "龜島站(5分) / JR太閤通口(7分)",
      via: "🏪 7-11 ＆ Daily超商 (順路)",
      to: "🏨 Richmond 新幹線口"
    },
    embedQuery: "リッチモンドホテル名古屋新幹線口",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅太閤通口&destination=リッチモンドホテル名古屋新幹線口&travelmode=walking",
    bestAppTip: "日本「Jalan / 樂天旅遊」評價高達 4.5 分，搭 12/4 樂天大促領券入手超划算！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Richmond+Hotel+Nagoya+Shinkansenguchi&hl=zh-TW",
      official: "https://richmondhotel.jp/nagoya-shinkansenguchi/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/167365/167365.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Richmond%20Hotel%20Nagoya%20Shinkansenguchi",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Richmond%20Hotel%20Nagoya%20Shinkansenguchi"
    }
  },

  // -------------------- ZONE B: 名古屋站・櫻通口／國際中心站／名駅南（共 5 間） --------------------
  {
    id: "vessel-campana",
    recOrder: 8,
    city: "nagoya",
    zone: "sakura",
    category: "hotel",
    minPriceYen: 24000,
    primaryWalkMin: 4,
    rankBadge: "🥈 舒適 CP 值王｜2 間房搞定＋桑拿大浴場＋脫鞋木地板",
    name: "⑧ Vessel Hotel Campana 名古屋",
    jpName: "ベッセルホテルカンパーナ名古屋",
    priceRange: "約 ¥24,000–¥35,000 / 晚（約台幣 5,100–7,400 元 / 2間合計）",
    primaryStation: "🥇 最近優先：地鐵東山線・櫻通線【名古屋站 1號出口】步行 4 分鐘（JR櫻通口走 9 分）",
    secondaryStation: "🥈 次近地鐵：東山線【龜島站 4號口】西走 8 分鐘 ・ 櫻通線【國際中心站】東南走 10 分鐘",
    stationInfo: "🥇地鐵名古屋站1號口走4分 ｜ 🥈龜島站走8分・國際中心站走10分",
    roomPlan: "訂 2 間即可：1 間雙床房（140cm床×2，付2人費）＋ 1 間三人房（付3人費＝僅1小算佔床），其餘 4 位 6–10 歲小孩全部免費！",
    kidRule: "18 歲以下與父母同床一律免費，且不限同床人數！房內脫鞋木地板＋大浴場泡湯超解乏",
    konbiniRoute: "從地鐵 1 號出口往北走回飯店的正順路上，步行 1–2 分鐘即經過「7-Eleven 名古屋名駅2丁目店」與「Lawson」！",
    walkSteps: {
      from: "地鐵名古屋站 1號出口",
      via: "🏪 7-11 ＆ Lawson 名駅2丁目",
      to: "🏨 Vessel Campana (共4分)"
    },
    embedQuery: "ベッセルホテルカンパーナ名古屋",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=名古屋駅1番出口&destination=ベッセルホテルカンパーナ名古屋&waypoints=セブンイレブン名古屋名駅2丁目店&travelmode=walking",
    bestAppTip: "強烈推薦「Vessel 日本官網免費會員」：直接選『小學生添い寝 ¥0』不會被誤算大人價，再送 1,000 點現折 ¥1,000！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Vessel+Hotel+Campana+Nagoya&hl=zh-TW",
      official: "https://www.vessel-hotel.jp/campana/nagoya/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/167499/167499.html",
      agoda: "https://www.agoda.com/zh-tw/vessel-hotel-campana-nagoya/hotel/nagoya-jp.html",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Vessel%20Hotel%20Campana%20Nagoya"
    }
  },
  {
    id: "cypress-ekimae",
    recOrder: 9,
    city: "nagoya",
    zone: "sakura",
    category: "hotel",
    minPriceYen: 21000,
    primaryWalkMin: 3,
    rankBadge: "🚉 地鐵出口 3 分・JR櫻通口 5 分｜隔壁就是超商＋有多人房",
    name: "⑨ Cypress Hotel 名古屋駅前",
    jpName: "サイプレスホテル名古屋駅前",
    priceRange: "約 ¥21,000–¥31,000 / 晚（約台幣 4,500–6,600 元 / 2–3間合計）",
    primaryStation: "🥇 最近優先：地鐵【名古屋站 1號/10號口】步行 3 分鐘（JR櫻通口步行 5 分鐘）",
    secondaryStation: "🥈 次近地鐵：東山線【龜島站 4號口】西北走 8 分 ・ 櫻通線【國際中心站】東南走 9 分",
    stationInfo: "🥇地鐵名古屋站1號口走3分(JR櫻通口5分) ｜ 🥈龜島站走8分・國際中心站走9分",
    roomPlan: "擁有寬敞雙床房與三人／四人房型！可訂 2 間三人房（共 6 床＝4大+2小佔床，3小免費同床）或 3 間雙床房",
    kidRule: "小學生（12歲以下）不佔床免費同住，正處名鐵／JR／地鐵交匯核心卻有超實惠房價",
    konbiniRoute: "飯店旁邊步行 1 分鐘內緊鄰「Lawson 名駅二丁目店」與「7-Eleven」，買宵夜牛奶下樓秒到！",
    walkSteps: {
      from: "地鐵名古屋站 1號口 (JR 5分)",
      via: "🏪 緊鄰 Lawson ＆ 7-11 (1分)",
      to: "🏨 Cypress 名古屋駅前 (共3分)"
    },
    embedQuery: "サイプレスホテル名古屋駅前",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅桜通口&destination=サイプレスホテル名古屋駅前&travelmode=walking",
    bestAppTip: "日本「樂天旅遊／Jalan」早鳥連泊方案與「Google Maps 導流 Agoda」價格非常划算！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Cypress+Hotel+Nagoya+eki+Mae&hl=zh-TW",
      official: "https://www.cypresshotels.jp/nagoya/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/8249/8249.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Cypress%20Hotel%20Nagoya-eki%20Mae",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Cypress%20Hotel%20Nagoya"
    }
  },
  {
    id: "sotetsu-sakura",
    recOrder: 10,
    city: "nagoya",
    zone: "sakura",
    category: "hotel",
    minPriceYen: 22000,
    primaryWalkMin: 4,
    rankBadge: "🍞 地下街出站 4 分＋近 KAKO 吐司｜有連通房雙家庭首選",
    name: "⑩ 相鐵 Fresa Inn 名古屋站櫻通口",
    jpName: "相鉄フレッサイン 名古屋駅桜通口",
    priceRange: "約 ¥22,000–¥32,000 / 晚（約台幣 4,700–6,800 元 / 2–3間合計）",
    primaryStation: "🥇 最近優先：地鐵【名古屋站 7號口 / Unimall U8出口】步行 4 分（JR櫻通口走 4 分）",
    secondaryStation: "🥈 次近地鐵：櫻通線【國際中心站 3號口】東走 5 分鐘（走去 Day 7 KAKO 花車本店僅 4 分鐘！）",
    stationInfo: "🥇名古屋站櫻通口/7號口走4分 ｜ 🥈地鐵國際中心站走5分",
    roomPlan: "可訂「連通房（Connecting Room，室內門互通）」或 3 間雙床房！下雨下雪全程走 Unimall 地下街到 U8 出口幾乎不淋雨",
    kidRule: "小學生（12歲以下）每床免費同睡 1 名，自助入住退房快速、大廳備品自由拿取超貼心",
    konbiniRoute: "從地下街出口走出來 1 分鐘就是「FamilyMart 名駅四丁目店」與「7-Eleven」，順路買完直接上樓！",
    walkSteps: {
      from: "名古屋站 櫻通口/U8出口",
      via: "🏪 全家 名駅四丁目店 (1分)",
      to: "🏨 相鐵 Fresa 櫻通口 (共4分)"
    },
    embedQuery: "相鉄フレッサイン 名古屋駅桜通口",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅桜通口&destination=相鉄フレッサイン名古屋駅桜通口&travelmode=walking",
    bestAppTip: "去名鐵搭機場 μ-SKY 特急或去吉卜力巴士總站走路只要 4–5 分鐘，Google 比價常有好價！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Sotetsu+Fresa+Inn+Nagoya+Sakuradoriguchi&hl=zh-TW",
      official: "https://sotetsu-hotels.com/fresa-inn/nagoya-sakuradoriguchi/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/168265/168265.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Sotetsu%20Fresa%20Inn%20Nagoya-Sakuradoriguchi",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Sotetsu%20Fresa%20Inn%20Nagoya%20Sakuradoriguchi"
    }
  },
  {
    id: "toyoko-sakura",
    recOrder: 11,
    city: "nagoya",
    zone: "sakura",
    category: "hotel",
    minPriceYen: 19500,
    primaryWalkMin: 4,
    rankBadge: "🧭 雙站正中間（名古屋站 5 分・國際中心站 4 分）＋含9人早餐",
    name: "⑪ 東橫INN 名古屋站櫻通口新館",
    jpName: "東横INN名古屋駅桜通口新館",
    priceRange: "約 ¥19,500–¥27,000 / 晚（約台幣 4,100–5,700 元包 9 人含早！）",
    primaryStation: "🥇 最近優先：地下街 Unimall 出口步行 4 分 ／ JR 名古屋站【櫻通口】步行 5 分鐘",
    secondaryStation: "🥈 次近地鐵：櫻通線【國際中心站 1號口】東走 4 分鐘（去名古屋城、榮商圈都超快！）",
    stationInfo: "🥇JR名古屋站櫻通口走5分 ｜ 🥈地鐵國際中心站1號口走4分",
    roomPlan: "2023 新穎館別！訂 3 間雙床房（共 6 床＝4大+2小佔床＋3小免費同床），含全體 9 人免費豐盛早餐！",
    kidRule: "小學生（12歲以下）同床完全免費＋早餐免費！新館設備新、插座多、花灑水壓強",
    konbiniRoute: "飯店巷口步行 1 分鐘即有「FamilyMart 名駅三丁目店」與「7-Eleven」，走地下街回飯店超溫暖！",
    walkSteps: {
      from: "JR名古屋站櫻通口 (5分)",
      via: "🏪 全家 ＆ 7-11 名駅3丁目 (1分)",
      to: "🏨 東橫INN 櫻通口新館"
    },
    embedQuery: "東横INN名古屋駅桜通口新館",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=JR名古屋駅桜通口&destination=東横INN名古屋駅桜通口新館&travelmode=walking",
    bestAppTip: "「東橫INN 官網」會員價最穩最省，若新館滿房隔壁 1 分鐘還有『櫻通口本館』可一併查詢！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Toyoko+Inn+Nagoya+Station+Sakura+dori+Side+New&hl=zh-TW",
      official: "https://www.toyoko-inn.com/search/detail/00092/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/187330/187330.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Toyoko%20Inn%20Nagoya-eki%20Sakuradori-guchi%20Shinkan",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Toyoko%20Inn%20Nagoya%20Sakura%20New"
    }
  },
  {
    id: "comfort-era",
    recOrder: 12,
    city: "nagoya",
    zone: "sakura",
    category: "hotel",
    minPriceYen: 20000,
    primaryWalkMin: 6,
    rankBadge: "✨ 2026年6月全新改裝開幕｜國際中心站 6 分・KAKO吐司 3 分",
    name: "⑫ Comfort Hotel ERA 名古屋名駅南",
    jpName: "コンフォートホテルERA名古屋名駅南",
    priceRange: "約 ¥20,000–¥29,000 / 晚（約台幣 4,200–6,200 元 / 3間雙床合計）",
    primaryStation: "🥇 最近地鐵：櫻通線【國際中心站 3號出口】步行 6 分鐘（走到 KAKO 花車本店僅 3 分鐘！）",
    secondaryStation: "🥈 次近大站：近鐵/名鐵【名古屋站】步行 8 分（JR廣小路口走 9 分）・東山線【伏見站】走 11 分",
    stationInfo: "🥇地鐵國際中心站3號口走6分 ｜ 🥈名鐵/近鐵名古屋站走8分(JR走9分)",
    roomPlan: "2026 年全新升級品牌 ERA！訂 3 間雙床房（4大+2小計費，3位小學生免費同床），大廳 Library Cafe 享免費迎賓甜點與飲品吧！",
    kidRule: "小學 6 年級（12歲）以下同床免費！去名鐵搭機場特急 μ-SKY 直走 8 分鐘就到",
    konbiniRoute: "飯店正對面過馬路 1 分鐘就有「Lawson」與「FamilyMart」，附近還有柳橋中央市場可逛！",
    walkSteps: {
      from: "國際中心站(6分) / 名古屋站(8分)",
      via: "🏪 正對面 Lawson ＆ 全家 (1分)",
      to: "🏨 Comfort ERA 名駅南"
    },
    embedQuery: "コンフォートホテルERA名古屋名駅南",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=国際センター駅&destination=コンフォートホテルERA名古屋名駅南&travelmode=walking",
    bestAppTip: "2026 新改裝開幕常有促銷價，建議先比「Choice 飯店日本官網」與「樂天旅遊」！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Comfort+Hotel+ERA+Nagoya+Meieki+Minami&hl=zh-TW",
      official: "https://www.choice-hotels.jp/era/nagoyameiekiminami/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/181242/181242.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Comfort%20Hotel%20ERA%20Nagoya%20Meieki%20Minami",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Comfort%20Hotel%20ERA%20Nagoya"
    }
  },

  // -------------------- ZONE C: 伏見（科學館）・榮商圈・久屋大通（共 4 間） --------------------
  {
    id: "vessel-sakae",
    recOrder: 13,
    city: "nagoya",
    zone: "sakae",
    category: "hotel",
    minPriceYen: 21000,
    primaryWalkMin: 2,
    rankBadge: "🏬 榮商圈第 1 推｜榮站 2 分・久屋大通站 3 分＋正1樓就是 7-11",
    name: "⑬ Vessel Inn 榮站前（名古屋榮）",
    jpName: "ベッセルイン栄駅前",
    priceRange: "約 ¥21,000–¥32,000 / 晚（約台幣 4,500–6,800 元 / 2間合計）",
    primaryStation: "🥇 最近優先：地鐵東山線・名城線【榮站 1號出口】步行 2 分鐘（140m）",
    secondaryStation: "🥈 次近地鐵：櫻通線・名城線【久屋大通站 4號口】北走 3 分鐘（搭櫻通線 5 分直達名古屋站/太閤通站！）",
    stationInfo: "🥇地鐵榮站1號口走2分 ｜ 🥈櫻通線久屋大通站4號口走3分",
    roomPlan: "訂 2 間房（雙床房＋三人房，共付 5 人費或 2 間三人房付 6 人費），6–10 歲小孩同床全部免費！",
    kidRule: "18 歲以下同床不限人數免費！下樓就能逛唐吉訶德、綠洲21與松坂屋寶可夢中心",
    konbiniRoute: "飯店建築「正 1 樓就是 7-Eleven 名古屋錦3丁目店（0分鐘直達）」！半夜買零食牛奶完全不用過馬路吹風！",
    walkSteps: {
      from: "地鐵榮站 1號出口",
      via: "🏪 飯店正 1F 就是 7-11 (0分)",
      to: "🏨 Vessel Inn 榮站前 (共2分)"
    },
    embedQuery: "ベッセルイン栄駅前",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=栄駅1番出口&destination=ベッセルイン栄駅前&travelmode=walking",
    bestAppTip: "「Vessel 官網會員」或「Google Maps 導流 Agoda / Trip.com」最便宜（記得只輸入佔床人數比價）！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Vessel+Inn+Sakae+Ekimae&hl=zh-TW",
      official: "https://www.vessel-hotel.jp/inn/sakae/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/167500/167500.html",
      agoda: "https://www.agoda.com/zh-tw/vessel-inn-sakae-ekimae/hotel/nagoya-jp.html",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Vessel%20Inn%20Sakae"
    }
  },
  {
    id: "comfort-sakae",
    recOrder: 14,
    city: "nagoya",
    zone: "sakae",
    category: "hotel",
    minPriceYen: 19000,
    primaryWalkMin: 1,
    rankBadge: "⚡ 出站 60 秒秒到！｜榮站 1 分・久屋大通站 4 分＋1樓就是全家",
    name: "⑭ Comfort Inn 名古屋榮站前",
    jpName: "コンフォートイン名古屋栄駅前",
    priceRange: "約 ¥19,000–¥28,000 / 晚（約台幣 4,000–5,900 元 / 3間雙床合計）",
    primaryStation: "🥇 最近優先：地鐵東山線・名城線【榮站 2號出口】步行僅 1 分鐘（80m，出站即達！）",
    secondaryStation: "🥈 次近地鐵：櫻通線・名城線【久屋大通站 3號口】北走 4 分鐘（直通名古屋城站＆名古屋站）",
    stationInfo: "🥇地鐵榮站2號口走1分 ｜ 🥈櫻通線久屋大通站3號口走4分",
    roomPlan: "訂 3 間雙床房（4大+2小佔床計費，另 3 位小學生免費同床），1 月底寒流帶 5 個小孩出地鐵 1 分鐘進飯店超幸福！",
    kidRule: "小學 6 年級（12歲）以下同床免費！全館免費迎賓咖啡茶飲與衣物蒸氣機",
    konbiniRoute: "飯店「正 1 樓直接併設 FamilyMart 全家便利商店（0分鐘）」，部分訂房方案還送樓下全家購物券！",
    walkSteps: {
      from: "地鐵榮站 2號出口",
      via: "🏪 飯店正 1F 就是全家 (0分)",
      to: "🏨 Comfort Inn 榮站前 (1分)"
    },
    embedQuery: "コンフォートイン名古屋栄駅前",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=栄駅2番出口&destination=コンフォートイン名古屋栄駅前&travelmode=walking",
    bestAppTip: "在「Choice 官網」或「Yahoo! / 一休 / 樂天」素泊方案超便宜，樓下就是全家買早餐超彈性！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Comfort+Inn+Nagoya+Sakae+Ekimae&hl=zh-TW",
      official: "https://www.choice-hotels.jp/inn/nagoyasakae/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/188251/188251.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Comfort%20Inn%20Nagoya%20Sakae%20Ekimae",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Comfort%20Inn%20Nagoya%20Sakae"
    }
  },
  {
    id: "comfort-fushimi",
    recOrder: 15,
    city: "nagoya",
    zone: "sakae",
    category: "hotel",
    minPriceYen: 20000,
    primaryWalkMin: 4,
    rankBadge: "🔬 科學館散步 6 分鐘｜伏見站 4 分・榮站 7 分＋含9人免費早餐",
    name: "⑮ Comfort Hotel 名古屋伏見",
    jpName: "コンフォートホテル名古屋伏見",
    priceRange: "約 ¥20,000–¥29,000 / 晚（約台幣 4,200–6,200 元包 9 人含早！）",
    primaryStation: "🥇 最近優先：地鐵東山線・鶴舞線【伏見站 3號出口】步行 4 分鐘（名古屋站搭東山線僅 1 站！）",
    secondaryStation: "🥈 次近地鐵：東山線【榮站 8號口】東走 7 分鐘 ・ 櫻通線【丸之內站】北走 6 分鐘",
    stationInfo: "🥇地鐵伏見站3號口走4分 ｜ 🥈榮站走7分・丸之內站走6分",
    roomPlan: "訂 3 間雙床房（共 6 床＝4大+2小佔床＋3小免費同床），全體 9 人免費吃彩り自助早餐，Day 8 走路 6 分鐘就到名古屋市科學館！",
    kidRule: "小學 6 年級（12歲）以下同床免費＋免費早餐！位置剛好夾在名古屋站與榮商圈正中間",
    konbiniRoute: "出伏見站 3 號出口走回飯店順路 1 分鐘即經過「7-Eleven 名古屋錦2丁目店」與「FamilyMart」！",
    walkSteps: {
      from: "地鐵伏見站 3號出口",
      via: "🏪 7-11 ＆ 全家 錦2丁目 (1分)",
      to: "🏨 Comfort 名古屋伏見 (共4分)"
    },
    embedQuery: "コンフォートホテル名古屋伏見",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=伏見駅3番出口&destination=コンフォートホテル名古屋伏見&travelmode=walking",
    bestAppTip: "比名古屋站分館房價再省約 10%，用「Choice 官網」或「12/4 樂天 Super SALE」最划算！",
    links: {
      google: "https://www.google.com/travel/hotels?q=Comfort+Hotel+Nagoya+Fushimi&hl=zh-TW",
      official: "https://www.choice-hotels.jp/hotel/nagoyafushimi/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/164855/164855.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=Comfort%20Hotel%20Nagoya%20Fushimi",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=Comfort%20Hotel%20Nagoya%20Fushimi"
    }
  },
  {
    id: "delstyle-nayabashi",
    recOrder: 16,
    city: "nagoya",
    zone: "sakae",
    category: "hotel",
    minPriceYen: 23000,
    primaryWalkMin: 7,
    rankBadge: "♨️ 大浴場＋連通房＋全室Airweave床墊｜伏見站 7 分・國際中心站 8 分",
    name: "⑯ DEL style 名古屋納屋橋 by Daiwa Roynet",
    jpName: "DEL style 名古屋納屋橋 by Daiwa Roynet Hotel",
    priceRange: "約 ¥23,000–¥35,000 / 晚（約台幣 4,900–7,400 元 / 2–3間合計）",
    primaryStation: "🥇 最近優先：地鐵東山線・鶴舞線【伏見站 6號/8號口】步行 7 分鐘（近科學館＆堀川運河）",
    secondaryStation: "🥈 次近地鐵：櫻通線【國際中心站 3號口】西北走 8 分鐘（走去 KAKO 花車本店約 6 分鐘！）",
    stationInfo: "🥇地鐵伏見站6號口走7分 ｜ 🥈地鐵國際中心站3號口走8分",
    roomPlan: "大和魯內旗下時尚親子飯店！有「確約連通房」與家庭三人房，全室乾濕分離衛浴＋女性/男性大浴場，質感超高房價卻很甜！",
    kidRule: "小學生（12歲未滿）每張床可免費同睡 1 名！對面還有 MEGA 唐吉訶德 UNY 納屋橋店（超市＋藥妝）",
    konbiniRoute: "飯店隔壁步行 1 分鐘就是「Lawson 納屋橋店」與「7-Eleven」，過馬路還有大型生鮮超市買大草莓超方便！",
    walkSteps: {
      from: "伏見站 6號/8號出口",
      via: "🏪 隔壁 Lawson ＆ 唐吉訶德超市",
      to: "🏨 DEL style 納屋橋 (共7分)"
    },
    embedQuery: "DEL style 名古屋納屋橋 by Daiwa Roynet Hotel",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=伏見駅&destination=DEL+style+名古屋納屋橋&travelmode=walking",
    bestAppTip: "想逛超市買草莓＋泡大浴場大推這間！用「樂天旅遊／Jalan」或「Google 比價」常挖到驚喜特價！",
    links: {
      google: "https://www.google.com/travel/hotels?q=DEL+style+Nagoya+Nayabashi+by+Daiwa+Roynet+Hotel&hl=zh-TW",
      official: "https://www.daiwaroynet.jp/nayabashi/",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/166257/166257.html",
      agoda: "https://www.agoda.com/zh-tw/search?city=13740&textToSearch=DEL%20style%20Nagoya-Nayabashi",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=DEL%20style%20Nagoya%20Nayabashi"
    }
  },

  // -------------------- ZONE D (also in Taiko): 公寓式飯店／獨棟包棟（附廚房洗衣機，共 3 間） --------------------
  {
    id: "grandbase",
    recOrder: 17,
    city: "nagoya",
    zone: "taiko",
    category: "apartment",
    minPriceYen: 27000,
    primaryWalkMin: 4,
    rankBadge: "🏡 平價大公寓首選｜太閤通站 4 分・JR名古屋站 8 分＋56㎡ 聚會大房",
    name: "⑰ GRAND BASE 名古屋駅西",
    jpName: "グランドベース名古屋駅西",
    priceRange: "約 ¥27,000–¥40,000 / 晚（約台幣 5,700–8,500 元 / 同棟2間合計）",
    primaryStation: "🥇 最近優先：地鐵櫻通線【太閤通站 2號出口】步行 4 分鐘（290m）",
    secondaryStation: "🥈 次近大站：JR 名古屋站【太閤通口】步行 8 分鐘 ・ 東山線【龜島站】北走 11 分鐘",
    stationInfo: "🥇地鐵太閤通站2號口走4分 ｜ 🥈JR名古屋站太閤通口走8分",
    roomPlan: "同棟訂 2 間：1 間「Deluxe B（56㎡・4張雙人床・上限8人）」＋ 1 間「Superior A（40㎡・上限4人）」，想跟大阪 ESLEAD 一樣有廚房洗衣機選這間！",
    kidRule: "公寓式按人數分攤極划算，晚上 9 個人可全部聚在 56㎡ 大客廳吃宵夜聊天，睡覺再回各自房間",
    konbiniRoute: "從名古屋站太閤通口走回飯店順路上，距離飯店步行 2 分鐘（180m）就有 24H「FamilyMart 中村竹橋町店」！",
    walkSteps: {
      from: "太閤通站(4分) / JR名古屋站(8分)",
      via: "🏪 全家 中村竹橋町店 (2分)",
      to: "🏡 GRAND BASE 駅西"
    },
    embedQuery: "グランドベース名古屋駅西",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=太閤通駅2番出口&destination=グランドベース名古屋駅西&waypoints=ファミリーマート中村竹橋町店&travelmode=walking",
    bestAppTip: "無人公寓在「Booking.com 手機 App（Genius 會員＋手機限定價）」與「Google Maps 點進 Agoda」最便宜！",
    links: {
      google: "https://www.google.com/travel/hotels?q=GRAND+BASE+Nagoya+Ekinishi&hl=zh-TW",
      official: "https://booking.com/hotel/jp/grand-base-nagoyaeki-nishi.zh-tw.html",
      rakuten: "https://travel.rakuten.co.jp/HOTEL/179661/179661.html",
      agoda: "https://www.agoda.com/zh-tw/grand-base-nagoya-ekinishi/hotel/nagoya-jp.html",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=GRAND%20BASE%20Nagoya"
    }
  },
  {
    id: "samurai-house3",
    recOrder: 18,
    city: "nagoya",
    zone: "taiko",
    category: "apartment",
    minPriceYen: 42000,
    primaryWalkMin: 3,
    rankBadge: "🏯 1間獨棟包棟首選｜太閤通站 3 分・JR名古屋站 7 分（上限13人）",
    name: "⑱ SAMURAI HOUSE Ⅲ（獨棟包棟・一棟貸切）",
    jpName: "SAMURAI HOUSE Ⅲ",
    priceRange: "約 ¥42,000–¥58,000 / 晚（約台幣 8,900–12,300 元 / 9人獨棟全包）",
    primaryStation: "🥇 最近優先：地鐵櫻通線【太閤通站 3號出口】步行僅 3 分鐘（240m）",
    secondaryStation: "🥈 次近大站：JR 名古屋站【太閤通口】步行 7 分鐘 ・ 近鐵【米野站】步行 5 分鐘",
    stationInfo: "🥇地鐵太閤通站3號口走3分 ｜ 🥈JR名古屋站太閤通口走7分・米野站走5分",
    roomPlan: "真正「1 間全包」離名古屋站最近的獨棟別墅！多間獨立臥室＋多套衛浴廁所＋大廚房餐桌＋洗烘衣機，5 個小朋友跑跳也不怕吵到隔壁房客！",
    kidRule: "整棟包棟最多可住 12–13 人，若兩家人最重視同住一棟的歡樂感且離太閤通站＆JR超近，這間是首選（另有同系列 Ⅰ、Ⅱ 號館也在太閤通站旁）",
    konbiniRoute: "地鐵太閤通站出口與走回民宿順路上步行 2 分鐘即有「FamilyMart」與「7-Eleven」，附近還有大型超市 MaxValu 太閤店！",
    walkSteps: {
      from: "地鐵太閤通站 3號口 (3分)",
      via: "🏪 全家 ＆ 7-11 太閤通店 (2分)",
      to: "🏯 SAMURAI HOUSE Ⅲ"
    },
    embedQuery: "SAMURAI HOUSE 3 名古屋市中村区上米野町1-9",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=太閤通駅3番出口&destination=名古屋市中村区上米野町1-9&travelmode=walking",
    bestAppTip: "獨棟房源全球僅此 1 棟，建議用「樂天旅遊 / Jalan / Travelko」與「Booking.com」同步比價並盡早卡位！",
    links: {
      google: "https://www.google.com/travel/hotels?q=SAMURAI+HOUSE+3+Nagoya&hl=zh-TW",
      official: "https://www.jalan.net/yad358810/",
      rakuten: "https://www.tour.ne.jp/j_hotel/48616/",
      agoda: "https://www.booking.com/hotel/jp/samurai-house-ii.zh-tw.html",
      trip: "https://tw.trip.com/hotels/list?city=360&keyword=SAMURAI%20HOUSE%20Nagoya"
    }
  },
  {
    id: "central-res",
    recOrder: 19,
    city: "nagoya",
    zone: "taiko",
    category: "apartment",
    minPriceYen: 38000,
    primaryWalkMin: 2,
    rankBadge: "🏠 120㎡ 整層包層備案｜地鐵中村公園站 2 分（有電梯）",
    name: "⑲ Central Nagoya Residence（整層 9 人貸切）",
    jpName: "Central Nagoya Residence",
    priceRange: "約 ¥38,000–¥52,000 / 晚（約台幣 8,000–11,000 元 / 9人整層）",
    primaryStation: "🥇 最近優先：地鐵東山線【中村公園站 2號出口】步行 2 分鐘（150m，搭東山線 7 分直達名古屋站）",
    secondaryStation: "🥈 次近地鐵：東山線【中村日赤站】東走 9 分鐘 ・ 【岩塚站】西走 11 分鐘",
    stationInfo: "🥇地鐵中村公園站2號口走2分 ｜ 🥈東山線中村日赤站走9分",
    roomPlan: "單一整層 120㎡ 住滿 9 人（3 間臥室共 5 張雙人床＋大餐桌＋廚房洗烘衣機），大樓有電梯免扛行李（惟僅 1 間浴室，CP 值以訂 2–3 間飯店更高）",
    kidRule: "整層包層上限 9 人，適合作為包層備用名單",
    konbiniRoute: "地鐵中村公園站出口旁步行 30 秒就有「FamilyMart 東山線中村公園駅店」與「7-Eleven 名古屋中村公園駅前店」！",
    walkSteps: {
      from: "地鐵中村公園站 2號口",
      via: "🏪 全家 ＆ 7-11 站前店 (30秒)",
      to: "🏠 Central Residence (共2分)"
    },
    embedQuery: "中村公園駅 名古屋",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=中村公園駅&destination=ファミリーマート東山線中村公園駅店&travelmode=walking",
    bestAppTip: "包層務必先看「Central Nagoya 官網直訂」，直接免除 Airbnb / Booking 約 14% 平台服務費！",
    links: {
      google: "https://centralnagoya.site/ja/groups/",
      official: "https://centralnagoya.site/ja/groups/",
      rakuten: "https://www.booking.com/searchresults.zh-tw.html?ss=Central+Nagoya+Residence",
      agoda: "https://www.airbnb.com.tw/s/Nakamura-Ward--Nagoya/homes",
      trip: "https://centralnagoya.site/ja/groups/"
    }
  },

  // -------------------- OSAKA CONFIRMED --------------------
  {
    id: "osaka-eslead",
    recOrder: 20,
    city: "osaka",
    zone: "osaka",
    category: "confirmed",
    minPriceYen: 0,
    primaryWalkMin: 1,
    rankBadge: "✅ 大阪前 3 晚已訂妥（1/16–1/19）｜地鐵 1 分鐘大公寓",
    name: "✅ ESLEAD HOTEL Osaka Tsuruhashi（大阪鶴橋）",
    jpName: "エスリードホテル大阪鶴橋",
    priceRange: "✅ 已完成預訂（共 3 晚：1/16、1/17、1/18）",
    primaryStation: "🥇 最近優先：地鐵千日前線【鶴橋站 4號出口】步行 1 分鐘（110m）",
    secondaryStation: "🥈 次近車站：JR大阪環狀線・近鐵【鶴橋站】東走 3 分鐘 ・ 谷町線【谷町九丁目站】西走 10 分",
    stationInfo: "🥇地鐵鶴橋站4號口走1分 ｜ 🥈JR/近鐵鶴橋站走3分・谷町九丁目站走10分",
    roomPlan: "全室 40㎡ 以上新穎公寓式飯店，附設廚房、大冰箱、洗衣機與浴室烘乾設備，去黑門市場僅 2 站（3分鐘）！",
    kidRule: "已訂妥！提醒入住時備妥全體大人與小朋友護照正本辦理登記",
    konbiniRoute: "出鶴橋站 4 號出口走到飯店 1 分鐘內，旁邊就是 24H「FamilyMart 鶴橋駅前店」與生鮮超齊全的「Lawson Store 100 鶴橋駅前店」！",
    walkSteps: {
      from: "地鐵鶴橋站 4號出口",
      via: "🏪 全家 ＆ Lawson 100 (30秒)",
      to: "✅ ESLEAD 大阪鶴橋 (共1分)"
    },
    embedQuery: "ESLEAD HOTEL Osaka Tsuruhashi",
    walkMapUrl: "https://www.google.com/maps/dir/?api=1&origin=鶴橋駅&destination=ESLEAD+HOTEL+Osaka+Tsuruhashi&waypoints=ファミリーマート鶴橋駅前店&travelmode=walking",
    bestAppTip: "大阪住宿已訂妥！同行友人可點地圖熟悉鶴橋站 4 號出口、JR 環狀線與順路超商位置。",
    links: {
      google: "https://www.google.com/maps/search/?api=1&query=ESLEAD+HOTEL+Osaka+Tsuruhashi",
      official: "https://www.google.com/maps/search/?api=1&query=ESLEAD+HOTEL+Osaka+Tsuruhashi",
      rakuten: "https://www.google.com/maps/search/?api=1&query=ファミリーマート鶴橋駅前店",
      agoda: "https://www.google.com/maps/search/?api=1&query=ローソンストア100+鶴橋駅前店",
      trip: "https://www.google.com/maps/dir/?api=1&origin=ESLEAD+HOTEL+Osaka+Tsuruhashi&destination=黒門市場&travelmode=transit"
    }
  }
];

// Hydrate Curated 19 Nagoya Hotels + Osaka Confirmed Hotel with Real GPS Coordinates & Exit Distances
const CURATED_HOTEL_GEO = {
  "comfort":             { lat: 35.1731, lng: 136.8783, nearestExitKm: 0.38 },
  "chisun":              { lat: 35.1729, lng: 136.8791, nearestExitKm: 0.32 },
  "toyoko-shinkansen":   { lat: 35.1698, lng: 136.8778, nearestExitKm: 0.30 },
  "sotetsu-shinkansen":  { lat: 35.1683, lng: 136.8786, nearestExitKm: 0.30 },
  "daiwa-shinkansen":    { lat: 35.1716, lng: 136.8789, nearestExitKm: 0.22 },
  "daiwa-taiko":         { lat: 35.1686, lng: 136.8791, nearestExitKm: 0.28 },
  "richmond-shinkansen": { lat: 35.1748, lng: 136.8778, nearestExitKm: 0.38 },
  "vessel-campana":      { lat: 35.1748, lng: 136.8819, nearestExitKm: 0.32 },
  "cypress-ekimae":      { lat: 35.1741, lng: 136.8825, nearestExitKm: 0.25 },
  "sotetsu-sakura":      { lat: 35.1704, lng: 136.8858, nearestExitKm: 0.30 },
  "toyoko-sakura":       { lat: 35.1726, lng: 136.8862, nearestExitKm: 0.32 },
  "comfort-era":         { lat: 35.1676, lng: 136.8884, nearestExitKm: 0.45 },
  "vessel-sakae":        { lat: 35.1711, lng: 136.9073, nearestExitKm: 0.14 },
  "comfort-sakae":       { lat: 35.1703, lng: 136.9082, nearestExitKm: 0.08 },
  "comfort-fushimi":     { lat: 35.1691, lng: 136.9008, nearestExitKm: 0.30 },
  "delstyle-nayabashi":  { lat: 35.1684, lng: 136.8926, nearestExitKm: 0.55 },
  "grandbase":           { lat: 35.1679, lng: 136.8748, nearestExitKm: 0.29 },
  "samurai-house3":      { lat: 35.1661, lng: 136.8738, nearestExitKm: 0.24 },
  "central-res":         { lat: 35.1718, lng: 136.8542, nearestExitKm: 0.15 },
  "osaka-eslead":        { lat: 34.6656, lng: 135.5332, nearestExitKm: 0.11 }
};

HOTELS_DATA.forEach(item => {
  const geo = CURATED_HOTEL_GEO[item.id];
  if (geo) {
    item.lat = geo.lat;
    item.lng = geo.lng;
    item.nearestExitKm = geo.nearestExitKm;
  }
  item.isCurated = true;
  item.isDynamic = false;
  item.sourceType = "curated";
});

const SPOTS_DATA = [
  {
    region: "osaka",
    tag: "大阪・美食採買",
    name: "黑門市場 ＆ 黑門中川超市",
    station: "從 ESLEAD 鶴橋搭千日前線 2 站（3分鐘）至「日本橋站」",
    summary: "大阪最熱鬧的拱廊市場，有屋頂不怕冷風！「黑門中川」是 24 小時生鮮超市，冬季日本草莓、蜜柑與熟食便當買回 ESLEAD 飯店吃超享受。",
    kidTip: "現烤干貝、玉子燒與草莓大福是 6–10 歲小朋友最愛。"
  },
  {
    region: "osaka",
    tag: "京都・大阪一日遊",
    name: "勝尾寺・嵐山・清水寺",
    station: "一日遊專車接送（免換車省體力）",
    summary: "一次走訪滿山小達摩不倒翁的「勝尾寺」、竹林搖曳的「嵐山渡月橋」與世界遺產「清水寺」，傍晚回到道頓堀看固力果招牌。",
    kidTip: "勝尾寺「蓋 6 張疊印紀念明信片」超像闖關遊戲，5 個小朋友會超認真找蓋章點！"
  },
  {
    region: "osaka",
    tag: "大阪・親子重頭戲",
    name: "心齋橋寶可夢餐廳 ＆ 寶可夢中心 DX",
    station: "地鐵「心齋橋站」4 號出口直通大丸本館 9F",
    summary: "皮卡丘造型餐點可愛又好拍，用餐時還有皮卡丘本尊出場互動！旁邊就是寶可夢中心與 PARCO 吉伊卡哇、橡子共和國與超大型扭蛋店。",
    kidTip: "12/18 台灣時間 17:00 準時上網預約 1/18 餐廳座位！"
  },
  {
    region: "nagoya",
    tag: "名古屋・名城＆豬排",
    name: "名古屋城 ＆ 矢場味噌豬排",
    station: "地鐵名城線「名古屋城站」7 號出口步行 5 分鐘",
    summary: "欣賞金碧輝煌的「本丸御殿」與金鯱，逛完出正門就是美食街「金鯱橫丁」，直接吃名古屋招牌「矢場とん」鐵板紅味噌炸豬排！",
    kidTip: "甜鹹濃郁的味噌豬排超下飯，店內白飯可免費續碗。"
  },
  {
    region: "nagoya",
    tag: "名古屋・地標夜景",
    name: "綠洲21（Oasis 21）＆ 榮商圈",
    station: "地鐵東山線／名城線「榮站」4A 出口直通",
    summary: "透明玻璃飛碟造型「水之宇宙船」，免費登頂繞行空中步道看中部電力塔點燈夜景，B1 廣場還有動漫與吉卜力周邊店。",
    kidTip: "晚上點燈後像宇宙基地一樣酷炫，拍照非常好看。"
  },
  {
    region: "nagoya",
    tag: "岐阜・冬季限定玩雪",
    name: "牧歌之里（ひるがの高原 牧歌の里）",
    station: "JR 名古屋站太閤通口搭直達巴士約 2 小時",
    summary: "專為家庭打造的冰雪樂園！有超長雪盆滑道、雪地摩托車拉橡皮艇泛舟、堆雪人專區與羊駝小動物互動，安全又刺激。",
    kidTip: "6–10 歲體力最好，記得多帶一雙厚襪子替換，現場可租雪靴與連身雪衣。"
  },
  {
    region: "nagoya",
    tag: "愛知・動畫世界",
    name: "吉卜力公園（Ghibli Park）",
    station: "磁浮線 Linimo「愛・地球博記念公園站」即達",
    summary: "沒有刺激雲霄飛車，而是把龍貓、神隱少女、霍爾移動城堡真實搬進森林！「吉卜力大倉庫」全室內溫暖好逛。",
    kidTip: "大倉庫內的「兒童街（子どもの街）」與軟綿綿貓巴士專屬於小學生（12歲以下）進入遊玩！"
  },
  {
    region: "nagoya",
    tag: "名古屋・經典朝食",
    name: "コーヒーハウス かこ 花車本店（吐司）",
    station: "名古屋站步行約 9 分鐘 ／ 國際中心站步行 4 分鐘",
    summary: "1972 年創立老字號喫茶店！招牌「四色手工果醬＋紅豆泥鮮奶油烤吐司」像珠寶盒一樣漂亮又好吃。",
    kidTip: "若本店排隊人較多，走路 3 分鐘有座位更寬敞的分店「KAKO 柳橋店」。"
  },
  {
    region: "nagoya",
    tag: "Day 7・港灣探險（已排入！）",
    name: "⚓ 名古屋海洋博物館 ＆ 南極破冰船富士號",
    station: "地鐵名港線「名古屋港站」3 號出口步行 5 分鐘",
    summary: "館內可體驗駕駛大船的「操船模擬器」與港口貨櫃吊車模型，買共通券還能實際走進停泊港邊的橘色南極破冰船「富士號」船艙探險！",
    kidTip: "推薦買 4 設施共通券（大人僅 ¥710、中小學生 ¥400），隔壁就是名古屋港水族館。"
  },
  {
    region: "nagoya",
    tag: "Day 8・互動科學（已排入！）",
    name: "🔬 名古屋市科學館（科學博物館）",
    station: "地鐵東山線「伏見站」5 號出口步行 5 分鐘",
    summary: "擁有金氏世界紀錄直徑 35 公尺巨蛋星象儀！館內有 9 公尺人工龍捲風、高壓放電秀與 -30°C 極寒體驗室，動手玩科學超精彩。",
    kidTip: "國中生與小學生以下「免門票」免費入場！下午還能直接散步去大須觀音商店街尋寶。"
  },
  {
    region: "nagoya",
    tag: "Day 9・2027 全年僅 4 場限定（已排入！）",
    name: "🏮 白川鄉合掌村冬季點燈（1/24 日）＆ 飛驒高山",
    station: "JR 名古屋站太閤通口搭預約制點燈專車／9人包車（單程約 2.5 小時）",
    summary: "世界遺產合掌造聚落一年一度最夢幻盛事！2027 年僅 1/11、1/17、1/24、1/31 四場（17:30–19:30 點燈），採 100% 完全預約制。白天順遊高山古街吃飛驒牛，入夜見證白雪薑餅屋點亮溫暖燈火！",
    kidTip: "你們 4大5小剛好 9 人，最推薦訂「KKday/Klook 點燈一日遊專車」或「含點燈停車證之 9人座包車」，孩子累了直接上暖氣車睡回名古屋！"
  }
];

const CHECKLIST_ITEMS = [
  { id: "chk_osaka", text: "大阪前 3 晚住宿：ESLEAD HOTEL Osaka Tsuruhashi（已訂妥！）", defaultDone: true },
  { id: "chk_shirakawa", text: "🔥 最優先搶訂 1/24 (日) 白川鄉合掌村冬季點燈專車／9人包車（全年僅4場・100%完全預約制！）", defaultDone: false },
  { id: "chk_ghibli", text: "搶購 1/21 吉卜力公園門票（4張大人＋5張小學生半價票，11/10 已開賣）", defaultDone: false },
  { id: "chk_nagoya_hotel", text: "從 19 間名古屋精選名單比價並預訂 6 晚住宿（1/19–1/25，鎖定免費取消方案）", defaultDone: false },
  { id: "chk_poke", text: "12/18 台灣時間 17:00 搶 1/18 大丸心齋橋「寶可夢咖啡廳」預約", defaultDone: false },
  { id: "chk_kyoto", text: "預訂 1/17 京都（勝尾寺・嵐山・清水寺）一日遊巴士", defaultDone: false },
  { id: "chk_bokka", text: "預訂 1/20 牧歌之里玩雪一日遊巴士（名古屋站太閤通口出發）", defaultDone: false },
  { id: "chk_shinkansen", text: "購買 1/19 新大阪 ➔ 名古屋 新幹線車票（含小學生兒童票＆特大行李席）", defaultDone: false },
  { id: "chk_winter", text: "準備 5 位小朋友防水防滑玩雪靴、足底暖暖包、手套毛帽與護照效期確認", defaultDone: false }
];

// ==================== 多車站方向感小動畫 SVG 產生器（最近站＋次近地鐵站＋超商＋步行分鐘） ====================
const SCHEMATIC_MAP_SPECS = {
  "comfort": {
    layout: "taiko-north",
    shortPill: "① Comfort新幹線(5分)",
    exitBadge: "🥇 最近優先：JR名古屋站【太閤通口】",
    totalWalk: "⏱️ 最近步行 5 分鐘（約 380m）",
    subStationsBar: "🧭 周邊方向參考：↖ 西北【龜島站 3號口】走 9 分 ｜ ↙ 西南【太閤通站 2號口】走 10 分",
    stepSub1: "出站即見超商",
    stepSub2: "斜對面 80m",
    stepSub3: "平路共 5 分鐘",
    pTitle: "JR 名古屋站",
    pExit: "太閤通口 (西口)",
    subNW: "🥈 東山線 龜島站",
    subNWSub: "3號口｜西北走 9 分",
    subSW: "🥈 櫻通線 太閤通站",
    subSWSub: "2號口｜西南走 10 分",
    konbini1: "🏪 7-11 ＆ 全家 (斜對面1分)",
    konbini2: "🏪 Lawson (出站1分)",
    seg1: "🚶 北走3分",
    seg2: "🚶 1分(80m)",
    hTitle: "① Comfort 名古屋新幹線口",
    hSub: "太閤通口走 5 分｜含 9 人免費早餐"
  },
  "chisun": {
    layout: "taiko-north",
    shortPill: "② Chisun平價王(4分)",
    exitBadge: "🥇 最近優先：JR名古屋站【太閤通口】",
    totalWalk: "⏱️ 最近步行 4 分鐘（約 320m）",
    subStationsBar: "🧭 周邊方向參考：↖ 西北【龜島站 3號口】走 9 分 ｜ ↙ 西南【太閤通站 2號口】走 10 分",
    stepSub1: "往北平路直走",
    stepSub2: "斜對面 70m",
    stepSub3: "橘色圓柱大樓 4分",
    pTitle: "JR 名古屋站",
    pExit: "太閤通口 (西口)",
    subNW: "🥈 東山線 龜島站",
    subNWSub: "3號口｜西北走 9 分",
    subSW: "🥈 櫻通線 太閤通站",
    subSWSub: "2號口｜西南走 10 分",
    konbini1: "🏪 7-11 則武1丁目店 (1分)",
    konbini2: "🏪 Lawson (出站1分)",
    seg1: "🚶 北走3分",
    seg2: "🚶 1分(70m)",
    hTitle: "② Chisun Inn 名古屋",
    hSub: "太閤通口走 4 分｜平價王・上下舖"
  },
  "daiwa-shinkansen": {
    layout: "taiko-north",
    shortPill: "⑤ 大和新幹線口(3分)",
    exitBadge: "🥇 最近優先：JR名古屋站【太閤通口】",
    totalWalk: "⏱️ 最近步行僅 3 分鐘（約 220m）",
    subStationsBar: "🧭 周邊方向參考：↖ 西北【龜島站 3號口】走 9 分 ｜ ↙ 西南【太閤通站 2號口】走 9 分",
    stepSub1: "Bic Camera 旁",
    stepSub2: "正順路 1 分鐘",
    stepSub3: "超近僅 3 分鐘！",
    pTitle: "JR 名古屋站",
    pExit: "太閤通口 (新幹線)",
    subNW: "🥈 東山線 龜島站",
    subNWSub: "3號口｜西北走 9 分",
    subSW: "🥈 櫻通線 太閤通站",
    subSWSub: "2號口｜西南走 9 分",
    konbini1: "🏪 Lawson ＆ 7-11 (順路1分)",
    konbini2: "🏪 Bic Camera 就在隔壁",
    seg1: "🚶 北走2分",
    seg2: "🚶 轉彎1分",
    hTitle: "⑤ 大和魯內 名古屋新幹線口",
    hSub: "太閤通口走 3 分｜離新幹線口最近"
  },
  "richmond-shinkansen": {
    layout: "kamejima-richmond",
    shortPill: "⑦ Richmond(5–7分)",
    exitBadge: "🥇 最近優先：地鐵東山線【龜島站 3號口】",
    totalWalk: "⏱️ 龜島站走 5 分 ／ JR太閤通口走 7 分",
    subStationsBar: "🧭 周邊方向參考：↘ 東南【JR名古屋站太閤通口】直走 7 分 ｜ ↙ 西南【太閤通站】走 12 分",
    stepSub1: "雙車站直線可達",
    stepSub2: "沿線順路 1–2 分",
    stepSub3: "浴廁三分離高評分",
    pTitle: "地鐵東山線 龜島站",
    pExit: "3號出口 (走5分)",
    subSE: "🥈 JR名古屋站 太閤通口",
    subSESub: "沿新幹線直走 7 分",
    subSW: "🥈 櫻通線 太閤通站",
    subSWSub: "2號口｜南走 12 分",
    konbini1: "🏪 7-11 ＆ Daily超商 (順路)",
    seg1: "🚶 東南走5分",
    hTitle: "⑦ Richmond 名古屋新幹線口",
    hSub: "龜島站 5 分・JR太閤通口 7 分"
  },
  "toyoko-shinkansen": {
    layout: "taiko-south",
    shortPill: "③ 東橫新幹線(4分)",
    exitBadge: "🥇 最近優先：JR名古屋站【太閤通口】",
    totalWalk: "⏱️ JR走 4 分鐘 ／ 太閤通站走 6 分鐘",
    subStationsBar: "🧭 周邊方向參考：← 西側【地鐵太閤通站 2號口】直走 6 分 ｜ ↑ 北側【龜島站】走 10 分",
    stepSub1: "太閤通大馬路旁",
    stepSub2: "順路 1 分鐘",
    stepSub3: "夾在JR與太閤通間",
    pTitle: "JR 名古屋站",
    pExit: "太閤通口 (走4分)",
    subW: "🥈 櫻通線 太閤通站",
    subWSub: "2號口｜西走 6 分",
    subN: "🥈 東山線 龜島站 (北走10分)",
    konbini1: "🏪 7-11 椿町店 ＆ MiniStop (1分)",
    seg1: "🚶 西南走 4 分",
    subWalkW: "← 往太閤通站 6分",
    hTitle: "③ 東橫INN 名古屋站新幹線口",
    hSub: "JR走 4 分・太閤通站 6 分｜含免費早餐"
  },
  "sotetsu-shinkansen": {
    layout: "taiko-south",
    shortPill: "④ 相鐵新幹線(4分)",
    exitBadge: "🥇 最近優先：JR名古屋站【太閤通口】",
    totalWalk: "⏱️ JR走 4 分鐘 ／ 太閤通站走 6 分鐘",
    subStationsBar: "🧭 周邊方向參考：← 西側【地鐵太閤通站 2號口】走 6 分 ｜ ↓ 南側【近鐵米野站】走 8 分",
    stepSub1: "新幹線西口出站",
    stepSub2: "隔壁與對面皆超商",
    stepSub3: "有連通房雙衛浴",
    pTitle: "JR 名古屋站",
    pExit: "太閤通口 (走4分)",
    subW: "🥈 櫻通線 太閤通站",
    subWSub: "2號口｜西走 6 分",
    subN: "🥈 東山線 龜島站 (北走11分)",
    konbini1: "🏪 隔壁 7-11 ＆ 對面 Lawson (1分)",
    seg1: "🚶 南走 4 分 (300m)",
    subWalkW: "← 往太閤通站 6分",
    hTitle: "④ 相鐵 Fresa 名古屋新幹線口",
    hSub: "JR走 4 分・太閤通站 6 分｜有連通房"
  },
  "daiwa-taiko": {
    layout: "taiko-south",
    shortPill: "⑥ 大和太閤通(4分)",
    exitBadge: "🥇 最近優先：JR名古屋站【太閤通口】",
    totalWalk: "⏱️ JR走 4 分鐘 ／ 太閤通站走 7 分鐘",
    subStationsBar: "🧭 周邊方向參考：← 西側【地鐵太閤通站 2號口】走 7 分 ｜ ↓ 南側【近鐵米野站】走 9 分",
    stepSub1: "新幹線西口出站",
    stepSub2: "1F 室內直通 7-11",
    stepSub3: "平路 4 分鐘即達",
    pTitle: "JR 名古屋站",
    pExit: "太閤通口 (走4分)",
    subW: "🥈 櫻通線 太閤通站",
    subWSub: "2號口｜西走 7 分",
    subN: "🥈 東山線 龜島站 (北走11分)",
    konbini1: "🏪 正1F直通 7-11 ＋對面Lawson",
    seg1: "🚶 南走 4 分 (280m)",
    subWalkW: "← 往太閤通站 7分",
    hTitle: "⑥ 大和魯內 名古屋太閤通口",
    hSub: "1F直通 7-11｜全室日式乾濕分離"
  },
  "grandbase": {
    layout: "taiko-west-apt",
    shortPill: "⑰ GRAND BASE(4分)",
    exitBadge: "🥇 最近優先：地鐵櫻通線【太閤通站 2號口】",
    totalWalk: "⏱️ 太閤通站走 4 分 ／ JR名古屋站走 8 分",
    subStationsBar: "🧭 周邊方向參考：→ 東側【JR名古屋站太閤通口】直走 8 分 ｜ ↑ 北側【龜島站】走 11 分",
    stepSub1: "太閤通站2號口",
    stepSub2: "距公寓 180m",
    stepSub3: "56㎡大房附廚洗",
    pTitle: "地鐵櫻通線 太閤通站",
    pExit: "2號出口 (走4分)",
    subE: "🥈 JR名古屋站 太閤通口",
    subESub: "東走 8 分鐘 (順路)",
    subN: "🥈 東山線 龜島站 (北走11分)",
    konbini1: "🏪 全家 中村竹橋町店 (順路2分)",
    seg1: "🚶 步行 4 分",
    subWalkE: "JR走來 8 分 →",
    hTitle: "⑰ GRAND BASE 名古屋駅西",
    hSub: "太閤通站 4 分・JR 8 分｜附廚房洗衣機"
  },
  "samurai-house3": {
    layout: "taiko-west-apt",
    shortPill: "⑱ SAMURAI獨棟(3分)",
    exitBadge: "🥇 最近優先：地鐵櫻通線【太閤通站 3號口】",
    totalWalk: "⏱️ 太閤通站走 3 分 ／ JR名古屋站走 7 分",
    subStationsBar: "🧭 周邊方向參考：→ 東北【JR名古屋站太閤通口】走 7 分 ｜ ↓ 南側【近鐵米野站】走 5 分",
    stepSub1: "太閤通站3號口",
    stepSub2: "順路 2 分有超商",
    stepSub3: "9人一棟全包別墅",
    pTitle: "地鐵櫻通線 太閤通站",
    pExit: "3號出口 (走3分)",
    subE: "🥈 JR名古屋站 太閤通口",
    subESub: "東北走 7 分鐘",
    subN: "🥈 近鐵 米野站 (南側走5分)",
    konbini1: "🏪 全家 ＆ 7-11 太閤通店 (2分)",
    seg1: "🚶 步行 3 分",
    subWalkE: "JR走來 7 分 →",
    hTitle: "⑱ SAMURAI HOUSE Ⅲ (獨棟包棟)",
    hSub: "太閤通站 3 分・JR 7 分｜1間全包13人"
  },
  "vessel-campana": {
    layout: "sakura-north",
    shortPill: "⑧ Vessel名駅(4分)",
    exitBadge: "🥇 最近優先：地鐵名古屋站【1號出口】",
    totalWalk: "⏱️ 1號口步行 4 分（JR櫻通口走 9 分）",
    subStationsBar: "🧭 周邊方向參考：↖ 西北【東山線 龜島站】走 8 分 ｜ ↘ 東南【櫻通線 國際中心站】走 10 分",
    stepSub1: "地下街北側出口",
    stepSub2: "正順路 1–2 分",
    stepSub3: "大浴場＋脫鞋木地板",
    pTitle: "地鐵東山線 名古屋站",
    pExit: "1號出口 (JR走9分)",
    subNW: "🥈 東山線 龜島站",
    subNWSub: "4號口｜西走 8 分",
    subSE: "🥈 櫻通線 國際中心站",
    subSESub: "東南走 10 分鐘",
    konbini1: "🏪 7-11 ＆ Lawson 名駅2丁目 (順路)",
    seg1: "🚶 北走4分",
    hTitle: "⑧ Vessel Campana 名古屋",
    hSub: "1號口走 4 分｜18歲以下免費・大浴場"
  },
  "cypress-ekimae": {
    layout: "sakura-north",
    shortPill: "⑨ Cypress駅前(3分)",
    exitBadge: "🥇 最近優先：地鐵名古屋站【1號/10號口】",
    totalWalk: "⏱️ 地鐵口走 3 分（JR櫻通口走 5 分）",
    subStationsBar: "🧭 周邊方向參考：↖ 西北【東山線 龜島站】走 8 分 ｜ ↘ 東南【櫻通線 國際中心站】走 9 分",
    stepSub1: "JR櫻通口走5分",
    stepSub2: "飯店隔壁即超商",
    stepSub3: "有寬敞3–4人房",
    pTitle: "地鐵/JR 名古屋站",
    pExit: "1號口3分 / 櫻通口5分",
    subNW: "🥈 東山線 龜島站",
    subNWSub: "4號口｜西北走 8 分",
    subSE: "🥈 櫻通線 國際中心站",
    subSESub: "東南走 9 分鐘",
    konbini1: "🏪 隔壁 Lawson ＆ 7-11 (1分內)",
    seg1: "🚶 步行 3–5 分",
    hTitle: "⑨ Cypress Hotel 名古屋駅前",
    hSub: "地鐵 3 分・JR櫻通口 5 分｜緊鄰超商"
  },
  "sotetsu-sakura": {
    layout: "sakura-east",
    shortPill: "⑩ 相鐵櫻通口(4分)",
    exitBadge: "🥇 最近優先：名古屋站【櫻通口 / U8出口】",
    totalWalk: "⏱️ 名古屋站走 4 分 ／ 國際中心站走 5 分",
    subStationsBar: "🧭 周邊方向參考：→ 東側【地鐵國際中心站 3號口】走 5 分 ｜ 🍞 KAKO花車本店走路 4 分鐘！",
    stepSub1: "Unimall 地下街直通",
    stepSub2: "出口旁 1 分全家",
    stepSub3: "雙車站正中間",
    pTitle: "JR/地鐵 名古屋站",
    pExit: "櫻通口 / U8出口 (4分)",
    subE: "🥈 櫻通線 國際中心站",
    subESub: "3號口｜東走 5 分",
    landmarkTop: "🍞 KAKO花車本店 (東走4分)",
    konbini1: "🏪 全家 名駅四丁目店 ＆ 7-11 (1分)",
    seg1: "🚶 步行 4 分",
    subWalkE: "→ 國際中心站 5分",
    hTitle: "⑩ 相鐵 Fresa 名古屋櫻通口",
    hSub: "櫻通口 4 分・國際中心站 5 分｜有連通房"
  },
  "toyoko-sakura": {
    layout: "sakura-east",
    shortPill: "⑪ 東橫櫻通新館(4分)",
    exitBadge: "🥇 最近優先：JR名古屋站【櫻通口 / U1出口】",
    totalWalk: "⏱️ JR櫻通口走 5 分 ／ 國際中心站走 4 分",
    subStationsBar: "🧭 周邊方向參考：→ 東側【地鐵國際中心站 1號口】走 4 分 ｜ ← 西側【JR名古屋站】走 5 分",
    stepSub1: "地下街出站超近",
    stepSub2: "巷口 1 分全家",
    stepSub3: "2023新館含9人早",
    pTitle: "JR/地鐵 名古屋站",
    pExit: "櫻通口走5分 / U1走4分",
    subE: "🥈 櫻通線 國際中心站",
    subESub: "1號口｜東走 4 分",
    landmarkTop: "🏯 櫻通線直達名古屋城・久屋大通",
    konbini1: "🏪 全家 名駅三丁目店 ＆ 7-11 (1分)",
    seg1: "🚶 步行 4–5 分",
    subWalkE: "→ 國際中心站 4分",
    hTitle: "⑪ 東橫INN 名古屋站櫻通口新館",
    hSub: "雙站皆 4–5 分｜含 9 人免費早餐"
  },
  "comfort-era": {
    layout: "sakura-east",
    shortPill: "⑫ Comfort ERA(6分)",
    exitBadge: "🥇 最近優先：地鐵櫻通線【國際中心站 3號口】",
    totalWalk: "⏱️ 國際中心站走 6 分 ／ 名古屋站走 8 分",
    subStationsBar: "🧭 周邊方向參考：← 西北【名鐵/近鐵/JR名古屋站】走 8–9 分 ｜ → 東側【伏見站】走 11 分",
    stepSub1: "國際中心站3號口",
    stepSub2: "正對面 1 分超商",
    stepSub3: "2026改裝新開幕",
    pTitle: "名鐵/近鐵/JR 名古屋站",
    pExit: "廣小路口 (走8–9分)",
    subE: "🥇 櫻通線 國際中心站",
    subESub: "3號口｜最近走 6 分！",
    landmarkTop: "🍞 KAKO花車本店走路僅 3 分鐘！",
    konbini1: "🏪 正對面 Lawson ＆ 全家 (1分)",
    seg1: "🚶 步行 6–8 分",
    subWalkE: "↗ 國際中心站 6分",
    hTitle: "⑫ Comfort ERA 名古屋名駅南",
    hSub: "國際中心站 6 分・名駅 8 分｜2026新改裝"
  },
  "vessel-sakae": {
    layout: "sakae-hisaya",
    shortPill: "⑬ Vessel榮(2分)",
    exitBadge: "🥇 最近優先：地鐵東山線・名城線【榮站 1號口】",
    totalWalk: "⏱️ 榮站走 2 分鐘 ／ 久屋大通站走 3 分鐘",
    subStationsBar: "🧭 周邊方向參考：↑ 北側【櫻通線 久屋大通站 4號口】走 3 分（5分直達名古屋站/太閤通站！）",
    stepSub1: "榮站1號口 140m",
    stepSub2: "正1F就是 7-11 (0分)",
    stepSub3: "南北雙地鐵包夾",
    pTitle: "地鐵東山線・名城線 榮站",
    pExit: "1號出口 (北走2分)",
    subN: "🥈 櫻通線・名城線 久屋大通站",
    subNSub: "4號口｜北走 3 分 (直達名駅/太閤通)",
    seg1: "🚶 直走 2 分 (140m)",
    subWalkN: "↑ 往久屋大通站 3分",
    hTitle: "⑬ Vessel Inn 榮站前 (2F櫃檯)",
    konbini1F: "🏪 正 1 樓就是 7-11 (下樓 0 分鐘！)"
  },
  "comfort-sakae": {
    layout: "sakae-hisaya",
    shortPill: "⑭ Comfort榮(1分)",
    exitBadge: "🥇 最近優先：地鐵東山線・名城線【榮站 2號口】",
    totalWalk: "⏱️ 榮站走 1 分鐘(80m) ／ 久屋大通站走 4 分",
    subStationsBar: "🧭 周邊方向參考：↑ 北側【櫻通線 久屋大通站 3號口】走 4 分 ｜ → 東側就是綠洲21夜景！",
    stepSub1: "榮站2號口 80m",
    stepSub2: "正1F就是全家 (0分)",
    stepSub3: "出地鐵 60 秒進門",
    pTitle: "地鐵東山線・名城線 榮站",
    pExit: "2號出口 (出站1分！)",
    subN: "🥈 櫻通線・名城線 久屋大通站",
    subNSub: "3號口｜北走 4 分 (直達名古屋城/名駅)",
    seg1: "🚶 秒到 1 分 (80m)",
    subWalkN: "↑ 往久屋大通站 4分",
    hTitle: "⑭ Comfort Inn 名古屋榮站前",
    konbini1F: "🏪 正 1 樓併設 全家便利商店 (0分！)"
  },
  "comfort-fushimi": {
    layout: "fushimi-hub",
    shortPill: "⑮ Comfort伏見(4分)",
    exitBadge: "🥇 最近優先：地鐵東山線・鶴舞線【伏見站 3號口】",
    totalWalk: "⏱️ 伏見站走 4 分 ／ 榮站走 7 分・丸之內站 6 分",
    subStationsBar: "🧭 周邊方向參考：→ 東側【榮站 8號口】走 7 分 ｜ ↑ 北側【櫻通線 丸之內站】走 6 分 ｜ ↓ 科學館走 6 分",
    stepSub1: "名駅搭地鐵1站",
    stepSub2: "順路 1 分雙超商",
    stepSub3: "走路6分到科學館",
    pTitle: "地鐵東山線 伏見站",
    pExit: "3號出口 (走4分)",
    subRight: "🥈 東山線 榮站",
    subRightSub: "8號口｜東走 7 分",
    subTop: "🥈 櫻通線 丸之內站 (北走6分)",
    landmarkBot: "🔬 名古屋市科學館 (南走6分)",
    konbini1: "🏪 7-11 ＆ 全家 錦2丁目 (順路1分)",
    seg1: "🚶 步行 4 分",
    hTitle: "⑮ Comfort Hotel 名古屋伏見",
    hSub: "伏見站 4 分・榮站 7 分｜含 9 人早餐"
  },
  "delstyle-nayabashi": {
    layout: "fushimi-hub",
    shortPill: "⑯ DEL納屋橋(7分)",
    exitBadge: "🥇 最近優先：地鐵東山線【伏見站 6號/8號口】",
    totalWalk: "⏱️ 伏見站走 7 分 ／ 國際中心站走 8 分",
    subStationsBar: "🧭 周邊方向參考：↖ 西北【櫻通線 國際中心站 3號口】走 8 分 ｜ 🍞 KAKO吐司走 6 分 ｜ 🔬 科學館走 9 分",
    stepSub1: "伏見站6號/8號口",
    stepSub2: "隔壁Lawson+唐吉超市",
    stepSub3: "大浴場＋連通房",
    pTitle: "地鐵東山線 伏見站",
    pExit: "6號/8號口 (走7分)",
    subRight: "🥈 櫻通線 國際中心站",
    subRightSub: "3號口｜西北走 8 分",
    subTop: "🍞 KAKO花車本店 (北走6分)",
    landmarkBot: "🛒 對面 MEGA唐吉訶德生鮮超市",
    konbini1: "🏪 隔壁 Lawson ＆ 7-11 (步行1分)",
    seg1: "🚶 步行 7 分",
    hTitle: "⑯ DEL style 名古屋納屋橋",
    hSub: "伏見站 7 分・國際中心 8 分｜大浴場"
  },
  "central-res": {
    layout: "nakamura-koen",
    shortPill: "⑲ Central包層(2分)",
    exitBadge: "🥇 最近優先：地鐵東山線【中村公園站 2號口】",
    totalWalk: "⏱️ 出站步行僅 2 分鐘（約 150m・有電梯）",
    subStationsBar: "🧭 周邊方向參考：→ 東側【東山線 中村日赤站】走 9 分（搭地鐵 7 分直達名古屋站）",
    stepSub1: "名駅搭地鐵7分",
    stepSub2: "出站口 30 秒雙超商",
    stepSub3: "120㎡整層包層"
  },
  "osaka-eslead": {
    layout: "osaka-tsuruhashi",
    shortPill: "✅ 大阪ESLEAD(1分)",
    exitBadge: "🥇 最近優先：地鐵千日前線 鶴橋站【4號出口】",
    totalWalk: "⏱️ 出站步行僅 1 分鐘（110m・已訂妥！）",
    subStationsBar: "🧭 周邊方向參考：→ 東側【JR大阪環狀線・近鐵 鶴橋站】走 3 分 ｜ ← 西側【谷町九丁目站】走 10 分",
    stepSub1: "千日前線4號口",
    stepSub2: "出站 30 秒雙超商",
    stepSub3: "再 30 秒即達飯店"
  }
};

function buildSchematicSvg(hotelId) {
  if (!SCHEMATIC_MAP_SPECS[hotelId]) {
    return buildDynamicSchematicSvg(hotelId);
  }
  const s = SCHEMATIC_MAP_SPECS[hotelId];
  const compass = `
    <g transform="translate(446, 26)">
      <circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#cbd5e1" />
      <text x="0" y="4" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">↑北</text>
    </g>
  `;

  if (s.layout === "taiko-north") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${s.hTitle} 周邊雙車站關係動畫圖">
        ${compass}
        <!-- Subway & Rail Reference Lines -->
        <line x1="406" y1="14" x2="406" y2="274" stroke="#cbd5e1" stroke-width="9" stroke-dasharray="8 5" />
        <text x="406" y="136" text-anchor="middle" font-size="9.5" fill="#64748b" font-weight="700">🚄 JR・新幹線軌道</text>
        <!-- Sakuradori Red Line West to Taiko-dori -->
        <line x1="92" y1="252" x2="392" y2="252" stroke="#fda4af" stroke-width="5" />
        <text x="246" y="274" text-anchor="middle" font-size="9.8" fill="#be123c" font-weight="700">← 地鐵櫻通線（直通太閤通站）</text>
        <!-- Higashiyama Yellow Line NW to Kamejima -->
        <path d="M 392 182 Q 290 36 156 36" fill="none" stroke="#fcd34d" stroke-width="4.5" />
        <text x="286" y="32" text-anchor="middle" font-size="9.8" fill="#b45309" font-weight="700">↖ 地鐵東山線</text>

        <!-- Walking Street -->
        <path d="M 332 204 L 258 204 L 258 106 L 166 106" fill="none" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Secondary Dashed Connectors from Hotel -->
        <line x1="146" y1="96" x2="106" y2="56" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" />
        <line x1="126" y1="168" x2="102" y2="226" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" />

        <!-- Secondary Station NW: Kamejima -->
        <rect x="20" y="16" width="144" height="40" rx="8" fill="#334155" />
        <text x="92" y="32" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">${s.subNW}</text>
        <rect x="30" y="36" width="124" height="16" rx="4" fill="#f1f5f9" />
        <text x="92" y="47.5" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">${s.subNWSub}</text>

        <!-- Secondary Station SW: Taiko-dori -->
        <rect x="20" y="226" width="144" height="42" rx="8" fill="#334155" />
        <text x="92" y="243" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">${s.subSW}</text>
        <rect x="30" y="247" width="124" height="17" rx="4" fill="#f1f5f9" />
        <text x="92" y="259" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">${s.subSWSub}</text>

        <!-- Animated Primary Walk Path -->
        <path d="M 332 204 L 258 204 L 258 106 L 172 106" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="3.2s" repeatCount="indefinite" path="M 332 204 L 258 204 L 258 106 L 172 106" />
        </circle>

        <!-- Primary Station: JR Nagoya Taiko-dori -->
        <rect x="330" y="176" width="132" height="56" rx="10" fill="#0f172a" />
        <text x="396" y="196" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🥇 ${s.pTitle}</text>
        <rect x="342" y="203" width="108" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="396" y="218" text-anchor="middle" font-size="10.8" font-weight="800" fill="#713f12">${s.pExit}</text>

        <!-- Konbini Nodes -->
        <circle cx="258" cy="106" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(332, 68)">
          <rect x="-82" y="-14" width="164" height="28" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.8" font-weight="800" fill="#065f46">${s.konbini1}</text>
        </g>
        <circle cx="258" cy="204" r="5.5" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(254, 232)">
          <rect x="-64" y="-11" width="128" height="22" rx="6" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="700" fill="#065f46">${s.konbini2}</text>
        </g>

        <!-- Segment Walk Pills -->
        <g transform="translate(292, 156)">
          <rect x="-32" y="-10" width="64" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${s.seg1}</text>
        </g>
        <g transform="translate(212, 84)">
          <rect x="-35" y="-10" width="70" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${s.seg2}</text>
        </g>

        <!-- Hotel Pin & Card -->
        <circle cx="162" cy="106" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="162" cy="106" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="162" y="110" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="20" y="124" width="194" height="44" rx="9" fill="#1d4ed8" />
        <text x="117" y="143" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${s.hTitle}</text>
        <text x="117" y="159" text-anchor="middle" font-size="10" fill="#dbeafe">${s.hSub}</text>
      </svg>
    `;
  }

  if (s.layout === "kamejima-richmond") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${s.hTitle} 周邊雙車站關係動畫圖">
        ${compass}
        <!-- Rail & Subway Lines -->
        <line x1="362" y1="16" x2="362" y2="272" stroke="#cbd5e1" stroke-width="9" stroke-dasharray="8 5" />
        <line x1="80" y1="46" x2="380" y2="210" stroke="#fcd34d" stroke-width="4.5" opacity="0.6" />
        <line x1="92" y1="252" x2="392" y2="252" stroke="#fda4af" stroke-width="5" />

        <!-- Walking Street -->
        <path d="M 168 46 L 266 46 L 266 116 L 362 204" fill="none" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Secondary Connectors -->
        <line x1="274" y1="126" x2="354" y2="192" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 4" />
        <line x1="210" y1="168" x2="118" y2="228" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" />

        <!-- Primary Station NW: Kamejima -->
        <rect x="20" y="18" width="148" height="54" rx="10" fill="#0f172a" />
        <text x="94" y="38" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🥇 ${s.pTitle}</text>
        <rect x="36" y="45" width="116" height="21" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="94" y="59.5" text-anchor="middle" font-size="10.5" font-weight="800" fill="#713f12">${s.pExit}</text>

        <!-- Secondary Station SE: JR Nagoya -->
        <rect x="318" y="190" width="146" height="46" rx="9" fill="#334155" />
        <text x="391" y="208" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${s.subSE}</text>
        <rect x="330" y="213" width="122" height="17" rx="4" fill="#f1f5f9" />
        <text x="391" y="225" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">${s.subSESub}</text>

        <!-- Secondary Station SW: Taiko-dori -->
        <rect x="20" y="228" width="144" height="42" rx="8" fill="#334155" />
        <text x="92" y="245" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">${s.subSW}</text>
        <rect x="30" y="249" width="124" height="16" rx="4" fill="#f1f5f9" />
        <text x="92" y="260.5" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">${s.subSWSub}</text>

        <!-- Animated Walk from Kamejima -->
        <path d="M 168 46 L 266 46 L 266 108" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M 168 46 L 266 46 L 266 108" />
        </circle>

        <!-- Konbini -->
        <circle cx="266" cy="76" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(372, 76)">
          <rect x="-86" y="-14" width="172" height="28" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">${s.konbini1}</text>
        </g>

        <!-- Walk Pill -->
        <g transform="translate(216, 26)">
          <rect x="-36" y="-10" width="72" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${s.seg1}</text>
        </g>
        <text x="356" y="162" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">↘ 往 JR 名古屋站 7分</text>

        <!-- Hotel Pin & Card -->
        <circle cx="266" cy="116" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="266" cy="116" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="266" y="120" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="148" y="134" width="204" height="44" rx="9" fill="#1d4ed8" />
        <text x="250" y="153" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${s.hTitle}</text>
        <text x="250" y="169" text-anchor="middle" font-size="10" fill="#dbeafe">${s.hSub}</text>
      </svg>
    `;
  }

  if (s.layout === "taiko-south") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${s.hTitle} 周邊雙車站關係動畫圖">
        ${compass}
        <!-- Rail & Taiko-dori Sakuradori Red Line -->
        <line x1="418" y1="16" x2="418" y2="272" stroke="#cbd5e1" stroke-width="9" stroke-dasharray="8 5" />
        <line x1="40" y1="116" x2="430" y2="116" stroke="#e2e8f0" stroke-width="20" stroke-linecap="round" />
        <line x1="40" y1="116" x2="400" y2="116" stroke="#fda4af" stroke-width="4.5" />
        <line x1="252" y1="116" x2="252" y2="202" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" />

        <!-- Secondary Dashed Connectors -->
        <line x1="238" y1="196" x2="128" y2="132" stroke="#64748b" stroke-width="2.2" stroke-dasharray="4 4" />
        <line x1="252" y1="110" x2="236" y2="52" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" />

        <!-- Top Secondary: Kamejima -->
        <rect x="150" y="16" width="176" height="32" rx="7" fill="#334155" />
        <text x="238" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${s.subN}</text>

        <!-- West Secondary: Taiko-dori Station -->
        <rect x="16" y="88" width="144" height="46" rx="9" fill="#334155" />
        <text x="88" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${s.subW}</text>
        <rect x="28" y="111" width="120" height="17" rx="4" fill="#f1f5f9" />
        <text x="88" y="123" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">${s.subWSub}</text>
        <text x="166" y="176" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">${s.subWalkW}</text>

        <!-- East Primary: JR Nagoya Taiko-dori -->
        <rect x="334" y="86" width="132" height="56" rx="10" fill="#0f172a" />
        <text x="400" y="106" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">🥇 ${s.pTitle}</text>
        <rect x="346" y="113" width="108" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="400" y="128" text-anchor="middle" font-size="10.6" font-weight="800" fill="#713f12">${s.pExit}</text>

        <!-- Animated Primary Walk Path -->
        <path d="M 334 116 L 252 116 L 252 194" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M 334 116 L 252 116 L 252 194" />
        </circle>

        <!-- Konbini -->
        <circle cx="252" cy="156" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(376, 174)">
          <rect x="-88" y="-14" width="176" height="28" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.4" font-weight="800" fill="#065f46">${s.konbini1}</text>
        </g>

        <!-- Walk Pill -->
        <g transform="translate(292, 86)">
          <rect x="-48" y="-10" width="96" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${s.seg1}</text>
        </g>

        <!-- Hotel Pin & Card -->
        <circle cx="252" cy="198" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="252" cy="198" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="252" y="202" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="138" y="218" width="228" height="46" rx="9" fill="#1d4ed8" />
        <text x="252" y="237" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${s.hTitle}</text>
        <text x="252" y="254" text-anchor="middle" font-size="10.2" fill="#dbeafe">${s.hSub}</text>
      </svg>
    `;
  }

  if (s.layout === "taiko-west-apt") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${s.hTitle} 周邊雙車站關係動畫圖">
        ${compass}
        <line x1="422" y1="16" x2="422" y2="272" stroke="#cbd5e1" stroke-width="9" stroke-dasharray="8 5" />
        <line x1="40" y1="116" x2="430" y2="116" stroke="#e2e8f0" stroke-width="20" stroke-linecap="round" />
        <line x1="40" y1="116" x2="400" y2="116" stroke="#fda4af" stroke-width="4.5" />
        <line x1="226" y1="116" x2="226" y2="202" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" />

        <!-- Secondary Connector from JR Nagoya -->
        <line x1="330" y1="116" x2="226" y2="116" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 4" />
        <line x1="226" y1="110" x2="236" y2="50" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" />

        <!-- Top Secondary -->
        <rect x="148" y="16" width="180" height="32" rx="7" fill="#334155" />
        <text x="238" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${s.subN}</text>

        <!-- West Primary: Taiko-dori Station -->
        <rect x="16" y="86" width="146" height="56" rx="10" fill="#0f172a" />
        <text x="89" y="106" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">🥇 ${s.pTitle}</text>
        <rect x="30" y="113" width="118" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="89" y="128" text-anchor="middle" font-size="10.6" font-weight="800" fill="#713f12">${s.pExit}</text>

        <!-- East Secondary: JR Nagoya -->
        <rect x="328" y="88" width="138" height="46" rx="9" fill="#334155" />
        <text x="397" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${s.subE}</text>
        <rect x="340" y="111" width="114" height="17" rx="4" fill="#f1f5f9" />
        <text x="397" y="123" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">${s.subESub}</text>
        <text x="282" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">${s.subWalkE}</text>

        <!-- Animated Walk from Taiko-dori -->
        <path d="M 162 116 L 226 116 L 226 194" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="2.6s" repeatCount="indefinite" path="M 162 116 L 226 116 L 226 194" />
        </circle>

        <!-- Konbini -->
        <circle cx="226" cy="154" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(358, 168)">
          <rect x="-88" y="-14" width="176" height="28" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.4" font-weight="800" fill="#065f46">${s.konbini1}</text>
        </g>

        <g transform="translate(154, 166)">
          <rect x="-36" y="-10" width="72" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${s.seg1}</text>
        </g>

        <!-- Hotel Pin & Card -->
        <circle cx="226" cy="198" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="226" cy="198" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="226" y="202" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="112" y="218" width="228" height="46" rx="9" fill="#1d4ed8" />
        <text x="226" y="237" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${s.hTitle}</text>
        <text x="226" y="254" text-anchor="middle" font-size="10.2" fill="#dbeafe">${s.hSub}</text>
      </svg>
    `;
  }

  if (s.layout === "sakura-north") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${s.hTitle} 周邊雙車站關係動畫圖">
        ${compass}
        <!-- Subway Lines -->
        <line x1="60" y1="226" x2="430" y2="226" stroke="#fda4af" stroke-width="4.5" />
        <path d="M 92 200 L 92 52" fill="none" stroke="#fcd34d" stroke-width="4.5" />
        <path d="M 164 206 L 228 206 L 228 96 L 280 96" fill="none" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Secondary Connectors -->
        <line x1="268" y1="88" x2="158" y2="42" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" />
        <line x1="296" y1="108" x2="380" y2="210" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" />

        <!-- Secondary NW: Kamejima -->
        <rect x="20" y="16" width="142" height="42" rx="8" fill="#334155" />
        <text x="91" y="33" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">${s.subNW}</text>
        <rect x="32" y="37" width="118" height="16" rx="4" fill="#f1f5f9" />
        <text x="91" y="48.5" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">${s.subNWSub}</text>

        <!-- Secondary SE: Kokusai Center -->
        <rect x="318" y="210" width="146" height="44" rx="8" fill="#334155" />
        <text x="391" y="227" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">${s.subSE}</text>
        <rect x="330" y="232" width="122" height="16" rx="4" fill="#f1f5f9" />
        <text x="391" y="243.5" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">${s.subSESub}</text>

        <!-- Primary SW: Subway/JR Nagoya -->
        <rect x="18" y="182" width="148" height="56" rx="10" fill="#0f172a" />
        <text x="92" y="202" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🥇 ${s.pTitle}</text>
        <rect x="28" y="209" width="128" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="92" y="224" text-anchor="middle" font-size="10.2" font-weight="800" fill="#713f12">${s.pExit}</text>

        <!-- Animated Walk -->
        <path d="M 166 206 L 228 206 L 228 96 L 278 96" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="3.0s" repeatCount="indefinite" path="M 166 206 L 228 206 L 228 96 L 278 96" />
        </circle>

        <!-- Konbini -->
        <circle cx="228" cy="154" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(348, 154)">
          <rect x="-92" y="-14" width="184" height="28" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.4" font-weight="800" fill="#065f46">${s.konbini1}</text>
        </g>

        <g transform="translate(182, 136)">
          <rect x="-36" y="-10" width="72" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${s.seg1}</text>
        </g>

        <!-- Hotel Pin & Card -->
        <circle cx="286" cy="96" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="286" cy="96" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="286" y="100" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="192" y="28" width="218" height="46" rx="9" fill="#1d4ed8" />
        <text x="301" y="47" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${s.hTitle}</text>
        <text x="301" y="64" text-anchor="middle" font-size="10" fill="#dbeafe">${s.hSub}</text>
      </svg>
    `;
  }

  if (s.layout === "sakura-east") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${s.hTitle} 周邊雙車站關係動畫圖">
        ${compass}
        <!-- Sakura-dori Ave + Unimall Underground + Sakuradori Line -->
        <line x1="40" y1="118" x2="430" y2="118" stroke="#e2e8f0" stroke-width="20" stroke-linecap="round" />
        <line x1="40" y1="118" x2="420" y2="118" stroke="#fda4af" stroke-width="4.5" />
        <line x1="240" y1="118" x2="240" y2="202" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" />
        <text x="236" y="76" text-anchor="middle" font-size="10" font-weight="700" fill="#be123c">← 櫻通大道・Unimall地下街連通 →</text>

        <!-- Landmark Top -->
        <rect x="140" y="18" width="204" height="30" rx="7" fill="#fffbeb" stroke="#fcd34d" stroke-width="1.5" />
        <text x="242" y="37" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400e">${s.landmarkTop}</text>

        <!-- Secondary Connector to Kokusai Center -->
        <line x1="240" y1="118" x2="328" y2="118" stroke="#64748b" stroke-width="2.5" stroke-dasharray="5 4" />
        <text x="286" y="142" text-anchor="middle" font-size="9.8" font-weight="800" fill="#334155">${s.subWalkE}</text>

        <!-- West Station: Nagoya Sakura-dori -->
        <rect x="16" y="88" width="150" height="56" rx="10" fill="#0f172a" />
        <text x="91" y="108" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">${s.pTitle}</text>
        <rect x="26" y="115" width="130" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="91" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="#713f12">${s.pExit}</text>

        <!-- East Station: Kokusai Center -->
        <rect x="326" y="90" width="142" height="48" rx="9" fill="#334155" />
        <text x="397" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${s.subE}</text>
        <rect x="338" y="114" width="118" height="17" rx="4" fill="#f1f5f9" />
        <text x="397" y="126" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">${s.subESub}</text>

        <!-- Animated Walk -->
        <path d="M 166 118 L 240 118 L 240 194" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="2.8s" repeatCount="indefinite" path="M 166 118 L 240 118 L 240 194" />
        </circle>

        <!-- Konbini -->
        <circle cx="240" cy="156" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(110, 180)">
          <rect x="-88" y="-14" width="176" height="28" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.2" font-weight="800" fill="#065f46">${s.konbini1}</text>
        </g>

        <g transform="translate(202, 98)">
          <rect x="-36" y="-10" width="72" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${s.seg1}</text>
        </g>

        <!-- Hotel Pin & Card -->
        <circle cx="240" cy="198" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="240" cy="198" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="240" y="202" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="128" y="218" width="224" height="46" rx="9" fill="#1d4ed8" />
        <text x="240" y="237" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${s.hTitle}</text>
        <text x="240" y="254" text-anchor="middle" font-size="10.2" fill="#dbeafe">${s.hSub}</text>
      </svg>
    `;
  }

  if (s.layout === "sakae-hisaya") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${s.hTitle} 周邊雙車站關係動畫圖">
        ${compass}
        <!-- North Sakuradori Line & South Higashiyama Line -->
        <line x1="40" y1="38" x2="420" y2="38" stroke="#fda4af" stroke-width="4.5" />
        <line x1="40" y1="242" x2="440" y2="242" stroke="#fcd34d" stroke-width="5" />
        <line x1="240" y1="38" x2="240" y2="242" stroke="#e2e8f0" stroke-width="22" stroke-linecap="round" />

        <!-- Top Secondary: Hisaya-odori Station -->
        <rect x="132" y="14" width="216" height="46" rx="9" fill="#334155" />
        <text x="240" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${s.subN}</text>
        <rect x="144" y="37" width="192" height="17" rx="4" fill="#f1f5f9" />
        <text x="240" y="49" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">${s.subNSub}</text>

        <!-- Connector North -->
        <line x1="240" y1="92" x2="240" y2="62" stroke="#64748b" stroke-width="2.5" stroke-dasharray="4 4" />
        <text x="314" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">${s.subWalkN}</text>

        <!-- Landmarks -->
        <rect x="18" y="190" width="118" height="30" rx="6" fill="#f1f5f9" stroke="#cbd5e1" />
        <text x="77" y="209" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">🛍️ 唐吉訶德榮本店</text>
        <rect x="342" y="190" width="120" height="30" rx="6" fill="#eff6ff" stroke="#93c5fd" />
        <text x="402" y="209" text-anchor="middle" font-size="10.2" font-weight="700" fill="#1d4ed8">✨ 綠洲21 (4A出口)</text>

        <!-- Animated Walk from Sakae Station -->
        <path d="M 240 218 L 240 154" fill="none" stroke="#2563eb" stroke-width="4.5" stroke-linecap="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="2.1s" repeatCount="indefinite" path="M 240 218 L 240 154" />
        </circle>

        <g transform="translate(318, 174)">
          <rect x="-52" y="-11" width="104" height="22" rx="11" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.5" font-weight="800" fill="#1d4ed8">${s.seg1}</text>
        </g>

        <!-- Primary Bottom: Sakae Station -->
        <rect x="158" y="218" width="164" height="56" rx="10" fill="#0f172a" />
        <text x="240" y="238" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🥇 ${s.pTitle}</text>
        <rect x="176" y="245" width="128" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="240" y="260" text-anchor="middle" font-size="10.6" font-weight="800" fill="#713f12">${s.pExit}</text>

        <!-- Combined Hotel + 1F Konbini in Center -->
        <circle cx="240" cy="152" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="240" cy="152" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="240" y="156" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="122" y="92" width="236" height="48" rx="10" fill="#1d4ed8" />
        <text x="240" y="111" text-anchor="middle" font-size="12" font-weight="800" fill="#ffffff">${s.hTitle}</text>
        <rect x="138" y="117" width="204" height="18" rx="4" fill="#ecfdf5" />
        <text x="240" y="130" text-anchor="middle" font-size="10.4" font-weight="800" fill="#065f46">${s.konbini1F}</text>
      </svg>
    `;
  }

  if (s.layout === "fushimi-hub") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${s.hTitle} 周邊雙車站關係動畫圖">
        ${compass}
        <!-- Higashiyama Line Horizontal -->
        <line x1="36" y1="120" x2="444" y2="120" stroke="#e2e8f0" stroke-width="20" stroke-linecap="round" />
        <line x1="36" y1="120" x2="444" y2="120" stroke="#fcd34d" stroke-width="4.5" />
        <line x1="234" y1="120" x2="234" y2="196" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" />

        <!-- Top Reference -->
        <rect x="148" y="16" width="184" height="32" rx="7" fill="#334155" />
        <text x="240" y="36" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">${s.subTop}</text>
        <line x1="238" y1="48" x2="234" y2="114" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4" />

        <!-- Primary Station Left: Fushimi -->
        <rect x="16" y="88" width="146" height="56" rx="10" fill="#0f172a" />
        <text x="89" y="108" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🥇 ${s.pTitle}</text>
        <rect x="30" y="115" width="118" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="89" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#713f12">${s.pExit}</text>

        <!-- Secondary Station Right -->
        <rect x="326" y="90" width="140" height="48" rx="9" fill="#334155" />
        <text x="396" y="108" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">${s.subRight}</text>
        <rect x="338" y="114" width="116" height="17" rx="4" fill="#f1f5f9" />
        <text x="396" y="126" text-anchor="middle" font-size="9.8" font-weight="800" fill="#0f172a">${s.subRightSub}</text>
        <line x1="234" y1="120" x2="326" y2="120" stroke="#64748b" stroke-width="2.2" stroke-dasharray="4 4" />

        <!-- Animated Walk -->
        <path d="M 162 120 L 234 120 L 234 192" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="2.7s" repeatCount="indefinite" path="M 162 120 L 234 120 L 234 192" />
        </circle>

        <!-- Konbini -->
        <circle cx="234" cy="156" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(366, 168)">
          <rect x="-90" y="-14" width="180" height="28" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.2" font-weight="800" fill="#065f46">${s.konbini1}</text>
        </g>

        <g transform="translate(198, 96)">
          <rect x="-34" y="-10" width="68" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">${s.seg1}</text>
        </g>

        <!-- Landmark Note -->
        <rect x="16" y="168" width="166" height="26" rx="6" fill="#fffbeb" stroke="#fcd34d" />
        <text x="99" y="185" text-anchor="middle" font-size="9.8" font-weight="800" fill="#92400e">${s.landmarkBot}</text>

        <!-- Hotel Pin & Card -->
        <circle cx="234" cy="196" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="234" cy="196" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="234" y="200" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="122" y="216" width="224" height="46" rx="9" fill="#1d4ed8" />
        <text x="234" y="235" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">${s.hTitle}</text>
        <text x="234" y="252" text-anchor="middle" font-size="10.2" fill="#dbeafe">${s.hSub}</text>
      </svg>
    `;
  }

  if (s.layout === "nakamura-koen") {
    return `
      <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="Central Nagoya Residence 周邊雙車站動畫圖">
        ${compass}
        <line x1="36" y1="222" x2="444" y2="222" stroke="#fcd34d" stroke-width="6" />
        <text x="366" y="266" text-anchor="middle" font-size="10" font-weight="800" fill="#b45309">東山線 7 分直達名古屋站 →</text>
        <path d="M 190 206 L 190 96 L 116 96" fill="none" stroke="#e2e8f0" stroke-width="18" stroke-linecap="round" stroke-linejoin="round" />

        <!-- Secondary East: Nakamura Nisseki -->
        <rect x="318" y="196" width="144" height="44" rx="8" fill="#334155" />
        <text x="390" y="213" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">🥈 東山線 中村日赤站</text>
        <rect x="332" y="218" width="116" height="16" rx="4" fill="#f1f5f9" />
        <text x="390" y="229.5" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">東側步行 9 分鐘</text>

        <!-- Primary Station -->
        <rect x="116" y="200" width="148" height="54" rx="10" fill="#0f172a" />
        <text x="190" y="220" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🥇 地鐵 中村公園站</text>
        <rect x="134" y="227" width="112" height="21" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
        <text x="190" y="241" text-anchor="middle" font-size="10.5" font-weight="800" fill="#713f12">2號出口 (走2分)</text>

        <!-- Animated Walk -->
        <path d="M 190 200 L 190 96 L 120 96" fill="none" stroke="#2563eb" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
        <circle r="6.5" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5">
          <animateMotion dur="2.5s" repeatCount="indefinite" path="M 190 200 L 190 96 L 120 96" />
        </circle>

        <circle cx="190" cy="152" r="7" fill="#10b981" stroke="#ffffff" stroke-width="2" />
        <g transform="translate(308, 152)">
          <rect x="-86" y="-14" width="172" height="28" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10.5" font-weight="800" fill="#065f46">🏪 全家 ＆ 7-11 (出站30秒)</text>
        </g>

        <g transform="translate(174, 68)">
          <rect x="-46" y="-10" width="92" height="20" rx="10" fill="#ffffff" stroke="#93c5fd" stroke-width="1.5" />
          <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#1d4ed8">🚶 步行 2 分 (150m)</text>
        </g>

        <circle cx="112" cy="96" r="14" fill="#2563eb" class="anim-pulse-circle" />
        <circle cx="112" cy="96" r="11" fill="#1d4ed8" stroke="#ffffff" stroke-width="2.5" />
        <text x="112" y="100" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">★</text>
        <rect x="18" y="114" width="160" height="44" rx="9" fill="#1d4ed8" />
        <text x="98" y="133" text-anchor="middle" font-size="11" font-weight="800" fill="#ffffff">⑲ Central Residence</text>
        <text x="98" y="149" text-anchor="middle" font-size="9.8" fill="#dbeafe">120㎡包層｜大樓有電梯</text>
      </svg>
    `;
  }

  // Osaka ESLEAD Tsuruhashi
  return `
    <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="ESLEAD HOTEL 大阪鶴橋周邊雙車站動畫圖">
      ${compass}
      <line x1="24" y1="152" x2="452" y2="152" stroke="#e2e8f0" stroke-width="22" stroke-linecap="round" />
      <line x1="24" y1="152" x2="452" y2="152" stroke="#f472b6" stroke-width="4" />
      <line x1="418" y1="24" x2="418" y2="262" stroke="#cbd5e1" stroke-width="9" stroke-dasharray="7 5" />

      <!-- Secondary West: Tanimachi 9-chome -->
      <rect x="18" y="218" width="164" height="42" rx="8" fill="#334155" />
      <text x="100" y="235" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">🥈 谷町九丁目站 (千日前線)</text>
      <rect x="32" y="239" width="136" height="16" rx="4" fill="#f1f5f9" />
      <text x="100" y="250.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">西走 10 分｜搭車2站到黑門</text>

      <!-- Secondary East: JR & Kintetsu Tsuruhashi -->
      <rect x="322" y="218" width="144" height="42" rx="8" fill="#334155" />
      <text x="394" y="235" text-anchor="middle" font-size="10.5" font-weight="800" fill="#ffffff">🥈 JR環狀線・近鐵 鶴橋站</text>
      <rect x="336" y="239" width="116" height="16" rx="4" fill="#f1f5f9" />
      <text x="394" y="250.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0f172a">東走 3 分｜關空快速直達</text>

      <!-- Straight 1-min Animated Walk -->
      <path d="M 304 152 L 106 152" fill="none" stroke="#059669" stroke-width="4.5" stroke-linecap="round" class="anim-walk-line" />
      <circle r="6.5" fill="#059669" stroke="#ffffff" stroke-width="2.5">
        <animateMotion dur="2.1s" repeatCount="indefinite" path="M 304 152 L 106 152" />
      </circle>

      <!-- Primary Station: Subway Tsuruhashi Exit 4 -->
      <rect x="300" y="118" width="146" height="56" rx="10" fill="#0f172a" />
      <text x="373" y="138" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">🥇 地鐵千日前線 鶴橋站</text>
      <rect x="318" y="145" width="110" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
      <text x="373" y="160" text-anchor="middle" font-size="10.8" font-weight="800" fill="#713f12">4號出口 (走1分)</text>

      <!-- Konbini -->
      <circle cx="208" cy="152" r="7.5" fill="#10b981" stroke="#ffffff" stroke-width="2" />
      <g transform="translate(212, 88)">
        <rect x="-88" y="-19" width="176" height="36" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
        <text x="0" y="-3" text-anchor="middle" font-size="10.8" font-weight="800" fill="#065f46">🏪 全家 鶴橋站前店 (30秒)</text>
        <text x="0" y="11" text-anchor="middle" font-size="10" font-weight="700" fill="#047857">＋ Lawson 100 生鮮百元超商</text>
      </g>

      <g transform="translate(206, 182)">
        <rect x="-52" y="-10" width="104" height="20" rx="10" fill="#ffffff" stroke="#6ee7b7" stroke-width="1.5" />
        <text x="0" y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">🚶 直走 1 分 (110m)</text>
      </g>

      <!-- Hotel Pin -->
      <circle cx="96" cy="152" r="14" fill="#10b981" class="anim-pulse-circle" />
      <circle cx="96" cy="152" r="11" fill="#059669" stroke="#ffffff" stroke-width="2.5" />
      <text x="96" y="156" text-anchor="middle" font-size="11" fill="#ffffff" font-weight="800">✓</text>
      <rect x="16" y="34" width="170" height="44" rx="9" fill="#059669" />
      <text x="101" y="53" text-anchor="middle" font-size="11.5" font-weight="800" fill="#ffffff">✅ ESLEAD 大阪鶴橋</text>
      <text x="101" y="69" text-anchor="middle" font-size="10" fill="#d1fae5">前 3 晚已訂妥｜出站 1 分鐘</text>
    </svg>
  `;
}

// ==================== 狀態管理 ＆ 車站距離搜尋引擎（選項1＋方案A） ====================
let currentTab = "itinerary";
let selectedDay = 1;
let showAllDays = false;
let hotelFilter = "nagoya";
let hotelSort = "rec";
let selectedHotelId = "comfort";
let hotelsViewMode = "cockpit"; // "cockpit" (Zero-Scroll Default) | "list" (Full List)
let cockpitMapMode = "global";  // "global" (Default) | "schematic" | "gmap"
let spotFilter = "all";

// Option 1 + Plan A State: Target Station Center + Distance Radius (km) + Keyword Filter + Keypad Page + Live Overpass OSM Pool
let searchStationKey = "meieki";
let searchRadiusKm = 3.0;
let hotelKeyword = "";
let keypadPage = 0;
let overpassFetching = false;
let overpassLastSource = "builtin"; // "builtin" | "osm"
let overpassDiscoveredHotels = [];
const overpassCacheByStation = {};
let overpassDebounceTimer = null;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

let checklistState = loadChecklist();

function loadChecklist() {
  const init = {};
  CHECKLIST_ITEMS.forEach(item => {
    init[item.id] = item.defaultDone;
  });
  try {
    const saved = localStorage.getItem("nagoya2027_checklist_v2");
    if (saved) {
      const parsed = JSON.parse(saved);
      Object.keys(init).forEach(k => {
        if (k in parsed) init[k] = parsed[k];
      });
    }
  } catch (e) {}
  return init;
}

function saveChecklist() {
  try {
    localStorage.setItem("nagoya2027_checklist_v2", JSON.stringify(checklistState));
  } catch (e) {}
}

// ==================== 名古屋全局地鐵 × 基準車站圓心 × 動態距離搜尋大地圖引擎 ====================
let metroHotelId = "comfort";
let metroSpotId = "shirakawa";
let hotelsGlobalMode = "all"; // "all", "day4"~"day10", or any spotId

const DAY_TO_METRO_SPOT = {
  4: "day4",
  5: "day5",
  6: "day6",
  7: "day7",
  8: "day8",
  9: "day9",
  10: "day10"
};

// Wide-Aspect 820 x 440 Global Subway Schematic Grid (Fits 100% in 1 Viewport on Phone & Desktop!)
const METRO_COORDS = {
  shinosaka: [36, 186],
  shirakawa: [163, 45],
  bokka: [342, 45],
  gifu_hwy: [252, 88],
  nakamura: [64, 116],
  kamejima: [156, 116],
  taikodori: [128, 186],
  meieki: [252, 186],
  kokusai: [354, 186],
  marunouchi: [424, 186],
  hisaya: [520, 186],
  castle: [520, 68],
  fushimi: [424, 264],
  sakae: [520, 264],
  fujigaoka: [646, 264],
  ghibli: [754, 264],
  osu: [424, 330],
  kamimaezu: [520, 330],
  kanayama: [520, 372],
  atsuta: [616, 372],
  legoland: [252, 414],
  port: [520, 414],
  airport: [716, 414]
};

// Selectable Reference Station Centers for Option 1 Radius Search
const STATION_CENTERS = [
  { key: "meieki",      label: "📍 JR名古屋站",      shortName: "JR名古屋站",   fullLabel: "JR／地鐵 名古屋站",      jpStationName: "名古屋駅",     lat: 35.1709, lng: 136.8815, metroNode: "meieki",     hub: "meieki_taiko", zone: "taiko" },
  { key: "any_station", label: "🚇 任一最近站口",    shortName: "任一地鐵/JR站", fullLabel: "任一最近地鐵／JR站口",  jpStationName: "名古屋駅",     lat: 35.1709, lng: 136.8815, metroNode: "meieki",     hub: "meieki_taiko", zone: "taiko", isAny: true },
  { key: "taikodori",   label: "🔴 太閤通站",        shortName: "太閤通站",     fullLabel: "櫻通線 太閤通站",        jpStationName: "太閤通駅",     lat: 35.1675, lng: 136.8729, metroNode: "taikodori",  hub: "taikodori",    zone: "taiko" },
  { key: "kamejima",    label: "🟡 龜島站",          shortName: "龜島站",       fullLabel: "東山線 龜島站",          jpStationName: "亀島駅",       lat: 35.1775, lng: 136.8766, metroNode: "kamejima",   hub: "kamejima",     zone: "taiko" },
  { key: "kokusai",     label: "🔴 國際中心站",      shortName: "國際中心站",   fullLabel: "櫻通線 國際中心站",      jpStationName: "国際センター駅",lat: 35.1722, lng: 136.8893, metroNode: "kokusai",    hub: "kokusai",      zone: "sakura" },
  { key: "fushimi",     label: "🟡 伏見站(科學館)",  shortName: "伏見站",       fullLabel: "東山/鶴舞線 伏見站",     jpStationName: "伏見駅",       lat: 35.1693, lng: 136.8974, metroNode: "fushimi",    hub: "fushimi",      zone: "sakae" },
  { key: "sakae",       label: "🛍️ 榮站(綠洲21)",    shortName: "榮站",         fullLabel: "東山/名城線 榮站",       jpStationName: "栄駅",         lat: 35.1699, lng: 136.9086, metroNode: "sakae",      hub: "sakae",        zone: "sakae" },
  { key: "hisaya",      label: "🟣 久屋大通站",      shortName: "久屋大通站",   fullLabel: "櫻通/名城線 久屋大通站", jpStationName: "久屋大通駅",   lat: 35.1738, lng: 136.9083, metroNode: "hisaya",     hub: "sakae",        zone: "sakae" },
  { key: "marunouchi",  label: "🔴 丸之內站",        shortName: "丸之內站",     fullLabel: "櫻通/鶴舞線 丸之內站",   jpStationName: "丸の内駅",     lat: 35.1753, lng: 136.8976, metroNode: "marunouchi", hub: "kokusai",      zone: "sakura" },
  { key: "osu",         label: "🏮 大須觀音站",      shortName: "大須觀音站",   fullLabel: "鶴舞線 大須觀音站",      jpStationName: "大須観音駅",   lat: 35.1597, lng: 136.8981, metroNode: "osu",        hub: "fushimi",      zone: "sakae" },
  { key: "kamimaezu",   label: "🟣 上前津站(大須)",  shortName: "上前津站",     fullLabel: "名城/鶴舞線 上前津站",   jpStationName: "上前津駅",     lat: 35.1573, lng: 136.9070, metroNode: "kamimaezu",  hub: "sakae",        zone: "sakae" },
  { key: "kanayama",    label: "🚆 金山站(名鐵/JR)", shortName: "金山站",       fullLabel: "名鐵/JR/名港線 金山站",  jpStationName: "金山駅",       lat: 35.1430, lng: 136.9009, metroNode: "kanayama",   hub: "sakae",        zone: "sakae" },
  { key: "nakamura",    label: "🟡 中村公園站",      shortName: "中村公園站",   fullLabel: "東山線 中村公園站",      jpStationName: "中村公園駅",   lat: 35.1714, lng: 136.8549, metroNode: "nakamura",   hub: "nakamura",     zone: "taiko" },
  { key: "castle",      label: "🏯 名古屋城站",      shortName: "名古屋城站",   fullLabel: "名城線 名古屋城站",      jpStationName: "名古屋城駅",   lat: 35.1818, lng: 136.9056, metroNode: "castle",     hub: "sakae",        zone: "sakae" }
];

const PHYSICAL_STATIONS = STATION_CENTERS.filter(s => !s.isAny);

function getStationCenterObj(key) {
  return STATION_CENTERS.find(s => s.key === key) || STATION_CENTERS[0];
}

function calcGeoDistKm(lat1, lng1, lat2, lng2) {
  const toRad = deg => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return 6371 * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function fmtKm(km) {
  if (km < 1) return km.toFixed(2);
  return Number(km.toFixed(2)).toString();
}

function calcBearingCompass(fromLat, fromLng, toLat, toLng) {
  const dy = toLat - fromLat;
  const dx = (toLng - fromLng) * Math.cos((fromLat * Math.PI) / 180);
  const angle = (Math.atan2(dx, dy) * 180) / Math.PI; // 0 = N, 90 = E
  const norm = (angle + 360) % 360;
  const dirs = ["北", "東北", "東", "東南", "南", "西南", "西", "西北"];
  return dirs[Math.round(norm / 45) % 8];
}

function getNearestTwoStations(lat, lng) {
  const ranked = PHYSICAL_STATIONS.map(st => ({
    st,
    distKm: calcGeoDistKm(lat, lng, st.lat, st.lng)
  })).sort((a, b) => a.distKm - b.distKm);
  return [ranked[0], ranked[1]];
}

// Plan A Layer 1: Built-in Verified Real Nagoya Hotels Across Stations & Distances (0ms Instant Discovery + Offline Fallback!)
const VERIFIED_EXTRA_HOTELS_RAW = [
  {
    id: "map-jr-gatetower",
    shortLabel: "JR門樓",
    name: "名古屋 JR 門樓飯店（Nagoya JR Gate Tower Hotel）",
    jpName: "名古屋JRゲートタワーホテル",
    lat: 35.1717,
    lng: 136.8825,
    nearestExitKm: 0.08,
    minPriceYen: 38000,
    priceRange: "約 ¥38,000–¥56,000 / 晚（JR名古屋站直結・下樓即搭車）",
    kidRule: "小學生（12歲以下）不佔床免費同住（每床1名）！15F大廳電梯直通JR名古屋站與高島屋",
    roomPlan: "訂 2–3 間雙床／三人房；D4 新幹線出改札口不用出室外直接搭電梯進飯店寄行李！"
  },
  {
    id: "map-marriott-associa",
    shortLabel: "名駅萬豪",
    name: "名古屋萬豪酒店（Nagoya Marriott Associa Hotel）",
    jpName: "名古屋マリオットアソシアホテル",
    lat: 35.1707,
    lng: 136.8824,
    nearestExitKm: 0.05,
    minPriceYen: 45000,
    priceRange: "約 ¥45,000–¥68,000 / 晚（JR名古屋站正上方直結地標）",
    kidRule: "小學生（12歲以下）同床免費！高樓層景觀房俯瞰新幹線與名古屋夜景",
    roomPlan: "預算充裕想住車站正上方五星級首選，訂 2 間家庭雙床／加床房"
  },
  {
    id: "map-meitetsu-grand",
    shortLabel: "名鐵格蘭",
    name: "名鐵格蘭飯店（Meitetsu Grand Hotel）",
    jpName: "名鉄グランドホテル",
    lat: 35.1691,
    lng: 136.8837,
    nearestExitKm: 0.12,
    minPriceYen: 23000,
    priceRange: "約 ¥23,000–¥34,000 / 晚（名鐵百貨＆巴士總站直結！）",
    kidRule: "小學生同床依房型優惠；電梯下樓直接就是「吉卜力直達巴士站」與「名鐵 μ-SKY 機場月台」！",
    roomPlan: "老牌寬敞雙床／三人／四人房型齊全，D6 去吉卜力與 D10 去中部機場 0 分鐘轉乘"
  },
  {
    id: "map-meitetsu-shinkansen",
    shortLabel: "名鐵西口",
    name: "名鐵 INN 名古屋站新幹線口",
    jpName: "名鉄イン名古屋駅新幹線口",
    lat: 35.1712,
    lng: 136.8778,
    nearestExitKm: 0.28,
    minPriceYen: 21500,
    priceRange: "約 ¥21,500–¥31,000 / 晚（太閤通口走4分・全室浴廁分離！）",
    kidRule: "小學生（12歲以下）每床免費同睡 1 名！全室獨立淋浴洗身區＋大窗景超受親子好評",
    roomPlan: "訂 3 間雙床房（或雙床＋單人），1F 旁就是 Lawson 超商，去 D9 合掌村點燈集合走 4 分鐘"
  },
  {
    id: "map-viainn-tsubaki",
    shortLabel: "Via椿町",
    name: "Via Inn 名古屋站前椿町（JR西日本集團）",
    jpName: "ヴィアイン名古屋駅前椿町",
    lat: 35.1695,
    lng: 136.8783,
    nearestExitKm: 0.28,
    minPriceYen: 20500,
    priceRange: "約 ¥20,500–¥29,500 / 晚（太閤通口走4分・小學生免費同床）",
    kidRule: "小學生（12歲以下）同床免費（1床1名）！JR西日本旗下安心連鎖，樓下即超商",
    roomPlan: "訂 3 間雙床房，位置正處太閤通口核心，D5 玩雪＆D9 點燈巴士集合超近"
  },
  {
    id: "map-viainn-shinkansen",
    shortLabel: "Via新幹線",
    name: "Via Inn 名古屋新幹線口",
    jpName: "ヴィアイン名古屋新幹線口",
    lat: 35.1684,
    lng: 136.8777,
    nearestExitKm: 0.34,
    minPriceYen: 19500,
    priceRange: "約 ¥19,500–¥28,000 / 晚（太閤通口走4分・太閤通站走6分）",
    kidRule: "小學生（12歲以下）每張床免費帶 1 名同床！房價實惠穩定",
    roomPlan: "訂 3 間雙床房，緊鄰相鐵與大和魯內太閤通口館"
  },
  {
    id: "map-sanco-shinkansen",
    shortLabel: "三交ANNEX",
    name: "三交 Inn 名古屋新幹線口 ANNEX",
    jpName: "三交イン名古屋新幹線口ANNEX",
    lat: 35.1701,
    lng: 136.8784,
    nearestExitKm: 0.25,
    minPriceYen: 18500,
    priceRange: "約 ¥18,500–¥27,000 / 晚（太閤通口過馬路走3分即達）",
    kidRule: "小學生以下同床優惠（依房型床數），大廳提供自選枕頭吧與免費咖啡",
    roomPlan: "平價省預算好選擇，下樓走路 2–3 分鐘就到太閤通口巴士上車處"
  },
  {
    id: "map-apa-ekikita",
    shortLabel: "APA名駅北",
    name: "APA Hotel 名古屋站新幹線口北",
    jpName: "アパホテル〈名古屋駅新幹線口北〉",
    lat: 35.1727,
    lng: 136.8787,
    nearestExitKm: 0.32,
    minPriceYen: 18000,
    priceRange: "約 ¥18,000–¥27,000 / 晚（太閤通口走4分・附設大浴場）",
    kidRule: "⚠️ 注意：APA 規定未就學幼兒同床免費，小學生（6–10歲）需算大人人數計費！",
    roomPlan: "館內有玄要之湯大浴場，因小學生算佔床建議訂 3–4 間房並與 Comfort / 東橫INN 比總價"
  },
  {
    id: "map-mitsui-premier",
    shortLabel: "三井尊貴",
    name: "三井花園飯店 名古屋尊貴（Mitsui Garden Premier）",
    jpName: "三井ガーデンホテル名古屋プレミア",
    lat: 35.1703,
    lng: 136.8858,
    nearestExitKm: 0.30,
    minPriceYen: 31000,
    priceRange: "約 ¥31,000–¥45,000 / 晚（地下街直通免淋雨・18F雲海大浴場）",
    kidRule: "未就學免費、小學生視方案；全程走地下街直通飯店大樓（Symphony豐田大樓）完全不吹冷風！",
    roomPlan: "高樓層景觀＋大浴場質感極佳，步行去 KAKO 花車本店吃吐司僅 4 分鐘"
  },
  {
    id: "map-royalpark-canvas",
    shortLabel: "皇家花園",
    name: "皇家花園坎瓦斯飯店 名古屋（Royal Park Canvas）",
    jpName: "ザ ロイヤルパーク キャンバス 名古屋",
    lat: 35.1715,
    lng: 136.8859,
    nearestExitKm: 0.28,
    minPriceYen: 23500,
    priceRange: "約 ¥23,500–¥34,000 / 晚（Unimall地下街U10口旁・附大浴場）",
    kidRule: "小學生（12歲以下）每床免費帶 1 名同床！館內有大浴場，1F 就是全家超商",
    roomPlan: "訂 2–3 間雙床／三人房，位於名古屋站與國際中心站之間，走地下街超輕鬆"
  },
  {
    id: "map-meitetsu-ekimae",
    shortLabel: "名鐵站前",
    name: "名鐵 INN 名古屋站前",
    jpName: "名鉄イン名古屋駅前",
    lat: 35.1751,
    lng: 136.8814,
    nearestExitKm: 0.36,
    minPriceYen: 18500,
    priceRange: "約 ¥18,500–¥26,500 / 晚（地鐵名古屋站1號口走4分・龜島站走7分）",
    kidRule: "小學生同床優惠，就在 ⑧ Vessel Campana 名古屋隔壁條街，價格親民",
    roomPlan: "訂 3 間雙床房，樓下順路有 7-11 與 AEON 商場（Noritake Garden 走路 5 分鐘！）"
  },
  {
    id: "map-meitetsu-sakura",
    shortLabel: "名鐵櫻通",
    name: "名鐵 INN 名古屋櫻通",
    jpName: "名鉄イン名古屋桜通",
    lat: 35.1722,
    lng: 136.8868,
    nearestExitKm: 0.30,
    minPriceYen: 19000,
    priceRange: "約 ¥19,000–¥27,500 / 晚（國際中心站走4分・JR櫻通口走5分）",
    kidRule: "小學生每床可同床 1 名，就在 ⑪ 東橫INN櫻通口新館旁邊，走 Unimall 地下街即達",
    roomPlan: "訂 3 間房，Day 7 早餐散步 3 分鐘就到 KAKO 花車本店"
  },
  {
    id: "map-nikko-style",
    shortLabel: "日航Style",
    name: "Nikko Style 名古屋（日航尚格設計飯店）",
    jpName: "ニッコースタイル名古屋",
    lat: 35.1707,
    lng: 136.8906,
    nearestExitKm: 0.32,
    minPriceYen: 32000,
    priceRange: "約 ¥32,000–¥46,000 / 晚（國際中心站走4分・全室30㎡寬敞大房！）",
    kidRule: "小學生（12歲以下）每床免費同睡 1 名！全室均一 30㎡＋乾濕三分離衛浴，空間感完勝商旅",
    roomPlan: "訂 3 間 30㎡ 雙床房住 9 人超舒適，走路 2 分鐘就到 KAKO 花車本店吐司！"
  },
  {
    id: "map-toyoko-meiekiminami",
    shortLabel: "東橫駅南",
    name: "東橫INN 名古屋名駅南",
    jpName: "東横INN名古屋名駅南",
    lat: 35.1636,
    lng: 136.8880,
    nearestExitKm: 0.68,
    minPriceYen: 16500,
    priceRange: "約 ¥16,500–¥23,500 / 晚（含9人免費早餐＋名古屋站免費接駁車！）",
    kidRule: "小學生（12歲以下）同床免費＋免費早餐！規模超大容量好訂，設有名古屋站免費接駁巴士",
    roomPlan: "訂 3 間雙床房總價超甜，若熱門日站前東橫滿房時是絕佳備案"
  },
  {
    id: "map-toyoko-marunouchi",
    shortLabel: "東橫丸內",
    name: "東橫INN 名古屋丸之內",
    jpName: "東横INN名古屋丸の内",
    lat: 35.1764,
    lng: 136.8962,
    nearestExitKm: 0.18,
    minPriceYen: 17500,
    priceRange: "約 ¥17,500–¥24,500 / 晚（丸之內站走2分・近名古屋城・含9人早餐）",
    kidRule: "小學生（12歲以下）同床免費＋免費早餐！搭櫻通線 2 站（3分鐘）直達名古屋站",
    roomPlan: "訂 3 間雙床房，安靜治安好且近名古屋城，CP 值極高"
  },
  {
    id: "map-dormy-sakae",
    shortLabel: "Dormy溫泉",
    name: "Dormy Inn PREMIUM 名古屋榮（天然溫泉錦鯱之湯）",
    jpName: "天然温泉 錦鯱の湯 ドーミーインPREMIUM名古屋栄",
    lat: 35.1695,
    lng: 136.9012,
    nearestExitKm: 0.32,
    minPriceYen: 26000,
    priceRange: "約 ¥26,000–¥38,000 / 晚（伏見站走4分・天然溫泉＋免費夜鳴拉麵！）",
    kidRule: "3–12歲同床酌收設施費（約¥3,000），但全團能泡天然溫泉＋免費冰棒養樂多＋宵夜拉麵小朋友超愛！",
    roomPlan: "就在 ⑮ Comfort伏見 旁邊，走路 6 分鐘直達 Day 8 科學博物館！"
  },
  {
    id: "map-kanko-fushimi",
    shortLabel: "觀光飯店",
    name: "名古屋觀光飯店（Nagoya Kanko Hotel）",
    jpName: "名古屋観光ホテル",
    lat: 35.1687,
    lng: 136.8955,
    nearestExitKm: 0.18,
    minPriceYen: 29000,
    priceRange: "約 ¥29,000–¥44,000 / 晚（伏見站走2分・皇室御用經典寬敞飯店）",
    kidRule: "小學生（12歲以下）同床免費！房間面積大，下樓散步 4 分鐘就到白川公園科學博物館",
    roomPlan: "訂 2–3 間寬敞雙床／三人房，伏見站東山線 1 站直達名古屋站或榮站"
  },
  {
    id: "map-courtyard-nagoya",
    shortLabel: "萬怡酒店",
    name: "名古屋萬怡酒店（Courtyard by Marriott Nagoya）",
    jpName: "コートヤード・バイ・マリオット名古屋",
    lat: 35.1674,
    lng: 136.8935,
    nearestExitKm: 0.42,
    minPriceYen: 34000,
    priceRange: "約 ¥34,000–¥49,000 / 晚（伏見站走6分・2022新穎國際五星質感）",
    kidRule: "12 歲以下兒童同床免費！位於堀川納屋橋旁，對面就是 MEGA 唐吉訶德生鮮大超市",
    roomPlan: "訂 2–3 間特大雙床房，近科學博物館與 KAKO 吐司"
  },
  {
    id: "map-sanco-fushimi",
    shortLabel: "三交伏見",
    name: "三交 Inn 名古屋伏見",
    jpName: "三交イン名古屋伏見",
    lat: 35.1689,
    lng: 136.8995,
    nearestExitKm: 0.20,
    minPriceYen: 17500,
    priceRange: "約 ¥17,500–¥25,500 / 晚（伏見站走3分・科學博物館散步5分！）",
    kidRule: "小學生同床優惠，地鐵東山線伏見站出站 3 分鐘，預算超親民",
    roomPlan: "訂 3 間房，Day 8 去科學博物館與大須觀音商店街走路就能到"
  },
  {
    id: "map-croom-hisaya",
    shortLabel: "西鐵Croom",
    name: "西鐵飯店 Croom 名古屋（久屋大通露天大浴場）",
    jpName: "西鉄ホテル クルーム 名古屋",
    lat: 35.1735,
    lng: 136.9070,
    nearestExitKm: 0.10,
    minPriceYen: 25000,
    priceRange: "約 ¥25,000–¥36,000 / 晚（久屋大通站4號口走1分・頂樓半露天大浴場）",
    kidRule: "小學生（12歲以下）每床免費同睡 1 名！頂樓大浴場超舒服，搭櫻通線 5 分鐘直達名古屋站",
    roomPlan: "訂 2–3 間雙床／加床房，下樓就是久屋大通公園電視塔與綠洲21"
  },
  {
    id: "map-forza-sakae",
    shortLabel: "Forza榮",
    name: "Hotel Forza 名古屋榮",
    jpName: "ホテルフォルツァ名古屋栄",
    lat: 35.1665,
    lng: 136.9073,
    nearestExitKm: 0.32,
    minPriceYen: 21000,
    priceRange: "約 ¥21,000–¥31,000 / 晚（榮站/矢場町走4分・松坂屋百貨旁！）",
    kidRule: "小學生（12歲以下）每張床免費同睡 1 名！房內附按摩靠墊，過馬路就是松坂屋＆PARCO",
    roomPlan: "訂 3 間雙床房（或三人房），逛榮商圈與去科學博物館、大須商圈極方便"
  },
  {
    id: "map-tokyu-sakae",
    shortLabel: "東急榮",
    name: "名古屋東急飯店（Nagoya Tokyu Hotel）",
    jpName: "名古屋東急ホテル",
    lat: 35.1688,
    lng: 136.9126,
    nearestExitKm: 0.38,
    minPriceYen: 26000,
    priceRange: "約 ¥26,000–¥39,000 / 晚（榮站12號口走5分・寬敞歐風三人/四人房）",
    kidRule: "小學生同床免費（依房型），擁有標準家庭三人房與四人房，房間大好攤開大行李箱",
    roomPlan: "訂 2 間家庭三人/四人房即可輕鬆容納兩家人"
  },
  {
    id: "map-mystays-sakae",
    shortLabel: "MyStays榮",
    name: "HOTEL MYSTAYS 名古屋榮",
    jpName: "ホテルマイステイズ名古屋栄",
    lat: 35.1695,
    lng: 136.9138,
    nearestExitKm: 0.45,
    minPriceYen: 17000,
    priceRange: "約 ¥17,000–¥25,000 / 晚（榮站走6分・高CP值實惠連鎖）",
    kidRule: "小學生同床視房型規定，1F 旁即有便利超商，連泊折扣大",
    roomPlan: "榮商圈平價備案，訂 3 間雙床／三人房"
  },
  {
    id: "map-goldstay-osu",
    shortLabel: "大須親子寓",
    name: "GOLD STAY 名古屋 大須（親子動物/海洋主題公寓）",
    jpName: "ゴールドステイ名古屋 大須",
    lat: 35.1567,
    lng: 136.9001,
    nearestExitKm: 0.34,
    category: "apartment",
    minPriceYen: 31000,
    priceRange: "約 ¥31,000–¥46,000 / 晚（大須觀音站走4分・專為多孩家庭打造主題公寓！）",
    kidRule: "名古屋超知名親子公寓飯店！有東山動物園＆名古屋港水族館合作主題房（附小廚房・上下舖・最多6人一間）",
    roomPlan: "訂 2 間主題家庭公寓（例如 6人房＋4人房），走路 2 分逛大須商店街、散步 10 分到科學博物館！"
  },
  {
    id: "map-abest-osu",
    shortLabel: "Abest大須",
    name: "Hotel Abest 大須觀音站前（羽之湯大浴場）",
    jpName: "ホテルアベスト大須観音駅前",
    lat: 35.1599,
    lng: 136.8986,
    nearestExitKm: 0.06,
    minPriceYen: 18500,
    priceRange: "約 ¥18,500–¥27,500 / 晚（大須觀音站2號口30秒即達・附大浴場！）",
    kidRule: "出站 30 秒進飯店＋館內有大浴場與和洋家庭房，旁邊就是大須觀音拱廊商店街",
    roomPlan: "訂 2–3 間家庭／雙床房，Day 8 玩科學館＋逛大須無敵近"
  },
  {
    id: "map-crowne-kanayama",
    shortLabel: "金山皇冠",
    name: "名古屋金山皇冠假日酒店（ANA Crowne Plaza）",
    jpName: "ANAクラウンプラザホテルグランコート名古屋",
    lat: 35.1422,
    lng: 136.9008,
    nearestExitKm: 0.10,
    minPriceYen: 28000,
    priceRange: "約 ¥28,000–¥42,000 / 晚（金山站南口走1分・μ-SKY 24分直達機場！）",
    kidRule: "小學生同床免費！高樓層視野絕佳，金山站同時匯集名鐵・JR・名城線・名港線（直達D7海洋博物館！）",
    roomPlan: "訂 2–3 間高樓層雙床／三人房，D7 去海洋博物館免換車、D10 搭機場特急比名古屋站更輕鬆"
  },
  {
    id: "map-comfort-kanayama",
    shortLabel: "金山Comf",
    name: "Comfort Hotel 名古屋金山",
    jpName: "コンフォートホテル名古屋金山",
    lat: 35.1434,
    lng: 136.9026,
    nearestExitKm: 0.16,
    minPriceYen: 18500,
    priceRange: "約 ¥18,500–¥26,500 / 晚（金山站東口走2分・含9人免費早餐！）",
    kidRule: "小學 6 年級（12歲）以下同床免費＋免費吃自助早餐！金山站轉乘 JR/名鐵去名古屋站僅 4 分鐘",
    roomPlan: "訂 3 間雙床房（4大+2小計費＋3小免費同床），價格比名古屋站分館更便宜且含全團早餐！"
  },
  {
    id: "map-meitetsu-kanayama",
    shortLabel: "名鐵金山",
    name: "名鐵 INN 名古屋金山",
    jpName: "名鉄イン名古屋金山",
    lat: 35.1450,
    lng: 136.9003,
    nearestExitKm: 0.23,
    minPriceYen: 17500,
    priceRange: "約 ¥17,500–¥25,000 / 晚（金山站北口走3分・對面即AEON明日成商場）",
    kidRule: "小學生每床可免費同床 1 名，飯店旁就是 AEON 金山店與超商，生活機能極佳",
    roomPlan: "訂 3 間房，搭名港線免轉車直達名古屋海洋博物館，搭名鐵 4 分到名古屋站"
  },
  // --- Newly Added Popular & Newly-Opened Family Apartments / Minpaku (Often Missing in OpenStreetMap!) ---
  {
    id: "map-hotel-trs-nagoya",
    shortLabel: "TRS公寓",
    name: "HOTEL TRS NAGOYA（2026/11全新開幕・50㎡家庭公寓）",
    jpName: "HOTEL TRS NAGOYA",
    lat: 35.1656,
    lng: 136.8804,
    nearestExitKm: 0.56,
    primaryWalkMin: 8,
    category: "apartment",
    minPriceYen: 26000,
    rankBadge: "🆕 2026/11/13全新開幕公寓｜JR名古屋站太閤通口走8分・50㎡大房",
    priceRange: "約 ¥26,000–¥42,000 / 晚（2026/11全新開幕！太閤通口走8分・同棟2間合計）",
    roomPlan: "2026/11/13 全新開幕（中村區太閤1-11-10，全館11室）！推薦同棟訂「1間 50㎡ 家庭房（4單人床＋1上下舖）＋ 1間 33㎡ 標準公寓（2單人床＋1上下舖）」，附小廚房・洗衣設備・浴缸・陽台，9人住超寬敞！",
    kidRule: "公寓式按房型人數上限計費（50㎡房可住6人、33㎡房可住4人），6–10歲小學生免加價輕鬆入住",
    konbiniRoute: "距 JR 名古屋站太閤通口約 560m（步行 8 分）、距ささしまライブ站 400m，從太閤通口走過來沿途即經過 FamilyMart 與 Lawson 超商！",
    bestAppTip: "因 2026/11 剛開幕，在「Booking.com／Agoda／Airbnb（管理：COMPASS STAY）」搜『HOTEL TRS NAGOYA』常有新開幕體驗優惠！"
  },
  {
    id: "map-central-nagoya-stays",
    shortLabel: "Cen太閤",
    name: "Central Nagoya Stays（太閤通站4分・⑲同品牌公寓）",
    jpName: "Central Nagoya Stays",
    lat: 35.1696,
    lng: 136.8706,
    nearestExitKm: 0.30,
    primaryWalkMin: 4,
    category: "apartment",
    minPriceYen: 27000,
    website: "https://centralnagoya.site/ja/near-nagoya-station/",
    rankBadge: "🏡 ⑲同品牌姊妹公寓｜太閤通站走 4 分（キャッスル若宮・附小廚房洗衣機）",
    priceRange: "約 ¥27,000–¥39,000 / 晚（太閤通站走4分・訂同棟3間27㎡公寓合計）",
    roomPlan: "與 ⑲ Central Nagoya Residence 同品牌！位於住宅大樓『キャッスル若宮（若宮町1-28-8）』內，單間 27㎡（2張準雙人床、上限4人、附小廚房洗衣機），4大5小需訂同棟 3 間房（想全團包棟聚會推薦看同品牌 Central Nagoya House！）",
    kidRule: "無人自助入住公寓，按每間上限 4 人計費；距櫻通線太閤通站僅 300m（走 4 分）、走到 JR 名古屋站約 14 分",
    konbiniRoute: "從太閤通站出站走往若宮町順路即有「7-Eleven」與「FamilyMart」，周邊還有大型生鮮超市可買早餐食材",
    bestAppTip: "可先看「Central Nagoya 官網（直訂免OTA手續費）」或透過「Booking.com／Agoda」比對同棟 3 間空房！"
  },
  {
    id: "map-central-nagoya-house",
    shortLabel: "Cen包棟",
    name: "Central Nagoya House（144㎡雙衛浴一棟包棟・⑲姊妹館）",
    jpName: "Central Nagoya House",
    lat: 35.1679,
    lng: 136.8586,
    nearestExitKm: 0.51,
    primaryWalkMin: 7,
    category: "apartment",
    minPriceYen: 43200,
    website: "https://centralnagoya.site/ja/",
    rankBadge: "🏠 144㎡雙衛浴古民家包棟｜5房8床＋2套衛浴雙廁所（上限16人！）",
    priceRange: "約 ¥43,200–¥58,000 / 晚（144㎡整棟包棟・兩家平分超划算！）",
    roomPlan: "⑲ Central 同品牌隱藏版包棟王牌（中村本町1-38）！144㎡ 雙層日式古民家一棟包棟（5間臥室、8張床、上限16人），最大亮點是擁有『2 套完整衛浴＋1F/2F雙廁所』，完美解決 9 人排隊洗澡痛點！",
    kidRule: "整棟包棟計價（最多可住16人），5 位小學生在 144㎡ 獨棟空間不怕吵到鄰居，附大客廳餐桌、廚房與洗烘衣機",
    konbiniRoute: "東山線中村公園站出站步行約 7 分鐘（搭地鐵 7 分直達名古屋站），沿途經過 Lawson、7-11 與在地生鮮超市",
    bestAppTip: "在「Central Nagoya 官網」直訂一棟包棟 ¥43,200 起（比 OTA 省約 10–15% 平台費）！"
  },
  {
    id: "map-chiyokura-shuku",
    shortLabel: "千代倉寓",
    name: "千代倉 HOTEL SHUKU 名古屋（太閤通和洋家庭大房）",
    jpName: "千代倉 HOTEL SHUKU 名古屋",
    lat: 35.1687,
    lng: 136.8756,
    nearestExitKm: 0.25,
    primaryWalkMin: 3,
    category: "apartment",
    minPriceYen: 28000,
    priceRange: "約 ¥28,000–¥42,000 / 晚（太閤通站走3分・JR太閤通口走7分・和洋家庭房）",
    roomPlan: "原 GRAND BASE 千代倉升級館（竹橋町10-18）！位置剛好在太閤通站與 JR 名古屋站中間，擁有寬敞和洋榻榻米＋雙床家庭大房（單房可住5–7人），訂 2 間即可輕鬆住 9 人！",
    kidRule: "家庭式大房對多孩家庭極友善，榻榻米區讓小朋友翻滾不怕掉下床，館內附設洗衣烘衣設備",
    konbiniRoute: "從太閤通站 1 號口走 3 分鐘（或 JR 太閤通口走 7 分鐘），巷口步行 1 分鐘就是「7-Eleven 名古屋竹橋町店」！",
    bestAppTip: "在「Google 飯店比價」、「Expedia」或「Booking.com」搜尋『千代倉 HOTEL SHUKU 名古屋』常有連泊特價！"
  },
  {
    id: "map-trive-meiekinishi",
    shortLabel: "trive西",
    name: "trive meieki nishi（太閤通站4分・廚房投影機公寓）",
    jpName: "trive meieki nishi",
    lat: 35.1643,
    lng: 136.8712,
    nearestExitKm: 0.32,
    primaryWalkMin: 4,
    category: "apartment",
    minPriceYen: 25000,
    website: "https://trive.inc/",
    priceRange: "約 ¥25,000–¥38,000 / 晚（太閤通站走4分・同棟訂2戶附廚房投影機）",
    roomPlan: "名古屋知名設計民泊品牌 trive（西米野町1-36-4）！單戶約 31㎡ 附專屬廚房・洗衣機・大螢幕投影機（單戶上限 6 人），4大5小可同棟訂 2 戶（如 102＋104 室）",
    kidRule: "整戶包租型態（單戶最多6人），住宅區夜晚安靜，走到櫻通線太閤通站僅 4 分鐘（1站抵名古屋站）",
    konbiniRoute: "太閤通站出站往南走 4 分鐘即達，沿途有全家超商、在地超市與家庭食堂",
    bestAppTip: "在「Booking.com」、「樂天旅遊」或「trive 官網」搜尋『trive meieki nishi』可查看同棟多戶空房"
  },
  {
    id: "map-trive-kamejima",
    shortLabel: "trive龜",
    name: "trive kamejima（龜島站1分・日式庭園古民家包棟）",
    jpName: "trive kamejima",
    lat: 35.1779,
    lng: 136.8758,
    nearestExitKm: 0.09,
    primaryWalkMin: 1,
    category: "apartment",
    minPriceYen: 34000,
    website: "https://trive.inc/kamejima",
    priceRange: "約 ¥34,000–¥49,000 / 晚（龜島站4號口走1分・71–82㎡古民家包棟）",
    roomPlan: "出東山線龜島站 4 號口僅 1 分鐘（搭地鐵 1 站 2 分鐘到名古屋站，或散步 12 分鐘）！有 I 館＆II 館（3LDK 71–82㎡ 古民家一軒家包棟，可住 8–9 人），附日式庭園與廚房",
    kidRule: "獨棟古民家一組包棟不怕孩子腳步聲，訂前請確認該棟房型上限（8～9人）",
    konbiniRoute: "龜島站出口旁步行 1 分鐘即有「FamilyMart」與「7-Eleven」，走 6 分鐘還能逛 AEON 則武新町大商場！",
    bestAppTip: "可在「Booking.com／Agoda」或「trive 官網」查詢 trive kamejima I / II 空房"
  },
  {
    id: "map-goldstay-sakae",
    shortLabel: "榮親子寓",
    name: "GOLD STAY 名古屋 榮（動物園＆水族館主題親子公寓）",
    jpName: "ゴールドステイ名古屋 栄",
    lat: 35.1683,
    lng: 136.9132,
    nearestExitKm: 0.42,
    primaryWalkMin: 6,
    category: "apartment",
    minPriceYen: 32000,
    website: "https://www.goldstay.jp/sakae/",
    priceRange: "約 ¥32,000–¥48,000 / 晚（榮站12/13號口走6分・6～10歲小孩瘋愛主題房！）",
    roomPlan: "名古屋口碑第一親子公寓飯店（榮分館・栄4-9-22）！與東山動物園＆名古屋港水族館官方合作主題房，全室附小廚房・餐桌・上下舖・大浴缸，訂 2 間（如 6人房＋4人房）住 9 人超夢幻！",
    kidRule: "專為多孩家庭設計，兒童備品、繪本、腳踏凳一應俱全，下樓逛榮商圈與綠洲21超近",
    konbiniRoute: "從榮站走過來沿途經過中日大樓與「FamilyMart／7-Eleven（步行1分）」，周邊美食餐廳林立",
    bestAppTip: "主題房極搶手！建議先看「GOLD STAY 官網」早鳥連泊方案，再比對「樂天旅遊／Google 比價」"
  },
  {
    id: "map-grandbase-osu",
    shortLabel: "GB大須寓",
    name: "GRAND BASE 大須（大須商店街＆科學館旁家庭公寓）",
    jpName: "グランドベース大須",
    lat: 35.1604,
    lng: 136.9006,
    nearestExitKm: 0.35,
    primaryWalkMin: 5,
    category: "apartment",
    minPriceYen: 26000,
    priceRange: "約 ¥26,000–¥39,000 / 晚（大須觀音站走5分・科學博物館走6分！）",
    roomPlan: "⑰ GRAND BASE 名古屋駅西的姊妹館（大須3-1-79）！全室寬敞家庭房型附小廚房與客廳沙發區，同棟訂 2 間即可容納 4大5小",
    kidRule: "平板自助入住，下樓轉角就是大須觀音拱廊商店街（扭蛋、炸雞、鯛魚燒），散步 6 分鐘直達 Day 8 科學博物館！",
    konbiniRoute: "步行 1–2 分鐘即有「FamilyMart」與「Lawson」，大須商店街內還有大型生鮮超市サノヤ買大草莓超便宜！",
    bestAppTip: "在「樂天旅遊」、「Booking.com」或「Expedia」搜尋『グランドベース大須』常有家庭連泊優惠"
  }
];

function getHotelBookingUrl(h) {
  if (h && h.links && h.links.booking) return h.links.booking;
  const q = encodeURIComponent(`${(h && (h.jpName || h.name)) || "名古屋駅"} 名古屋`);
  return `https://www.booking.com/searchresults.zh-tw.html?ss=${q}&checkin=2027-01-19&checkout=2027-01-25&group_adults=4&group_children=5&age=6&age=7&age=8&age=9&age=10&no_rooms=2`;
}

function enrichDynamicHotel(raw, idx, sourceType = "verified") {
  const [n1, n2] = getNearestTwoStations(raw.lat, raw.lng);
  const st1 = n1.st;
  const st2 = n2.st;
  const d1Km = raw.nearestExitKm ? Math.min(raw.nearestExitKm, n1.distKm) : Number(Math.max(0.05, n1.distKm * 0.92).toFixed(2));
  const d2Km = Number(Math.max(d1Km + 0.12, n2.distKm * 0.95).toFixed(2));
  const w1 = raw.primaryWalkMin || Math.max(1, Math.round(d1Km * 12.5));
  const w2 = Math.max(w1 + 2, Math.round(d2Km * 12.5));
  const dir2 = calcBearingCompass(raw.lat, raw.lng, st2.lat, st2.lng);

  const cleanName = raw.name || raw.jpName || `名古屋周邊飯店 #${idx + 1}`;
  const jpName = raw.jpName || cleanName;
  const shortLabel = (raw.shortLabel || cleanName.replace(/^(Hotel|HOTEL|APA Hotel|東橫INN|Comfort Hotel|名鐵 INN)\s*/i, "").slice(0, 4)).trim() || "地圖房";
  const qEnc = encodeURIComponent(`${jpName} 名古屋`);
  const isApt = raw.category === "apartment";
  const badgePrefix = sourceType === "osm" ? "🌐 OpenStreetMap 即時搜出" : (isApt ? "🏡 內建認證家庭公寓" : "🗺️ 地圖搜尋飯店");

  return {
    id: raw.id,
    recOrder: 100 + idx,
    city: "nagoya",
    zone: st1.zone || "taiko",
    category: isApt ? "apartment" : "hotel",
    isCurated: false,
    isDynamic: true,
    sourceType,
    shortLabel,
    lat: raw.lat,
    lng: raw.lng,
    nearestExitKm: d1Km,
    minPriceYen: raw.minPriceYen || 0,
    primaryWalkMin: w1,
    rankBadge: raw.rankBadge || `${badgePrefix}｜距${st1.shortName}約 ${fmtKm(d1Km)} km（步行約 ${w1} 分）`,
    name: cleanName,
    jpName,
    priceRange: raw.priceRange || "🔍 點下方 Google／Booking／樂天／Agoda 即時查 2027/1/19–1/25 房價",
    primaryStation: `🥇 最近車站：${st1.fullLabel} 步行約 ${w1} 分鐘（約 ${fmtKm(d1Km)} km）`,
    secondaryStation: `🥈 次近車站：${st2.fullLabel} 往${dir2}步行約 ${w2} 分鐘（約 ${fmtKm(d2Km)} km）`,
    stationInfo: `🥇${st1.shortName}走${w1}分(${fmtKm(d1Km)}km) ｜ 🥈${st2.shortName}走${w2}分`,
    roomPlan: raw.roomPlan || "建議以「3 間雙床房（每間2大）」或「2 間家庭三人/四人房」在 Google 飯店比價查詢 1/19–1/25 連泊優惠",
    kidRule: raw.kidRule || "預訂前請在官網或訂房頁確認 6～10 歲小學生『添い寝（不佔床）』是否免費（連鎖商旅多為每床免費帶1名）",
    konbiniRoute: raw.konbiniRoute || `從【${st1.shortName}】出站步行約 ${w1} 分鐘可達，車站出口與沿途商圈皆有 24H 便利超商可順路採買早餐零食！`,
    walkSteps: {
      from: st1.fullLabel,
      via: "🏪 車站周邊順路超商",
      to: `${isApt ? "🏡" : "🏨"} ${shortLabel} (約${w1}分)`
    },
    embedQuery: `${jpName} 名古屋`,
    walkMapUrl: `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(st1.jpStationName)}&destination=${raw.lat},${raw.lng}&travelmode=walking`,
    bestAppTip: raw.bestAppTip || "先點「Google 飯店比價」看含稅總價與導流隱藏折扣，再交叉比對「Booking.com／樂天旅遊／Agoda」！",
    links: {
      google: `https://www.google.com/travel/hotels?q=${qEnc}&hl=zh-TW`,
      official: raw.website || `https://www.google.com/search?q=${encodeURIComponent(jpName + " 公式")}`,
      booking: `https://www.booking.com/searchresults.zh-tw.html?ss=${qEnc}&checkin=2027-01-19&checkout=2027-01-25&group_adults=4&group_children=5&age=6&age=7&age=8&age=9&age=10&no_rooms=2`,
      rakuten: `https://search.travel.rakuten.co.jp/ds/vacant/searchVacant?f_query=${encodeURIComponent(jpName)}`,
      agoda: `https://www.agoda.com/zh-tw/search?city=13740&textToSearch=${encodeURIComponent(cleanName)}`,
      trip: `https://tw.trip.com/hotels/list?city=360&keyword=${encodeURIComponent(cleanName)}`
    },
    metroHubInfo: {
      hub: st1.hub,
      stNode: st1.metroNode,
      stLabel: st1.shortName,
      walk: w1,
      st2Short: st2.shortName,
      st2Walk: w2,
      st2Dir: dir2,
      d1Km,
      d2Km
    }
  };
}

const VERIFIED_EXTRA_HOTELS = VERIFIED_EXTRA_HOTELS_RAW.map((item, idx) =>
  enrichDynamicHotel(item, idx, "verified")
);

function getAllHotelsPool() {
  return [...HOTELS_DATA, ...VERIFIED_EXTRA_HOTELS, ...overpassDiscoveredHotels];
}

function findHotelById(hotelId) {
  return getAllHotelsPool().find(x => x.id === hotelId) || null;
}

// Distance from a hotel to the currently selected Station Center (Option 1)
function getHotelSearchDistKm(h, stationKey = searchStationKey) {
  if (!h || h.city === "osaka") return 0.11;
  if (!h.lat || !h.lng) return h.nearestExitKm || 0.4;

  if (stationKey === "any_station") {
    let minGeo = Infinity;
    for (let i = 0; i < PHYSICAL_STATIONS.length; i++) {
      const d = calcGeoDistKm(h.lat, h.lng, PHYSICAL_STATIONS[i].lat, PHYSICAL_STATIONS[i].lng);
      if (d < minGeo) minGeo = d;
    }
    if (typeof h.nearestExitKm === "number") {
      return Number(Math.min(h.nearestExitKm, minGeo).toFixed(2));
    }
    return Number(Math.max(0.05, minGeo * 0.92).toFixed(2));
  }

  const st = getStationCenterObj(stationKey);
  return Number(calcGeoDistKm(h.lat, h.lng, st.lat, st.lng).toFixed(2));
}

function isHotelWithinSearchRadius(h, stationKey = searchStationKey, radiusKm = searchRadiusKm) {
  if (!h || h.city === "osaka") return true;
  return getHotelSearchDistKm(h, stationKey) <= radiusKm + 0.005;
}

// Normalize hotel names for deduplicating live Overpass OSM results against Curated 19 & Verified Extra list
function normalizeHotelNameForDedup(str) {
  const base = (str || "")
    .toLowerCase()
    .replace(/[\s　\-・〈〉《》（）()【】\[\]'"／/]/g, "");
  const stripped = base.replace(/(hotel|inn|nagoya|ホテル|イン|名古屋|駅前|站前)/g, "");
  return stripped.length >= 2 ? stripped : base;
}

// Plan A Layer 2: Live OpenStreetMap Overpass API Client-Side Search (Upgraded 400-item cap + expanded tags + multi-mirror fallback)
async function fetchOverpassHotels(stationKey = searchStationKey, radiusKm = searchRadiusKm, forceRefresh = false) {
  const st = getStationCenterObj(stationKey);
  const queryCenterLat = st.isAny ? 35.1665 : st.lat;
  const queryCenterLng = st.isAny ? 136.8915 : st.lng;
  const targetQueryKm = st.isAny ? Math.min(5.0, Math.max(3.6, radiusKm + 2.5)) : Math.min(5.5, Math.max(1.2, Math.ceil(radiusKm * 2) / 2));
  const cacheKey = st.isAny ? "any_core" : st.key;

  const cached = overpassCacheByStation[cacheKey];
  if (!forceRefresh && cached && cached.queriedKm >= targetQueryKm - 0.01) {
    mergeOverpassElements(cached.elements);
    return;
  }

  if (typeof fetch !== "function") return;
  overpassFetching = true;
  updateOverpassStatusBadges();

  const radiusMeters = Math.round(targetQueryKm * 1000);
  const ql = `[out:json][timeout:14];(nwr["tourism"~"^(hotel|apartment|guest_house|hostel|chalet)$"](around:${radiusMeters},${queryCenterLat},${queryCenterLng});nwr["building"="hotel"]["name"](around:${radiusMeters},${queryCenterLat},${queryCenterLng}););out center tags 400;`;
  const endpoints = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter"
  ];

  let fetchedElements = null;
  for (let i = 0; i < endpoints.length; i++) {
    const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
    const timer = controller ? setTimeout(() => controller.abort(), 10500) : null;
    try {
      const resp = await fetch(endpoints[i], {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: "data=" + encodeURIComponent(ql),
        signal: controller ? controller.signal : undefined
      });
      if (timer) clearTimeout(timer);
      if (resp && resp.ok) {
        const data = await resp.json();
        if (data && Array.isArray(data.elements)) {
          fetchedElements = data.elements;
          break;
        }
      }
    } catch (e) {
      if (timer) clearTimeout(timer);
    }
  }

  overpassFetching = false;
  if (fetchedElements) {
    overpassLastSource = "osm";
    overpassCacheByStation[cacheKey] = {
      queriedKm: targetQueryKm,
      elements: fetchedElements
    };
    mergeOverpassElements(fetchedElements);
  }
  updateOverpassStatusBadges();
  renderHotelsCockpit(false);
  renderHotelsList();
}

function mergeOverpassElements(elements) {
  if (!Array.isArray(elements)) return;
  const baseHotels = [...HOTELS_DATA.filter(h => h.city === "nagoya"), ...VERIFIED_EXTRA_HOTELS];
  const existingPool = [...baseHotels, ...overpassDiscoveredHotels];

  let addedCount = overpassDiscoveredHotels.length;
  elements.forEach(el => {
    const tags = el.tags || {};
    const lat = typeof el.lat === "number" ? el.lat : (el.center && el.center.lat);
    const lng = typeof el.lon === "number" ? el.lon : (el.center && el.center.lon);
    if (typeof lat !== "number" || typeof lng !== "number") return;

    // Exclude unnamed objects or adult/love hotels (family trip with 6-10yo kids!)
    if (tags.amenity === "love_hotel" || tags["adult"] === "yes" || tags["love_hotel"] === "yes") return;
    const rawJpName = (tags["name:ja"] || tags.name || "").trim();
    const rawZhName = (tags["name:zh-Hant"] || tags["name:zh-TW"] || tags["name:zh"] || rawJpName || tags["name:en"] || "").trim();
    if (!rawZhName || rawZhName.length < 2) return;
    if (/ラブホ|レジャーホテル|adult/i.test(rawJpName + " " + rawZhName)) return;

    const osmId = `osm-${el.type || "n"}-${el.id}`;
    if (existingPool.some(x => x.id === osmId)) return;

    const normNew = normalizeHotelNameForDedup(rawJpName || rawZhName);
    const isDup = existingPool.some(ex => {
      if (!ex.lat || !ex.lng) return false;
      const dKm = calcGeoDistKm(lat, lng, ex.lat, ex.lng);
      // Only treat <10m as unconditional same-parcel node/polygon duplicate (never drop adjacent hotels 15-55m apart!)
      if (dKm < 0.010) return true;
      const normEx = normalizeHotelNameForDedup(ex.jpName || ex.name);
      if (dKm < 0.022 && normEx && normNew && normEx.slice(0, 2) === normNew.slice(0, 2)) return true;
      if (dKm < 0.16 && normNew.length >= 3 && normEx.length >= 3) {
        if (normEx.includes(normNew) || normNew.includes(normEx)) return true;
      }
      return false;
    });
    if (isDup) return;

    const isApt =
      tags.tourism === "apartment" ||
      /apartment|residence|stays|house|trive|gold\s*stay|グランドベース|ゴールドステイ|samurai|アパート|民泊|民宿|古民家|一棟/i.test(rawZhName + " " + rawJpName);
    const enriched = enrichDynamicHotel(
      {
        id: osmId,
        name: rawZhName === rawJpName ? rawJpName : `${rawZhName}（${rawJpName}）`,
        jpName: rawJpName || rawZhName,
        lat,
        lng,
        category: isApt ? "apartment" : "hotel",
        website: tags.website || tags["contact:website"] || ""
      },
      200 + addedCount,
      "osm"
    );
    addedCount++;
    overpassDiscoveredHotels.push(enriched);
    existingPool.push(enriched);
  });
}

function scheduleOverpassSearch(force = false) {
  if (overpassDebounceTimer) clearTimeout(overpassDebounceTimer);
  overpassDebounceTimer = setTimeout(() => {
    fetchOverpassHotels(searchStationKey, searchRadiusKm, force);
  }, force ? 20 : 360);
}

function forceRefreshOverpass() {
  scheduleOverpassSearch(true);
}

// Dynamic Street-Level Dual-Station & Compass Schematic SVG for Newly Discovered Map Hotels
function getHotelSchematicMeta(hotelId) {
  if (SCHEMATIC_MAP_SPECS[hotelId]) return SCHEMATIC_MAP_SPECS[hotelId];
  const h = findHotelById(hotelId);
  if (!h || !h.metroHubInfo) return SCHEMATIC_MAP_SPECS["comfort"];
  const m = h.metroHubInfo;
  return {
    exitBadge: `🥇 最近車站：【${m.stLabel}】`,
    totalWalk: `⏱️ 步行約 ${m.walk} 分鐘（約 ${fmtKm(m.d1Km)} km）`,
    subStationsBar: `🧭 周邊方向參考：往${m.st2Dir}【${m.st2Short}】步行約 ${m.st2Walk} 分（${fmtKm(m.d2Km)} km）｜點右側「🗺️ Google街圖」看實景街道`
  };
}

function buildDynamicSchematicSvg(hotelId) {
  const h = findHotelById(hotelId) || HOTELS_DATA[0];
  const m = h.metroHubInfo || { stLabel: "名古屋站", walk: 5, st2Short: "鄰近地鐵站", st2Walk: 9, st2Dir: "東", d1Km: 0.4, d2Km: 0.75 };
  const activeDist = getHotelSearchDistKm(h, searchStationKey);
  const stCenter = getStationCenterObj(searchStationKey);
  const titleShort = (h.name || "").split("（")[0].slice(0, 14);
  const isOsm = h.sourceType === "osm";

  return `
    <svg viewBox="0 0 480 288" width="100%" height="auto" role="img" aria-label="${h.name} 周邊雙車站步行關係示意圖">
      <rect x="0" y="0" width="480" height="288" fill="#f8fafc" />
      <g transform="translate(446, 26)">
        <circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#cbd5e1" />
        <text x="0" y="4" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">↑北</text>
      </g>

      <!-- Top Search Reference Banner -->
      <rect x="16" y="12" width="276" height="24" rx="7" fill="#eff6ff" stroke="#93c5fd" />
      <text x="154" y="28" text-anchor="middle" font-size="10.2" font-weight="800" fill="#1e3a8a">
        📡 距【${stCenter.shortName}】約 ${fmtKm(activeDist)} km ｜ ${isOsm ? "🌐 OSM即時搜出" : "🗺️ 真實地圖飯店"}
      </text>

      <!-- Street Corridor -->
      <path d="M 356 178 L 236 178 L 236 112 L 132 112" fill="none" stroke="#e2e8f0" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" />
      <line x1="132" y1="126" x2="112" y2="222" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="5 4" />

      <!-- Secondary Station -->
      <rect x="24" y="220" width="176" height="46" rx="8" fill="#334155" />
      <text x="112" y="238" text-anchor="middle" font-size="10.8" font-weight="800" fill="#ffffff">🥈 次近：${m.st2Short}</text>
      <rect x="38" y="244" width="148" height="17" rx="4" fill="#f1f5f9" />
      <text x="112" y="256" text-anchor="middle" font-size="9.6" font-weight="800" fill="#0f172a">往${m.st2Dir}走約 ${m.st2Walk} 分 (${fmtKm(m.d2Km)}km)</text>

      <!-- Animated Walking Route from Nearest Station -->
      <path d="M 342 178 L 236 178 L 236 112 L 138 112" fill="none" stroke="#0d9488" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" class="anim-walk-line" />
      <circle r="6.5" fill="#0d9488" stroke="#ffffff" stroke-width="2.5">
        <animateMotion dur="2.6s" repeatCount="indefinite" path="M 342 178 L 236 178 L 236 112 L 138 112" />
      </circle>

      <!-- Primary Nearest Station -->
      <rect x="304" y="148" width="156" height="58" rx="10" fill="#0f172a" />
      <text x="382" y="168" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">🥇 最近：${m.stLabel}</text>
      <rect x="318" y="176" width="128" height="22" rx="5" fill="#fef08a" stroke="#eab308" stroke-width="1.5" />
      <text x="382" y="191" text-anchor="middle" font-size="10.4" font-weight="800" fill="#713f12">步行約 ${m.walk} 分 (${fmtKm(m.d1Km)}km)</text>

      <!-- Konbini Waypoint -->
      <circle cx="236" cy="146" r="7.5" fill="#10b981" stroke="#ffffff" stroke-width="2" />
      <g transform="translate(334, 96)">
        <rect x="-86" y="-17" width="172" height="34" rx="8" fill="#ecfdf5" stroke="#10b981" stroke-width="1.5" />
        <text x="0" y="-2" text-anchor="middle" font-size="10.4" font-weight="800" fill="#065f46">🏪 車站出口周邊便利超商</text>
        <text x="0" y="11" text-anchor="middle" font-size="9.5" font-weight="700" fill="#047857">點下方「🚶導航」看實景路線</text>
      </g>

      <!-- Hotel Pin -->
      <circle cx="122" cy="112" r="14" fill="#14b8a6" class="anim-pulse-circle" />
      <circle cx="122" cy="112" r="11" fill="#0f766e" stroke="#ffffff" stroke-width="2.5" />
      <text x="122" y="116" text-anchor="middle" font-size="10.5" fill="#ffffff" font-weight="800">H</text>
      <rect x="18" y="48" width="204" height="44" rx="9" fill="#0f766e" />
      <text x="120" y="67" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">🏨 ${titleShort}</text>
      <text x="120" y="82" text-anchor="middle" font-size="9.8" fill="#ccfbf1">距${m.stLabel}約 ${fmtKm(m.d1Km)} km・走 ${m.walk} 分</text>
    </svg>
  `;
}

// Schematic Subway Graph Shortest-Path Helper (Supports ANY station center cleanly!)
const SCHEMATIC_SUBWAY_EDGES = {
  shinosaka: ["meieki"],
  shirakawa: ["gifu_hwy"],
  bokka: ["gifu_hwy"],
  gifu_hwy: ["meieki", "shirakawa", "bokka"],
  nakamura: ["kamejima"],
  kamejima: ["nakamura", "meieki"],
  taikodori: ["meieki"],
  meieki: ["shinosaka", "gifu_hwy", "kamejima", "taikodori", "kokusai", "fushimi", "kanayama", "legoland"],
  kokusai: ["meieki", "marunouchi"],
  marunouchi: ["kokusai", "hisaya", "fushimi"],
  hisaya: ["marunouchi", "castle", "sakae"],
  castle: ["hisaya"],
  fushimi: ["meieki", "marunouchi", "sakae", "osu"],
  sakae: ["hisaya", "fushimi", "fujigaoka", "kamimaezu"],
  fujigaoka: ["sakae", "ghibli"],
  ghibli: ["fujigaoka"],
  osu: ["fushimi", "kamimaezu"],
  kamimaezu: ["sakae", "osu", "kanayama"],
  kanayama: ["meieki", "kamimaezu", "atsuta", "port", "airport"],
  atsuta: ["kanayama"],
  legoland: ["meieki"],
  port: ["kanayama"],
  airport: ["kanayama"]
};

function getSchematicSubwayPath(fromNode, toNode) {
  if (!METRO_COORDS[fromNode]) fromNode = "meieki";
  if (!METRO_COORDS[toNode]) toNode = "meieki";
  if (fromNode === toNode) return [fromNode];
  const queue = [[fromNode]];
  const visited = new Set([fromNode]);
  while (queue.length > 0) {
    const path = queue.shift();
    const last = path[path.length - 1];
    const neighbors = SCHEMATIC_SUBWAY_EDGES[last] || [];
    for (let i = 0; i < neighbors.length; i++) {
      const nb = neighbors[i];
      if (nb === toNode) return [...path, nb];
      if (!visited.has(nb)) {
        visited.add(nb);
        queue.push([...path, nb]);
      }
    }
  }
  return [fromNode, toNode];
}

// All 19 Nagoya Hotels' Geographical Relative Positions on 820x440 Canvas (Pairwise >= 29px Verified!)
const HOTEL_PIN_COORDS = {
  "comfort": { num: "1", x: 208, y: 146, short: "① Comfort新幹線口" },
  "chisun": { num: "2", x: 236, y: 138, short: "② Chisun平價王" },
  "toyoko-shinkansen": { num: "3", x: 192, y: 214, short: "③ 東橫INN新幹線口" },
  "sotetsu-shinkansen": { num: "4", x: 220, y: 226, short: "④ 相鐵新幹線口" },
  "daiwa-shinkansen": { num: "5", x: 204, y: 176, short: "⑤ 大和魯內新幹線口" },
  "daiwa-taiko": { num: "6", x: 250, y: 230, short: "⑥ 大和魯內太閤通口" },
  "richmond-shinkansen": { num: "7", x: 176, y: 140, short: "⑦ Richmond新幹線口" },
  "vessel-campana": { num: "8", x: 276, y: 138, short: "⑧ Vessel Campana名駅" },
  "cypress-ekimae": { num: "9", x: 304, y: 150, short: "⑨ Cypress名古屋駅前" },
  "sotetsu-sakura": { num: "10", x: 292, y: 214, short: "⑩ 相鐵櫻通口" },
  "toyoko-sakura": { num: "11", x: 324, y: 214, short: "⑪ 東橫INN櫻通新館" },
  "comfort-era": { num: "12", x: 356, y: 222, short: "⑫ Comfort ERA名駅南" },
  "vessel-sakae": { num: "13", x: 490, y: 224, short: "⑬ Vessel Inn榮站前" },
  "comfort-sakae": { num: "14", x: 550, y: 232, short: "⑭ Comfort Inn榮站前" },
  "comfort-fushimi": { num: "15", x: 458, y: 280, short: "⑮ Comfort名古屋伏見" },
  "delstyle-nayabashi": { num: "16", x: 386, y: 254, short: "⑯ DEL style納屋橋" },
  "grandbase": { num: "17", x: 148, y: 218, short: "⑰ GRAND BASE駅西" },
  "samurai-house3": { num: "18", x: 112, y: 224, short: "⑱ SAMURAI獨棟包棟" },
  "central-res": { num: "19", x: 64, y: 82, short: "⑲ Central包層(中村公園)" }
};

// Zero-Truncation Metadata for the 5x4 Instant Keypad (Works on 360px Phone & Desktop!)
const KEYPAD_META = {
  "comfort":             { cNum: "①", label: "新幹線口", sub: "¥2.2萬·5分", priceTag: "¥2.2~3.0萬/晚", dot: "#2563eb" },
  "chisun":              { cNum: "②", label: "Chisun",   sub: "¥1.6萬·4分", priceTag: "¥1.6~2.5萬/晚", dot: "#2563eb" },
  "toyoko-shinkansen":   { cNum: "③", label: "東橫西口", sub: "¥1.9萬·4分", priceTag: "¥1.9~2.6萬/晚", dot: "#2563eb" },
  "sotetsu-shinkansen":  { cNum: "④", label: "相鐵西口", sub: "¥2.1萬·4分", priceTag: "¥2.1~3.1萬/晚", dot: "#2563eb" },
  "daiwa-shinkansen":    { cNum: "⑤", label: "大和西口", sub: "¥2.4萬·3分", priceTag: "¥2.4~3.5萬/晚", dot: "#2563eb" },
  "daiwa-taiko":         { cNum: "⑥", label: "大和太閤", sub: "¥2.6萬·4分", priceTag: "¥2.6~3.8萬/晚", dot: "#2563eb" },
  "richmond-shinkansen": { cNum: "⑦", label: "龜島Rich", sub: "¥2.4萬·5分", priceTag: "¥2.4~3.4萬/晚", dot: "#2563eb" },
  "vessel-campana":      { cNum: "⑧", label: "Vessel名", sub: "¥2.4萬·4分", priceTag: "¥2.4~3.5萬/晚", dot: "#e11d48" },
  "cypress-ekimae":      { cNum: "⑨", label: "Cypress",  sub: "¥2.1萬·3分", priceTag: "¥2.1~3.1萬/晚", dot: "#e11d48" },
  "sotetsu-sakura":      { cNum: "⑩", label: "相鐵櫻通", sub: "¥2.2萬·4分", priceTag: "¥2.2~3.2萬/晚", dot: "#e11d48" },
  "toyoko-sakura":       { cNum: "⑪", label: "東橫櫻通", sub: "¥1.95萬·4分", priceTag: "¥1.95~2.7萬/晚", dot: "#e11d48" },
  "comfort-era":         { cNum: "⑫", label: "名駅南ERA",sub: "¥2.0萬·6分", priceTag: "¥2.0~2.9萬/晚", dot: "#e11d48" },
  "vessel-sakae":        { cNum: "⑬", label: "榮Vessel", sub: "¥2.1萬·2分", priceTag: "¥2.1~3.2萬/晚", dot: "#d97706" },
  "comfort-sakae":       { cNum: "⑭", label: "榮Comf",   sub: "¥1.9萬·1分", priceTag: "¥1.9~2.8萬/晚", dot: "#d97706" },
  "comfort-fushimi":     { cNum: "⑮", label: "伏見Comf", sub: "¥2.0萬·4分", priceTag: "¥2.0~2.9萬/晚", dot: "#d97706" },
  "delstyle-nayabashi":  { cNum: "⑯", label: "納屋橋",   sub: "¥2.3萬·7分", priceTag: "¥2.3~3.5萬/晚", dot: "#d97706" },
  "grandbase":           { cNum: "⑰", label: "駅西公寓", sub: "¥2.7萬·4分", priceTag: "¥2.7~4.0萬/晚", dot: "#059669" },
  "samurai-house3":      { cNum: "⑱", label: "獨棟包棟", sub: "¥4.2萬·3分", priceTag: "¥4.2~5.8萬/晚", dot: "#059669" },
  "central-res":         { cNum: "⑲", label: "中村包層", sub: "¥3.8萬·2分", priceTag: "¥3.8~5.2萬/晚", dot: "#059669" },
  "osaka-eslead":        { cNum: "✅", label: "大阪已訂", sub: "鶴橋·1分",   priceTag: "✅ 前3晚已訂妥", dot: "#059669" }
};

const HOTELS_DAY_DIR_MODES = [
  { id: "all",  pill: "🗺️全區", title: "距離雷達圈 × 全地鐵住宿總覽" },
  { id: "day4", pill: "🏯D4城", title: "Day 4：名古屋城・綠洲21" },
  { id: "day5", pill: "❄️D5雪", title: "Day 5：牧歌之里玩雪" },
  { id: "day6", pill: "🌱D6吉", title: "Day 6：吉卜力公園" },
  { id: "day7", pill: "⚓海洋", title: "Day 7：名古屋海洋博物館・榮" },
  { id: "day8", pill: "🔬科學", title: "Day 8：科學博物館・大須商圈" },
  { id: "day9", pill: "🏮點燈", title: "Day 9：1/24 白川鄉合掌村冬季點燈" }
];

const METRO_SPOTS = [
  { id: "all", pill: "🌟 全覽", name: "名古屋全地鐵 × 距離雷達圈住宿總覽", dayTag: "全局總覽", mustGo: true, node: "meieki" },
  { id: "shirakawa", pill: "🏮1/24合掌村點燈", name: "白川鄉合掌村冬季點燈（17:30–19:30）＆ 高山", dayTag: "Day 9 重頭戲", mustGo: true, node: "shirakawa" },
  { id: "port", pill: "⚓海洋博物館", name: "名古屋海洋博物館 ＆ 南極破冰船", dayTag: "Day 7 必去", mustGo: true, node: "port" },
  { id: "science", pill: "🔬科學博物館", name: "名古屋市科學館（科學博物館・小學生免費）", dayTag: "Day 8 必去", mustGo: true, node: "fushimi" },
  { id: "day4", pill: "📅D4城", name: "Day 4 動向：新幹線抵 ➔ 名古屋城(北) ➔ 綠洲21(東)", dayTag: "Day 4", mustGo: true, node: "castle" },
  { id: "day5", pill: "📅D5雪", name: "Day 5 動向：太閤通口集合 ➔ 往北牧歌之里玩雪", dayTag: "Day 5", mustGo: true, node: "bokka" },
  { id: "day6", pill: "📅D6吉", name: "Day 6 動向：往東前往吉卜力公園", dayTag: "Day 6", mustGo: true, node: "ghibli" },
  { id: "day7", pill: "📅D7海博", name: "Day 7 動向：KAKO吐司 ➔ 往南海洋博物館 ➔ 榮商圈", dayTag: "Day 7", mustGo: true, node: "port" },
  { id: "day8", pill: "📅D8科博", name: "Day 8 動向：伏見科學博物館 ➔ 大須觀音商店街", dayTag: "Day 8", mustGo: true, node: "fushimi" },
  { id: "day9", pill: "📅D9點燈", name: "Day 9 動向：太閤通口出發 ➔ 高山 ➔ 1/24 合掌村點燈", dayTag: "Day 9", mustGo: true, node: "shirakawa" },
  { id: "day10", pill: "📅D10返台", name: "Day 10 動向：名古屋站採買 ➔ 搭 μ-SKY 直達機場", dayTag: "Day 10", mustGo: true, node: "airport" },
  { id: "castle", pill: "🏯名古屋城", name: "名古屋城 ＆ 矢場味噌豬排", dayTag: "Day 4 必去", mustGo: true, node: "castle" },
  { id: "sakae", pill: "✨綠洲21", name: "綠洲21 水之宇宙船 ＆ 榮商圈", dayTag: "Day 4 & 7", mustGo: true, node: "sakae" },
  { id: "bokka", pill: "❄️牧歌之里", name: "牧歌之里 冰雪樂園（太閤通口巴士）", dayTag: "Day 5 必去", mustGo: true, node: "bokka" },
  { id: "ghibli", pill: "🌱吉卜力", name: "吉卜力公園（愛・地球博記念公園）", dayTag: "Day 6 必去", mustGo: true, node: "ghibli" },
  { id: "kako", pill: "🍞KAKO吐司", name: "KAKO 花車本店（四色果醬吐司）", dayTag: "Day 7 必去", mustGo: true, node: "kokusai" },
  { id: "osu", pill: "🏮大須商圈", name: "大須觀音 ＆ 大須拱廊商店街", dayTag: "Day 8 下午", mustGo: true, node: "osu" },
  { id: "airport", pill: "✈️中部機場", name: "中部國際機場 新特麗亞 (NGO)", dayTag: "Day 10 返台", mustGo: true, node: "airport" },
  { id: "atsuta", pill: "⛩️熱田神宮", name: "熱田神宮（蓬萊軒鰻魚飯）", dayTag: "順遊", mustGo: false, node: "atsuta" },
  { id: "legoland", pill: "🧱樂高樂園", name: "日本樂高樂園 ＆ 磁浮鐵道館", dayTag: "順遊", mustGo: false, node: "legoland" }
];

const HOTEL_METRO_HUB = {
  "comfort": { hub: "meieki_taiko", stNode: "meieki", stLabel: "名古屋站(太閤通口)", walk: 5 },
  "chisun": { hub: "meieki_taiko", stNode: "meieki", stLabel: "名古屋站(太閤通口)", walk: 4 },
  "toyoko-shinkansen": { hub: "meieki_taiko", stNode: "meieki", stLabel: "名古屋站(太閤通口)", walk: 4 },
  "sotetsu-shinkansen": { hub: "meieki_taiko", stNode: "meieki", stLabel: "名古屋站(太閤通口)", walk: 4 },
  "daiwa-shinkansen": { hub: "meieki_taiko", stNode: "meieki", stLabel: "名古屋站(太閤通口)", walk: 3 },
  "daiwa-taiko": { hub: "meieki_taiko", stNode: "meieki", stLabel: "名古屋站(太閤通口)", walk: 4 },
  "richmond-shinkansen": { hub: "kamejima", stNode: "kamejima", stLabel: "龜島站(或走7分至JR名駅)", walk: 5 },
  "vessel-campana": { hub: "meieki_sakura", stNode: "meieki", stLabel: "地鐵名古屋站(1號口)", walk: 4 },
  "cypress-ekimae": { hub: "meieki_sakura", stNode: "meieki", stLabel: "地鐵/JR名古屋站", walk: 3 },
  "sotetsu-sakura": { hub: "meieki_sakura", stNode: "meieki", stLabel: "名古屋站(櫻通口)", walk: 4 },
  "toyoko-sakura": { hub: "meieki_sakura", stNode: "meieki", stLabel: "名古屋站(櫻通口)", walk: 4 },
  "comfort-era": { hub: "kokusai", stNode: "kokusai", stLabel: "國際中心站(或名駅8分)", walk: 6 },
  "vessel-sakae": { hub: "sakae", stNode: "sakae", stLabel: "榮站(2分) / 久屋大通站(3分)", walk: 2 },
  "comfort-sakae": { hub: "sakae", stNode: "sakae", stLabel: "榮站(1分) / 久屋大通站(4分)", walk: 1 },
  "comfort-fushimi": { hub: "fushimi", stNode: "fushimi", stLabel: "伏見站(3號口)", walk: 4 },
  "delstyle-nayabashi": { hub: "fushimi", stNode: "fushimi", stLabel: "伏見站(6號口)", walk: 7 },
  "grandbase": { hub: "taikodori", stNode: "taikodori", stLabel: "太閤通站(4分) / JR名駅(8分)", walk: 4 },
  "samurai-house3": { hub: "taikodori", stNode: "taikodori", stLabel: "太閤通站(3分) / JR名駅(7分)", walk: 3 },
  "central-res": { hub: "nakamura", stNode: "nakamura", stLabel: "中村公園站(2號口)", walk: 2 }
};

function getHotelMetroHubInfo(h) {
  if (!h) return HOTEL_METRO_HUB["comfort"];
  if (HOTEL_METRO_HUB[h.id]) return HOTEL_METRO_HUB[h.id];
  if (h.metroHubInfo) return h.metroHubInfo;
  return HOTEL_METRO_HUB["comfort"];
}

function ptsToPath(nodeKeys) {
  const valid = [];
  nodeKeys.forEach(k => {
    if (METRO_COORDS[k] && valid[valid.length - 1] !== k) {
      valid.push(k);
    }
  });
  return valid.map((k, idx) => {
    const [x, y] = METRO_COORDS[k];
    return `${idx === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
}

function getZoneConvenienceSummary(hub, stNode) {
  if (stNode === "kanayama") {
    return "🚆 <strong>選站評語（金山綜合站區）：</strong>名鐵・JR・名城線・名港線 4 線交匯！D7 去海洋博物館一班直達、D10 搭 μ-SKY 去中部機場僅 24 分鐘，搭 JR 去名古屋站也只要 4 分鐘！";
  }
  if (stNode === "osu" || stNode === "kamimaezu") {
    return "🏮 <strong>選站評語（大須觀音／上前津區）：</strong>下樓就是大須拱廊商店街！D8 散步可達科學博物館，搭名城線／鶴舞線去榮商圈與名古屋港超方便！";
  }
  if (hub === "meieki_taiko") {
    return "🏆 <strong>選站評語（JR太閤通口區）：</strong>全行程最省力！D4 新幹線下車 3–5 分放行李、D5 玩雪＆D9 合掌村點燈（22:00夜歸）巴士就在樓下秒回房、D10 機場特急免換車！";
  }
  if (hub === "taikodori") {
    return "🏡 <strong>選站評語（太閤通站區）：</strong>大空間公寓／獨棟首選！走去 JR 太閤通口搭 D5 玩雪＆D9 合掌村點燈巴士僅 7–8 分（夜歸免轉地鐵），門口櫻通線直達吐司＆久屋大通！";
  }
  if (hub === "meieki_sakura" || hub === "kokusai") {
    return "🚇 <strong>選站評語（櫻通口／國際中心／丸之內區）：</strong>地下街避風王！D7 散步吃 KAKO 吐司，D6 吉卜力巴士、D9 合掌村集合點與 D10 機場名鐵皆極便利！";
  }
  if (hub === "sakae") {
    return "🛍️ <strong>選站評語（榮／久屋大通區）：</strong>逛街超商王！往名古屋城、D7 海洋博物館、吉卜力轉乘全免換線；D9 合掌村若訂 9 人包車可直接飯店門口接送！";
  }
  if (hub === "fushimi") {
    return "🔬 <strong>選站評語（伏見科學博物館區）：</strong>夾在名駅與榮正中間！D8 早上散步 5–8 分鐘直達「科學博物館（名古屋市科學館）」＆大須商圈，D7 走路也能吃 KAKO 吐司！";
  }
  return "🚇 <strong>選站評語（東山線沿線）：</strong>門口搭東山線免轉車一班直達名古屋站、伏見(科學博物館)、榮(綠洲21)與藤が丘(吉卜力轉乘)！";
}

function computeMetroRoute(hotelId, spotId) {
  const found = findHotelById(hotelId);
  const h = (found && found.city === "nagoya") ? found : HOTELS_DATA[0];
  const info = getHotelMetroHubInfo(h);
  const w = info.walk;
  const hub = info.hub;
  const st = info.stNode;
  const shortH = h.name.split("（")[0];
  const customStations = new Set(["kanayama", "osu", "kamimaezu", "hisaya", "marunouchi", "castle"]);

  if (spotId === "all") {
    return {
      isAll: true,
      path: "",
      color: "#1d4ed8",
      transferNode: null,
      highlightSpots: [],
      badge: "🌐 距離雷達圈 × 全地鐵相對位置總覽",
      totalMinText: `📍 目前選中：${shortH}（最近車站：${info.stLabel}，步行約 ${w} 分鐘）`,
      steps: [`🏨 ${shortH}`, `🚇 位於：${info.stLabel}`, "👆 點擊圓圈針點秒切住宿，或調整左側基準車站＆公里數即時搜尋！"],
      tip: getZoneConvenienceSummary(hub, st)
    };
  }

  // Generic accurate schematic subway route for newly unlocked dynamic stations (Kanayama / Osu / Kamimaezu / Hisaya / Marunouchi / Castle)
  if (customStations.has(st)) {
    const spotObj = METRO_SPOTS.find(s => s.id === spotId) || { node: "meieki", name: spotId };
    let pathNodes = [];
    let color = "#2563eb";
    let hl = [spotId];
    if (spotId === "day4") {
      pathNodes = ["shinosaka", ...getSchematicSubwayPath("meieki", st), ...getSchematicSubwayPath(st, "castle").slice(1), "hisaya", "sakae"];
      color = "#7c3aed";
      hl = ["castle", "sakae"];
    } else if (spotId === "day5" || spotId === "bokka") {
      pathNodes = [...getSchematicSubwayPath(st, "meieki"), "gifu_hwy", "bokka"];
      color = "#0f766e";
      hl = ["bokka"];
    } else if (spotId === "day6" || spotId === "ghibli") {
      pathNodes = getSchematicSubwayPath(st, "ghibli");
      color = "#0284c7";
      hl = ["ghibli"];
    } else if (spotId === "day7") {
      pathNodes = [...getSchematicSubwayPath(st, "kokusai"), ...getSchematicSubwayPath("kokusai", "port").slice(1), "kanayama", "kamimaezu", "sakae"];
      color = "#e11d48";
      hl = ["kako", "port", "sakae"];
    } else if (spotId === "day8") {
      pathNodes = [...getSchematicSubwayPath(st, "fushimi"), "osu"];
      color = "#2563eb";
      hl = ["science", "osu"];
    } else if (spotId === "day9" || spotId === "shirakawa") {
      pathNodes = [...getSchematicSubwayPath(st, "meieki"), "gifu_hwy", "shirakawa"];
      color = "#d97706";
      hl = ["shirakawa"];
    } else if (spotId === "day10" || spotId === "airport") {
      pathNodes = getSchematicSubwayPath(st, "airport");
      color = "#0369a1";
      hl = ["airport"];
    } else {
      const targetNode = spotId === "science" ? "fushimi" : spotId === "kako" ? "kokusai" : spotObj.node;
      pathNodes = getSchematicSubwayPath(st, targetNode);
      hl = [spotId];
    }
    const hops = Math.max(0, pathNodes.length - 1);
    const estRideMin = spotId.includes("shirakawa") || spotId === "day9" ? "至名駅搭點燈專車" : spotId.includes("bokka") || spotId === "day5" ? "至名駅搭玩雪巴士" : `地鐵/鐵道約 ${Math.max(3, hops * 4)} 分鐘`;
    return {
      path: ptsToPath(pathNodes),
      color,
      transferNode: null,
      highlightSpots: hl,
      badge: `🚇 由【${info.stLabel}】出發（飯店走 ${w} 分）`,
      totalMinText: `⏱️ ${shortH} 步行 ${w} 分至【${info.stLabel}】➔ ${estRideMin}`,
      steps: [`🏨 ${shortH} (走${w}分)`, `🚇 ${info.stLabel} 上車`, `🎯 前往 ${spotObj.name.split("（")[0]}`],
      tip: getZoneConvenienceSummary(hub, st)
    };
  }

  // Whole-Day Direction Trajectories (Day 4 ~ Day 10)
  if (spotId === "day4") {
    const legToCastle = st === "sakae" ? ["sakae", "hisaya", "castle"]
      : st === "fushimi" ? ["fushimi", "sakae", "hisaya", "castle"]
      : st === "taikodori" ? ["taikodori", "meieki", "kokusai", "marunouchi", "hisaya", "castle"]
      : st === "kokusai" ? ["kokusai", "marunouchi", "hisaya", "castle"]
      : st === "kamejima" ? ["kamejima", "meieki", "kokusai", "marunouchi", "hisaya", "castle"]
      : st === "nakamura" ? ["nakamura", "kamejima", "meieki", "kokusai", "marunouchi", "hisaya", "castle"]
      : ["meieki", "kokusai", "marunouchi", "hisaya", "castle"];
    const fullNodes = st === "meieki"
      ? ["shinosaka", ...legToCastle, "hisaya", "sakae"]
      : ["shinosaka", "meieki", ...legToCastle, "hisaya", "sakae"];
    return {
      path: ptsToPath(fullNodes),
      color: "#7c3aed",
      transferNode: st === "sakae" ? null : "hisaya",
      highlightSpots: ["castle", "sakae"],
      badge: "📅 Day 4 方向：西抵名古屋站 ➔ ⬆️北：名古屋城 ➔ ➡️東：綠洲21",
      totalMinText: st === "meieki"
        ? `🏆 住 ${shortH} 超順：新幹線下車走 ${w} 分先放妥大行李，輕裝出發逛名古屋城＆綠洲21！`
        : `🚇 新幹線抵名古屋站後，轉乘至 ${info.stLabel} 放行李（或寄放車站），再往北逛名古屋城、往東看綠洲21！`,
      steps: ["🚄 新大阪抵JR名古屋站", `🏨 ${shortH} 放行李`, "⬆️ 往北：🏯名古屋城＆矢場豬排", "➡️ 往東：✨綠洲21夜景"],
      tip: getZoneConvenienceSummary(hub)
    };
  }

  if (spotId === "day5") {
    const toMeieki = st === "meieki" ? ["meieki"]
      : st === "taikodori" ? ["taikodori", "meieki"]
      : st === "kamejima" ? ["kamejima", "meieki"]
      : st === "nakamura" ? ["nakamura", "kamejima", "meieki"]
      : st === "kokusai" ? ["kokusai", "meieki"]
      : st === "fushimi" ? ["fushimi", "meieki"]
      : ["sakae", "fushimi", "meieki"];
    return {
      path: ptsToPath([...toMeieki, "gifu_hwy", "bokka"]),
      color: "#0f766e",
      transferNode: st === "meieki" ? null : "meieki",
      highlightSpots: ["bokka"],
      badge: "📅 Day 5 方向：JR名古屋站太閤通口集合 ➔ ⬆️往北：牧歌之里玩雪",
      totalMinText: hub === "meieki_taiko"
        ? `🏆 住 ${shortH} 大勝：早上多睡 20 分鐘，下樓平路走 ${w} 分鐘就到太閤通口上玩雪巴士！`
        : `🚇 早上從 ${shortH} 前往「JR名古屋站太閤通口」集合搭直達巴士往北去岐阜玩雪！`,
      steps: [`🏨 ${shortH}`, "🚌 JR名古屋站太閤通口集合", "⬆️ 往北直達：❄️牧歌之里玩雪", "🍽️ 返回太閤通口エスカ地下街晚餐"],
      tip: getZoneConvenienceSummary(hub)
    };
  }

  if (spotId === "day6") {
    const toGhibli = st === "sakae" ? ["sakae", "fujigaoka", "ghibli"]
      : st === "fushimi" ? ["fushimi", "sakae", "fujigaoka", "ghibli"]
      : st === "taikodori" ? ["taikodori", "meieki", "fushimi", "sakae", "fujigaoka", "ghibli"]
      : st === "kokusai" ? ["kokusai", "meieki", "fushimi", "sakae", "fujigaoka", "ghibli"]
      : st === "kamejima" ? ["kamejima", "meieki", "fushimi", "sakae", "fujigaoka", "ghibli"]
      : st === "nakamura" ? ["nakamura", "kamejima", "meieki", "fushimi", "sakae", "fujigaoka", "ghibli"]
      : ["meieki", "fushimi", "sakae", "fujigaoka", "ghibli"];
    return {
      path: ptsToPath(toGhibli),
      color: "#0284c7",
      transferNode: "fujigaoka",
      highlightSpots: ["ghibli"],
      badge: "📅 Day 6 方向：一路 ➡️往東 前往長久手「吉卜力公園」",
      totalMinText: (st === "meieki" || st === "kokusai")
        ? `🚌 住 ${shortH} 可選「名鐵巴士中心 40 分直達免換車」或「東山線往東到底轉磁浮線 Linimo」！`
        : `🚝 從 ${shortH} 搭東山線一路往東至藤が丘站，轉乘小朋友最愛的 Linimo 磁浮列車直達吉卜力！`,
      steps: [`🏨 ${shortH}`, "➡️ 往東：名鐵直達巴士 或 🟡東山線", "🔄 藤が丘轉 🔵磁浮列車Linimo", "🌱 吉卜力公園暢遊"],
      tip: getZoneConvenienceSummary(hub)
    };
  }

  if (spotId === "day7") {
    const startToKokusai = st === "kokusai" ? ["kokusai"]
      : st === "taikodori" ? ["taikodori", "meieki", "kokusai"]
      : st === "sakae" ? ["sakae", "hisaya", "marunouchi", "kokusai"]
      : st === "fushimi" ? ["fushimi", "meieki", "kokusai"]
      : st === "kamejima" ? ["kamejima", "meieki", "kokusai"]
      : st === "nakamura" ? ["nakamura", "kamejima", "meieki", "kokusai"]
      : ["meieki", "kokusai"];
    return {
      path: ptsToPath([...startToKokusai, "meieki", "kanayama", "port", "kanayama", "kamimaezu", "sakae"]),
      color: "#e11d48",
      transferNode: "kanayama",
      highlightSpots: ["kako", "port", "sakae"],
      badge: "📅 Day 7 方向：🍞KAKO吐司 ➔ ⬇️往南：名古屋海洋博物館 ➔ ➡️東：榮商圈",
      totalMinText: `🍞 早上吃 KAKO 花車吐司 ➔ 白天往南玩「名古屋海洋博物館＆南極破冰船」➔ 傍晚名港線直達榮商圈！`,
      steps: [`🏨 ${shortH}`, "🍞 早餐：KAKO花車本店", "⬇️ 往南：⚓名古屋海洋博物館", "➡️ 傍晚直達：✨榮商圈採買"],
      tip: getZoneConvenienceSummary(hub)
    };
  }

  if (spotId === "day8") {
    const startToFushimi = st === "fushimi" ? ["fushimi"]
      : st === "sakae" ? ["sakae", "fushimi"]
      : st === "taikodori" ? ["taikodori", "meieki", "fushimi"]
      : st === "kokusai" ? ["kokusai", "marunouchi", "fushimi"]
      : st === "kamejima" ? ["kamejima", "meieki", "fushimi"]
      : st === "nakamura" ? ["nakamura", "kamejima", "meieki", "fushimi"]
      : ["meieki", "fushimi"];
    return {
      path: ptsToPath([...startToFushimi, "osu"]),
      color: "#2563eb",
      transferNode: (st === "taikodori" || st === "kokusai") ? "marunouchi" : null,
      highlightSpots: ["science", "osu"],
      badge: "📅 Day 8 方向：🎯伏見「科學博物館(名古屋市科學館)」➔ ⬇️南1站：大須觀音商圈",
      totalMinText: hub === "fushimi"
        ? `🏆 住 ${shortH} 散步 6–9 分鐘直接到「科學博物館」（小學生免費！），下午再散步逛大須觀音商店街！`
        : `🔬 白天帶小學生免費玩伏見站「科學博物館（世界最大星象儀・龍捲風實驗）」➔ 下午散步 8 分逛大須商圈！`,
      steps: [`🏨 ${shortH}`, "🔬 伏見站：科學博物館(小學生免費)", "🚶 散步8分或鶴舞線1站", "🏮 大須觀音商店街尋寶"],
      tip: getZoneConvenienceSummary(hub)
    };
  }

  if (spotId === "day9" || spotId === "shirakawa") {
    const toMeieki = st === "meieki" ? ["meieki"]
      : st === "taikodori" ? ["taikodori", "meieki"]
      : st === "kamejima" ? ["kamejima", "meieki"]
      : st === "nakamura" ? ["nakamura", "kamejima", "meieki"]
      : st === "kokusai" ? ["kokusai", "meieki"]
      : st === "fushimi" ? ["fushimi", "meieki"]
      : ["sakae", "fushimi", "meieki"];
    const isNearTaiko = hub === "meieki_taiko";
    const isWalkableMeieki = hub === "taikodori" || hub === "kamejima" || hub === "meieki_sakura";
    return {
      path: ptsToPath([...toMeieki, "gifu_hwy", "shirakawa"]),
      color: "#d97706",
      transferNode: st === "meieki" ? null : "meieki",
      highlightSpots: ["shirakawa"],
      badge: isNearTaiko
        ? "🏆 1/24 點燈神位！早上走 3–5 分上車・22:00 夜歸秒回房"
        : isWalkableMeieki
        ? "🚶 步行 7–8 分抵太閤通口上車・22:00 夜歸免轉地鐵"
        : "🚌 至名古屋站搭點燈專車（或訂 9 人包車飯店門口直上！）",
      totalMinText: isNearTaiko
        ? `🏮 1/24(日) 合掌村點燈約 22:00 返抵太閤通口，住 ${shortH} 下車走 ${w} 分直接帶 5 個累翻的孩子躺平！`
        : isWalkableMeieki
        ? `🏮 步行約 7–8 分到太閤通口搭合掌村點燈專車／9人包車，22:00 夜歸散步回 ${shortH} 免擠地鐵！`
        : `🏮 搭地鐵至名古屋站搭點燈巴士；💡9人秘訣：若訂「含點燈停車證 9人包車」可直接從 ${shortH} 門口上下車！`,
      steps: [`🏨 ${shortH}`, "🚌 JR太閤通口集合(或9人包車接送)", "🥩 飛驒高山老街午餐", "🏮 17:30–19:30 白川鄉合掌村點燈", "🌙 22:00 返抵名古屋"],
      tip: "⚠️ 2027/1/24 (日) 白川鄉冬季點燈全年僅 4 場、採「100% 完全預約制」！4大5小共 9 人激推訂 KKday/Klook 點燈專車或 9 人座包車。"
    };
  }

  if (spotId === "day10") {
    const endChain = (st === "sakae" || st === "fushimi")
      ? (st === "sakae" ? ["sakae", "kamimaezu", "kanayama", "airport"] : ["fushimi", "sakae", "kamimaezu", "kanayama", "airport"])
      : st === "taikodori" ? ["taikodori", "meieki", "kanayama", "airport"]
      : st === "kokusai" ? ["kokusai", "meieki", "kanayama", "airport"]
      : st === "kamejima" ? ["kamejima", "meieki", "kanayama", "airport"]
      : st === "nakamura" ? ["nakamura", "kamejima", "meieki", "kanayama", "airport"]
      : ["meieki", "kanayama", "airport"];
    return {
      path: ptsToPath(endChain),
      color: "#0369a1",
      transferNode: (st === "sakae" || st === "fushimi") ? "kanayama" : (st === "meieki" ? null : "meieki"),
      highlightSpots: ["airport"],
      badge: "📅 Day 10 方向：🛍️ 睡飽逛名古屋站買伴手禮 ➔ ⬇️往南：μ-SKY 28 分直達機場",
      totalMinText: `🛍️ 昨晚看點燈今天睡飽自然醒！買齊蝦仙貝伴手禮 ➔ 搭全車對號座「名鐵 μ-SKY」28 分鐘直達中部國際機場！`,
      steps: [`🏨 ${shortH} 睡飽退房`, "🛍️ 名古屋站買伴手禮", "🚆 名鐵 μ-SKY 全車對號座(28分)", "✈️ 中部國際機場(逛787飛機館)"],
      tip: getZoneConvenienceSummary(hub)
    };
  }

  // ==================== SINGLE ATTRACTION ROUTES ====================
  // 1. 名古屋城 ＆ 矢場豬排 (castle)
  if (spotId === "castle") {
    if (hub === "sakae") {
      return {
        path: ptsToPath(["sakae", "hisaya", "castle"]),
        color: "#7c3aed",
        transferNode: null,
        highlightSpots: ["castle"],
        badge: "🟢 免轉車一班直達！",
        totalMinText: `⏱️ 全程約 ${w + 9} 分鐘（飯店走 ${w} 分 ＋ 名城線 4 分 ＋ 出站走 5 分）`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟣 榮站 / 久屋大通站", "🟣 名城線北上 (1–2站・4分)", "🏯 名古屋城站 7號口 (走5分)"],
        tip: "住榮商圈去名古屋城無敵近！逛完本丸御殿出正門就是「金鯱橫丁」吃矢場味噌豬排。"
      };
    }
    if (hub === "fushimi") {
      return {
        path: ptsToPath(["fushimi", "sakae", "hisaya", "castle"]),
        color: "#7c3aed",
        transferNode: "sakae",
        highlightSpots: ["castle"],
        badge: "🔄 榮站同站轉乘 1 次",
        totalMinText: `⏱️ 全程約 ${w + 15} 分鐘（飯店走 ${w} 分 ＋ 地鐵約 10 分）`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟡 伏見站 (東山線1站)", "🔄 榮站轉乘", "🟣 名城線 (2站・4分)", "🏯 名古屋城站 7號口"],
        tip: "伏見搭東山線 2 分鐘到榮站轉名城線即達，帶 5 個小朋友轉乘指標非常清楚！"
      };
    }
    if (hub === "kamejima" || hub === "nakamura") {
      const startNodes = hub === "nakamura" ? ["nakamura", "kamejima", "meieki"] : ["kamejima", "meieki"];
      return {
        path: ptsToPath([...startNodes, "kokusai", "marunouchi", "hisaya", "castle"]),
        color: "#7c3aed",
        transferNode: "meieki",
        highlightSpots: ["castle"],
        badge: "🔄 轉乘地鐵前往",
        totalMinText: `⏱️ 全程約 ${w + 19} 分鐘`,
        steps: [`🏨 ${shortH} (走${w}分)`, `🟡 ${info.stLabel}`, "🔴 櫻通線至久屋大通", "🟣 名城線 1 站", "🏯 名古屋城站 7號口"],
        tip: "若住 Richmond 新幹線口，也可直接散步 7 分鐘到名古屋站搭櫻通線！"
      };
    }
    const startChain = hub === "taikodori"
      ? ["taikodori", "meieki", "kokusai", "marunouchi", "hisaya", "castle"]
      : hub === "kokusai"
      ? ["kokusai", "marunouchi", "hisaya", "castle"]
      : ["meieki", "kokusai", "marunouchi", "hisaya", "castle"];
    const rideMin = hub === "taikodori" ? 11 : hub === "kokusai" ? 7 : 9;
    return {
      path: ptsToPath(startChain),
      color: "#e11d48",
      transferNode: "hisaya",
      highlightSpots: ["castle"],
      badge: "🔄 久屋大通站輕鬆轉 1 站",
      totalMinText: `⏱️ 全程約 ${w + rideMin + 5} 分鐘（飯店走 ${w} 分 ＋ 地鐵 ${rideMin} 分 ＋ 出站走 5 分）`,
      steps: [`🏨 ${shortH} (走${w}分)`, `🔴 ${info.stLabel} 搭櫻通線`, "🔄 久屋大通站轉乘", "🟣 名城線僅 1 站 (2分)", "🏯 名古屋城站 7號口"],
      tip: "在「久屋大通站」轉乘比在名古屋站人潮少很多！小學生刷兒童 IC 卡單程僅約 ¥120。"
    };
  }

  // 2. 綠洲21 ＆ 榮商圈 (sakae)
  if (spotId === "sakae") {
    if (hub === "sakae") {
      return {
        path: ptsToPath(["hisaya", "sakae"]),
        color: "#10b981",
        transferNode: null,
        highlightSpots: ["sakae"],
        badge: "🚶 不用搭車！下樓散步秒到",
        totalMinText: `⏱️ 步行僅 2～3 分鐘即達綠洲21・唐吉訶德・松坂屋！`,
        steps: [`🏨 ${shortH}`, "🚶 下樓散步 2–3 分鐘", "✨ 綠洲21 水之宇宙船 ＆ 榮商圈"],
        tip: "住榮商圈最大優勢：晚上看完綠洲21夜景、逛完唐吉訶德買大包小包，走 2 分鐘直接回房間！"
      };
    }
    if (hub === "fushimi") {
      return {
        path: ptsToPath(["fushimi", "sakae"]),
        color: "#f59e0b",
        transferNode: null,
        highlightSpots: ["sakae"],
        badge: "🟢 東山線 1 站（2分鐘）直達！",
        totalMinText: `⏱️ 全程約 ${w + 3} 分鐘（或直接逛街散步 8 分鐘就到！）`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟡 伏見站 搭東山線 (1站・2分)", "✨ 榮站 4A出口直通綠洲21"],
        tip: "只有 1 站距離，天氣好邊逛邊走也只要 8–10 分鐘！"
      };
    }
    if (hub === "taikodori" || hub === "kokusai") {
      const chain = hub === "taikodori"
        ? ["taikodori", "meieki", "kokusai", "marunouchi", "hisaya", "sakae"]
        : ["kokusai", "marunouchi", "hisaya", "sakae"];
      const rMin = hub === "taikodori" ? 7 : 4;
      return {
        path: ptsToPath(chain),
        color: "#e11d48",
        transferNode: null,
        highlightSpots: ["sakae"],
        badge: "🟢 櫻通線免轉車直達久屋大通（綠洲21旁）！",
        totalMinText: `⏱️ 全程約 ${w + rMin + 3} 分鐘（免轉車直達！）`,
        steps: [`🏨 ${shortH} (走${w}分)`, `🔴 ${info.stLabel} 搭櫻通線 (${rMin}分)`, "✨ 久屋大通站出站走 3 分即達綠洲21"],
        tip: "櫻通線「久屋大通站」跟「榮站」地下街完全相連，免換車直接走到綠洲21超省力！"
      };
    }
    const yChain = hub === "nakamura"
      ? ["nakamura", "kamejima", "meieki", "fushimi", "sakae"]
      : hub === "kamejima"
      ? ["kamejima", "meieki", "fushimi", "sakae"]
      : ["meieki", "fushimi", "sakae"];
    const rMin = hub === "nakamura" ? 12 : hub === "kamejima" ? 7 : 5;
    return {
      path: ptsToPath(yChain),
      color: "#f59e0b",
      transferNode: null,
      highlightSpots: ["sakae"],
      badge: "🟢 東山線免轉車一班直達！",
      totalMinText: `⏱️ 全程約 ${w + rMin} 分鐘（東山線 ${rMin} 分直達榮站 4A 出口）`,
      steps: [`🏨 ${shortH} (走${w}分)`, `🟡 ${info.stLabel} 搭東山線 (${rMin}分)`, "✨ 榮站 4A出口直通綠洲21"],
      tip: "東山線班次極密（每 2–4 分鐘一班），完全不用看時刻表！"
    };
  }

  // 3. 牧歌之里 (bokka)
  if (spotId === "bokka") {
    if (hub === "meieki_taiko") {
      return {
        path: ptsToPath(["meieki", "gifu_hwy", "bokka"]),
        color: "#0f766e",
        transferNode: null,
        highlightSpots: ["bokka"],
        badge: "🏆 早上集合無敵神位！下樓走 3–5 分即上車",
        totalMinText: `⏱️ 飯店走 ${w} 分即達太閤通口集合點 ＋ 專車約 120 分抵牧歌之里`,
        steps: [`🏨 ${shortH}`, `🚶 平路走 ${w} 分到 JR太閤通口`, "🚌 搭一日遊巴士免換車", "❄️ 牧歌之里玩雪一整天"],
        tip: "Day 5 玩雪巴士 08:00 前後在「太閤通口」集合，住太閤通口這幾間早上可以多睡 20 分鐘！"
      };
    }
    if (hub === "taikodori" || hub === "kamejima" || hub === "meieki_sakura") {
      const walkToTaiko = hub === "meieki_sakura" ? 8 : 7;
      const startN = hub === "taikodori" ? ["taikodori", "meieki", "gifu_hwy", "bokka"] : hub === "kamejima" ? ["kamejima", "meieki", "gifu_hwy", "bokka"] : ["meieki", "gifu_hwy", "bokka"];
      return {
        path: ptsToPath(startN),
        color: "#0f766e",
        transferNode: null,
        highlightSpots: ["bokka"],
        badge: "🚶 步行 7–8 分直達太閤通口集合點",
        totalMinText: `⏱️ 步行約 ${walkToTaiko} 分鐘抵達太閤通口巴士集合處 ＋ 專車約 120 分`,
        steps: [`🏨 ${shortH}`, `🚶 散步 ${walkToTaiko} 分至 JR名古屋站太閤通口`, "🚌 搭直達巴士出發", "❄️ 牧歌之里冰雪樂園"],
        tip: "早上不用擠上班尖峰地鐵，直接走平面道路去太閤通口買超商熱飲上巴士超輕鬆！"
      };
    }
    const preChain = hub === "sakae"
      ? ["sakae", "fushimi", "meieki", "gifu_hwy", "bokka"]
      : hub === "fushimi"
      ? ["fushimi", "meieki", "gifu_hwy", "bokka"]
      : hub === "kokusai"
      ? ["kokusai", "meieki", "gifu_hwy", "bokka"]
      : ["nakamura", "kamejima", "meieki", "gifu_hwy", "bokka"];
    return {
      path: ptsToPath(preChain),
      color: "#0f766e",
      transferNode: "meieki",
      highlightSpots: ["bokka"],
      badge: "🚇 搭地鐵 1–3 站至名古屋站轉巴士",
      totalMinText: `⏱️ 飯店出發約 15–18 分抵太閤通口集合點 ＋ 巴士約 120 分`,
      steps: [`🏨 ${shortH} (走${w}分)`, `🚇 搭地鐵至名古屋站`, "🔄 穿過車站至太閤通口", "🚌 搭專車往 ❄️ 牧歌之里"],
      tip: "名古屋站很大，從地鐵月台走到太閤通口（新幹線西口）建議預留 7–8 分鐘步行時間喔！"
    };
  }

  // 4. 吉卜力公園 (ghibli)
  if (spotId === "ghibli") {
    if (hub === "sakae" || hub === "fushimi") {
      const startC = hub === "sakae" ? ["sakae", "fujigaoka", "ghibli"] : ["fushimi", "sakae", "fujigaoka", "ghibli"];
      return {
        path: ptsToPath(startC),
        color: "#0284c7",
        transferNode: "fujigaoka",
        highlightSpots: ["ghibli"],
        badge: "🚝 東山線直達藤が丘 ➔ 體驗日本磁浮列車 Linimo！",
        totalMinText: `⏱️ 全程約 ${w + 46} 分鐘（東山線約 26 分 ＋ Linimo 磁浮線 17 分）`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟡 東山線直達終點藤が丘站", "🔄 轉乘 🔵 Linimo 磁浮列車 (17分)", "🌱 愛・地球博記念公園站(出站即達)"],
        tip: "6–10 歲小朋友超愛搭懸浮在軌道上的 Linimo 磁浮列車，車頭第一排視野超棒！"
      };
    }
    const toMeieki = hub === "taikodori" ? ["taikodori", "meieki"] : hub === "kokusai" ? ["kokusai", "meieki"] : hub === "kamejima" ? ["kamejima", "meieki"] : hub === "nakamura" ? ["nakamura", "kamejima", "meieki"] : ["meieki"];
    return {
      path: ptsToPath([...toMeieki, "fushimi", "sakae", "fujigaoka", "ghibli"]),
      color: "#0284c7",
      transferNode: "fujigaoka",
      highlightSpots: ["ghibli"],
      badge: "🚌 名鐵巴士中心一班直達 或 🚝 東山線＋Linimo磁浮線",
      totalMinText: `⏱️ 直達巴士約 40 分免換車 ／ 地鐵＋磁浮線約 50 分鐘`,
      steps: [`🏨 ${shortH}`, "🅰️ 名鐵巴士中心搭直達巴士 (40分免轉車)", "🅱️ 或搭 🟡東山線至藤が丘 ➔ 🔵磁浮線Linimo", "🌱 吉卜力公園"],
      tip: "住名古屋站周邊享雙重選擇：早上想輕鬆坐著睡選「直達巴士」；回程想帶孩子體驗磁浮列車選「Linimo＋東山線」！"
    };
  }

  // 5. KAKO 花車本店吐司 (kako @ kokusai)
  if (spotId === "kako") {
    if (hub === "kokusai") {
      return {
        path: ptsToPath(["kokusai"]),
        color: "#10b981",
        transferNode: null,
        highlightSpots: ["kako"],
        badge: "🚶 下樓散步 3 分鐘就到 KAKO 花車本店！",
        totalMinText: "⏱️ 不用搭車！飯店步行 3 分鐘直達排隊名店",
        steps: [`🏨 ${shortH}`, "🚶 散步 3 分鐘", "🍞 KAKO 花車本店（四色果醬吐司）"],
        tip: "住這間去吃 Day 7 早餐堪稱外掛級地利，大人可先去登記候位！"
      };
    }
    if (hub === "meieki_sakura" || hub === "meieki_taiko") {
      const walkMin = hub === "meieki_sakura" ? 5 : 10;
      return {
        path: ptsToPath(["meieki", "kokusai"]),
        color: "#e11d48",
        transferNode: null,
        highlightSpots: ["kako"],
        badge: `🚶 散步 ${walkMin} 分鐘直達（或走 Unimall 地下街到國際中心站）`,
        totalMinText: `⏱️ 散步約 ${walkMin} 分鐘（或櫻通線 1 站 2 分鐘至國際中心站）`,
        steps: [`🏨 ${shortH}`, `🚶 沿地下街／平面散步 ${walkMin} 分鐘`, "🍞 KAKO 花車本店（或3分旁柳橋店）"],
        tip: "冬天早上走 Unimall 地下街一路溫暖無風，從 U14 出口上來走 2 分鐘就是花車本店！"
      };
    }
    if (hub === "taikodori") {
      return {
        path: ptsToPath(["taikodori", "meieki", "kokusai"]),
        color: "#e11d48",
        transferNode: null,
        highlightSpots: ["kako"],
        badge: "🟢 櫻通線免轉車 2 站（4分鐘）直達！",
        totalMinText: `⏱️ 全程約 ${w + 8} 分鐘（櫻通線 4 分 ＋ 國際中心站走 4 分）`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🔴 太閤通站 搭櫻通線 (2站・4分)", "🚇 國際中心站 3號口 (走4分)", "🍞 KAKO 花車本店"],
        tip: "太閤通站搭櫻通線 2 站直達國際中心站，完全不用換車！"
      };
    }
    if (hub === "fushimi") {
      return {
        path: ptsToPath(["fushimi", "meieki", "kokusai"]),
        color: "#f59e0b",
        transferNode: null,
        highlightSpots: ["kako"],
        badge: "🚶 散步 6–9 分鐘直達（免搭車）！",
        totalMinText: "⏱️ 直接散步約 6–9 分鐘抵達花車本店",
        steps: [`🏨 ${shortH}`, "🚶 沿堀川納屋橋散步 6–9 分鐘", "🍞 KAKO 花車本店"],
        tip: "DEL style 納屋橋走到 KAKO 花車本店僅約 6 分鐘，吃完再搭地鐵去名古屋港超順！"
      };
    }
    if (hub === "sakae") {
      return {
        path: ptsToPath(["sakae", "hisaya", "marunouchi", "kokusai"]),
        color: "#e11d48",
        transferNode: null,
        highlightSpots: ["kako"],
        badge: "🟢 久屋大通搭櫻通線 2 站（3分鐘）直達！",
        totalMinText: `⏱️ 全程約 ${w + 9} 分鐘`,
        steps: [`🏨 ${shortH} (走3分至久屋大通)`, "🔴 櫻通線西行 (2站・3分)", "🚇 國際中心站 (走4分)", "🍞 KAKO 花車本店"],
        tip: "吃完吐司後可直接從國際中心／榮轉往名古屋港海洋博物館！"
      };
    }
    return {
      path: ptsToPath([info.stNode, "meieki", "kokusai"]),
      color: "#e11d48",
      transferNode: "meieki",
      highlightSpots: ["kako"],
      badge: "🚇 經名古屋站 1 站即達國際中心",
      totalMinText: `⏱️ 全程約 ${w + 12} 分鐘`,
      steps: [`🏨 ${shortH} (走${w}分)`, "🟡 東山線至名古屋站", "🚶 走地下街或轉1站至國際中心", "🍞 KAKO 花車本店"],
      tip: "若花車本店客滿，走路 3 分鐘的「KAKO 柳橋店」座位更多更適合 9 人！"
    };
  }

  // 6. 名古屋海洋博物館 ＆ 南極破冰船 (port)
  if (spotId === "port") {
    if (hub === "sakae") {
      return {
        path: ptsToPath(["sakae", "kamimaezu", "kanayama", "port"]),
        color: "#7c3aed",
        transferNode: null,
        highlightSpots: ["port"],
        badge: "🟢 榮站搭名港線免轉車直達終點名古屋港！",
        totalMinText: `⏱️ 全程約 ${w + 24} 分鐘（一班車坐到底約 19 分 ＋ 出站走 5 分）`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟣 榮站（搭往『名古屋港』方向列車）", "⚓ 名古屋港站 3號口 (走5分即達)"],
        tip: "回程傍晚一樣一班車直達「榮站」逛街採買，完全符合您 Day 7 行程動線！"
      };
    }
    if (hub === "fushimi") {
      return {
        path: ptsToPath(["fushimi", "sakae", "kamimaezu", "kanayama", "port"]),
        color: "#7c3aed",
        transferNode: "sakae",
        highlightSpots: ["port"],
        badge: "🔄 搭 1 站至榮站轉名港線直達",
        totalMinText: `⏱️ 全程約 ${w + 27} 分鐘`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟡 伏見站 1 站至榮站", "🔄 轉乘 🟣 名港線直達", "⚓ 名古屋港站 (海洋博物館)"],
        tip: "買 4 設施共通券（大人¥710／小學生¥400）可一次玩海洋博物館操船模擬器＋南極破冰船＋展望室！"
      };
    }
    const startToMeieki = hub === "taikodori" ? ["taikodori", "meieki"] : hub === "kokusai" ? ["kokusai", "meieki"] : hub === "kamejima" ? ["kamejima", "meieki"] : hub === "nakamura" ? ["nakamura", "kamejima", "meieki"] : ["meieki"];
    return {
      path: ptsToPath([...startToMeieki, "kanayama", "port"]),
      color: "#7c3aed",
      transferNode: "kanayama",
      highlightSpots: ["port"],
      badge: "🔄 金山站輕鬆轉乘名港線直達終點",
      totalMinText: `⏱️ 全程約 ${w + 23} 分鐘（JR/名鐵 4 分至金山 ＋ 名港線 11 分至名古屋港）`,
      steps: [`🏨 ${shortH} (走${w}分)`, "🚆 名古屋站搭 JR/名鐵 (1站・4分) 或東山線至榮", "🔄 金山站轉乘 🟣 名港線 (11分)", "⚓ 名古屋港站 3號口"],
      tip: "Day 7 傍晚從名古屋港離開時，直接搭名港線免換車就能直達「榮站」逛街吃晚餐！"
    };
  }

  // 7. 名古屋市科學館 (science @ fushimi)
  if (spotId === "science") {
    if (hub === "fushimi") {
      return {
        path: ptsToPath(["fushimi"]),
        color: "#10b981",
        transferNode: null,
        highlightSpots: ["science"],
        badge: "🏆 下樓散步 6～9 分鐘直接到科學館大球體！",
        totalMinText: "⏱️ 不用搭地鐵！散步 6～9 分鐘直達白川公園科學館",
        steps: [`🏨 ${shortH} 寄放行李`, "🚶 散步 6–9 分鐘", "🔬 名古屋市科學館（小學生免門票！）"],
        tip: "Day 8 回台前住伏見超爽：早上退房把大行李寄放櫃檯，走路去玩完科學館再回來拿行李！"
      };
    }
    if (hub === "sakae") {
      return {
        path: ptsToPath(["sakae", "fushimi"]),
        color: "#f59e0b",
        transferNode: null,
        highlightSpots: ["science"],
        badge: "🟢 東山線僅 1 站（2分鐘）即達伏見站！",
        totalMinText: `⏱️ 全程約 ${w + 7} 分鐘（地鐵 2 分 ＋ 伏見 5號口走 5 分）`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟡 榮站搭東山線 (1站・2分)", "🔬 伏見站 5號口走 5 分即達科學館"],
        tip: "小學生展示室與世界最大星象儀全部「免費入場」，記得一早先去抽星象儀場次！"
      };
    }
    if (hub === "taikodori" || hub === "kokusai") {
      const c = hub === "taikodori" ? ["taikodori", "meieki", "fushimi"] : ["kokusai", "marunouchi", "fushimi"];
      const tr = hub === "taikodori" ? "meieki" : "marunouchi";
      return {
        path: ptsToPath(c),
        color: "#2563eb",
        transferNode: tr,
        highlightSpots: ["science"],
        badge: hub === "kokusai" ? "🚶 散步 12 分或搭地鐵 2 站即達" : "🔄 轉乘 1 次僅 2 站即達伏見",
        totalMinText: `⏱️ 全程約 ${w + 12} 分鐘`,
        steps: [`🏨 ${shortH} (走${w}分)`, `🔴 ${info.stLabel}`, `🔄 轉乘至伏見站`, "🔬 伏見站 5號口走 5 分即達科學館"],
        tip: "Day 8 早上可先把行李寄放在飯店或名古屋站置物櫃，一身輕便帶孩子去玩龍捲風實驗！"
      };
    }
    const yC = hub === "nakamura" ? ["nakamura", "kamejima", "meieki", "fushimi"] : hub === "kamejima" ? ["kamejima", "meieki", "fushimi"] : ["meieki", "fushimi"];
    const rM = hub === "nakamura" ? 10 : hub === "kamejima" ? 5 : 3;
    return {
      path: ptsToPath(yC),
      color: "#f59e0b",
      transferNode: null,
      highlightSpots: ["science"],
      badge: `🟢 東山線免轉車直達伏見站（車程僅 ${rM} 分鐘！）`,
      totalMinText: `⏱️ 全程約 ${w + rM + 5} 分鐘（東山線 ${rM} 分 ＋ 出站走 5 分）`,
      steps: [`🏨 ${shortH} (走${w}分)`, `🟡 ${info.stLabel} 搭東山線 (${rM}分)`, "🔬 伏見站 5號口走 5 分即達科學館"],
      tip: "從名古屋站搭東山線只要 1 站（3分鐘）！玩完坐 1 站回名古屋站領行李搭 μ-SKY 去機場超順暢！"
    };
  }

  // 8. 中部國際機場 (airport)
  if (spotId === "airport") {
    if (hub === "sakae" || hub === "fushimi") {
      const c = hub === "sakae" ? ["sakae", "kamimaezu", "kanayama", "airport"] : ["fushimi", "sakae", "kamimaezu", "kanayama", "airport"];
      return {
        path: ptsToPath(c),
        color: "#0369a1",
        transferNode: "kanayama",
        highlightSpots: ["airport"],
        badge: "🔄 搭至金山站或名古屋站轉乘「名鐵 μ-SKY 特急」直達航廈！",
        totalMinText: `⏱️ 全程約 ${w + 35} 分鐘（地鐵至金山站 ＋ μ-SKY 特急 24 分直達機場）`,
        steps: [`🏨 ${shortH} 領行李`, "🟣 地鐵至金山站 (或東山線至名古屋站)", "🔄 轉乘 ✈️ 名鐵 μ-SKY 全車對號座 (24分)", "✈️ 中部國際機場"],
        tip: "金山站的名鐵月台與地鐵轉乘距離比名古屋站更短、電梯大，推大行李轉機場特急超輕鬆！"
      };
    }
    const pre = hub === "taikodori" ? ["taikodori", "meieki"] : hub === "kokusai" ? ["kokusai", "meieki"] : hub === "kamejima" ? ["kamejima", "meieki"] : hub === "nakamura" ? ["nakamura", "kamejima", "meieki"] : ["meieki"];
    return {
      path: ptsToPath([...pre, "kanayama", "airport"]),
      color: "#0369a1",
      transferNode: pre.length > 1 ? "meieki" : null,
      highlightSpots: ["airport"],
      badge: pre.length === 1 ? "🏆 名鐵名古屋站一班車 28 分鐘直達航廈！" : "🚇 至名鐵名古屋站搭 μ-SKY 特急 28 分直達",
      totalMinText: `⏱️ 飯店出發約 ${w + (pre.length > 1 ? 8 : 0) + 28} 分鐘抵達中部國際機場`,
      steps: [`🏨 ${shortH} 領行李`, "🚆 名鐵名古屋站", "✈️ 搭全車對號座『μ-SKY 特急』(28分)", "✈️ 中部國際機場第1航廈"],
      tip: "9 人返台行李多，強烈推薦提前在手機買好「μ-SKY 對號座」，保證全團人人有位子＋專屬大型行李架！"
    };
  }

  // 9. 順遊：大須觀音商店街 (osu)
  if (spotId === "osu") {
    if (hub === "fushimi") {
      return {
        path: ptsToPath(["fushimi", "osu"]),
        color: "#2563eb",
        transferNode: null,
        highlightSpots: ["osu"],
        badge: "🟢 伏見站搭鶴舞線僅 1 站（2分鐘）直達！",
        totalMinText: `⏱️ 全程約 ${w + 4} 分鐘（或從科學館散步 8 分鐘就到！）`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🔵 伏見站搭鶴舞線 (1站・2分)", "🏮 大須觀音站 2號口直通商店街"],
        tip: "大須商店街全長有遮雨棚，炸雞、鯛魚燒、二手玩具與扭蛋超多，很適合當雨天或晚上順遊點！"
      };
    }
    if (hub === "sakae") {
      return {
        path: ptsToPath(["sakae", "kamimaezu", "osu"]),
        color: "#7c3aed",
        transferNode: null,
        highlightSpots: ["osu"],
        badge: "🟢 榮站搭名城線 2 站（3分鐘）至上前津即達大須商圈！",
        totalMinText: `⏱️ 全程約 ${w + 5} 分鐘`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟣 榮站搭名城線南下 (2站・3分)", "🏮 上前津站出站就是大須商店街"],
        tip: "從榮商圈沿久屋大通公園散步過去也只要約 12–15 分鐘！"
      };
    }
    const startN = hub === "taikodori" ? ["taikodori", "meieki", "kokusai", "marunouchi", "fushimi", "osu"]
      : hub === "kokusai" ? ["kokusai", "marunouchi", "fushimi", "osu"]
      : hub === "nakamura" ? ["nakamura", "kamejima", "meieki", "fushimi", "osu"]
      : hub === "kamejima" ? ["kamejima", "meieki", "fushimi", "osu"]
      : ["meieki", "fushimi", "osu"];
    const trN = (hub === "taikodori" || hub === "kokusai") ? "marunouchi" : "fushimi";
    return {
      path: ptsToPath(startN),
      color: "#2563eb",
      transferNode: trN,
      highlightSpots: ["osu"],
      badge: "🔄 轉乘鶴舞線 1 站即達大須觀音",
      totalMinText: `⏱️ 全程約 ${w + 11} 分鐘`,
      steps: [`🏨 ${shortH} (走${w}分)`, `🚇 搭至${trN === "fushimi" ? "伏見站" : "丸之內站"}`, "🔵 轉鶴舞線 (2–4分)", "🏮 大須觀音站 2號口"],
      tip: "大須觀音廣場可以餵鴿子，商店街裡有著名的「水曜日的愛麗絲」小門入口，小朋友超喜歡！"
    };
  }

  // 10. 順遊：熱田神宮 (atsuta)
  if (spotId === "atsuta") {
    if (hub === "sakae" || hub === "fushimi") {
      const c = hub === "sakae" ? ["sakae", "kamimaezu", "kanayama", "atsuta"] : ["fushimi", "sakae", "kamimaezu", "kanayama", "atsuta"];
      return {
        path: ptsToPath(c),
        color: "#7c3aed",
        transferNode: hub === "fushimi" ? "sakae" : null,
        highlightSpots: ["atsuta"],
        badge: hub === "sakae" ? "🟢 榮站搭名城線免轉車直達熱田神宮西站！" : "🔄 榮站轉名城線直達熱田神宮",
        totalMinText: `⏱️ 全程約 ${w + 15} 分鐘`,
        steps: [`🏨 ${shortH} (走${w}分)`, "🟣 名城線南下經金山", "⛩️ 熱田神宮西站 2號口 (走5分)"],
        tip: "神宮旁邊就是百年名店「あつた蓬萊軒 神宮店」鰻魚飯三吃，抽完號碼牌剛好進神宮參拜！"
      };
    }
    const pre = hub === "taikodori" ? ["taikodori", "meieki"] : hub === "kokusai" ? ["kokusai", "meieki"] : hub === "kamejima" ? ["kamejima", "meieki"] : hub === "nakamura" ? ["nakamura", "kamejima", "meieki"] : ["meieki"];
    return {
      path: ptsToPath([...pre, "kanayama", "atsuta"]),
      color: "#0f766e",
      transferNode: pre.length > 1 ? "meieki" : null,
      highlightSpots: ["atsuta"],
      badge: "🚆 名鐵／JR 名古屋站直達神宮前站（僅 7 分鐘！）",
      totalMinText: `⏱️ 全程約 ${w + 12} 分鐘`,
      steps: [`🏨 ${shortH}`, "🚆 名鐵名古屋站搭本線 (2站・7分)", "⛩️ 神宮前站出站走 3 分即達熱田神宮東門"],
      tip: "神苑內有免費開放的刀劍館體驗區（草薙館可試拿真刀重量），男孩子們會超興奮！"
    };
  }

  // 11. 順遊：樂高樂園・磁浮鐵道館 (legoland)
  const preL = hub === "sakae" ? ["sakae", "fushimi", "meieki"]
    : hub === "fushimi" ? ["fushimi", "meieki"]
    : hub === "taikodori" ? ["taikodori", "meieki"]
    : hub === "kokusai" ? ["kokusai", "meieki"]
    : hub === "kamejima" ? ["kamejima", "meieki"]
    : hub === "nakamura" ? ["nakamura", "kamejima", "meieki"]
    : ["meieki"];
  return {
    path: ptsToPath([...preL, "legoland"]),
    color: "#0d9488",
    transferNode: preL.length > 1 ? "meieki" : null,
    highlightSpots: ["legoland"],
    badge: preL.length === 1 ? "🟢 名古屋站搭青波線（Aonami）24 分鐘免轉車直達終點！" : "🔄 至名古屋站轉青波線 24 分直達",
    totalMinText: `⏱️ 全程約 ${w + (preL.length > 1 ? 8 : 0) + 24} 分鐘`,
    steps: [`🏨 ${shortH}`, "🟢 名古屋站（太閤通口側）青波線月台", "🚆 一班車直達終點金城ふ頭站 (24分)", "🧱 樂高樂園 ＆ JR磁浮鐵道館"],
    tip: "青波線月台就在「名古屋站太閤通口（新幹線口）」旁邊，住太閤通口走過去最近！"
  };
}

// ==================== GEO -> SCHEMATIC SVG PROJECTION & LIVE RADAR CIRCLE ====================
function latLngToMetroSvg(lat, lng) {
  if (typeof lat !== "number" || typeof lng !== "number") return [252, 186];
  const anchors = [
    ...PHYSICAL_STATIONS.map(s => ({ lat: s.lat, lng: s.lng, xy: METRO_COORDS[s.metroNode] })),
    { lat: 35.1825, lng: 137.0215, xy: METRO_COORDS.fujigaoka },
    { lat: 35.1274, lng: 136.9078, xy: METRO_COORDS.atsuta }
  ];

  let sumW = 0;
  let sumX = 0;
  let sumY = 0;
  let nearest = anchors[0];
  let minD = Infinity;

  for (let i = 0; i < anchors.length; i++) {
    const a = anchors[i];
    const d = calcGeoDistKm(lat, lng, a.lat, a.lng);
    if (d < minD) {
      minD = d;
      nearest = a;
    }
    const w = 1 / Math.pow(Math.max(0.05, d), 2.35);
    sumW += w;
    sumX += a.xy[0] * w;
    sumY += a.xy[1] * w;
  }

  let px = sumX / sumW;
  let py = sumY / sumW;

  // Add subtle local compass offset around nearest station so nearby hotels fan out naturally
  const localBlend = Math.max(0.28, Math.min(0.75, 1 - minD / 0.9));
  const localDx = (lng - nearest.lng) * 8600 * localBlend;
  const localDy = -(lat - nearest.lat) * 6200 * localBlend;
  px = px * (1 - 0.35 * localBlend) + (nearest.xy[0] + localDx) * (0.35 * localBlend);
  py = py * (1 - 0.35 * localBlend) + (nearest.xy[1] + localDy) * (0.35 * localBlend);

  return [
    Math.round(Math.max(32, Math.min(788, px))),
    Math.round(Math.max(36, Math.min(404, py)))
  ];
}

function kmToSvgRadius(stationKey, km) {
  const safeKm = Math.max(0.1, Math.min(10, km));
  if (stationKey === "meieki") {
    return Math.max(24, Math.round(148 * Math.pow(safeKm, 0.85)));
  }
  if (stationKey === "taikodori" || stationKey === "kamejima" || stationKey === "kokusai") {
    return Math.max(22, Math.round(134 * Math.pow(safeKm, 0.84)));
  }
  if (stationKey === "any_station") {
    return Math.max(16, Math.round(92 * Math.pow(Math.min(safeKm, 1.8), 0.82)));
  }
  return Math.max(22, Math.round(112 * Math.pow(safeKm, 0.82)));
}

function getDynamicHotelSvgPin(h, idxOrder, centerPt, radarRadiusPx) {
  let [px, py] = latLngToMetroSvg(h.lat, h.lng);
  // Deterministic golden-angle micro-offset if sitting right on top of a station dot
  const hubInfo = getHotelMetroHubInfo(h);
  const stPt = METRO_COORDS[hubInfo.stNode] || [252, 186];
  const distToStPx = Math.hypot(px - stPt[0], py - stPt[1]);
  if (distToStPx < 16) {
    const angle = idxOrder * 2.39996 + 0.6;
    const rad = 18 + (idxOrder % 3) * 5;
    px = Math.round(stPt[0] + Math.cos(angle) * rad);
    py = Math.round(stPt[1] + Math.sin(angle) * rad);
  }

  // Keep dynamic pins clear of the black "🚉名古屋站" label pill (x: 206..298, y: 165..201)
  if (px >= 205 && px <= 299 && py >= 165 && py <= 201) {
    py = (h.lat >= 35.1709) ? (161 - (idxOrder % 2) * 7) : (205 + (idxOrder % 2) * 7);
  }

  // Ensure in-range dynamic hotel pins stay cleanly inside the visual radar circle perimeter
  if (centerPt && radarRadiusPx > 20 && isHotelWithinSearchRadius(h, searchStationKey, searchRadiusKm)) {
    const dx = px - centerPt[0];
    const dy = py - centerPt[1];
    const curR = Math.hypot(dx, dy);
    const maxAllowed = Math.max(14, radarRadiusPx - 8);
    if (curR > maxAllowed) {
      const scale = maxAllowed / curR;
      px = Math.round(centerPt[0] + dx * scale);
      py = Math.round(centerPt[1] + dy * scale);
    }
  }

  px = Math.max(28, Math.min(792, px));
  py = Math.max(36, Math.min(404, py));
  return {
    num: "★",
    x: px,
    y: py,
    short: `🗺️ ${h.shortLabel || h.name.split("（")[0].slice(0, 8)}`
  };
}

function buildNagoyaMetroBigSvg(hotelId, spotId, spotClickFnName = "selectMetroSpot") {
  const foundActive = findHotelById(hotelId);
  const activeHotel = (foundActive && foundActive.city === "nagoya") ? foundActive : HOTELS_DATA[0];
  const hubInfo = getHotelMetroHubInfo(activeHotel);
  const route = computeMetroRoute(activeHotel.id, spotId);
  const dimOp = route.isAll ? "0.92" : "0.28";
  const [stX, stY] = METRO_COORDS[hubInfo.stNode] || METRO_COORDS["meieki"];
  const trCoord = route.transferNode ? METRO_COORDS[route.transferNode] : null;
  const hlSet = new Set(route.highlightSpots || []);

  const stCenter = getStationCenterObj(searchStationKey);
  const centerPt = !stCenter.isAny ? (METRO_COORDS[stCenter.metroNode] || [252, 186]) : null;
  const radarRadiusPx = kmToSvgRadius(searchStationKey, searchRadiusKm);

  const allNagoyaPool = getAllHotelsPool().filter(h => h.city === "nagoya");
  const inRangeNagoya = allNagoyaPool.filter(h => isHotelWithinSearchRadius(h, searchStationKey, searchRadiusKm));

  const isTarget = id => spotId === id || hlSet.has(id);
  const spotStroke = (id, defColor) => isTarget(id) ? "#1d4ed8" : defColor;
  const spotWidth = id => isTarget(id) ? "2.8" : "1.5";

  // 1. Live Radar Range Circle Overlay (Option 1)
  let radarSvg = "";
  if (stCenter.isAny) {
    const rings = PHYSICAL_STATIONS.map(s => {
      const [sx, sy] = METRO_COORDS[s.metroNode] || [252, 186];
      return `<circle cx="${sx}" cy="${sy}" r="${radarRadiusPx}" fill="rgba(14, 165, 233, 0.06)" stroke="#0284c7" stroke-width="1.4" stroke-dasharray="4 3" />`;
    }).join("");
    radarSvg = `<g clip-path="url(#metro-map-clip)">${rings}</g>`;
  } else if (centerPt) {
    radarSvg = `
      <g clip-path="url(#metro-map-clip)">
        <circle cx="${centerPt[0]}" cy="${centerPt[1]}" r="${radarRadiusPx}" fill="rgba(14, 165, 233, 0.11)" stroke="#0284c7" stroke-width="2.3" stroke-dasharray="7 4" class="radar-range-circle" />
        <circle cx="${centerPt[0]}" cy="${centerPt[1]}" r="15.5" fill="none" stroke="#0284c7" stroke-width="2.2" />
      </g>
    `;
  }

  // 2. Dynamic Discovered Hotel Pins (Teal/Emerald Stars inside Radar Circle, up to 42 closest & keyword-prioritized)
  const hasKw = hotelKeyword.trim().length > 0;
  const inRangeDynamic = inRangeNagoya
    .filter(h => !h.isCurated && h.id !== activeHotel.id)
    .sort((a, b) => {
      if (hasKw) {
        const ma = doesHotelMatchKeyword(a, hotelKeyword) ? 0 : 1;
        const mb = doesHotelMatchKeyword(b, hotelKeyword) ? 0 : 1;
        if (ma !== mb) return ma - mb;
      }
      return getHotelSearchDistKm(a, searchStationKey) - getHotelSearchDistKm(b, searchStationKey);
    })
    .slice(0, 42);

  const dynamicPinsSvg = inRangeDynamic.map((h, idx) => {
    const p = getDynamicHotelSvgPin(h, idx, centerPt, radarRadiusPx);
    const dKm = getHotelSearchDistKm(h, searchStationKey);
    const kwMatch = !hasKw || doesHotelMatchKeyword(h, hotelKeyword);
    const fillCol = h.category === "apartment" ? "#059669" : (h.sourceType === "osm" ? "#0284c7" : "#0d9488");
    const op = kwMatch ? "1" : "0.24";
    return `
      <g class="hotel-pin-click" opacity="${op}" onclick="clickGlobalHotelPin('${h.id}')">
        <title>${h.name}｜距${stCenter.shortName} ${fmtKm(dKm)} km（點擊秒切此間）</title>
        <circle cx="${p.x}" cy="${p.y}" r="8.2" fill="${fillCol}" stroke="#ffffff" stroke-width="1.9" />
        <text x="${p.x}" y="${p.y + 3.1}" text-anchor="middle" font-size="8.4" font-weight="800" fill="#ffffff">★</text>
      </g>
    `;
  }).join("");

  // 3. All 19 Curated Family Hotel Numbered Pins (Bright inside radius & matching keyword, gently dimmed otherwise)
  const curatedPinsSvg = Object.entries(HOTEL_PIN_COORDS)
    .filter(([id]) => id !== activeHotel.id)
    .map(([id, p]) => {
      const hObj = HOTELS_DATA.find(x => x.id === id);
      const inRange = isHotelWithinSearchRadius(hObj, searchStationKey, searchRadiusKm);
      const kwMatch = !hasKw || doesHotelMatchKeyword(hObj, hotelKeyword);
      const dKm = getHotelSearchDistKm(hObj, searchStationKey);
      const isApt = hObj && hObj.category === "apartment";
      const activeVis = inRange && kwMatch;
      const borderCol = !activeVis ? "#94a3b8" : (isApt ? "#059669" : "#1e40af");
      const fillCol = !activeVis ? "#f1f5f9" : (isApt ? "#ecfdf5" : "#ffffff");
      const txtCol = !activeVis ? "#64748b" : (isApt ? "#065f46" : "#1e3a8a");
      const op = activeVis ? "1" : "0.24";
      return `
        <g class="hotel-pin-click" opacity="${op}" onclick="clickGlobalHotelPin('${id}')">
          <title>${p.short}｜距${stCenter.shortName} ${fmtKm(dKm)} km（點擊秒切此住宿）</title>
          <circle cx="${p.x}" cy="${p.y}" r="11" fill="${fillCol}" stroke="${borderCol}" stroke-width="2.1" />
          <text x="${p.x}" y="${p.y + 3.8}" text-anchor="middle" font-size="10.2" font-weight="800" fill="${txtCol}">${p.num}</text>
        </g>
      `;
    }).join("");

  // 4. Active Selected Hotel Pin (Works for both ①~⑲ Curated AND 🗺️ Dynamic Hotels!)
  const activeDistKm = getHotelSearchDistKm(activeHotel, searchStationKey);
  const activePin = HOTEL_PIN_COORDS[activeHotel.id]
    ? {
        ...HOTEL_PIN_COORDS[activeHotel.id],
        callout: `${HOTEL_PIN_COORDS[activeHotel.id].short} (${fmtKm(activeDistKm)}k)`
      }
    : (() => {
        const dp = getDynamicHotelSvgPin(activeHotel, 0, centerPt, radarRadiusPx);
        return {
          num: "★",
          x: dp.x,
          y: dp.y,
          short: dp.short,
          callout: `${dp.short} (${fmtKm(activeDistKm)}k)`
        };
      })();

  const calloutCx = Math.max(116, Math.min(704, activePin.x));
  const calloutY = activePin.y > 96 ? activePin.y - 31 : activePin.y + 26;
  const activePinSvg = `
    <g class="active-pin-group">
      <line x1="${activePin.x}" y1="${activePin.y}" x2="${stX}" y2="${stY}" stroke="#dc2626" stroke-width="2.6" stroke-dasharray="4 3" />
      <circle cx="${activePin.x}" cy="${activePin.y}" r="15.5" fill="#ef4444" class="anim-pulse-circle" />
      <circle cx="${activePin.x}" cy="${activePin.y}" r="13.2" fill="#dc2626" stroke="#fef08a" stroke-width="2.8" />
      <text x="${activePin.x}" y="${activePin.y + 4.3}" text-anchor="middle" font-size="11.5" font-weight="900" fill="#ffffff">${activePin.num}</text>
      <g transform="translate(${calloutCx}, ${calloutY})">
        <rect x="-104" y="-11" width="208" height="22" rx="11" fill="#991b1b" stroke="#fef08a" stroke-width="1.5" />
        <text x="0" y="3.8" text-anchor="middle" font-size="10.2" font-weight="800" fill="#ffffff">📍 ${activePin.callout}</text>
      </g>
    </g>
  `;

  return `
    <svg viewBox="0 0 820 440" width="100%" height="auto" role="img" aria-label="名古屋全局地鐵系統與車站距離雷達搜房大地圖">
      <defs>
        <clipPath id="metro-map-clip">
          <rect x="2" y="2" width="816" height="436" rx="8" />
        </clipPath>
      </defs>
      <rect x="0" y="0" width="820" height="440" fill="#f8fafc" />

      <!-- Live Radar Range Overlay -->
      ${radarSvg}

      <!-- Compass & Live Radar Summary Badge -->
      <g transform="translate(790, 24)">
        <circle cx="0" cy="0" r="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5" />
        <text x="0" y="4" text-anchor="middle" font-size="10.8" font-weight="800" fill="#334155">↑北</text>
      </g>
      <rect x="8" y="5" width="224" height="20" rx="6" fill="#eff6ff" stroke="#60a5fa" stroke-width="1.3" />
      <text x="120" y="18.5" text-anchor="middle" font-size="9.7" font-weight="800" fill="#1e3a8a">📡 距${stCenter.shortName} ≤ ${fmtKm(searchRadiusKm)}km｜搜出 ${inRangeNagoya.length} 間 (★地圖)</text>

      <!-- Directional Orientation Tags -->
      <text x="488" y="18" text-anchor="middle" font-size="10.1" font-weight="800" fill="#0f766e">⬆️ 往北（D9合掌村1/24點燈・D5牧歌之里・D4名古屋城）</text>
      <text x="742" y="186" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803d">➡️ 往東（D6吉卜力）</text>
      <text x="76" y="424" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">⬇️ 往南（海博館・機場）</text>

      <!-- ==================== BASE SUBWAY & RAIL NETWORK ==================== -->
      <g opacity="${dimOp}">
        <line x1="36" y1="186" x2="252" y2="186" stroke="#64748b" stroke-width="5" stroke-dasharray="7 5" />
        <path d="M 252 186 L 252 88 L 163 45" fill="none" stroke="#d97706" stroke-width="4.5" stroke-dasharray="6 4" />
        <path d="M 252 88 L 342 45" fill="none" stroke="#0f766e" stroke-width="4.5" stroke-dasharray="6 4" />
        <line x1="252" y1="186" x2="252" y2="414" stroke="#0d9488" stroke-width="5" />
        <path d="M 252 186 L 520 372 L 716 414" fill="none" stroke="#0369a1" stroke-width="5" stroke-dasharray="8 4" />
        <line x1="520" y1="372" x2="616" y2="372" stroke="#7c3aed" stroke-width="5" />
        <path d="M 520 68 L 604 68 L 604 372 L 520 372" fill="none" stroke="#c4b5fd" stroke-width="4" stroke-dasharray="5 5" />
        <line x1="520" y1="68" x2="520" y2="414" stroke="#7c3aed" stroke-width="7" stroke-linecap="round" />
        <line x1="128" y1="186" x2="565" y2="186" stroke="#e11d48" stroke-width="7" stroke-linecap="round" />
        <path d="M 424 156 L 424 330 L 520 330" fill="none" stroke="#2563eb" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 64 116 L 156 116 L 252 186 L 424 264 L 646 264" fill="none" stroke="#f59e0b" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round" />
        <line x1="646" y1="264" x2="754" y2="264" stroke="#0284c7" stroke-width="6.5" stroke-linecap="round" />
        <path d="M 252 186 Q 530 112 754 264" fill="none" stroke="#0ea5e9" stroke-width="2.2" stroke-dasharray="4 5" />
      </g>

      <!-- ==================== ACTIVE ANIMATED ROUTE HIGHLIGHT ==================== -->
      ${!route.isAll && route.path ? `
        <path d="${route.path}" fill="none" stroke="#ffffff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" opacity="0.95" />
        <path d="${route.path}" fill="none" stroke="${route.color}" stroke-width="6.8" stroke-linecap="round" stroke-linejoin="round" class="anim-metro-route" />
        ${route.path.includes("L") ? `
          <circle r="8" fill="${route.color}" stroke="#ffffff" stroke-width="2.6">
            <animateMotion dur="2.9s" repeatCount="indefinite" path="${route.path}" />
          </circle>
        ` : ""}
      ` : ""}

      <!-- ==================== STATION NODES & LABELS (CLICKABLE TO SET RADAR CENTER!) ==================== -->
      <rect x="6" y="168" width="60" height="34" rx="6" fill="#334155" />
      <text x="36" y="182" text-anchor="middle" font-size="9.5" font-weight="800" fill="#ffffff">🚄D4新大阪</text>
      <text x="36" y="195" text-anchor="middle" font-size="8.8" font-weight="700" fill="#cbd5e1">50分抵名駅</text>

      <g class="metro-click-target" onclick="setSearchStation('nakamura')">
        <title>點擊改以【中村公園站】為距離搜尋圓心</title>
        <circle cx="64" cy="116" r="6" fill="#ffffff" stroke="#f59e0b" stroke-width="3" />
        <text x="64" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">中村公園</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('kamejima')">
        <title>點擊改以【龜島站】為距離搜尋圓心</title>
        <circle cx="156" cy="116" r="6" fill="#ffffff" stroke="#f59e0b" stroke-width="3" />
        <text x="142" y="104" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">龜島站</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('taikodori')">
        <title>點擊改以【太閤通站】為距離搜尋圓心</title>
        <circle cx="128" cy="186" r="6.5" fill="#ffffff" stroke="#e11d48" stroke-width="3" />
        <rect x="94" y="158" width="68" height="19" rx="5" fill="#fff1f2" stroke="#fda4af" />
        <text x="128" y="171" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9f1239">太閤通站</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('meieki')">
        <title>點擊改以【JR名古屋站】為距離搜尋圓心</title>
        <circle cx="252" cy="186" r="11" fill="#0f172a" stroke="#ffffff" stroke-width="3" />
        <rect x="212" y="173" width="80" height="22" rx="6" fill="#0f172a" />
        <text x="252" y="187.5" text-anchor="middle" font-size="11.2" font-weight="800" fill="#ffffff">🚉名古屋站</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('kokusai')">
        <title>點擊改以【國際中心站】為距離搜尋圓心</title>
        <circle cx="354" cy="186" r="6" fill="#ffffff" stroke="#e11d48" stroke-width="3" />
        <text x="360" y="174" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">國際中心</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('marunouchi')">
        <title>點擊改以【丸之內站】為距離搜尋圓心</title>
        <circle cx="424" cy="186" r="5.8" fill="#ffffff" stroke="#475569" stroke-width="2.8" />
        <text x="450" y="176" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">丸之內</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('hisaya')">
        <title>點擊改以【久屋大通站】為距離搜尋圓心</title>
        <circle cx="520" cy="186" r="6.5" fill="#ffffff" stroke="#7c3aed" stroke-width="3" />
        <text x="562" y="190" text-anchor="middle" font-size="10.8" font-weight="800" fill="#4c1d95">久屋大通</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('fushimi')">
        <title>點擊改以【伏見站】為距離搜尋圓心</title>
        <circle cx="424" cy="264" r="7" fill="#ffffff" stroke="#f59e0b" stroke-width="3" />
        <text x="424" y="284" text-anchor="middle" font-size="10.8" font-weight="800" fill="#334155">伏見站</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('sakae')">
        <title>點擊改以【榮站】為距離搜尋圓心</title>
        <circle cx="520" cy="264" r="8" fill="#0f172a" stroke="#f59e0b" stroke-width="3" />
        <text x="546" y="281" text-anchor="middle" font-size="11.2" font-weight="800" fill="#0f172a">榮站</text>
      </g>

      <circle cx="646" cy="264" r="6" fill="#ffffff" stroke="#0284c7" stroke-width="3" />
      <text x="646" y="284" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0369a1">藤が丘(轉磁浮)</text>

      <g class="metro-click-target" onclick="setSearchStation('kamimaezu')">
        <title>點擊改以【上前津站】為距離搜尋圓心</title>
        <circle cx="520" cy="330" r="5.5" fill="#ffffff" stroke="#7c3aed" stroke-width="2.8" />
        <text x="550" y="334" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">上前津</text>
      </g>

      <g class="metro-click-target" onclick="setSearchStation('kanayama')">
        <title>點擊改以【金山站】為距離搜尋圓心</title>
        <circle cx="520" cy="372" r="7.5" fill="#0f172a" stroke="#ffffff" stroke-width="2.5" />
        <text x="484" y="376" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">金山站</text>
      </g>

      <!-- ==================== CLICKABLE ATTRACTION CARDS ==================== -->
      <g class="metro-click-target" onclick="${spotClickFnName}('shirakawa')">
        <rect x="76" y="28" width="174" height="34" rx="8" fill="${isTarget('shirakawa') ? '#fffbeb' : '#ffffff'}" stroke="${spotStroke('shirakawa', '#d97706')}" stroke-width="${spotWidth('shirakawa')}" />
        <text x="163" y="43" text-anchor="middle" font-size="10.8" font-weight="800" fill="#78350f">🏮 D9 合掌村(1/24點燈)</text>
        <text x="163" y="56" text-anchor="middle" font-size="9.1" font-weight="700" fill="#b45309">太閤通口專車/9人包車・預約制</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('bokka')">
        <rect x="258" y="28" width="168" height="34" rx="8" fill="${isTarget('bokka') ? '#eff6ff' : '#ffffff'}" stroke="${spotStroke('bokka', '#0f766e')}" stroke-width="${spotWidth('bokka')}" />
        <text x="342" y="43" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">❄️ D5 牧歌之里 (玩雪)</text>
        <text x="342" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f766e">太閤通口直達巴士約 2h</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('castle')">
        <circle cx="520" cy="68" r="7" fill="#7c3aed" stroke="#ffffff" stroke-width="2.5" />
        <rect x="436" y="28" width="176" height="34" rx="8" fill="${isTarget('castle') ? '#eff6ff' : '#ffffff'}" stroke="${spotStroke('castle', '#7c3aed')}" stroke-width="${spotWidth('castle')}" />
        <text x="524" y="43" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">🏯 D4 名古屋城＋矢場豬排</text>
        <text x="524" y="56" text-anchor="middle" font-size="9.2" font-weight="700" fill="#6d28d9">名城線【名古屋城站】7號口</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('kako')">
        <rect x="314" y="106" width="136" height="33" rx="8" fill="${isTarget('kako') ? '#eff6ff' : '#fffbeb'}" stroke="${spotStroke('kako', '#f59e0b')}" stroke-width="${spotWidth('kako')}" />
        <text x="382" y="121" text-anchor="middle" font-size="10.8" font-weight="800" fill="#78350f">🍞 D7 KAKO花車吐司</text>
        <text x="382" y="133" text-anchor="middle" font-size="9.2" font-weight="700" fill="#b45309">國際中心4分/名駅9分</text>
        <line x1="354" y1="139" x2="354" y2="178" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3 3" />
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('sakae')">
        <rect x="556" y="204" width="128" height="32" rx="8" fill="${isTarget('sakae') ? '#eff6ff' : '#ffffff'}" stroke="${spotStroke('sakae', '#d97706')}" stroke-width="${spotWidth('sakae')}" />
        <text x="620" y="218" text-anchor="middle" font-size="10.6" font-weight="800" fill="#0f172a">✨ D4/7 綠洲21・榮</text>
        <text x="620" y="230" text-anchor="middle" font-size="9" font-weight="700" fill="#b45309">榮站4A直通・久屋大通旁</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('ghibli')">
        <circle cx="754" cy="264" r="7" fill="#0284c7" stroke="#ffffff" stroke-width="2.5" />
        <rect x="682" y="208" width="128" height="35" rx="8" fill="${isTarget('ghibli') ? '#eff6ff' : '#f0fdf4'}" stroke="${spotStroke('ghibli', '#16a34a')}" stroke-width="${spotWidth('ghibli')}" />
        <text x="746" y="223" text-anchor="middle" font-size="11" font-weight="800" fill="#14532d">🌱 D6 吉卜力公園</text>
        <text x="746" y="236" text-anchor="middle" font-size="9.2" font-weight="700" fill="#15803d">磁浮線Linimo / 巴士</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('science')">
        <rect x="262" y="276" width="140" height="32" rx="8" fill="${isTarget('science') ? '#eff6ff' : '#ffffff'}" stroke="${spotStroke('science', '#2563eb')}" stroke-width="${spotWidth('science')}" />
        <text x="332" y="290" text-anchor="middle" font-size="10.4" font-weight="800" fill="#0f172a">🔬 D8 科學博物館(科學館)</text>
        <text x="332" y="302" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">伏見站走5分・小學生免費</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('osu')">
        <circle cx="424" cy="330" r="6" fill="#2563eb" stroke="#ffffff" stroke-width="2" />
        <rect x="266" y="316" width="136" height="30" rx="7" fill="${isTarget('osu') ? '#eff6ff' : '#ffffff'}" stroke="${spotStroke('osu', '#2563eb')}" stroke-width="${spotWidth('osu')}" />
        <text x="334" y="335" text-anchor="middle" font-size="10.2" font-weight="800" fill="#0f172a">🏮 D8 大須觀音商圈</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('atsuta')">
        <circle cx="616" cy="372" r="6" fill="#7c3aed" stroke="#ffffff" stroke-width="2" />
        <rect x="626" y="352" width="136" height="30" rx="7" fill="${isTarget('atsuta') ? '#eff6ff' : '#f8fafc'}" stroke="${spotStroke('atsuta', '#94a3b8')}" stroke-width="${spotWidth('atsuta')}" stroke-dasharray="${isTarget('atsuta') ? 'none' : '4 3'}" />
        <text x="694" y="371" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">⛩️ 順遊：熱田神宮</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('legoland')">
        <circle cx="252" cy="414" r="6.5" fill="#0d9488" stroke="#ffffff" stroke-width="2" />
        <rect x="148" y="396" width="152" height="32" rx="8" fill="${isTarget('legoland') ? '#eff6ff' : '#f8fafc'}" stroke="${spotStroke('legoland', '#94a3b8')}" stroke-width="${spotWidth('legoland')}" stroke-dasharray="${isTarget('legoland') ? 'none' : '4 3'}" />
        <text x="224" y="416" text-anchor="middle" font-size="10.2" font-weight="800" fill="#334155">🧱 樂高樂園・磁浮館</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('port')">
        <circle cx="520" cy="414" r="7" fill="#7c3aed" stroke="#ffffff" stroke-width="2.5" />
        <rect x="380" y="396" width="198" height="34" rx="8" fill="${isTarget('port') ? '#eff6ff' : '#ffffff'}" stroke="${spotStroke('port', '#7c3aed')}" stroke-width="${spotWidth('port')}" />
        <text x="479" y="411" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">⚓ D7 名古屋海洋博物館・破冰船</text>
        <text x="479" y="424" text-anchor="middle" font-size="9" font-weight="700" fill="#6d28d9">名港線終點【名古屋港站】</text>
      </g>

      <g class="metro-click-target" onclick="${spotClickFnName}('airport')">
        <circle cx="716" cy="414" r="7" fill="#0369a1" stroke="#ffffff" stroke-width="2.5" />
        <rect x="614" y="396" width="186" height="34" rx="8" fill="${isTarget('airport') ? '#eff6ff' : '#ffffff'}" stroke="${spotStroke('airport', '#0369a1')}" stroke-width="${spotWidth('airport')}" />
        <text x="707" y="411" text-anchor="middle" font-size="10.8" font-weight="800" fill="#0f172a">✈️ D10 中部國際機場 (NGO)</text>
        <text x="707" y="424" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">名鐵 μ-SKY 特急 28 分直達</text>
      </g>

      <!-- ==================== TRANSFER RING ==================== -->
      ${trCoord ? `
        <g transform="translate(${trCoord[0]}, ${trCoord[1]})">
          <circle r="12" fill="none" stroke="#f59e0b" stroke-width="3" />
          <rect x="-26" y="-26" width="52" height="16" rx="8" fill="#fef08a" stroke="#eab308" stroke-width="1.2" />
          <text x="0" y="-15" text-anchor="middle" font-size="9.2" font-weight="800" fill="#713f12">🔄 轉乘</text>
        </g>
      ` : ""}

      <!-- ==================== DYNAMIC MAP PINS + 19 CURATED PINS + ACTIVE PIN ==================== -->
      ${dynamicPinsSvg}
      ${curatedPinsSvg}
      ${activePinSvg}
    </svg>
  `;
}

// ==================== ZERO-SCROLL COCKPIT & STATION RADIUS SEARCH CONTROLLERS ====================
function normalizeKeywordText(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/太通閣|太通閱|太閣通|太閣/g, "太閤")
    .replace(/栄/g, "榮")
    .replace(/桜/g, "櫻")
    .replace(/亀/g, "龜")
    .replace(/駅/g, "站");
}

function doesHotelMatchKeyword(h, rawKw = hotelKeyword) {
  const kw = normalizeKeywordText(rawKw).trim();
  if (!kw) return true;
  if (!h) return false;
  const haystack = normalizeKeywordText(
    [
      h.name,
      h.jpName,
      h.shortLabel,
      h.rankBadge,
      h.primaryStation,
      h.secondaryStation,
      h.roomPlan,
      h.kidRule,
      h.konbiniRoute
    ].join(" ")
  );
  const tokens = kw.split(/\s+/).filter(Boolean);
  return tokens.every(t => haystack.includes(t));
}

function doesHotelMatchSubFilter(h, filter) {
  if (filter === "osaka") return h.city === "osaka";
  if (h.city !== "nagoya") return false;
  if (filter === "nagoya") return true;
  if (filter === "curated") return !!h.isCurated;
  if (filter === "dynamic") return !h.isCurated;
  if (filter === "taiko_core" || filter === "taiko") return h.zone === "taiko" && h.category === "hotel";
  if (filter === "sakura") return h.zone === "sakura";
  if (filter === "sakae") return h.zone === "sakae";
  if (filter === "apartment") return h.category === "apartment";
  return true;
}

function sortHotelsArray(arr) {
  const copy = [...arr];
  const hasKw = hotelKeyword.trim().length > 0;
  if (hotelSort === "dist" || hotelSort === "walk") {
    copy.sort((a, b) => {
      const da = getHotelSearchDistKm(a, searchStationKey);
      const db = getHotelSearchDistKm(b, searchStationKey);
      if (Math.abs(da - db) > 0.004) return da - db;
      if (a.isCurated !== b.isCurated) return a.isCurated ? -1 : 1;
      return (a.recOrder || 999) - (b.recOrder || 999);
    });
  } else if (hotelSort === "price") {
    copy.sort((a, b) => {
      const pa = a.minPriceYen > 0 ? a.minPriceYen : 999999;
      const pb = b.minPriceYen > 0 ? b.minPriceYen : 999999;
      if (pa !== pb) return pa - pb;
      return getHotelSearchDistKm(a, searchStationKey) - getHotelSearchDistKm(b, searchStationKey);
    });
  } else {
    // When user typed a specific keyword (e.g. "TRS" or "Central"), sort exact name matches first!
    const kwNorm = normalizeKeywordText(hotelKeyword).trim();
    copy.sort((a, b) => {
      if (hasKw && kwNorm) {
        const na = normalizeKeywordText((a.name || "") + " " + (a.jpName || "")).includes(kwNorm) ? 0 : 1;
        const nb = normalizeKeywordText((b.name || "") + " " + (b.jpName || "")).includes(kwNorm) ? 0 : 1;
        if (na !== nb) return na - nb;
      }
      if (a.isCurated !== b.isCurated) return a.isCurated ? -1 : 1;
      if (a.isCurated && b.isCurated) return a.recOrder - b.recOrder;
      return getHotelSearchDistKm(a, searchStationKey) - getHotelSearchDistKm(b, searchStationKey);
    });
  }
  return copy;
}

function getInRadiusNagoyaHotels() {
  return getAllHotelsPool().filter(
    h => h.city === "nagoya" && isHotelWithinSearchRadius(h, searchStationKey, searchRadiusKm)
  );
}

function getFilteredHotels() {
  if (hotelFilter === "osaka") {
    return HOTELS_DATA.filter(h => h.city === "osaka" && doesHotelMatchKeyword(h, hotelKeyword));
  }
  const inRad = getInRadiusNagoyaHotels().filter(
    h => doesHotelMatchSubFilter(h, hotelFilter) && doesHotelMatchKeyword(h, hotelKeyword)
  );
  return sortHotelsArray(inRad);
}

function buildExternalMapSearchUrls() {
  const st = getStationCenterObj(searchStationKey);
  const kw = hotelKeyword.trim();
  const zoom = searchRadiusKm <= 0.6 ? 16 : searchRadiusKm <= 1.5 ? 15 : searchRadiusKm <= 3.5 ? 14 : 13;
  const gmapQuery = kw
    ? `${kw} 名古屋`
    : `${st.jpStationName} ホテル アパートメント`;
  const bookingQuery = kw
    ? `${kw} 名古屋`
    : `${st.jpStationName} 名古屋`;
  return {
    gmapUrl: `https://www.google.com/maps/search/${encodeURIComponent(gmapQuery)}/@${st.lat},${st.lng},${zoom}z`,
    bookingUrl: `https://www.booking.com/searchresults.zh-tw.html?ss=${encodeURIComponent(bookingQuery)}&checkin=2027-01-19&checkout=2027-01-25&group_adults=4&group_children=5&age=6&age=7&age=8&age=9&age=10&no_rooms=2`,
    stShort: st.shortName,
    kw
  };
}

function syncExternalSearchLinksUI(skipActiveKwInput = false) {
  const { gmapUrl, bookingUrl, stShort, kw } = buildExternalMapSearchUrls();
  const activeEl = typeof document !== "undefined" ? document.activeElement : null;

  const cKw = document.getElementById("cockpit-kw-input");
  const lKw = document.getElementById("list-kw-input");
  if (cKw && (!skipActiveKwInput || activeEl !== cKw)) cKw.value = hotelKeyword;
  if (lKw && (!skipActiveKwInput || activeEl !== lKw)) lKw.value = hotelKeyword;

  const cClear = document.getElementById("cockpit-kw-clear");
  const lClear = document.getElementById("list-kw-clear");
  if (cClear) cClear.style.display = kw ? "inline-block" : "none";
  if (lClear) lClear.style.display = kw ? "inline-block" : "none";

  const cGmap = document.getElementById("cockpit-ext-gmap-btn");
  const lGmap = document.getElementById("list-ext-gmap-btn");
  const cBook = document.getElementById("cockpit-ext-booking-btn");
  const lBook = document.getElementById("list-ext-booking-btn");

  if (cGmap) {
    cGmap.href = gmapUrl;
    cGmap.title = kw
      ? `在 Google Maps 直接搜尋「${kw} 名古屋」`
      : `以【${stShort}】為中心，在 Google Maps 開啟周邊全部飯店與剛開幕新館`;
  }
  if (lGmap) {
    lGmap.href = gmapUrl;
    lGmap.textContent = kw
      ? `🗺️ 開 Google Maps 搜「${kw.slice(0, 14)}」`
      : `🗺️ 開 Google Maps 搜【${stShort}】全部飯店/新開幕`;
  }
  if (cBook) {
    cBook.href = bookingUrl;
    cBook.title = kw
      ? `帶入 1/19–1/25（4大5小）在 Booking.com 搜尋「${kw}」`
      : `帶入 1/19–1/25（4大5小）在 Booking.com 搜尋【${stShort}】周邊所有民泊與家庭公寓`;
  }
  if (lBook) {
    lBook.href = bookingUrl;
    lBook.textContent = kw
      ? `🅱️ 開 Booking 搜「${kw.slice(0, 14)}」(1/19–25・4大5小)`
      : `🅱️ 開 Booking 搜【${stShort}】全部民泊公寓 (1/19–25・4大5小)`;
  }
}

function populateStationSelects() {
  const optsHtml = STATION_CENTERS.map(
    s => `<option value="${s.key}">${s.label}</option>`
  ).join("");
  const cSel = document.getElementById("cockpit-station-select");
  const lSel = document.getElementById("list-station-select");
  if (cSel) {
    cSel.innerHTML = optsHtml;
    cSel.value = searchStationKey;
  }
  if (lSel) {
    lSel.innerHTML = optsHtml;
    lSel.value = searchStationKey;
  }
}

function syncRadiusInputsUI(skipActiveInput = false) {
  const cSel = document.getElementById("cockpit-station-select");
  const lSel = document.getElementById("list-station-select");
  if (cSel && cSel.value !== searchStationKey) cSel.value = searchStationKey;
  if (lSel && lSel.value !== searchStationKey) lSel.value = searchStationKey;

  const cKm = document.getElementById("cockpit-km-input");
  const lKm = document.getElementById("list-km-input");
  const lSlider = document.getElementById("list-km-slider");
  const activeEl = typeof document !== "undefined" ? document.activeElement : null;

  if (cKm && (!skipActiveInput || activeEl !== cKm)) {
    cKm.value = fmtKm(searchRadiusKm);
  }
  if (lKm && (!skipActiveInput || activeEl !== lKm)) {
    lKm.value = fmtKm(searchRadiusKm);
  }
  if (lSlider && (!skipActiveInput || activeEl !== lSlider)) {
    lSlider.value = String(Math.min(5.0, Math.max(0.2, searchRadiusKm)));
  }

  if (typeof document !== "undefined") {
    document.querySelectorAll(".kkm-chip").forEach(btn => {
      const targetKm = parseFloat(btn.getAttribute("data-km") || "0");
      btn.classList.toggle("active", Math.abs(targetKm - searchRadiusKm) < 0.03);
    });
  }
  syncExternalSearchLinksUI(true);
}

function updateOverpassStatusBadges() {
  const inRad = getInRadiusNagoyaHotels();
  const curCnt = inRad.filter(h => h.isCurated).length;
  const dynCnt = inRad.filter(h => !h.isCurated).length;
  const stCenter = getStationCenterObj(searchStationKey);
  const kw = hotelKeyword.trim();
  const kwCnt = kw ? getFilteredHotels().length : inRad.length;

  const listBadge = document.getElementById("list-overpass-status");
  if (listBadge) {
    if (overpassFetching) {
      listBadge.textContent = `🔄 正在向 OpenStreetMap 搜尋【${stCenter.shortName} ≤ ${fmtKm(searchRadiusKm)}km】飯店...`;
    } else {
      const osmExtra = overpassDiscoveredHotels.filter(h => isHotelWithinSearchRadius(h, searchStationKey, searchRadiusKm)).length;
      const kwSuffix = kw ? `｜🔍 關鍵字符合 ${kwCnt} 間` : "";
      listBadge.textContent = `🟢 範圍內共 ${inRad.length} 間（⭐親子精選 ${curCnt} 間 ＋ 🗺️地圖/公寓 ${dynCnt} 間${osmExtra > 0 ? `・含OSM即時 ${osmExtra} 間` : ""}${kwSuffix}）`;
    }
  }

  const topHint = document.getElementById("cockpit-top-hint");
  if (topHint) {
    const syncNote = overpassFetching
      ? "🔄 OSM搜圖中..."
      : kw
      ? `關鍵字「<strong>${escapeHtml(kw)}</strong>」符合 <strong>${kwCnt}</strong> 間`
      : `搜出 <strong>${inRad.length}</strong> 間（⭐精選${curCnt}＋🗺️地圖/寓${dynCnt}）`;
    topHint.innerHTML = `📡 <strong>距${stCenter.shortName} ≤ ${fmtKm(searchRadiusKm)} km：</strong>${syncNote}｜點站名或鍵盤秒切`;
  }
}

function ensureValidSelectionAndPage() {
  const filtered = getFilteredHotels();
  if (filtered.length === 0) {
    keypadPage = 0;
    return;
  }
  let idx = filtered.findIndex(h => h.id === selectedHotelId);
  if (idx === -1) {
    selectedHotelId = filtered[0].id;
    if (filtered[0].city === "nagoya") metroHotelId = filtered[0].id;
    idx = 0;
  }
  if (filtered.length <= 20) {
    keypadPage = 0;
  } else {
    keypadPage = Math.floor(idx / 18);
  }
}

function onHotelKeywordInput(val) {
  hotelKeyword = String(val || "");
  if (hotelFilter === "osaka" && hotelKeyword.trim().length > 0 && !doesHotelMatchKeyword(HOTELS_DATA.find(x => x.city === "osaka"), hotelKeyword)) {
    hotelFilter = "nagoya";
  }
  keypadPage = 0;
  ensureValidSelectionAndPage();
  syncExternalSearchLinksUI(true);
  renderHotelsCockpit(false);
  renderHotelsList();
  renderMetroPanel();
}

function clearHotelKeyword() {
  hotelKeyword = "";
  keypadPage = 0;
  ensureValidSelectionAndPage();
  syncExternalSearchLinksUI(false);
  renderHotelsCockpit(false);
  renderHotelsList();
  renderMetroPanel();
}

function expandToShowKeywordMatches() {
  const matches = getAllHotelsPool()
    .filter(h => h.city === "nagoya" && doesHotelMatchKeyword(h, hotelKeyword))
    .sort((a, b) => getHotelSearchDistKm(a, searchStationKey) - getHotelSearchDistKm(b, searchStationKey));
  if (matches.length === 0) return;
  hotelFilter = "nagoya";
  const maxNeeded = Math.max(...matches.map(m => getHotelSearchDistKm(m, searchStationKey)));
  if (maxNeeded > searchRadiusKm) {
    searchRadiusKm = Math.min(10.0, Number((maxNeeded + 0.1).toFixed(2)));
  }
  selectedHotelId = matches[0].id;
  metroHotelId = matches[0].id;
  keypadPage = 0;
  syncFilterButtonsUI();
  syncRadiusInputsUI(false);
  renderHotelsCockpit(true);
  renderHotelsList();
  renderMetroPanel();
}

function setSearchStation(stationKey) {
  if (!STATION_CENTERS.some(s => s.key === stationKey)) return;
  searchStationKey = stationKey;
  if (hotelFilter === "osaka") {
    hotelFilter = "nagoya";
    syncFilterButtonsUI();
  }
  keypadPage = 0;
  ensureValidSelectionAndPage();
  syncRadiusInputsUI(false);
  updateOverpassStatusBadges();
  renderHotelsCockpit(true);
  renderHotelsList();
  renderMetroPanel();
  scheduleOverpassSearch(false);
}

function applyRadiusKm(rawVal, skipActiveInput) {
  const parsed = parseFloat(rawVal);
  if (Number.isNaN(parsed) || parsed <= 0) return;
  const clamped = Number(Math.max(0.1, Math.min(10.0, parsed)).toFixed(2));
  searchRadiusKm = clamped;
  if (hotelFilter === "osaka") {
    hotelFilter = "nagoya";
    syncFilterButtonsUI();
  }
  ensureValidSelectionAndPage();
  syncRadiusInputsUI(skipActiveInput);
  updateOverpassStatusBadges();
  renderHotelsCockpit(false);
  renderHotelsList();
  renderMetroPanel();
  scheduleOverpassSearch(false);
}

function onKmInputLive(val) {
  applyRadiusKm(val, true);
}

function onKmInputCommit(val) {
  const parsed = parseFloat(val);
  if (Number.isNaN(parsed) || parsed < 0.1) {
    syncRadiusInputsUI(false);
    return;
  }
  applyRadiusKm(val, false);
}

function setQuickRadiusKm(km) {
  applyRadiusKm(km, false);
}

function applyZoneShortcut(stationKey, km, filter = "nagoya") {
  searchStationKey = stationKey;
  searchRadiusKm = km;
  hotelFilter = filter;
  hotelKeyword = "";
  syncFilterButtonsUI();
  syncRadiusInputsUI(false);
  syncExternalSearchLinksUI(false);
  ensureValidSelectionAndPage();
  updateOverpassStatusBadges();
  renderHotelsCockpit(true);
  renderHotelsList();
  renderMetroPanel();
  scheduleOverpassSearch(false);
}

function changeKeypadPage(delta) {
  const list = getFilteredHotels();
  if (list.length <= 20) return;
  const totalPages = Math.ceil(list.length / 18);
  keypadPage = (keypadPage + delta + totalPages) % totalPages;
  const firstOnPage = list[keypadPage * 18];
  if (firstOnPage) {
    selectHotelInstant(firstOnPage.id, false);
  } else {
    renderHotelsCockpit(false);
  }
}

function clickGlobalHotelPin(hId) {
  const target = findHotelById(hId);
  if (!target) return;
  // If user clicked a dimmed pin outside current radius or keyword filter on the map, auto-include it!
  if (hotelKeyword.trim() && !doesHotelMatchKeyword(target, hotelKeyword)) {
    hotelKeyword = "";
    syncExternalSearchLinksUI(false);
  }
  if (target.city === "nagoya" && !isHotelWithinSearchRadius(target, searchStationKey, searchRadiusKm)) {
    const neededKm = Number((getHotelSearchDistKm(target, searchStationKey) + 0.05).toFixed(2));
    searchRadiusKm = Math.max(searchRadiusKm, neededKm);
    syncRadiusInputsUI(false);
  }
  selectHotelInstant(hId, true);
}

function selectHotelInstant(hId, autoClearFilterIfOutside = true) {
  const target = findHotelById(hId);
  if (!target) return;

  selectedHotelId = hId;
  if (target.city === "nagoya") {
    metroHotelId = hId;
  }

  if (autoClearFilterIfOutside) {
    if (hotelKeyword.trim() && !doesHotelMatchKeyword(target, hotelKeyword)) {
      hotelKeyword = "";
      syncExternalSearchLinksUI(false);
    }
    if (target.city === "osaka" && hotelFilter !== "osaka") {
      hotelFilter = "osaka";
      syncFilterButtonsUI();
    } else if (target.city === "nagoya" && !doesHotelMatchSubFilter(target, hotelFilter)) {
      hotelFilter = "nagoya";
      syncFilterButtonsUI();
    }
  }

  const filtered = getFilteredHotels();
  if (filtered.length > 20) {
    const idx = filtered.findIndex(x => x.id === hId);
    if (idx !== -1) keypadPage = Math.floor(idx / 18);
  } else {
    keypadPage = 0;
  }

  try {
    sessionStorage.setItem("nagoya2027_hotel", hId);
  } catch (e) {}

  renderHotelsCockpit(true);
  renderHotelsList();
  renderMetroPanel();
  if (document.getElementById("hotel-detail-modal")?.classList.contains("open")) {
    renderHotelDetailModalBody(hId);
  }
}

function syncFilterButtonsUI() {
  const allFilterIds = ["nagoya", "curated", "dynamic", "taiko_core", "sakura", "sakae", "apartment", "osaka"];
  const inRad = getInRadiusNagoyaHotels().filter(h => doesHotelMatchKeyword(h, hotelKeyword));
  const curCnt = inRad.filter(h => h.isCurated).length;
  const dynCnt = inRad.filter(h => !h.isCurated).length;
  const aptCnt = inRad.filter(h => h.category === "apartment").length;

  allFilterIds.forEach(f => {
    const kBtn = document.getElementById(`kzone-${f}`);
    const lBtn = document.getElementById(`hfilter-${f}`);
    if (kBtn) kBtn.classList.toggle("active", f === hotelFilter);
    if (lBtn) lBtn.classList.toggle("active", f === hotelFilter);
  });

  // Update live counts on compact & list filter pills!
  const kAll = document.getElementById("kzone-nagoya");
  const kCur = document.getElementById("kzone-curated");
  const kDyn = document.getElementById("kzone-dynamic");
  const kApt = document.getElementById("kzone-apartment");
  const kOsa = document.getElementById("kzone-osaka");
  if (kAll) kAll.textContent = `全部(${inRad.length})`;
  if (kCur) kCur.textContent = `⭐精(${curCnt})`;
  if (kDyn) kDyn.textContent = `🗺️搜(${dynCnt})`;
  if (kApt) kApt.textContent = `🏡寓(${aptCnt})`;
  if (kOsa) kOsa.textContent = `大阪`;

  const lAll = document.getElementById("hfilter-nagoya");
  const lCur = document.getElementById("hfilter-curated");
  const lDyn = document.getElementById("hfilter-dynamic");
  if (lAll) lAll.textContent = `🔥 範圍內全部 (${inRad.length}間)`;
  if (lCur) lCur.textContent = `⭐ 19間親子精選 (${curCnt}間)`;
  if (lDyn) lDyn.textContent = `🗺️ 新搜出地圖飯店 (${dynCnt}間)`;
}

function setHotelFilter(filter) {
  hotelFilter = filter;
  keypadPage = 0;
  ensureValidSelectionAndPage();
  syncFilterButtonsUI();
  renderHotelsCockpit(true);
  renderHotelsList();
  renderMetroPanel();
}

function setHotelSort(sortVal) {
  hotelSort = sortVal;
  const s1 = document.getElementById("cockpit-sort-select");
  const s2 = document.getElementById("hotel-sort-select");
  if (s1) s1.value = sortVal;
  if (s2) s2.value = sortVal;

  keypadPage = 0;
  const filtered = getFilteredHotels();
  if (filtered.length > 0) {
    selectedHotelId = filtered[0].id;
    if (filtered[0].city === "nagoya") metroHotelId = filtered[0].id;
  }
  renderHotelsCockpit(true);
  renderHotelsList();
  renderMetroPanel();
}

function stepHotel(delta) {
  const list = getFilteredHotels();
  if (list.length === 0) return;
  const idx = list.findIndex(h => h.id === selectedHotelId);
  const nextIdx = idx === -1 ? 0 : (idx + delta + list.length) % list.length;
  selectHotelInstant(list[nextIdx].id, false);
}

function setHotelsViewMode(mode) {
  hotelsViewMode = mode;
  const cView = document.getElementById("hotels-cockpit-view");
  const lView = document.getElementById("hotels-full-list-view");
  const bCockpit = document.getElementById("vbtn-cockpit");
  const bList = document.getElementById("vbtn-list");

  if (cView) cView.style.display = mode === "cockpit" ? "" : "none";
  if (lView) lView.style.display = mode === "list" ? "block" : "none";
  if (bCockpit) bCockpit.classList.toggle("active", mode === "cockpit");
  if (bList) bList.classList.toggle("active", mode === "list");

  updateCompactChrome();
  if (mode === "cockpit") {
    window.scrollTo({ top: 0, behavior: "auto" });
  }
}

function setCockpitMapMode(mode) {
  cockpitMapMode = mode;
  renderHotelsCockpit(false);
}

function quickToggleGlobalAndStreet() {
  cockpitMapMode = cockpitMapMode === "global" ? "schematic" : "global";
  renderHotelsCockpit(false);
}

function setHotelsGlobalMode(modeId) {
  hotelsGlobalMode = modeId;
  if (cockpitMapMode !== "global") cockpitMapMode = "global";
  renderHotelsCockpit(false);
}

function getTileMetaForHotel(item, dynIdx = 0) {
  const distKm = getHotelSearchDistKm(item, searchStationKey);
  if (KEYPAD_META[item.id]) {
    const base = KEYPAD_META[item.id];
    const priceShort = item.city === "osaka" ? "鶴橋·1分" : base.sub.split("·")[0];
    return {
      cNum: base.cNum,
      label: base.label,
      sub: item.city === "osaka" ? base.sub : `${fmtKm(distKm)}k·${priceShort}`,
      priceTag: base.priceTag,
      dot: base.dot
    };
  }
  const priceShort = item.minPriceYen > 0 ? `¥${(item.minPriceYen / 10000).toFixed(1)}萬` : `走${item.primaryWalkMin}分`;
  const priceTag = item.minPriceYen > 0 ? `約¥${(item.minPriceYen / 10000).toFixed(1)}萬~/晚` : "🔍 即時查價";
  const rawLbl = item.shortLabel || item.name.slice(0, 4);
  const maxLen = /^[a-z0-9]/i.test(rawLbl) ? 6 : 4;
  return {
    cNum: item.sourceType === "osm" ? "🌐" : (item.category === "apartment" ? "🏡" : "🗺️"),
    label: rawLbl.slice(0, maxLen),
    sub: `${fmtKm(distKm)}k·${priceShort}`,
    priceTag,
    dot: item.category === "apartment" ? "#059669" : "#0d9488"
  };
}

function renderHotelsCockpit(flashCard = false) {
  const keypadEl = document.getElementById("cockpit-keypad-grid");
  if (!keypadEl) return;

  syncFilterButtonsUI();
  updateOverpassStatusBadges();
  syncExternalSearchLinksUI(true);

  const filteredList = getFilteredHotels();
  const h = findHotelById(selectedHotelId) || filteredList[0] || HOTELS_DATA[0];
  const spec = getHotelSchematicMeta(h.id);
  const isOsaka = h.city === "osaka";
  const effectiveMapMode = (isOsaka && cockpitMapMode === "global") ? "schematic" : cockpitMapMode;
  const stCenter = getStationCenterObj(searchStationKey);
  const activeSearchDistKm = getHotelSearchDistKm(h, searchStationKey);

  // 1. Mode Tab Buttons
  ["global", "schematic", "gmap"].forEach(m => {
    const btn = document.getElementById(`cmode-${m}`);
    if (btn) btn.classList.toggle("active", m === effectiveMapMode);
  });

  // 2. 7-Button Zero-Horizontal-Scroll Daily Itinerary Direction Bar
  const dirBar = document.getElementById("cockpit-dir-bar");
  if (dirBar) {
    dirBar.style.display = effectiveMapMode === "global" ? "grid" : "none";
    dirBar.innerHTML = HOTELS_DAY_DIR_MODES.map(m => {
      const act = m.id === hotelsGlobalMode ? "active" : "";
      return `<button type="button" class="cdir-btn ${act}" title="${m.title || ''}" onclick="setHotelsGlobalMode('${m.id}')">${m.pill}</button>`;
    }).join("");
  }

  // 3. Render Map Stage (Global / Street Schematic / Google Map)
  const gStage = document.getElementById("cockpit-global-stage");
  const sStage = document.getElementById("cockpit-schematic-stage");
  const gmStage = document.getElementById("cockpit-gmap-stage");

  if (gStage) gStage.style.display = effectiveMapMode === "global" ? "flex" : "none";
  if (sStage) sStage.style.display = effectiveMapMode === "schematic" ? "block" : "none";
  if (gmStage) gmStage.style.display = effectiveMapMode === "gmap" ? "block" : "none";

  const activeNagoyaId = !isOsaka ? h.id : metroHotelId;
  if (effectiveMapMode === "global" && gStage) {
    gStage.innerHTML = buildNagoyaMetroBigSvg(activeNagoyaId, hotelsGlobalMode, "setHotelsGlobalMode");
  } else if (effectiveMapMode === "schematic" && sStage) {
    document.getElementById("cmicro-exit").textContent = spec.exitBadge;
    document.getElementById("cmicro-walk").textContent = spec.totalWalk;
    document.getElementById("cmicro-svg").innerHTML = buildSchematicSvg(h.id);
  } else if (effectiveMapMode === "gmap") {
    const iframe = document.getElementById("cockpit-gmap-iframe");
    const embedSrc = `https://www.google.com/maps/embed?hl=zh-TW&origin=mfe&pb=!1m3!2m1!1s${encodeURIComponent(h.embedQuery)}!6i16`;
    if (iframe && iframe.getAttribute("data-hotel") !== h.id) {
      iframe.src = embedSrc;
      iframe.setAttribute("data-hotel", h.id);
    }
  }

  // 4. Live Verdict Bar & Quick Toggle Button
  const verdictEl = document.getElementById("cockpit-verdict-text");
  const qToggleBtn = document.getElementById("cockpit-quick-toggle-btn");
  if (verdictEl) {
    if (isOsaka) {
      verdictEl.innerHTML = `✅ 大阪前 3 晚已訂妥：鶴橋站 4 號口走 1 分鐘！點選上方「全部」或車站即可切回名古屋搜房`;
    } else if (effectiveMapMode === "global") {
      const route = computeMetroRoute(h.id, hotelsGlobalMode);
      verdictEl.innerHTML = hotelsGlobalMode === "all"
        ? route.tip.replace(/<\/?strong>/g, "")
        : `${route.badge}｜${route.totalMinText}`;
    } else {
      verdictEl.innerHTML = `${spec.subStationsBar}`;
    }
  }
  if (qToggleBtn) {
    qToggleBtn.textContent = effectiveMapMode === "global" ? "✨ 看出口超商" : "🌐 回全局大圖";
  }

  // Desktop Bonus Walk Strip
  const dWalk = document.getElementById("cockpit-desktop-walk");
  if (dWalk) {
    dWalk.innerHTML = `
      <div style="min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
        <strong>🚶 出站順路超商：</strong>${h.walkSteps.from} <span class="walk-arrow">➔</span> ${h.walkSteps.via} <span class="walk-arrow">➔</span> ${h.walkSteps.to}
      </div>
      ${!isOsaka ? `<button type="button" class="btn-mini-nav" onclick="openHotelInMetroMap('${h.id}')">🚇 各景點時間</button>` : ""}
    `;
  }

  // 5. Render Zero-Scroll 5x4 Keypad (Strictly <= 20 grid slots so it NEVER pushes page height past 100dvh!)
  if (filteredList.length === 0) {
    const kwTrim = hotelKeyword.trim();
    const globalKwMatches = kwTrim
      ? getAllHotelsPool().filter(x => x.city === "nagoya" && doesHotelMatchKeyword(x, kwTrim))
      : [];
    const { gmapUrl, bookingUrl } = buildExternalMapSearchUrls();
    const suggestKm = Math.max(0.8, Number((searchRadiusKm * 2).toFixed(1)));
    if (kwTrim && globalKwMatches.length > 0) {
      const nearestD = Math.min(...globalKwMatches.map(m => getHotelSearchDistKm(m, searchStationKey)));
      keypadEl.innerHTML = `
        <div class="hk-empty-box">
          <span>🔍 全名古屋有 <strong>${globalKwMatches.length} 間</strong>符合「${escapeHtml(kwTrim)}」（最近 ${fmtKm(nearestD)}km，超出目前篩選）</span>
          <button type="button" class="btn-mini-nav" onclick="expandToShowKeywordMatches()">👉 一鍵展開顯示</button>
        </div>
      `;
    } else if (kwTrim) {
      keypadEl.innerHTML = `
        <div class="hk-empty-box">
          <span>🔍 內建＆OSM 暫無「${escapeHtml(kwTrim)}」（可能為剛開幕或住宅民泊）</span>
          <div style="display:flex; gap:4px;">
            <a class="kext-link-btn" href="${gmapUrl}" target="_blank" rel="noopener noreferrer">🗺️GMap直搜</a>
            <a class="kext-link-btn kext-booking" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">🅱️Booking直搜</a>
          </div>
        </div>
      `;
    } else {
      keypadEl.innerHTML = `
        <div class="hk-empty-box">
          <span>⚠️ 距【${stCenter.shortName}】${fmtKm(searchRadiusKm)} km 內無符合此篩選的住宿</span>
          <button type="button" class="btn-mini-nav" onclick="setQuickRadiusKm(${suggestKm})">👉 放寬至 ${suggestKm} km</button>
        </div>
      `;
    }
  } else if (filteredList.length <= 20) {
    keypadEl.innerHTML = filteredList.map((item, idx) => {
      const km = getTileMetaForHotel(item, idx);
      const isAct = item.id === h.id ? "active" : "";
      const dynCls = item.isDynamic ? "hk-dynamic" : "";
      return `
        <button type="button" class="hk-tile ${dynCls} ${isAct}" onclick="selectHotelInstant('${item.id}', false)" title="${item.name}｜距${stCenter.shortName} ${fmtKm(getHotelSearchDistKm(item, searchStationKey))} km">
          <span class="hk-top"><i class="hk-dot" style="background:${km.dot};"></i>${km.cNum}${km.label}</span>
          <span class="hk-sub">${km.sub}</span>
        </button>
      `;
    }).join("");
  } else {
    const totalPages = Math.ceil(filteredList.length / 18);
    if (keypadPage >= totalPages) keypadPage = 0;
    const pageSlice = filteredList.slice(keypadPage * 18, (keypadPage + 1) * 18);
    const tilesHtml = pageSlice.map((item, idx) => {
      const km = getTileMetaForHotel(item, keypadPage * 18 + idx);
      const isAct = item.id === h.id ? "active" : "";
      const dynCls = item.isDynamic ? "hk-dynamic" : "";
      return `
        <button type="button" class="hk-tile ${dynCls} ${isAct}" onclick="selectHotelInstant('${item.id}', false)" title="${item.name}｜距${stCenter.shortName} ${fmtKm(getHotelSearchDistKm(item, searchStationKey))} km">
          <span class="hk-top"><i class="hk-dot" style="background:${km.dot};"></i>${km.cNum}${km.label}</span>
          <span class="hk-sub">${km.sub}</span>
        </button>
      `;
    }).join("");
    const pagerHtml = `
      <button type="button" class="hk-tile hk-pager-tile" onclick="changeKeypadPage(-1)" title="上一頁住宿清單">
        <span class="hk-top">◀ 上頁</span>
        <span class="hk-sub">共${filteredList.length}間</span>
      </button>
      <button type="button" class="hk-tile hk-pager-tile" onclick="changeKeypadPage(1)" title="下一頁住宿清單">
        <span class="hk-top">下頁 ▶</span>
        <span class="hk-sub">第${keypadPage + 1}/${totalPages}頁</span>
      </button>
    `;
    keypadEl.innerHTML = tilesHtml + pagerHtml;
  }

  // 6. Render Active Hotel Focused Detail Card
  const kmCur = getTileMetaForHotel(h, 0);
  const badgeIcon = h.isCurated ? "" : (h.sourceType === "osm" ? "🌐 " : (h.category === "apartment" ? "🏡 " : "🗺️ "));
  const distTag = !isOsaka ? `${fmtKm(activeSearchDistKm)}km` : "✅已訂妥";
  const detailBox = document.getElementById("cockpit-detail-content");
  if (detailBox) {
    detailBox.innerHTML = `
      <div class="cdetail-header">
        <button type="button" class="cdetail-step-btn" onclick="stepHotel(-1)" title="上一間住宿 (←)">◀</button>
        <div class="cdetail-title-wrap">
          <div class="cdetail-title-row">
            <h3 class="cdetail-name">${badgeIcon}${h.name}</h3>
            <span class="cdetail-price-pill">${distTag} · ${kmCur.priceTag}</span>
          </div>
        </div>
        <button type="button" class="cdetail-step-btn" onclick="stepHotel(1)" title="下一間住宿 (→)">▶</button>
      </div>

      <div class="cdetail-station-line" title="${h.primaryStation} ｜ ${h.secondaryStation}">
        ${!isOsaka ? `🎯 距【${stCenter.shortName}】<strong>${fmtKm(activeSearchDistKm)} km</strong> ｜ ` : ""}${h.stationInfo}
      </div>

      <div class="cdetail-konbini-line" title="${h.konbiniRoute}">
        🏪 ${h.konbiniRoute}
      </div>

      <div class="cdetail-desktop-extra">
        <div>🛏️ <strong>4大5小配法：</strong>${h.roomPlan}</div>
        <div>👧 <strong>兒童免費規定：</strong>${h.kidRule}</div>
        <div>💰 <strong>最省訂法：</strong>${h.bestAppTip}</div>
      </div>

      <div class="cdetail-actions">
        <button type="button" class="cact-btn cact-primary" onclick="openHotelDetailModal('${h.id}')">
          📖 詳情比價
        </button>
        ${!isOsaka ? `
          <a class="cact-btn cact-accent" href="${h.links.google}" target="_blank" rel="noopener noreferrer">
            🔍 Google
          </a>
          <a class="cact-btn" href="${getHotelBookingUrl(h)}" target="_blank" rel="noopener noreferrer">
            🅱️ Booking
          </a>
          <a class="cact-btn" href="${h.links.official}" target="_blank" rel="noopener noreferrer">
            🏨 官網
          </a>
        ` : ""}
        <a class="cact-btn" href="${h.walkMapUrl}" target="_blank" rel="noopener noreferrer">
          🚶 導航
        </a>
      </div>
    `;
  }

  if (flashCard) {
    const pane = document.getElementById("cockpit-detail-pane");
    if (pane) {
      pane.classList.remove("flash-update");
      void pane.offsetWidth;
      pane.classList.add("flash-update");
    }
  }
}

// ==================== SLIDE-UP HOTEL FULL DETAIL & OTA MODAL ====================
function renderHotelDetailModalBody(hotelId) {
  const h = findHotelById(hotelId) || HOTELS_DATA[0];
  const isOsaka = h.city === "osaka";
  const stCenter = getStationCenterObj(searchStationKey);
  const distKm = getHotelSearchDistKm(h, searchStationKey);
  const body = document.getElementById("hotel-modal-body");
  if (!body) return;

  body.innerHTML = `
    <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px;">
      <div style="display: flex; gap: 6px;">
        <button type="button" class="btn-mini-nav" onclick="stepHotel(-1)">◀ 上一間</button>
        <button type="button" class="btn-mini-nav" onclick="stepHotel(1)">下一間 ▶</button>
      </div>
      <button type="button" class="btn-mini-nav" onclick="closeHotelDetailModal()" style="padding: 5px 12px;">✕ 關閉</button>
    </div>

    <div style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 6px;">
      <span class="chip ${isOsaka ? 'chip-green' : (h.isCurated ? 'chip-brand' : 'chip-amber')}">${h.rankBadge}</span>
      ${!isOsaka ? `<span class="chip chip-green">📡 距【${stCenter.shortName}】${fmtKm(distKm)} km</span>` : ""}
    </div>
    <h3 style="margin: 0 0 2px; font-size: 18px; font-weight: 800;">${h.name}</h3>
    <div style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 8px;">日文原名：${h.jpName}</div>
    <div style="font-size: 14px; font-weight: 800; color: var(--brand); margin-bottom: 12px;">💰 ${h.priceRange}</div>

    <div class="station-dual-box">
      <div class="st-line-primary">${h.primaryStation}</div>
      <div class="st-line-secondary">${h.secondaryStation}</div>
    </div>

    <div class="konbini-highlight">
      🏪 <strong>地鐵回住宿順路超商：</strong>${h.konbiniRoute}
    </div>

    <div class="hotel-meta-list" style="background: var(--bg-page); padding: 10px 12px; border-radius: 10px; border: 1px solid var(--border-light);">
      <div>🛏️ <strong>4大5小（6–10歲）推薦配法：</strong>${h.roomPlan}</div>
      <div>👧 <strong>兒童同床優惠規定：</strong>${h.kidRule}</div>
      <div>💡 <strong>最划算比價 App 秘訣：</strong>${h.bestAppTip}</div>
    </div>

    <div style="font-size: 12.5px; font-weight: 800; margin: 12px 0 6px;">👇 點選各大比價平台直接查價（2027/01/19–01/25・4大5小）：</div>
    <div class="ota-btn-row" style="padding-top: 4px; border-top: none;">
      ${!isOsaka ? `
        <a class="ota-chip-link best-ota" href="${h.links.google}" target="_blank" rel="noopener noreferrer">🔍 Google 飯店比價</a>
        <a class="ota-chip-link best-ota" href="${getHotelBookingUrl(h)}" target="_blank" rel="noopener noreferrer">🅱️ Booking.com (已帶入人數)</a>
        <a class="ota-chip-link best-ota" href="${h.links.official}" target="_blank" rel="noopener noreferrer">🏨 官網 / 直訂查詢</a>
        <a class="ota-chip-link" href="${h.links.rakuten}" target="_blank" rel="noopener noreferrer">🇯🇵 樂天旅遊</a>
        <a class="ota-chip-link" href="${h.links.agoda}" target="_blank" rel="noopener noreferrer">Agoda</a>
        <a class="ota-chip-link" href="${h.links.trip}" target="_blank" rel="noopener noreferrer">Trip.com</a>
      ` : `
        <a class="ota-chip-link best-ota" href="${h.links.trip}" target="_blank" rel="noopener noreferrer">🚇 查看去黑門市場路線</a>
      `}
      <a class="ota-chip-link" href="${h.walkMapUrl}" target="_blank" rel="noopener noreferrer">🚶 Google 步行導航</a>
    </div>
  `;
}

function openHotelDetailModal(hotelId) {
  renderHotelDetailModalBody(hotelId || selectedHotelId);
  const modal = document.getElementById("hotel-detail-modal");
  if (modal) modal.classList.add("open");
}

function closeHotelDetailModal() {
  const modal = document.getElementById("hotel-detail-modal");
  if (modal) modal.classList.remove("open");
}

// ==================== FULL LIST VIEW RENDERER (OPTIONAL DOCUMENT VIEW) ====================
function selectHotelFromFullList(hotelId) {
  selectHotelInstant(hotelId, true);
  setHotelsViewMode("cockpit");
}

function renderHotelsList() {
  const container = document.getElementById("hotels-cards-container");
  if (!container) return;
  const list = getFilteredHotels();
  const stCenter = getStationCenterObj(searchStationKey);
  const kwTrim = hotelKeyword.trim();
  const countLabel = document.getElementById("hotels-count-label");
  if (countLabel) {
    countLabel.textContent = hotelFilter === "osaka"
      ? `📋 目前顯示大阪已訂妥住宿（${list.length} 間）`
      : `📋 距【${stCenter.shortName} ≤ ${fmtKm(searchRadiusKm)} km】${kwTrim ? `＋關鍵字「${kwTrim}」` : ""}共顯示 ${list.length} 間住宿（點選任一卡片立即切回「⚡ 一屏秒切大地圖」定位！）`;
  }

  if (list.length === 0) {
    const globalKwMatches = kwTrim
      ? getAllHotelsPool().filter(x => x.city === "nagoya" && doesHotelMatchKeyword(x, kwTrim))
      : [];
    const { gmapUrl, bookingUrl } = buildExternalMapSearchUrls();
    const suggestKm = Math.max(0.8, Number((searchRadiusKm * 2).toFixed(1)));
    if (kwTrim && globalKwMatches.length > 0) {
      container.innerHTML = `
        <div class="card" style="text-align: center; padding: 24px;">
          <div style="font-size: 15px; font-weight: 800; color: #1e3a8a; margin-bottom: 10px;">
            🔍 全名古屋題庫中有 ${globalKwMatches.length} 間符合「${escapeHtml(kwTrim)}」的住宿（超出目前公里數或子分類篩選）
          </div>
          <button type="button" class="btn-primary" onclick="expandToShowKeywordMatches()">
            👉 一鍵展開範圍並顯示這 ${globalKwMatches.length} 間住宿
          </button>
        </div>
      `;
    } else if (kwTrim) {
      container.innerHTML = `
        <div class="card" style="text-align: center; padding: 24px;">
          <div style="font-size: 15px; font-weight: 800; color: #92400e; margin-bottom: 10px;">
            🔍 內建與 OpenStreetMap 圖資暫無「${escapeHtml(kwTrim)}」（可能為剛開幕新館或住宅大樓型民泊）
          </div>
          <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;">
            <a class="btn-primary" style="text-decoration: none;" href="${gmapUrl}" target="_blank" rel="noopener noreferrer">
              🗺️ 直接在 Google Maps 搜尋「${escapeHtml(kwTrim)}」
            </a>
            <a class="btn-outline" style="text-decoration: none;" href="${bookingUrl}" target="_blank" rel="noopener noreferrer">
              🅱️ 在 Booking.com 搜尋「${escapeHtml(kwTrim)}」(帶入1/19–25・4大5小)
            </a>
          </div>
        </div>
      `;
    } else {
      container.innerHTML = `
        <div class="card" style="text-align: center; padding: 24px;">
          <div style="font-size: 15px; font-weight: 800; color: #92400e; margin-bottom: 10px;">
            ⚠️ 距離【${stCenter.fullLabel}】${fmtKm(searchRadiusKm)} km 範圍內暫無符合此分類的住宿
          </div>
          <button type="button" class="btn-primary" onclick="setQuickRadiusKm(${suggestKm})">
            👉 一鍵放寬搜尋半徑至 ${suggestKm} km
          </button>
        </div>
      `;
    }
    return;
  }

  container.innerHTML = list.map(h => {
    const isSelected = h.id === selectedHotelId ? "selected" : "";
    const isOsaka = h.city === "osaka";
    const dKm = getHotelSearchDistKm(h, searchStationKey);
    return `
      <article id="hcard-${h.id}" class="hotel-card ${isSelected}" onclick="selectHotelFromFullList('${h.id}')">
        <div class="hotel-rank-row">
          <div style="display:flex; flex-wrap:wrap; gap:6px; align-items:center;">
            <span class="chip ${isOsaka ? "chip-green" : (h.isCurated ? "chip-brand" : "chip-amber")}">${h.isCurated && !isOsaka ? "⭐ 親子精選｜" : ""}${h.rankBadge}</span>
            ${!isOsaka ? `<span class="chip chip-green">📏 距${stCenter.shortName} ${fmtKm(dKm)} km</span>` : ""}
          </div>
          <span class="hotel-price-tag">${h.priceRange}</span>
        </div>
        <h3 class="hotel-name">${h.name}</h3>

        <div class="station-dual-box">
          <div class="st-line-primary">${h.primaryStation}</div>
          <div class="st-line-secondary">${h.secondaryStation}</div>
        </div>

        <div class="hotel-meta-list">
          <div>🛏️ <strong>4大5小（6–10歲）配法：</strong>${h.roomPlan}</div>
          <div>👧 <strong>兒童優惠規定：</strong>${h.kidRule}</div>
        </div>

        <div class="konbini-highlight">
          🏪 <strong>地鐵回住宿順路超商：</strong>${h.konbiniRoute}
        </div>

        <div style="font-size: 12.5px; color: var(--text-secondary); margin-bottom: 10px;">
          💰 <strong>最划算訂法：</strong>${h.bestAppTip}
        </div>

        <div class="ota-btn-row" onclick="event.stopPropagation()">
          <button type="button" class="ota-chip-link best-ota" onclick="selectHotelFromFullList('${h.id}')">
            ⚡ 在一屏大地圖定位此間
          </button>
          <a class="ota-chip-link" href="${h.walkMapUrl}" target="_blank" rel="noopener noreferrer">
            🚶 步行導航
          </a>
          ${!isOsaka ? `
            <a class="ota-chip-link best-ota" href="${h.links.google}" target="_blank" rel="noopener noreferrer">🔍 Google比價</a>
            <a class="ota-chip-link best-ota" href="${getHotelBookingUrl(h)}" target="_blank" rel="noopener noreferrer">🅱️ Booking.com</a>
            <a class="ota-chip-link" href="${h.links.official}" target="_blank" rel="noopener noreferrer">🏨 官網/直訂</a>
            <a class="ota-chip-link" href="${h.links.rakuten}" target="_blank" rel="noopener noreferrer">🇯🇵 樂天旅遊</a>
            <a class="ota-chip-link" href="${h.links.agoda}" target="_blank" rel="noopener noreferrer">Agoda</a>
            <a class="ota-chip-link" href="${h.links.trip}" target="_blank" rel="noopener noreferrer">Trip.com</a>
          ` : ""}
        </div>
      </article>
    `;
  }).join("");
}

// ==================== #panel-metro COMPACT ZERO-SCROLL SIMULATOR ====================
function renderMetroPanel() {
  const curatedNagoya = HOTELS_DATA.filter(h => h.city === "nagoya").sort((a, b) => a.recOrder - b.recOrder);
  const foundMetro = findHotelById(metroHotelId);
  const h = (foundMetro && foundMetro.city === "nagoya") ? foundMetro : curatedNagoya[0];
  metroHotelId = h.id;
  const spec = getHotelSchematicMeta(h.id);

  const curTag = document.getElementById("metro-cur-hotel-tag");
  if (curTag) curTag.textContent = h.name.split("（")[0];

  const numGrid = document.getElementById("metro-quick-num-grid");
  if (numGrid) {
    numGrid.innerHTML = curatedNagoya.map(item => {
      const km = KEYPAD_META[item.id] || { cNum: item.recOrder };
      const act = item.id === h.id ? "active" : "";
      return `<button type="button" class="mnum-btn ${act}" onclick="selectHotelInstant('${item.id}', true)" title="${item.name}">${km.cNum}</button>`;
    }).join("") + `<button type="button" class="mnum-btn ${!h.isCurated ? 'active' : ''}" onclick="stepHotel(1)" title="切換下一間範圍內住宿">▶</button>`;
  }

  const pillsWrap = document.getElementById("metro-spot-pills");
  if (pillsWrap) {
    pillsWrap.innerHTML = METRO_SPOTS.map(sp => {
      const cls = [
        "spot-pill",
        !sp.mustGo ? "spot-optional" : "",
        sp.id === metroSpotId ? "active" : ""
      ].filter(Boolean).join(" ");
      return `<button type="button" class="${cls}" onclick="selectMetroSpot('${sp.id}')" style="padding:3px 6.5px; font-size:10.8px;">${sp.pill}</button>`;
    }).join("");
  }

  const svgHolder = document.getElementById("metro-big-svg-holder");
  if (svgHolder) {
    svgHolder.innerHTML = buildNagoyaMetroBigSvg(h.id, metroSpotId, "selectMetroSpot");
  }

  const route = computeMetroRoute(h.id, metroSpotId);
  const spotObj = METRO_SPOTS.find(s => s.id === metroSpotId) || METRO_SPOTS[0];
  const routeCard = document.getElementById("metro-route-card");
  if (routeCard) {
    routeCard.innerHTML = `
      <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:6px; margin-bottom:4px;">
        <div style="font-size:13.2px; font-weight:800; color:#1e3a8a;">🎯 ${spotObj.name}</div>
        <span class="chip chip-green" style="font-size:11px; padding:2px 8px;">${route.badge}</span>
      </div>
      <div style="font-size:12.4px; font-weight:800; color:var(--text-primary); margin-bottom:5px;">
        ${route.totalMinText}
      </div>
      <div class="metro-step-flow" style="margin:4px 0;">
        ${route.steps.map((st, idx) =>
          `<span class="m-step-chip" style="padding:3px 7px; font-size:11.5px;">${st}</span>${idx < route.steps.length - 1 ? '<span class="m-step-arrow">➔</span>' : ''}`
        ).join("")}
      </div>
    `;
  }

  const mWalk = document.getElementById("metro-micro-walk");
  if (mWalk) {
    mWalk.textContent = spec.totalWalk;
    document.getElementById("metro-micro-svg").innerHTML = buildSchematicSvg(h.id);
    document.getElementById("metro-micro-konbini").innerHTML = `🏪 ${h.konbiniRoute}`;
    document.getElementById("metro-micro-walk-btn").href = h.walkMapUrl;
  }
}

function selectMetroSpot(spotId) {
  metroSpotId = spotId;
  renderMetroPanel();
}

function openHotelInMetroMap(hotelId) {
  const target = findHotelById(hotelId);
  if (target && target.city === "nagoya") {
    metroHotelId = target.id;
    selectedHotelId = target.id;
  }
  renderMetroPanel();
  renderHotelsCockpit(false);
  switchTab("metro");
}

function openSpotInMetroMap(spotId) {
  hotelsGlobalMode = spotId;
  cockpitMapMode = "global";
  renderHotelsCockpit(false);
  switchTab("hotels");
}

function jumpToHotelFromMetro() {
  selectedHotelId = metroHotelId;
  setHotelsViewMode("cockpit");
  renderHotelsCockpit(true);
  switchTab("hotels");
}

// ==================== ADAPTIVE CHROME & TAB ROUTING ====================
function updateCompactChrome() {
  const shouldCompact =
    (currentTab === "hotels" && hotelsViewMode === "cockpit") ||
    currentTab === "metro";
  if (document.body && document.body.classList) {
    document.body.classList.toggle("compact-chrome", shouldCompact);
  }
}

function switchTab(tabId) {
  currentTab = tabId;
  const tabs = ["itinerary", "hotels", "metro", "apps", "spots"];
  tabs.forEach(t => {
    const panel = document.getElementById(`panel-${t}`);
    const dBtn = document.getElementById(`dnav-${t}`);
    const mBtn = document.getElementById(`mnav-${t}`);
    if (panel) panel.classList.toggle("active", t === tabId);
    if (dBtn) dBtn.classList.toggle("active", t === tabId);
    if (mBtn) mBtn.classList.toggle("active", t === tabId);
  });
  updateCompactChrome();
  try {
    sessionStorage.setItem("nagoya2027_tab", tabId);
    if (window.history && window.history.replaceState) {
      window.history.replaceState(null, "", `#${tabId}`);
    }
  } catch (e) {}
  window.scrollTo({ top: 0, behavior: "auto" });
}

// Render Itinerary
function renderDaySelector() {
  const wrap = document.getElementById("day-selector");
  if (!wrap) return;
  wrap.innerHTML = ITINERARY_DATA.map(d => {
    const active = !showAllDays && d.day === selectedDay ? "active" : "";
    return `
      <button class="day-btn ${active}" onclick="selectDay(${d.day})">
        <div class="day-btn-top">Day ${d.day}｜${d.date}</div>
        <div class="day-btn-sub">${d.city}・${d.title.split("！")[0].slice(0, 11)}</div>
      </button>
    `;
  }).join("");
}

function selectDay(dayNum) {
  selectedDay = dayNum;
  showAllDays = false;
  document.getElementById("btn-toggle-all-days").textContent = "展開全部 10 天總覽";
  renderDaySelector();
  renderDayCards();
}

function toggleAllDays() {
  showAllDays = !showAllDays;
  document.getElementById("btn-toggle-all-days").textContent = showAllDays
    ? "切換回單日檢視"
    : "展開全部 10 天總覽";
  renderDaySelector();
  renderDayCards();
}

function renderDayCards() {
  const container = document.getElementById("itinerary-cards");
  if (!container) return;
  const list = showAllDays
    ? ITINERARY_DATA
    : ITINERARY_DATA.filter(d => d.day === selectedDay);

  container.innerHTML = list.map(d => {
    const metroSpot = DAY_TO_METRO_SPOT[d.day];
    return `
      <article class="card" style="margin-bottom: 14px;">
        <div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px;">
          <div class="trip-meta-row" style="margin-bottom: 0;">
            <span class="chip chip-brand">Day ${d.day}・${d.date}</span>
            <span class="chip">📍 ${d.city}</span>
          </div>
          ${metroSpot ? `
            <button type="button" class="btn-outline" onclick="openSpotInMetroMap('${metroSpot}')">
              🌐 對照搜房大地圖看本日出發方向
            </button>
          ` : ""}
        </div>
        <h2 class="section-title" style="font-size: 19px; margin-top: 8px;">${d.title}</h2>
        <p style="margin: 6px 0 10px; font-size: 13px; color: var(--green); font-weight: 600;">
          ${d.stay}
        </p>
        <p style="margin: 0; font-size: 14.5px; color: var(--text-primary);">
          ${d.highlight}
        </p>

        <div class="stop-list">
          ${d.stops.map(s => `
            <div class="stop-item">
              <div>
                <div>
                  <span class="stop-time">${s.time}</span>
                  <span class="stop-name">${s.name}</span>
                </div>
                <p class="stop-desc">${s.desc}</p>
              </div>
              <a class="btn-outline" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.mapQuery)}" target="_blank" rel="noopener noreferrer">
                📍 Google 地圖
              </a>
            </div>
          `).join("")}
        </div>

        <div class="notice-bar">
          <span>💡</span>
          <div><strong>同行提醒：</strong>${d.note}</div>
        </div>
      </article>
    `;
  }).join("");
}

// Price Comparison App Booking Calculator
function updateSearchHelper() {
  const sel = document.getElementById("helper-hotel-select");
  const out = document.getElementById("helper-output");
  if (!sel || !out) return;
  const mode = sel.value;

  if (mode === "vessel") {
    out.innerHTML = `
      <strong>🎯 Vessel 系列（Campana 名古屋 / 榮站前）最省搜尋輸入法：</strong>
      <ul style="margin: 6px 0 0; padding-left: 18px;">
        <li><strong>在 Google Maps / Agoda / Trip.com 比價時：</strong>千萬別輸入 5 個小孩！請分開搜「第1間：2位大人（雙床房）」＋「第2間：3位大人（三人房）」（對應『1～2位小孩算佔床、其餘免費同床』），結帳備註寫明有幾位 6–10 歲添い寝兒童即可。</li>
        <li><strong>最推薦在「Vessel 日本官網」訂：</strong>官網可直接選「大人人數」＋「小學生（添い寝）人數」，系統自動顯示小學生 ¥0 免費，註冊免費會員再拿 <strong>¥1,000 折價點數</strong>！</li>
      </ul>
    `;
  } else if (mode === "comfort") {
    out.innerHTML = `
      <strong>🎯 Comfort 系列 / 東橫INN / Chisun Inn 最省搜尋輸入法：</strong>
      <ul style="margin: 6px 0 0; padding-left: 18px;">
        <li>規定「1張床免費帶 1 位小學生（12歲以下）」，你們共 9 人（4大＋5位小學生），把 2 位小孩當大人佔床剛好總共需要 <strong>6 張床</strong>！</li>
        <li><strong>最省訂法：</strong>訂 <strong>3 間雙床房（每間輸入 2 位大人，各帶 1 位免費同床小學生）</strong>，9 人睡 6 張床＋3 間衛浴＋<strong>Comfort / 東橫INN 全體 9 份免費早餐</strong>，每晚總計才約台幣 4,000–5,500 元！</li>
      </ul>
    `;
  } else if (mode === "daiwa") {
    out.innerHTML = `
      <strong>🎯 大和魯內 / 相鐵 Fresa / Richmond / Cypress 最省搜尋輸入法：</strong>
      <ul style="margin: 6px 0 0; padding-left: 18px;">
        <li>1 張床可免費帶 1 位小學生！可訂 <strong>1 間雙床房（輸入 2 大人 → 免費帶 2 小）＋ 1 間三人房（輸入 3 大人 → 免費帶 2 小）</strong>，或訂 <strong>相鐵／DEL style 的「連通房（Connecting Room）」</strong>讓兩家人室內互通！</li>
        <li><strong>比價必看：</strong>先開「Travelko トラベルコ」與「12/4 樂天旅遊 Super SALE」領優惠券，常比國際訂房網再省 15%！</li>
      </ul>
    `;
  } else {
    out.innerHTML = `
      <strong>🎯 公寓式飯店 / 獨棟包棟（GRAND BASE / SAMURAI HOUSE Ⅲ）搜尋輸入法：</strong>
      <ul style="margin: 6px 0 0; padding-left: 18px;">
        <li>無人公寓與獨棟民宿沒有小學生免費同床，需<strong>老實輸入實際總人數（例如 6人＋3人，或獨棟包棟 9 人）</strong>搜尋。</li>
        <li><strong>最省 App：</strong>GRAND BASE 開手機版「Booking.com（享 Genius 折扣＋手機專屬價）」；SAMURAI HOUSE Ⅲ 獨棟用「Jalan / 樂天旅遊 / Travelko」比價並盡早卡位！</li>
      </ul>
    `;
  }
}

// Render Spots & Checklist
function setSpotFilter(region) {
  spotFilter = region;
  ["all", "osaka", "nagoya"].forEach(r => {
    const btn = document.getElementById(`sfilter-${r}`);
    if (btn) btn.classList.toggle("active", r === region);
  });
  renderSpots();
}

function renderSpots() {
  const container = document.getElementById("spots-container");
  if (!container) return;
  const list = spotFilter === "all"
    ? SPOTS_DATA
    : SPOTS_DATA.filter(s => s.region === spotFilter);

  container.innerHTML = list.map(s => `
    <article class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
      <div>
        <span class="chip chip-brand" style="margin-bottom: 8px;">${s.tag}</span>
        <h3 style="margin: 0 0 4px; font-size: 16.5px; font-weight: 800;">${s.name}</h3>
        <div style="font-size: 12.5px; color: var(--text-muted); margin-bottom: 10px;">🚇 ${s.station}</div>
        <p style="margin: 0 0 12px; font-size: 13.8px; color: var(--text-secondary);">${s.summary}</p>
      </div>
      <div style="padding-top: 10px; border-top: 1px solid var(--border-light); font-size: 12.8px; color: var(--text-primary);">
        <strong>👦 6–10 歲看點：</strong>${s.kidTip}
      </div>
    </article>
  `).join("");
}

function toggleCheckItem(id) {
  checklistState[id] = !checklistState[id];
  saveChecklist();
  renderChecklist();
}

function renderChecklist() {
  const container = document.getElementById("checklist-box");
  if (!container) return;
  const doneCount = CHECKLIST_ITEMS.filter(i => checklistState[i.id]).length;
  const prog = document.getElementById("header-progress");
  if (prog) prog.textContent = `已完成 ${doneCount} / ${CHECKLIST_ITEMS.length} 項行前準備`;

  container.innerHTML = CHECKLIST_ITEMS.map(item => {
    const done = !!checklistState[item.id];
    return `
      <label class="check-row ${done ? "done" : ""}">
        <input type="checkbox" ${done ? "checked" : ""} onchange="toggleCheckItem('${item.id}')" />
        <span>${item.text}</span>
      </label>
    `;
  }).join("");
}

// Setup Mobile Touch Swipe & Desktop Keyboard Shortcuts
function setupZeroScrollInteractions() {
  const detailPane = document.getElementById("cockpit-detail-pane");
  if (detailPane) {
    let sx = 0;
    let sy = 0;
    detailPane.addEventListener("touchstart", e => {
      if (e.touches && e.touches.length === 1) {
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
      }
    }, { passive: true });
    detailPane.addEventListener("touchend", e => {
      if (e.changedTouches && e.changedTouches.length === 1) {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) {
          stepHotel(dx < 0 ? 1 : -1);
        }
      }
    }, { passive: true });
  }

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      closeHotelDetailModal();
      return;
    }
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
    if (tag === "input" || tag === "select" || tag === "textarea") return;
    if (currentTab === "hotels" || currentTab === "metro") {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepHotel(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepHotel(1);
      }
    }
  });
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  try {
    const savedHotel = sessionStorage.getItem("nagoya2027_hotel");
    const foundSaved = savedHotel ? findHotelById(savedHotel) : null;
    if (foundSaved) {
      selectedHotelId = foundSaved.id;
      if (foundSaved.city === "nagoya") {
        metroHotelId = foundSaved.id;
      }
    }
  } catch (e) {}

  populateStationSelects();
  syncRadiusInputsUI(false);
  ensureValidSelectionAndPage();

  renderDaySelector();
  renderDayCards();
  renderHotelsCockpit(false);
  renderHotelsList();
  renderMetroPanel();
  updateSearchHelper();
  renderSpots();
  renderChecklist();
  setupZeroScrollInteractions();

  // Trigger initial background OpenStreetMap Overpass API discovery around default station!
  scheduleOverpassSearch(false);

  const validTabs = ["itinerary", "hotels", "metro", "apps", "spots"];
  const hashTab = (window.location && window.location.hash) ? window.location.hash.replace("#", "") : "";
  let initTab = "itinerary";
  if (validTabs.includes(hashTab)) {
    initTab = hashTab;
  } else {
    try {
      const sTab = sessionStorage.getItem("nagoya2027_tab");
      if (validTabs.includes(sTab)) initTab = sTab;
    } catch (e) {}
  }
  if (initTab !== "itinerary") {
    switchTab(initTab);
  }
});
