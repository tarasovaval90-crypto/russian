// The 24 windows.
// cards: [Russian, English, how to say it (CAPS = stressed syllable)]
// game.type: quiz | match | build | picture
window.DAYS = [
  {
    title: "Привет!", en: "Hello!", icon: "✦",
    cards: [
      ["Привет!", "hi!", "pree-VYET"],
      ["Здравствуйте", "hello (polite)", "ZDRAST-vuy-tye"],
      ["Добрый вечер", "good evening", "DOB-riy VYE-cher"],
      ["Спасибо", "thank you", "spa-SEE-ba"],
      ["Пока!", "bye!", "pa-KA"],
      ["С праздником!", "happy holidays!", "s PRAZ-dni-kam"]
    ],
    game: { type: "quiz", items: [
      { q: "How do you say “good evening”?", a: "Добрый вечер", o: ["Привет!", "Спасибо", "Пока!"] },
      { q: "What does «Спасибо» mean?", a: "thank you", o: ["hello", "bye", "please"] },
      { q: "What do you say to a friend when you meet?", a: "Привет!", o: ["Пока!", "Добрый вечер", "Спасибо"] },
      { q: "«Пока!» means…", a: "bye!", o: ["good day", "thank you", "happy holidays"] }
    ]},
    phrase: ["Привет! С праздником!", "Hi! Happy holidays!", "pree-VYET! s PRAZ-dni-kam"]
  },
  {
    title: "Знакомство", en: "Meeting people", icon: "☾",
    cards: [
      ["Меня зовут…", "my name is…", "mi-NYA za-VUT"],
      ["Как тебя зовут?", "what's your name?", "kak ti-BYA za-VUT"],
      ["Очень приятно!", "nice to meet you!", "O-chen pree-YAT-na"],
      ["Я из Англии", "I'm from England", "ya iz ANG-lee-i"],
      ["Я живу в Лондоне", "I live in London", "ya zhi-VU v LON-da-nye"],
      ["А ты?", "and you?", "a TY"]
    ],
    game: { type: "build", items: [
      { en: "My name is Anna", w: ["Меня", "зовут", "Анна"], x: ["тебя"] },
      { en: "What's your name?", w: ["Как", "тебя", "зовут?"], x: ["меня"] },
      { en: "I live in London", w: ["Я", "живу", "в", "Лондоне"], x: ["из"] }
    ]},
    phrase: ["Очень приятно! А как тебя зовут?", "Nice to meet you! And what's your name?", "O-chen pree-YAT-na! a kak ti-BYA za-VUT"]
  },
  {
    title: "Раз, два, три", en: "Numbers", icon: "✧",
    cards: [
      ["один", "one", "a-DEEN"],
      ["два", "two", "dva"],
      ["три", "three", "tree"],
      ["четыре", "four", "chi-TY-rye"],
      ["пять", "five", "pyat"],
      ["шесть", "six", "shest"]
    ],
    game: { type: "match" },
    phrase: ["Раз, два, три, ёлочка, гори!", "One, two, three, little tree, light up!", "raz, dva, tree, YO-lach-ka, ga-REE"]
  },
  {
    title: "Зима", en: "Winter", icon: "✦",
    cards: [
      ["зима", "winter", "zi-MA"],
      ["снег", "snow", "snyek"],
      ["снеговик", "snowman", "sni-ga-VEEK"],
      ["снежинка", "snowflake", "sni-ZHIN-ka"],
      ["лёд", "ice", "lyot"],
      ["холодно", "it's cold", "KHO-lad-na"]
    ],
    game: { type: "picture", items: [
      { e: "❄️", a: "снежинка", o: ["снеговик", "лёд", "зима"] },
      { e: "⛄", a: "снеговик", o: ["снег", "снежинка", "холодно"] },
      { e: "🧊", a: "лёд", o: ["снег", "зима", "снеговик"] },
      { e: "🌨️", a: "снег", o: ["лёд", "снежинка", "холодно"] }
    ]},
    phrase: ["Зима! На улице холодно.", "Winter! It's cold outside.", "zi-MA! na U-li-tse KHO-lad-na"]
  },
  {
    title: "Ёлка", en: "The New Year tree", icon: "❄",
    cards: [
      ["ёлка", "New Year tree", "YOL-ka"],
      ["звезда", "star", "zviz-DA"],
      ["шарик", "bauble", "SHA-rik"],
      ["гирлянда", "string of lights", "gir-LYAN-da"],
      ["свеча", "candle", "svi-CHA"],
      ["подарок", "present", "pa-DA-rak"]
    ],
    game: { type: "picture", items: [
      { e: "🎄", a: "ёлка", o: ["звезда", "свеча", "шарик"] },
      { e: "⭐", a: "звезда", o: ["шарик", "гирлянда", "подарок"] },
      { e: "🕯️", a: "свеча", o: ["ёлка", "звезда", "гирлянда"] },
      { e: "🎁", a: "подарок", o: ["шарик", "свеча", "ёлка"] }
    ]},
    phrase: ["Какая красивая ёлка!", "What a beautiful tree!", "ka-KA-ya kra-SEE-va-ya YOL-ka"]
  },
  {
    title: "Цвета", en: "Colours", icon: "✧",
    cards: [
      ["красный", "red", "KRAS-niy"],
      ["зелёный", "green", "zi-LYO-niy"],
      ["белый", "white", "BYE-liy"],
      ["синий", "blue", "SEE-niy"],
      ["золотой", "golden", "za-la-TOY"],
      ["серебряный", "silver", "si-RYEB-rya-niy"]
    ],
    game: { type: "match" },
    phrase: ["Белый снег и зелёная ёлка", "White snow and a green tree", "BYE-liy snyek i zi-LYO-na-ya YOL-ka"]
  },
  {
    title: "Семья", en: "Family", icon: "♡",
    cards: [
      ["мама", "mum", "MA-ma"],
      ["папа", "dad", "PA-pa"],
      ["бабушка", "grandma", "BA-bush-ka"],
      ["дедушка", "grandpa", "DYE-dush-ka"],
      ["брат", "brother", "brat"],
      ["сестра", "sister", "sis-TRA"]
    ],
    game: { type: "quiz", items: [
      { q: "How do you say “grandma”?", a: "бабушка", o: ["мама", "сестра", "дедушка"] },
      { q: "«брат» means…", a: "brother", o: ["sister", "dad", "grandpa"] },
      { q: "Who is «дедушка»?", a: "grandpa", o: ["dad", "brother", "uncle"] },
      { q: "How do you say “sister”?", a: "сестра", o: ["брат", "бабушка", "мама"] }
    ]},
    phrase: ["Это моя семья", "This is my family", "E-ta ma-YA sim-YA"]
  },
  {
    title: "Подарки", en: "Presents", icon: "✦",
    cards: [
      ["игрушка", "toy", "ig-RUSH-ka"],
      ["книга", "book", "KNEE-ga"],
      ["шарф", "scarf", "sharf"],
      ["конфеты", "sweets", "kan-FYE-ty"],
      ["открытка", "greeting card", "at-KRYT-ka"],
      ["Это тебе!", "this is for you!", "E-ta ti-BYE"]
    ],
    game: { type: "picture", items: [
      { e: "🧸", a: "игрушка", o: ["книга", "открытка", "шарф"] },
      { e: "📚", a: "книга", o: ["конфеты", "игрушка", "открытка"] },
      { e: "🧣", a: "шарф", o: ["книга", "игрушка", "конфеты"] },
      { e: "🍬", a: "конфеты", o: ["шарф", "открытка", "книга"] }
    ]},
    phrase: ["Это тебе! С Новым годом!", "This is for you! Happy New Year!", "E-ta ti-BYE! s NO-vym GO-dam"]
  },
  {
    title: "Дед Мороз", en: "Grandfather Frost", icon: "☾",
    cards: [
      ["Дед Мороз", "Grandfather Frost", "dyet ma-ROS"],
      ["Снегурочка", "the Snow Maiden", "sni-GU-rach-ka"],
      ["мешок", "sack", "mi-SHOK"],
      ["тройка", "three-horse sleigh", "TROY-ka"],
      ["сани", "sleigh", "SA-ni"],
      ["волшебный", "magic", "val-SHEB-niy"]
    ],
    game: { type: "quiz", items: [
      { q: "Who brings presents in Russia?", a: "Дед Мороз", o: ["Снегурочка", "тройка", "мешок"] },
      { q: "«Снегурочка» is…", a: "the Snow Maiden", o: ["a snowman", "a snowflake", "an elf"] },
      { q: "«сани» are…", a: "a sleigh", o: ["skis", "a sack", "skates"] },
      { q: "What does Дед Мороз carry presents in?", a: "мешок", o: ["тройка", "сани", "ёлка"] }
    ]},
    phrase: ["Дедушка Мороз, я жду чуда!", "Grandfather Frost, I'm waiting for a miracle!", "DYE-dush-ka ma-ROS, ya zhdu CHU-da"]
  },
  {
    title: "Я хочу…", en: "Wishes", icon: "✧",
    cards: [
      ["Я хочу…", "I want…", "ya kha-CHU"],
      ["Я люблю…", "I love…", "ya lyub-LYU"],
      ["мечта", "dream", "mich-TA"],
      ["желание", "wish", "zhi-LA-ni-ye"],
      ["Загадай желание!", "make a wish!", "za-ga-DAY zhi-LA-ni-ye"],
      ["Пусть сбудется!", "may it come true!", "pust ZBU-dit-sa"]
    ],
    game: { type: "build", items: [
      { en: "I want a present", w: ["Я", "хочу", "подарок"], x: ["люблю"] },
      { en: "I love winter", w: ["Я", "люблю", "зиму"], x: ["зима"] },
      { en: "Make a wish!", w: ["Загадай", "желание!"], x: ["мечта"] }
    ]},
    phrase: ["Загадай желание, и пусть оно сбудется!", "Make a wish, and may it come true!", "za-ga-DAY zhi-LA-ni-ye, i pust a-NO ZBU-dit-sa"]
  },
  {
    title: "Праздничный стол", en: "Festive food", icon: "✦",
    cards: [
      ["оливье", "Olivier salad", "a-li-VYE"],
      ["мандарин", "tangerine", "man-da-REEN"],
      ["торт", "cake", "tort"],
      ["пирог", "pie", "pi-ROK"],
      ["икра", "caviar", "ik-RA"],
      ["Очень вкусно!", "very tasty!", "O-chen FKUS-na"]
    ],
    game: { type: "quiz", items: [
      { q: "Which fruit smells like New Year in Russia?", a: "мандарин", o: ["торт", "икра", "пирог"] },
      { q: "«Очень вкусно!» means…", a: "very tasty!", o: ["very cold!", "nice to meet you!", "very beautiful!"] },
      { q: "How do you say “cake”?", a: "торт", o: ["пирог", "икра", "оливье"] },
      { q: "«оливье» is a famous…", a: "salad", o: ["soup", "drink", "dessert"] }
    ]},
    phrase: ["Мандарины, оливье и торт. Очень вкусно!", "Tangerines, Olivier salad and cake. Very tasty!", "man-da-REE-ny, a-li-VYE i tort. O-chen FKUS-na"]
  },
  {
    title: "Чай и какао", en: "Drinks", icon: "☾",
    cards: [
      ["чай", "tea", "chay"],
      ["кофе", "coffee", "KO-fye"],
      ["сок", "juice", "sok"],
      ["вода", "water", "va-DA"],
      ["какао", "hot chocolate", "ka-KA-o"],
      ["шампанское", "champagne", "sham-PAN-ska-ye"]
    ],
    game: { type: "match" },
    phrase: ["Хочешь чаю? Да, спасибо!", "Would you like some tea? Yes, thank you!", "KHO-chesh CHA-yu? da, spa-SEE-ba"]
  },
  {
    title: "Одежда", en: "Winter clothes", icon: "✧",
    cards: [
      ["шапка", "warm hat", "SHAP-ka"],
      ["шарф", "scarf", "sharf"],
      ["варежки", "mittens", "VA-rizh-ki"],
      ["пальто", "coat", "pal-TO"],
      ["сапоги", "boots", "sa-pa-GEE"],
      ["валенки", "felt boots", "VA-lin-ki"]
    ],
    game: { type: "picture", items: [
      { e: "🧤", a: "варежки", o: ["шапка", "сапоги", "шарф"] },
      { e: "🧥", a: "пальто", o: ["валенки", "шарф", "шапка"] },
      { e: "👢", a: "сапоги", o: ["варежки", "пальто", "шапка"] },
      { e: "🧣", a: "шарф", o: ["шапка", "пальто", "варежки"] }
    ]},
    phrase: ["Надень шапку, на улице мороз!", "Put on a hat, it's freezing outside!", "na-DYEN SHAP-ku, na U-li-tse ma-ROS"]
  },
  {
    title: "Погода", en: "Weather", icon: "✦",
    cards: [
      ["мороз", "frost", "ma-ROS"],
      ["Идёт снег", "it's snowing", "i-DYOT snyek"],
      ["метель", "snowstorm", "mi-TYEL"],
      ["солнце", "sun", "SON-tse"],
      ["тепло", "it's warm", "tip-LO"],
      ["Какая погода?", "what's the weather like?", "ka-KA-ya pa-GO-da"]
    ],
    game: { type: "quiz", items: [
      { q: "How do you say “it's snowing”?", a: "Идёт снег", o: ["Идёт дождь", "Тепло", "Мороз"] },
      { q: "«метель» is…", a: "a snowstorm", o: ["a frost", "sunshine", "a snowman"] },
      { q: "The opposite of «холодно» is…", a: "тепло", o: ["мороз", "снег", "метель"] },
      { q: "How do you ask about the weather?", a: "Какая погода?", o: ["Как тебя зовут?", "Сколько стоит?", "А ты?"] }
    ]},
    phrase: ["Мороз и солнце, день чудесный!", "Frost and sun, a wonderful day! (Pushkin)", "ma-ROS i SON-tse, dyen chu-DYES-niy"]
  },
  {
    title: "Дома", en: "At home", icon: "☾",
    cards: [
      ["дом", "home, house", "dom"],
      ["окно", "window", "ak-NO"],
      ["камин", "fireplace", "ka-MEEN"],
      ["диван", "sofa", "di-VAN"],
      ["уютно", "cosy", "u-YUT-na"],
      ["Заходи!", "come in!", "za-kha-DEE"]
    ],
    game: { type: "build", items: [
      { en: "Come in, it's cosy here", w: ["Заходи,", "здесь", "уютно"], x: ["дом"] },
      { en: "There's snow outside the window", w: ["За", "окном", "снег"], x: ["окно"] },
      { en: "I'm at home", w: ["Я", "дома"], x: ["дом"] }
    ]},
    phrase: ["Заходи! У нас тепло и уютно.", "Come in! It's warm and cosy at our place.", "za-kha-DEE! u nas tip-LO i u-YUT-na"]
  },
  {
    title: "Зимние забавы", en: "Winter fun", icon: "✧",
    cards: [
      ["коньки", "ice skates", "kan-KEE"],
      ["лыжи", "skis", "LY-zhi"],
      ["санки", "sledge", "SAN-ki"],
      ["каток", "ice rink", "ka-TOK"],
      ["снежки", "snowballs", "snizh-KEE"],
      ["хоккей", "hockey", "kha-KYEY"]
    ],
    game: { type: "picture", items: [
      { e: "⛸️", a: "коньки", o: ["лыжи", "санки", "каток"] },
      { e: "🎿", a: "лыжи", o: ["коньки", "снежки", "санки"] },
      { e: "🛷", a: "санки", o: ["лыжи", "хоккей", "коньки"] },
      { e: "🏒", a: "хоккей", o: ["каток", "снежки", "лыжи"] }
    ]},
    phrase: ["Пойдём кататься на коньках!", "Let's go ice skating!", "pai-DYOM ka-TAT-sa na kan-KAKH"]
  },
  {
    title: "Чувства", en: "Feelings", icon: "✦",
    cards: [
      ["рад / рада", "glad (he / she)", "rat / RA-da"],
      ["счастье", "happiness", "SHAST-ye"],
      ["весело", "it's fun", "VYE-se-la"],
      ["грустно", "it's sad", "GRUS-na"],
      ["скучно", "it's boring", "SKUSH-na"],
      ["Ура!", "hooray!", "u-RA"]
    ],
    game: { type: "match" },
    phrase: ["Мне весело, ура!", "I'm having fun, hooray!", "mnye VYE-se-la, u-RA"]
  },
  {
    title: "Который час?", en: "Telling the time", icon: "♡",
    cards: [
      ["Который час?", "what time is it?", "ka-TO-riy chas"],
      ["полночь", "midnight", "POL-nach"],
      ["куранты", "Kremlin chimes", "ku-RAN-ty"],
      ["минута", "minute", "mi-NU-ta"],
      ["скоро", "soon", "SKO-ra"],
      ["Пора!", "it's time!", "pa-RA"]
    ],
    game: { type: "quiz", items: [
      { q: "«полночь» means…", a: "midnight", o: ["noon", "morning", "a minute"] },
      { q: "How do you ask the time?", a: "Который час?", o: ["Какая погода?", "Как тебя зовут?", "Пора!"] },
      { q: "«скоро» means…", a: "soon", o: ["late", "now", "never"] },
      { q: "At midnight Russians listen to the Kremlin chimes. The chimes are…", a: "куранты", o: ["минута", "полночь", "санки"] }
    ]},
    phrase: ["Скоро полночь, слушаем куранты!", "It's nearly midnight, let's listen to the chimes!", "SKO-ra POL-nach, SLU-sha-yem ku-RAN-ty"]
  },
  {
    title: "Поздравляю!", en: "Good wishes", icon: "♪",
    cards: [
      ["Поздравляю!", "congratulations!", "paz-drav-LYA-yu"],
      ["Желаю…", "I wish you…", "zhi-LA-yu"],
      ["счастья", "happiness", "SHAST-ya"],
      ["здоровья", "health", "zda-RO-vya"],
      ["любви", "love", "lyub-VEE"],
      ["удачи", "good luck", "u-DA-chi"]
    ],
    game: { type: "build", items: [
      { en: "I wish you happiness", w: ["Желаю", "тебе", "счастья"], x: ["счастье"] },
      { en: "Happy New Year!", w: ["С", "Новым", "годом!"], x: ["Новый"] },
      { en: "I wish you health and love", w: ["Желаю", "здоровья", "и", "любви"], x: ["удача"] }
    ]},
    phrase: ["Поздравляю! Желаю счастья, здоровья и любви!", "Congratulations! Wishing you happiness, health and love!", "paz-drav-LYA-yu! zhi-LA-yu SHAST-ya, zda-RO-vya i lyub-VEE"]
  },
  {
    title: "Ярмарка", en: "At the Christmas market", icon: "✧",
    cards: [
      ["Сколько стоит?", "how much is it?", "SKOL-ka STO-it"],
      ["дорого", "expensive", "DO-ra-ga"],
      ["дёшево", "cheap", "DYO-she-va"],
      ["рубль", "rouble", "rubl"],
      ["Дайте, пожалуйста…", "could I have…, please", "DAY-tye pa-ZHAL-sta"],
      ["ярмарка", "fair, market", "YAR-mar-ka"]
    ],
    game: { type: "quiz", items: [
      { q: "How do you ask the price?", a: "Сколько стоит?", o: ["Который час?", "Как тебя зовут?", "Какая погода?"] },
      { q: "«дорого» means…", a: "expensive", o: ["cheap", "tasty", "far"] },
      { q: "The opposite of «дорого» is…", a: "дёшево", o: ["рубль", "скоро", "тепло"] },
      { q: "How do you ask politely for something?", a: "Дайте, пожалуйста…", o: ["Пока!", "Пора!", "Заходи!"] }
    ]},
    phrase: ["Дайте, пожалуйста, мандарины. Сколько стоит?", "Some tangerines, please. How much is it?", "DAY-tye pa-ZHAL-sta man-da-REE-ny. SKOL-ka STO-it"]
  },
  {
    title: "За столом", en: "At the table", icon: "✦",
    cards: [
      ["тарелка", "plate", "ta-RYEL-ka"],
      ["вилка", "fork", "VEEL-ka"],
      ["ложка", "spoon", "LOSH-ka"],
      ["стакан", "glass", "sta-KAN"],
      ["хлеб", "bread", "khlyep"],
      ["Приятного аппетита!", "enjoy your meal!", "pree-YAT-na-va a-pi-TEE-ta"]
    ],
    game: { type: "match" },
    phrase: ["Передай, пожалуйста, хлеб!", "Pass the bread, please!", "pi-ri-DAY pa-ZHAL-sta khlyep"]
  },
  {
    title: "Тост", en: "Making a toast", icon: "☾",
    cards: [
      ["тост", "toast", "tost"],
      ["За нас!", "to us!", "za NAS"],
      ["За дружбу!", "to friendship!", "za DRUZH-bu"],
      ["Будем здоровы!", "cheers! (to our health)", "BU-dim zda-RO-vy"],
      ["друзья", "friends", "druz-YA"],
      ["вместе", "together", "VMYES-tye"]
    ],
    game: { type: "build", items: [
      { en: "To friendship!", w: ["За", "дружбу!"], x: ["друзья"] },
      { en: "We are together", w: ["Мы", "вместе"], x: ["нас"] },
      { en: "To us and to the New Year!", w: ["За", "нас", "и", "за", "Новый", "год!"], x: ["Новым"] }
    ]},
    phrase: ["Друзья, за нас и за Новый год!", "Friends, to us and to the New Year!", "druz-YA, za NAS i za NO-viy got"]
  },
  {
    title: "Каникулы", en: "Holiday plans", icon: "✧",
    cards: [
      ["завтра", "tomorrow", "ZAF-tra"],
      ["каникулы", "holidays", "ka-NEE-ku-ly"],
      ["Мы поедем…", "we will go…", "my pa-YE-dim"],
      ["в гости", "to visit (someone)", "v GOS-ti"],
      ["гулять", "to go for a walk", "gu-LYAT"],
      ["отдыхать", "to rest", "at-dy-KHAT"]
    ],
    game: { type: "build", items: [
      { en: "Tomorrow we will go visiting", w: ["Завтра", "мы", "поедем", "в", "гости"], x: ["гулять"] },
      { en: "The holidays are soon", w: ["Скоро", "каникулы"], x: ["завтра"] },
      { en: "I want to rest", w: ["Я", "хочу", "отдыхать"], x: ["люблю"] }
    ]},
    phrase: ["На каникулах будем гулять и отдыхать!", "In the holidays we'll go for walks and rest!", "na ka-NEE-ku-lakh BU-dim gu-LYAT i at-dy-KHAT"]
  },
  {
    title: "С праздником!", en: "Happy holidays!", icon: "★",
    cards: [
      ["С Новым годом!", "Happy New Year!", "s NO-vym GO-dam"],
      ["С Рождеством!", "Merry Christmas!", "s razh-dist-VOM"],
      ["праздник", "celebration", "PRAZ-nik"],
      ["чудо", "miracle", "CHU-da"],
      ["волшебство", "magic", "val-shiv-STVO"],
      ["Всего доброго!", "all the best!", "fsi-VO DOB-ra-va"]
    ],
    game: { type: "quiz", items: [
      { q: "How do you say “Happy New Year!”?", a: "С Новым годом!", o: ["С Рождеством!", "Спасибо", "Пока!"] },
      { q: "«ёлка» is…", a: "a New Year tree", o: ["a snowman", "a present", "a star"] },
      { q: "Who helps Дед Мороз?", a: "Снегурочка", o: ["бабушка", "сестра", "тройка"] },
      { q: "«Желаю счастья!» means…", a: "I wish you happiness!", o: ["Nice to meet you!", "How much is it?", "Come in!"] },
      { q: "How do you say “very tasty”?", a: "Очень вкусно!", o: ["Очень приятно!", "Очень холодно!", "Очень дорого!"] },
      { q: "«волшебство» means…", a: "magic", o: ["miracle", "midnight", "celebration"] }
    ]},
    phrase: ["С Новым годом и Рождеством! Пусть всё сбудется!", "Happy New Year and Merry Christmas! May everything come true!", "s NO-vym GO-dam i razh-dist-VOM! pust fsyo ZBU-dit-sa"]
  }
];
