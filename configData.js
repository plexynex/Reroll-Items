/* ================================================================
 *  configData.js
 *  Berisi: REROLL_DATA
 *  HARUS di-load SETELAH config.js (karena pakai PLACEHOLDER)
 * ================================================================ */

if (typeof window.PLACEHOLDER === "undefined") {
  console.error("[configData.js] PLACEHOLDER belum terdefinisi. Load config.js terlebih dahulu.");
}

const PH = window.PLACEHOLDER || {};

/* ================================================================
 *  SHARED DATA
 *  Data yang sama untuk male & female.
 *  Edit di sini → otomatis berubah di kedua gender.
 * ================================================================ */
const SHARED = {

/* ---------- LAST NAME ---------- */
lastName: {
  group: "Identity", type: "grouped", id: "lastName",
  title: "Last Name", subtitle: "Nama Belakang", icon: "lastName",
  tiers: {
    common: {
      names: [
        // ========== NARUTO ==========
        "Uchiha", "Hyuga", "Uzumaki", "Hatake", "Senju",
        "Nara", "Yamanaka", "Akimichi", "Inuzuka", "Aburame",
        "Sarutobi", "Namikaze", "Kaguya", "Otsutsuki", "Hozuki",
        "Terumi", "Karatachi", "Yuki", "Sabaku", "Kazekage",
        "Haruno", "Umino", "Mitarashi", "Shiranui", "Morino",
        "Shimura", "Kohaku", "Rin", "Obito", "Madara",
        "Izuna", "Tobirama", "Hashirama", "Mito", "Kushina",
        "Minato", "Jiraiya", "Tsunade", "Orochimaru", "Kakashi",
        "Gai", "Asuma", "Kurenai", "Anko", "Shikamaru",
        "Choji", "Ino", "Kiba", "Shino", "Hinata",
        "Neji", "Rock", "Tenten", "Sai", "Yamato",
        "Hagoromo", "Hamura", "Danzo", "Fugaku", "Mikoto",

        // ========== BLEACH ==========
        "Kurosaki", "Kuchiki", "Abarai", "Hitsugaya", "Zaraki",
        "Kyoraku", "Ukitake", "Aizen", "Ichimaru", "Tosen",
        "Urahara", "Yoruichi", "Shihouin", "Ishida", "Sado",
        "Inoue", "Asano", "Kojima", "Hirako", "Hinamori",
        "Kira", "Matsumoto", "Hisagi", "Yumichika", "Ikkaku",
        "Renji", "Byakuya", "Rukia", "Kaien", "Gin",
        "Kaname", "Sosuke", "Genryusai", "Chojiro", "Sasakibe",
        "Yhwach", "Haschwalth", "Bazz", "Askin", "Gerard",

        // ========== JUJUTSU KAISEN ==========
        "Gojo", "Zenin", "Itadori", "Fushiguro", "Kugisaki",
        "Nanami", "Inumaki", "Okkotsu", "Maki", "Toge",
        "Yuta", "Sukuna", "Geto", "Toji", "Megumi",
        "Nobara", "Yuji", "Satoru", "Suguru", "Rika",
        "Panda", "Masamichi", "Kiyotaka", "Atsuya", "Kento",
        "Naobito", "Naoya", "Mai", "Momo", "Noritoshi",
        "Choso", "Mahito", "Jogo", "Hanami", "Uraume",

        // ========== DEMON SLAYER ==========
        "Kamado", "Agatsuma", "Rengoku", "Tomioka", "Kocho",
        "Kanroji", "Iguro", "Himejima", "Tokito", "Shinazugawa",
        "Uzui", "Ubuyashiki", "Hashibira", "Tanjuro", "Nezuko",
        "Zenitsu", "Inosuke", "Kanao", "Genya", "Sanemi",
        "Giyu", "Shinobu", "Kyojuro", "Tengen", "Muichiro",
        "Mitsuri", "Obanai", "Gyomei", "Kie", "Rokuta",
        "Muzan", "Kokushibo", "Akaza", "Doma", "Gyokko",

        // ========== MY HERO ACADEMIA ==========
        "Midoriya", "Bakugo", "Todoroki", "Uraraka", "Iida",
        "Asui", "Kirishima", "Kaminari", "Jiro", "Sero",
        "Tokoyami", "Shouji", "Hagakure", "Aoyama", "Ojiro",
        "Aizawa", "Yamada", "Kayama", "Yagi",
        "Toga", "Dabi", "Shigaraki", "Kurogiri", "Twice",
        "Endeavor", "Hawks", "Best", "Jeanist", "Edgeshot",
        "AllMight", "AllForOne", "Overhaul", "Stain", "Nomu",

        // ========== ATTACK ON TITAN ==========
        "Ackerman", "Yeager", "Arlert", "Leonhart", "Kirschstein",
        "Braus", "Springer", "Zoe", "Smith", "Magnolia",
        "Reiss", "Fritz", "Tybur", "Grice", "Kruger",
        "Levi", "Eren", "Mikasa", "Armin", "Annie",
        "Sasha", "Connie", "Hange", "Erwin", "Historia",
        "Ymir", "Frieda", "Grisha", "Carla", "Zeke",

        // ========== FULLMETAL ALCHEMIST ==========
        "Elric", "Mustang", "Hawkeye", "Armstrong", "Hughes",
        "Rockbell", "Bradley", "Hohenheim", "Scar", "Ling",
        "Greed", "Envy", "Wrath", "Pride", "Sloth",
        "Edward", "Alphonse", "Winry", "Roy", "Riza",
        "Alex", "Maes", "King", "Van", "Izumi",
        "Truth", "Father", "LanFan", "May", "Olivier",

        // ========== HUNTER X HUNTER ==========
        "Freecss", "Zoldyck", "Kurta", "Paladiknight", "Morow",
        "Killua", "Gon", "Kurapika", "Leorio", "Hisoka",
        "Chrollo", "Illumi", "Milluki", "Kalluto", "Alluka",
        "Silva", "Kikyo", "Zeno", "Maha", "Canary",
        "Meruem", "Netero", "AdultGon", "Komugi", "Pitou",

        // ========== ONE PIECE ==========
        "Monkey", "Roronoa", "Vinsmoke", "Nami", "Nico",
        "Franky", "Brook", "Jinbe", "Portgas", "Marshall",
        "Gol", "Silvers", "Kozuki", "Charlotte", "Donquixote",
        "Luffy", "Zoro", "Sanji", "Robin", "Ace",
        "Sabo", "Shanks", "Buggy", "Mihawk", "Crocodile",
        "Kaido", "Bigmom", "Teach", "Law", "Kid",
        "Killer", "Hawkins", "Apoo", "Drake", "Urouge",
        "Bonney", "Bege", "Jewelry", "Capone", "Basil",
        "Whitebeard", "Roger", "Rayleigh", "Garp", "Sengoku",

        // ========== DRAGON BALL ==========
        "Son", "Brief", "Vegeta", "Piccolo", "Krillin",
        "Bulma", "ChiChi", "Trunks", "Gohan", "Goten",
        "Frieza", "Cell", "Majin", "Beerus", "Whis",
        "Goku", "Android", "Raditz", "Nappa",
        "Zarbon", "Dodoria", "Champa", "Vados", "Zeno",
        "Grand", "Supreme", "Boros", "Hit", "Jiren",

        // ========== DEATH NOTE ==========
        "Yagami", "Lawliet", "Near", "Mello", "Mikami",
        "Amane", "Raye", "Penber", "Ide", "Matsuda",
        "Light", "L", "Misa", "Teru", "Nate",
        "Mihael", "Quillsh", "Ryuuk", "Rem", "Shinigami",

        // ========== SWORD ART ONLINE ==========
        "Kirigaya", "Yuuki", "Asuna", "Sinon", "Leafa",
        "Kirito", "Eugeo", "Alice", "Klein", "Agil",
        "Suguha", "Kazuto", "Asada", "Rika", "Andrew",
        "Heathcliff", "Kayaba", "Suguha", "Yui", "Silica",

        // ========== RE:ZERO ==========
        "Natsuki", "Emilia", "Ram", "Rem", "Beatrice",
        "Roswaal", "Puck", "Otto", "Garfiel", "Frederica",
        "Subaru", "Satella", "Echidna", "Minerva", "Daphne",
        "Reinhard", "Felt", "Crusch", "Anastasia", "Julius",

        // ========== TOKYO GHOUL ==========
        "Kaneki", "Kirishima", "Tsukiyama", "Nishio", "Yoshimura",
        "Amon", "Mado", "Aogiri", "Rize", "Hide",
        "Touka", "Ken", "Shuu", "Nishiki", "Koutarou",
        "Eto", "Arima", "Akira", "Hinami", "Ayato",

        // ========== CHAINSAW MAN ==========
        "Denji", "Makima", "Aki", "Power", "Pochita",
        "Himeno", "Kobeni", "Reze", "Quanxi", "Yoshida",
        "Asa", "Yoru", "Nayuta", "Fami", "Falling",
        "Chainsaw", "Angel", "Beam", "Violence", "Future",

        // ========== SPY X FAMILY ==========
        "Forger", "Anya", "Yor", "Loid", "Bond",
        "Becky", "Damian", "Franky", "Sylvia", "Handler",
        "Yuri", "Fiona", "Millie", "Sharon", "Dominic",

        // ========== ONE PUNCH MAN ==========
        "Saitama", "Genos", "Garou", "Tatsumaki", "Fubuki",
        "Bang", "Bomb", "Metal", "Atomic",
        "Child", "Emperor", "Zombieman", "Drive", "Watchdog",
        "God", "Boros", "Sonic", "Mumen", "King",

        // ========== MOB PSYCHO 100 ==========
        "Kageyama", "Reigen", "Dimple", "Teruki", "Ritsu",
        "Mob", "Shigeo", "Arataka", "Ekubo", "Hanazawa",
        "Sho", "Suzuki", "Touichirou", "Serizawa", "Hatori",

        // ========== EVANGELION ==========
        "Ikari", "Ayanami", "Soryu", "Katsuragi", "Akagi",
        "Shinji", "Rei", "Asuka", "Misato", "Ritsuko",
        "Gendo", "Yui", "Kaworu", "Kensuke",
        "Lilith", "Adam", "Toji", "Hikari", "Maya",

        // ========== CODE GEASS ==========
        "Lamperouge", "Britannia", "Kururugi", "Stadtfeld", "Milly",
        "Lelouch", "Suzaku", "Kallen", "Nunnally", "Cecile",
        "Charles", "Marianne", "Schneizel", "Cornelia", "Euphemia",

        // ========== STEINS GATE ==========
        "Okabe", "Makise", "Shiina", "Hashida", "Kiryu",
        "Rintaro", "Kurisu", "Mayuri", "Daru", "Moeka",
        "Hououin", "Suzuha", "Faris", "Luka", "Braun",

        // ========== FATE SERIES ==========
        "Emiya", "Tohsaka", "Matou", "Einzbern", "Kotomine",
        "Shirou", "Rin", "Sakura", "Illya", "Kirei",
        "Saber", "Archer", "Lancer", "Rider", "Caster",
        "Gilgamesh", "Berserker", "Assassin", "Avenger", "Ruler",

        // ========== GINTAMA ==========
        "Sakata", "Shimura", "Kagura", "Hijikata", "Okita",
        "Gintoki", "Shinpachi", "Tae", "Toshiro", "Sogo",
        "Utsuro", "Shouyou", "Katsura", "Takasugi", "Kondo",

        // ========== FAIRY TAIL ==========
        "Dragneel", "Heartfilia", "Scarlet", "Fullbuster", "Marvell",
        "Natsu", "Lucy", "Erza", "Gray", "Wendy",
        "Makarov", "Laxus", "Mirajane", "Gajeel", "Levy",
        "Zeref", "Acnologia", "Mavis", "Ivan", "Jellal",

        // ========== BLACK CLOVER ==========
        "Asta", "Yuno", "Noelle", "Yami", "Luck",
        "Nacht", "Vanessa", "Finral", "Magna", "Charmy",
        "Licht", "Julius", "William", "Fuegoleon", "Mereoleona",

        // ========== SEVEN DEADLY SINS ==========
        "Liones", "Ban", "Escanor", "Diane",
        "Meliodas", "Elizabeth", "Hawk", "Merlin", "Gowther",
        "SupremeDeity", "DemonKing", "King", "Derieri", "Monspeet",

        // ========== OVERLORD ==========
        "Ainz", "Albedo", "Shalltear", "Demiurge", "Cocytus",
        "Momonga", "Nabe", "Sebas", "Pandora", "Aura",
        "Rubedo", "Mare", "Entoma", "Evileye", "Brain",

        // ========== KONOSUBA ==========
        "Satou", "Aqua", "Megumin", "Darkness", "Wiz",
        "Kazuma", "Yunyun", "Eris", "Chris", "Vanir",

        // ========== LOG HORIZON ==========
        "Shiroe", "Akatsuki", "Naotsugu", "Nyanta", "Minori",
        "Tohya", "Isuzu", "Rundelhaus", "Tetora", "Marielle",
        "Kanami", "Roe2", "Henrietta", "Rieze", "Krusty",

        // ========== NO GAME NO LIFE ==========
        "Sora", "Shiro", "Stephanie", "Jibril", "Izuna",
        "Dola", "Chlammy", "Fiel", "Miko", "Tet",

        // ========== DANMACHI ==========
        "Bell", "Ais", "Hestia", "Lili", "Welf",
        "Ryuu", "Syr", "Eina", "Freya", "Hermes",
        "Ottar", "Finn", "Riveria", "Gareth", "Bete",

        // ========== TENSURA ==========
        "Rimuru", "Shion", "Shuna", "Benimaru", "Diablo",
        "Milim", "Veldora", "Gobta", "Ranga", "Souei",
        "Guy", "Testarossa", "Ultima", "Carrera", "Zegion",

        // ========== KOREA ==========
        "Sung", "Baek", "Hwang", "Cha", "Yoo",
        "Kang", "Lee", "Park", "Kim", "Choi",
        "Jung", "Yoon", "Jang", "Lim", "Han",
        "Oh", "Seo", "Shin", "Kwon", "Ahn",
        "Song", "Hong", "Jeon", "Ko", "Moon",
        "Son", "Yang", "Bae", "Nam", "Noh",
        "Ha", "Heo", "Sim", "Ryu", "Woo",
        "Pyo", "Ma", "Gu", "Jin", "Solo",
        "Chwe", "Hyeon", "Byeon", "Do", "Eo",
        "Gang", "Gyeon", "Hwangbo", "Jeong", "Jwa",
        "Ki", "Kyeon", "Man", "Myeong", "Namgung",
        "O", "Ok", "On", "Paek", "Pang",
        "Pyeon", "Sa", "Seok", "Seon", "Seong",
        "So", "Suk", "Tak", "Wi",
        "Won", "Yeom", "Yeon", "Yook", "Yun",

        // ========== CHINA ==========
        "Lan", "Wei", "Jin", "Nie", "Jiang",
        "Xiao", "Wen", "Liu", "Chen", "Zhao",
        "Wang", "Li", "Zhang", "Yang", "Huang",
        "Wu", "Zhou", "Xu", "Sun",
        "Zhu", "Hu", "Guo", "He", "Gao",
        "Lin", "Luo", "Zheng", "Liang", "Xie",
        "Tang", "Cao", "Feng", "Deng",
        "Peng", "Cai", "Pan", "Tian", "Mo",
        "Dong", "Du", "Fang", "Fu", "Gong",
        "Gu", "Guan", "Hao", "Hou",
        "Jia", "Jian", "Kong", "Lei", "Lu",
        "Lyu", "Meng", "Miao", "Ning", "Ou",
        "Qian", "Qin", "Qiu", "Ren", "Shao",
        "Shen", "Shi", "Su", "Tan",
        "Wan", "Xia", "Xiang", "Xiong", "Yan",
        "Yao", "Ye", "Yin", "Yu", "Yuan",
        "Zeng", "Zhan", "Zhong", "Zou", "Zuo",

        // ========== INDONESIA ==========
        "Wijaya", "Santoso", "Halim", "Kusuma", "Pratama",
        "Saputra", "Nugroho", "Setiawan", "Hidayat", "Ramadhan",
        "Firmansyah", "Gunawan", "Susanto", "Wibowo", "Hartono",
        "Utomo", "Siregar", "Nasution", "Simanjuntak", "Sitorus",
        "Maulana", "Rahman", "Hakim", "Putra", "Dewi",
        "Lestari", "Anggraini", "Purnama", "Wahyuni", "Safitri",
        "Kurniawan", "Iskandar", "Suryana", "Permana", "Setiadi",
        "Hadisaputra", "Yulianto", "Prasetyo", "Wardana", "Prabowo",
        "Suharto", "Susilo", "Bambang", "Agus", "Joko",
        "Rizky", "Andi", "Budi", "Dedi", "Eko",
        "Aditya", "Agung", "Aji", "Alam", "Anwar",
        "Arif", "Arya", "Bagus", "Bakti", "Cahyo",
        "Darma", "Dwi", "Eka", "Fajar", "Gita",
        "Hadi", "Haris", "Indra", "Jaya", "Kartika",
        "Krisna", "Mega", "Nanda", "Oktavia", "Panca",
        "Qori", "Rina", "Sari", "Taufik", "Umar",
        "Vina", "Wati", "Yanti", "Abdi", "Bimo",
        "Candra", "Dian", "Ahmad", "Ali", "Amin",

        // ========== FILIPINA ==========
        "Santos", "Reyes", "Cruz", "Bautista", "Garcia",
        "Mendoza", "Torres", "Flores", "Ramos", "Gonzales",
        "Aquino", "Castillo", "Villanueva", "DelaCruz", "Rosales",
        "Mercado", "Domingo", "Navarro", "Salazar", "Fernandez",
        "Rivera", "Aguilar", "Marquez", "Pascual", "Alvarez",
        "Buenaventura", "Magbanua", "Dimaculangan", "Macapagal", "Magsaysay",
        "Abad", "Acosta", "Alonzo", "Ang", "Antonio",
        "Bacani", "Bernardo", "Buena", "Castro", "Cordero",
        "Dalisay", "Dizon", "Enriquez", "Estrada", "Gatchalian",
        "Ignacio", "Javier", "Lacson", "Lagman", "Macaraeg",
        "Maglaya", "Manalo", "Nolasco", "Ocampo", "Panganiban",
        "Quizon", "Recto", "Salonga", "Tolentino", "Uy",
        "Valdez", "Velasco", "Zamora", "Zulueta",

        // ========== VIETNAM ==========
        "Nguyen", "Tran", "Le", "Pham", "Hoang",
        "Huynh", "Phan", "Vu", "Dang", "Bui",
        "Do", "Ho", "Ngo", "Duong", "Ly",
        "Truong", "Dinh", "Dao", "Thai", "Ton",
        "Luong", "Mai", "Lam", "Cao", "Ta",
        "An", "Bach", "Bang", "Binh", "Cam",
        "Chau", "Chi", "Cuong", "Dat", "Dien",
        "Duc", "Giang", "Hai", "Hanh", "Hieu",
        "Hoa", "Hung", "Khanh", "Khoa", "Kien",
        "Linh", "Long", "Minh", "Nam", "Ngoc",
        "Nhan", "Phuc", "Quan", "Quang", "Quoc",
        "Tam", "Thanh", "Thao", "Thien", "Thu",
        "Tien", "Toan", "Tri", "Trung", "Tu",
        "Tuan", "Van", "Viet", "Vinh",

        // ========== THAILAND ==========
        "Chai", "Srisai", "Sukhum", "Rattana", "Wongsa",
        "Thongchai", "Siriporn", "Kittisak", "Anan", "Pornthip",
        "Somsak", "Prasert", "Nattapong", "Wichai", "Suriya",
        "Kanya", "Malee", "Pimchan", "Ratchanee", "Sirinya",
        "Anong", "Boonmee", "Chaiyaporn", "Decha", "Ekachai",
        "Jintana", "Lalita", "Mali", "Niran", "Ubon",
        "Ying", "Boon", "Fa", "Kiet", "Lek",
        "Mee", "Ploy", "Som", "Tuk", "Wan",

        // ========== MALAYSIA/SINGAPURA ==========
        "Tan", "Lim", "Ng", "Ong", "Teo",
        "Goh", "Chua", "Koh", "Sim", "Yeo",
        "Wong", "Chan", "Loh", "Tay",
        "Neo", "Seah", "Toh", "Yap",
        "Abdul", "Ahmad", "Ali", "Amin", "Aziz",
        "Bakar", "Che", "Daud", "Hamid", "Hassan",
        "Ibrahim", "Ismail", "Jaafar", "Kassim", "Latif",
        "Mahmud", "Musa", "Omar", "Rahim",
        "Rahman", "Razak", "Saleh", "Salleh",
        "Yusof", "Zainal", "Zakaria", "Zulkifli", "Osman",

        // ========== JEPANG ==========
        "Tanaka", "Sato", "Suzuki", "Takahashi", "Watanabe",
        "Ito", "Yamamoto", "Nakamura", "Kobayashi", "Kato",
        "Yoshida", "Yamada", "Sasaki", "Yamaguchi", "Matsumoto",
        "Kimura", "Hayashi", "Shimizu", "Saito", "Abe",
        "Ikeda", "Hashimoto", "Ishikawa", "Ogawa", "Goto",
        "Okada", "Hasegawa", "Murakami", "Kondo", "Ishii",
        "Sakamoto", "Endo", "Aoki", "Fujii", "Nishimura",
        "Fukuda", "Ota", "Miura", "Fujiwara", "Okamoto",
        "Matsuda", "Nakagawa", "Nakano", "Harada", "Ono",
        "Taniguchi", "Takeuchi", "Ueda", "Maeda", "Morita",
        "Arai", "Chiba", "Fujita", "Hara", "Hirano",
        "Honda", "Hoshino", "Ichikawa", "Imai", "Inoue",
        "Ishida", "Iwasaki", "Kanda", "Kawaguchi", "Kawasaki",
        "Kitamura", "Kojima", "Komatsu", "Kubo", "Kuroda",
        "Maruyama", "Masuda", "Matsui", "Minami", "Miyazaki",
        "Mori", "Murata", "Nagai", "Nakajima", "Nakayama",
        "Nishida", "Noguchi", "Nomura", "Ohara", "Oshima",
        "Sakai", "Sano", "Shibata", "Shimada", "Sugiyama",
        "Takagi", "Takayama", "Tsuchiya", "Uchida", "Ueno",
        "Wada", "Yamashita", "Yamazaki", "Yano", "Yoshikawa",
        "Yoshimura",

        // ========== BARAT ==========
        "Smith", "Brown", "Jones", "Williams", "Miller",
        "Davis", "Wilson", "Moore", "Taylor", "Anderson",
        "Thomas", "Jackson", "White", "Harris", "Martin",
        "Thompson", "Garcia", "Martinez", "Robinson", "Clark",
        "Rodriguez", "Lewis", "Walker", "Hall",
        "Allen", "Young", "King", "Wright", "Scott",
        "Green", "Baker", "Adams", "Nelson", "Hill",
        "Campbell", "Mitchell", "Roberts", "Carter", "Phillips",
        "Evans", "Turner", "Parker", "Collins",
        "Edwards", "Stewart", "Morris",
        "Johnson", "Rossi", "Romano", "Ferrari", "Esposito",
        "Bianchi", "Ricci", "Marino", "Greco", "Bruno",
        "Gallo", "Conti", "DeLuca", "Costa", "Giordano",
        "Mancini", "Diaz", "Lopez", "Hernandez", "Gonzalez",
        "Perez", "Sanchez", "Ramirez", "Gomez",

        // ========== UNKNOWN/MYTHIC ==========
        "Void", "Nyx", "Primordial", "Eternal",
        "Infinity", "Absolute", "Chaos", "Genesis",
        "Ragnarok", "Oblivion", "Apocalypse", "Nirvana",
        "Elysium", "Tartarus", "Olympus", "Asgard",
        "Valhalla", "Hades", "Zeus", "Odin",
        "Kronos", "Gaia", "Uranus", "Chronos",
        "Ananke", "Phanes", "Erebus",
        "Shin", "Kami", "Yami", "Hikari",
        "Kaze", "Mizu", "Hi", "Tsuchi",
        "Uchuu", "Jikan", "Kuukan", "Inochi"
      ]
    }
  }
},

  /* ---------- ROLE (grouped) ---------- */
  role: {
    group: "Identity", type: "grouped", id: "role",
    title: "Role", subtitle: "Jurusan / Role", icon: "role",
    tiers: {
      common: {
  names: [
    // ===== SMA / SMK - Umum =====
    "IPA",
    "IPS",
    "Bahasa",
    "Agama",
    "Umum",

    // ===== SMK - Teknologi dan Rekayasa =====
    "Teknik Kendaraan Ringan Otomotif",
    "Teknik Sepeda Motor",
    "Teknik Ototronik",
    "Teknik Alat Berat",
    "Teknik Pemesinan",
    "Teknik Pengelasan",
    "Teknik Fabrikasi Logam",
    "Teknik Pengecoran Logam",
    "Teknik Mekanik Industri",
    "Teknik Perancangan dan Gambar Mesin",
    "Teknik Otomasi Industri",
    "Teknik Elektronika Industri",
    "Teknik Elektronika Daya",
    "Teknik Audio Video",
    "Teknik Mekatronika",
    "Teknik Instalasi Tenaga Listrik",
    "Teknik Pembangkit Tenaga Listrik",
    "Teknik Jaringan Tenaga Listrik",
    "Teknik Pendingin dan Tata Udara",
    "Teknik Konstruksi dan Properti",
    "Teknik Konstruksi Baja",
    "Teknik Konstruksi Kayu",
    "Teknik Konstruksi Batu dan Beton",
    "Teknik Gambar Bangunan",
    "Teknik Survey dan Pemetaan",
    "Geomatika",
    "Teknik Perkapalan",
    "Teknik Mesin Kapal",
    "Nautika Kapal Niaga",
    "Teknika Kapal Niaga",
    "Nautika Kapal Penangkap Ikan",
    "Teknika Kapal Penangkap Ikan",
    "Teknik Geologi Pertambangan",
    "Teknik Pertambangan",
    "Teknik Perminyakan",
    "Teknik Kimia Industri",
    "Teknik Industri",
    "Teknik Pengolahan Minyak dan Gas",
    "Teknik Pemeliharaan Mekanik Industri",
    "Teknik Suitsing",

    // ===== SMK - Teknologi Informasi dan Komunikasi =====
    "Teknik Jaringan Komputer dan Telekomunikasi",
    "Pengembangan Perangkat Lunak dan Gim",
    "Multimedia",
    "Teknik Broadcasting",
    "Sistem Informasi Jaringan dan Aplikasi",
    "Teknik Jaringan Akses Telekomunikasi",
    "Teknik Transmisi Telekomunikasi",
    "Teknologi Grafika",
    "Desain Komunikasi Visual",
    "Desain Produk",
    "Animasi",
    "Fotografi",
    "Periklanan",

    // ===== SMK - Bisnis dan Manajemen =====
    "Akuntansi dan Keuangan Lembaga",
    "Otomatisasi dan Tata Kelola Perkantoran",
    "Perbankan dan Keuangan Mikro",
    "Perbankan Syariah",
    "Bisnis Internasional",
    "Administrasi Transaksi",
    "Retail",
    "Keuangan",
    "Ekonomi Bisnis",
    "Pemasaran",
    "Manajemen Logistik",

    // ===== SMK - Pariwisata =====
    "Akomodasi Perhotelan",
    "Tata Boga",
    "Tata Busana",
    "Tata Kecantikan Kulit dan Rambut",
    "Tata Rias",
    "Spa dan Beauty Therapy",
    "Patiseri",
    "Usaha Perjalanan Wisata",
    "Pemanduan Wisata",
    "Event Management",
    "Rekreasi dan Event",

    // ===== SMK - Agribisnis dan Agriteknologi =====
    "Agribisnis Tanaman Pangan dan Hortikultura",
    "Agribisnis Tanaman Perkebunan",
    "Agribisnis Perikanan Air Tawar",
    "Agribisnis Perikanan Air Payau dan Laut",
    "Agribisnis Ternak Ruminansia",
    "Agribisnis Ternak Unggas",
    "Agribisnis Aneka Ternak",
    "Agribisnis Pengolahan Hasil Pertanian",
    "Agribisnis Pengolahan Hasil Perikanan",
    "Teknologi Produksi Benih",
    "Penyuluhan Pertanian",
    "Kehutanan",
    "Kesehatan Hewan",
    "Budidaya Perikanan",

    // ===== SMK - Kesehatan dan Pekerjaan Sosial =====
    "Asisten Keperawatan",
    "Caregiver",
    "Farmasi Klinis dan Komunitas",
    "Teknologi Laboratorium Medik",
    "Keperawatan Gigi",
    "Kimia Analisis",
    "Kimia Industri",
    "Pekerjaan Sosial",
    "Layanan Sosial",

    // ===== SMK - Seni dan Ekonomi Kreatif =====
    "Seni Lukis",
    "Seni Patung",
    "Seni Grafis",
    "Desain Interior",
    "Kriya Kayu",
    "Kriya Logam",
    "Kriya Tekstil",
    "Kriya Keramik",
    "Seni Karawitan",
    "Seni Tari",
    "Seni Musik",
    "Seni Teater",
    "Seni Pedalangan",
    "Film dan Animasi",

    // ===== SMA - Peminatan / Mapel Lanjut =====
    "Matematika Lanjut",
    "Fisika",
    "Kimia",
    "Biologi",
    "Ekonomi",
    "Sosiologi",
    "Geografi",
    "Sejarah",
    "Informatika",
    "Bahasa Jepang",
    "Bahasa Jerman",
    "Bahasa Korea",
    "Bahasa Arab",
    "Bahasa Mandarin",
    "Bahasa Prancis",
    "Seni Budaya",
    "PJOK",
    "PPKn",
    "Prakarya dan Kewirausahaan",

    // ===== MA (Madrasah Aliyah) =====
    "MIA (Matematika dan Ilmu Alam)",
    "IIS (Ilmu-Ilmu Sosial)",
    "Keagamaan",
    "Ilmu Kesehatan",
    "Ilmu Teknik",
    "Ilmu Ekonomi"
  ]
},
      uncommon: {
  names: [
    // ===== Guru SMA / Umum =====
    "Guru IPA",
    "Guru IPS",
    "Guru Bahasa",
    "Guru Agama",
    "Guru Umum",
    "Guru Matematika",
    "Guru Bahasa Indonesia",
    "Guru Bahasa Inggris",
    "Guru Fisika",
    "Guru Kimia",
    "Guru Biologi",
    "Guru Ekonomi",
    "Guru Sosiologi",
    "Guru Geografi",
    "Guru Sejarah",
    "Guru PPKn",
    "Guru PJOK",
    "Guru Seni Budaya",
    "Guru Informatika",
    "Guru Bahasa Jepang",
    "Guru Bahasa Jerman",
    "Guru Bahasa Korea",
    "Guru Bahasa Arab",
    "Guru Bahasa Mandarin",
    "Guru Bahasa Prancis",
    "Guru Prakarya dan Kewirausahaan",
    "Guru Bimbingan Konseling",

    // ===== Guru SMK - Teknologi dan Rekayasa =====
    "Guru Teknik Kendaraan Ringan Otomotif",
    "Guru Teknik Bisnis Sepeda Motor",
    "Guru Teknik Ototronik",
    "Guru Teknik Alat Berat",
    "Guru Teknik Pemesinan",
    "Guru Teknik Pengelasan",
    "Guru Teknik Fabrikasi Logam",
    "Guru Teknik Pengecoran Logam",
    "Guru Teknik Mekanik Industri",
    "Guru Teknik Perancangan dan Gambar Mesin",
    "Guru Teknik Otomasi Industri",
    "Guru Teknik Elektronika Industri",
    "Guru Teknik Elektronika Daya",
    "Guru Teknik Audio Video",
    "Guru Teknik Mekatronika",
    "Guru Teknik Instalasi Tenaga Listrik",
    "Guru Teknik Pembangkit Tenaga Listrik",
    "Guru Teknik Jaringan Tenaga Listrik",
    "Guru Teknik Pendingin dan Tata Udara",
    "Guru Teknik Konstruksi dan Properti",
    "Guru Teknik Konstruksi Baja",
    "Guru Teknik Konstruksi Kayu",
    "Guru Teknik Konstruksi Batu dan Beton",
    "Guru Teknik Gambar Bangunan",
    "Guru Teknik Survey dan Pemetaan",
    "Guru Geomatika",
    "Guru Teknik Perkapalan",
    "Guru Teknik Mesin Kapal",
    "Guru Nautika Kapal Niaga",
    "Guru Teknika Kapal Niaga",
    "Guru Nautika Kapal Penangkap Ikan",
    "Guru Teknika Kapal Penangkap Ikan",
    "Guru Teknik Geologi Pertambangan",
    "Guru Teknik Pertambangan",
    "Guru Teknik Perminyakan",
    "Guru Teknik Kimia Industri",
    "Guru Teknik Industri",
    "Guru Teknik Pengolahan Minyak dan Gas",
    "Guru Teknik Pemeliharaan Mekanik Industri",
    "Guru Teknik Suitsing",

    // ===== Guru SMK - Teknologi Informasi dan Komunikasi =====
    "Guru Teknik Jaringan Komputer dan Telekomunikasi",
    "Guru Pengembangan Perangkat Lunak dan Gim",
    "Guru Multimedia",
    "Guru Teknik Broadcasting",
    "Guru Sistem Informasi Jaringan dan Aplikasi",
    "Guru Teknik Jaringan Akses Telekomunikasi",
    "Guru Teknik Transmisi Telekomunikasi",
    "Guru Teknologi Grafika",
    "Guru Desain Komunikasi Visual",
    "Guru Desain Produk",
    "Guru Animasi",
    "Guru Fotografi",
    "Guru Periklanan",

    // ===== Guru SMK - Bisnis dan Manajemen =====
    "Guru Akuntansi dan Keuangan Lembaga",
    "Guru Otomatisasi dan Tata Kelola Perkantoran",
    "Guru Perbankan dan Keuangan Mikro",
    "Guru Perbankan Syariah",
    "Guru Bisnis Internasional",
    "Guru Administrasi Transaksi",
    "Guru Retail",
    "Guru Keuangan",
    "Guru Ekonomi Bisnis",
    "Guru Pemasaran",
    "Guru Manajemen Logistik",

    // ===== Guru SMK - Pariwisata =====
    "Guru Akomodasi Perhotelan",
    "Guru Tata Boga",
    "Guru Tata Busana",
    "Guru Tata Kecantikan Kulit dan Rambut",
    "Guru Tata Rias",
    "Guru Spa dan Beauty Therapy",
    "Guru Patiseri",
    "Guru Usaha Perjalanan Wisata",
    "Guru Pemanduan Wisata",
    "Guru Event Management",
    "Guru Rekreasi dan Event",

    // ===== Guru SMK - Agribisnis dan Agriteknologi =====
    "Guru Agribisnis Tanaman Pangan dan Hortikultura",
    "Guru Agribisnis Tanaman Perkebunan",
    "Guru Agribisnis Perikanan Air Tawar",
    "Guru Agribisnis Perikanan Air Payau dan Laut",
    "Guru Agribisnis Ternak Ruminansia",
    "Guru Agribisnis Ternak Unggas",
    "Guru Agribisnis Aneka Ternak",
    "Guru Agribisnis Pengolahan Hasil Pertanian",
    "Guru Agribisnis Pengolahan Hasil Perikanan",
    "Guru Teknologi Produksi Benih",
    "Guru Penyuluhan Pertanian",
    "Guru Kehutanan",
    "Guru Kesehatan Hewan",
    "Guru Budidaya Perikanan",

    // ===== Guru SMK - Kesehatan dan Pekerjaan Sosial =====
    "Guru Asisten Keperawatan",
    "Guru Caregiver",
    "Guru Farmasi Klinis dan Komunitas",
    "Guru Teknologi Laboratorium Medik",
    "Guru Keperawatan Gigi",
    "Guru Kimia Analisis",
    "Guru Kimia Industri",
    "Guru Pekerjaan Sosial",
    "Guru Layanan Sosial",

    // ===== Guru SMK - Seni dan Ekonomi Kreatif =====
    "Guru Seni Lukis",
    "Guru Seni Patung",
    "Guru Seni Grafis",
    "Guru Desain Interior",
    "Guru Kriya Kayu",
    "Guru Kriya Logam",
    "Guru Kriya Tekstil",
    "Guru Kriya Keramik",
    "Guru Seni Karawitan",
    "Guru Seni Tari",
    "Guru Seni Musik",
    "Guru Seni Teater",
    "Guru Seni Pedalangan",
    "Guru Film dan Animasi",

    // ===== Guru MA (Madrasah Aliyah) =====
    "Guru MIA (Matematika dan Ilmu Alam)",
    "Guru IIS (Ilmu-Ilmu Sosial)",
    "Guru Keagamaan",
    "Guru Ilmu Kesehatan",
    "Guru Ilmu Teknik",
    "Guru Ilmu Ekonomi"
  ]
},
epic: {
  names: [
    // ===== Keamanan =====
    "Security",

    // ===== Kebersihan & Lingkungan =====
    "Petugas Kebersihan",
    "Petugas Taman",

    // ===== Kantin & Makanan =====
    "Penjual Kantin",
    "Koki Kantin",
    "Petugas Koperasi Sekolah",

    // ===== Administrasi & Tata Usaha =====
    "Tata Usaha",
    "Kepala Tata Usaha",
    "Operator Sekolah",
    "Petugas Arsip",
    "Pustakawan",

    // ===== Keuangan =====
    "Bendahara Sekolah",

    // ===== Kesehatan =====
    "Perawat Sekolah",
    "Dokter Sekolah",
    "Konselor Sekolah",

    // ===== Teknis & Pemeliharaan =====
    "Teknisi Sekolah",
    "Petugas IT",
    "Laboran",
    "Petugas Bengkel",

    // ===== Transportasi & Logistik =====
    "Sopir Sekolah",
    "Petugas Logistik",

    // ===== Layanan Siswa =====
    "Pembina OSIS",
    "Pelatih Pramuka",
    "Pelatih Olahraga",
    "Pelatih Seni",
    "Pelatih Robotik",

    // ===== Keagamaan =====
    "Pembina Rohis",
    "Imam Sekolah",

    // ===== Pimpinan & Manajemen =====
    "Kepala Program Keahlian",
    "Kepala Bengkel",
    "Kepala Laboratorium",
    "Kepala Perpustakaan",
    "Kepala Koperasi",
    "Kepala Kantin",
    "Pengawas Sekolah",
    "Komite Sekolah",
    "Yayasan Sekolah",

    // ===== Petugas Khusus =====
    "Petugas Fotokopi",
    "Petugas ATK",
    "Petugas Perlengkapan",
    "Petugas Piket",
    "Petugas Upacara",
    "Petugas Resepsionis",
    "Petugas Surat"
  ]
},
      legend:   { names: ["Wakil Kepala Sekolah"] },
      unknown:  { names: ["Kepala Sekolah"] }
    }
  },

  /* ---------- HEIGHT (grouped) ---------- */
  height: {
    group: "Appearance", type: "grouped", id: "height",
    title: "Height", subtitle: "Tinggi Badan (cm)", icon: "height",
    tiers: {
      common:   { names: ["130 – 140", "140 – 150"] },
      uncommon: { names: ["150 – 160", "120 – 130"] },
      epic:     { names: ["160 – 170", "110 – 120"] },
      legend:   { names: ["170 – 185", "100 – 110"] },
      unknown:  { names: ["90 – 100", "185 – 220"] }
    }
  },

  /* ---------- SKIN COLOR (color, multi-value) ---------- */
  skinColor: {
    group: "Appearance", type: "color", id: "skinColor",
    title: "Skin Color", subtitle: "Warna Kulit (RGB)", icon: "skinColor",
    tiers: {
      common: {
        values: [
          { value: "255.239.219", label: "" }, // Porcelain - Pucat / Sangat Cerah
          { value: "255.224.196", label: "" }, // Ivory - Gading
          { value: "250.218.186", label: "" }, // Alabaster - Porselen
          { value: "241.194.125", label: "" }, // Fair - Cerah
          { value: "247.203.151", label: "" }, // Peach - Persik
          { value: "255.204.153", label: "" }, // Light - Terang
          { value: "235.190.144", label: "" }, // Beige - Krem
          { value: "224.172.105", label: "" }, // Medium - Sedang
          { value: "222.184.135", label: "" }, // Honey - Madu
          { value: "213.161.116", label: "" }, // Sand - Pasir
          { value: "198.134.66",  label: "" }, // Olive - Zaitun
          { value: "196.142.90",  label: "" }, // Tan - Sawo Matang
          { value: "184.129.91",  label: "" }, // Caramel - Karamel
          { value: "168.112.74",  label: "" }, // Bronze - Perunggu
          { value: "141.85.36",   label: "" }, // Brown - Coklat
          { value: "130.84.54",   label: "" }, // Chestnut - Coklat Kemerah
          { value: "101.67.33",   label: "" }, // Dark Brown - Coklat Tua
          { value: "78.53.32",    label: "" }, // Cocoa - Kakao
          { value: "61.40.23",    label: "" }, // Ebony - Gelap
          { value: "43.29.18",    label: "" }, // Deep - Sangat Gelap
          { value: "31.21.14",    label: "" }, // Espresso - Paling Gelap
          { value: "22.15.10",    label: "" }  // Obsidian - Hitam Pekat
        ]
      }
    }
  },

  /* ---------- HAIR COLOR (color, multi-value) ---------- */
  hairColor: {
    group: "Appearance", type: "color", id: "hairColor",
    title: "Hair Color", subtitle: "Warna Rambut (RGB)", icon: "hairColor",
    tiers: {
      common: {
        values: [
          { value: "0.0.0"     }, { value: "2.2.2"     }, { value: "4.3.3"     },
          { value: "5.4.4"     }, { value: "7.5.4"     }, { value: "8.6.5"     },
          { value: "9.7.6"     }, { value: "10.8.10"   }, { value: "9.9.12"    },
          { value: "8.12.10"   }, { value: "11.9.7"    }, { value: "12.10.14"  },
          { value: "11.11.8"   }, { value: "15.8.11"   }, { value: "10.11.15"  },
          { value: "15.11.16"  }, { value: "16.13.8"   }, { value: "15.16.15"  },
          { value: "13.15.19"  }, { value: "16.14.18"  }, { value: "9.13.17"   },
          { value: "16.9.13"   }, { value: "13.16.9"   }, { value: "15.9.17"   },
          { value: "10.16.16"  }, { value: "16.10.10"  }
        ]
      },
      uncommon: {
        values: [
          { value: "28.20.15"  }, { value: "30.19.17"  }, { value: "32.23.17"  },
          { value: "32.28.22"  }, { value: "34.25.28"  }, { value: "28.34.31"  },
          { value: "28.32.42"  }, { value: "36.24.26"  }, { value: "36.38.43"  },
          { value: "38.26.19"  }, { value: "38.32.38"  }, { value: "36.30.42"  },
          { value: "40.28.21"  }, { value: "40.38.28"  }, { value: "44.32.23"  },
          { value: "46.25.25"  }, { value: "28.42.44"  }, { value: "42.28.44"  },
          { value: "44.42.28"  }, { value: "32.42.28"  }, { value: "44.28.32"  },
          { value: "28.38.42"  }, { value: "42.34.28"  }, { value: "38.42.44"  }
        ]
      },
      epic: {
        values: [
          { value: "50.32.54"   }, { value: "52.24.29"   }, { value: "52.58.72"   },
          { value: "55.35.68"   }, { value: "55.60.40"   }, { value: "58.20.24"   },
          { value: "58.45.72"   }, { value: "60.40.28"   }, { value: "60.45.60"   },
          { value: "63.30.38"   }, { value: "63.54.30"   }, { value: "68.40.52"   },
          { value: "68.48.38"   }, { value: "50.66.68"   }, { value: "64.46.68"   },
          { value: "68.64.46"   }, { value: "52.64.46"   }, { value: "68.46.52"   },
          { value: "50.58.64"   }, { value: "64.54.46"   }, { value: "58.64.68"   },
          { value: "50.68.58"   }, { value: "68.46.46"   }
        ]
      },
      unknown: {
        values: [
          { value: "255.0.0"    }, { value: "255.80.180" }, { value: "0.255.200"  },
          { value: "255.215.0"  }, { value: "255.150.50" }, { value: "180.100.255"},
          { value: "100.255.100"}, { value: "255.255.255"}, { value: "0.150.255"  },
          { value: "255.0.255"  }, { value: "255.255.0"  }, { value: "0.255.255"  }
        ]
      }
    }
  }

}; /* end SHARED */


/* ================================================================
 *  REROLL DATA
 *  Male & Female reference SHARED untuk:
 *    - lastName
 *    - role
 *    - height
 *    - skinColor
 *    - hairColor
 * ================================================================ */
window.REROLL_DATA = {

  male: [
    /* ===== IDENTITY ===== */
    SHARED.lastName,   /* ← shared */
    SHARED.role,       /* ← shared */

    /* ===== APPEARANCE ===== */
    SHARED.height,      /* ← shared */
    SHARED.skinColor,   /* ← shared */
    {
      group: "Appearance", type: "item", id: "hair",
      title: "Hair", subtitle: "Model Rambut", icon: "hair",
      placeholder: "hair",
      items: [
        { rarity: "common",   id: "15563758601",      image: "https://tr.rbxcdn.com/180DAY-b68bc0b38d16708254f4dc73fe1ae021/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",   id: "89621163621787",   image: "https://tr.rbxcdn.com/180DAY-903ed2d49ba90891aad46c65af9bb3a9/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",   id: "107271393538671",  image: "https://tr.rbxcdn.com/180DAY-64ae0a0b3c3c86dbc6237bb321b0d29d/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",   id: "16570602756",      image: "https://tr.rbxcdn.com/180DAY-37dac367cbdbbc4c2d19d43415af4aba/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",   id: "105101736126764",  image: "https://tr.rbxcdn.com/180DAY-2b38795681f5b821f9fe16c04912d1e6/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",   id: "114499831108202",  image: "https://tr.rbxcdn.com/180DAY-8f173ad50498bf89984ca175db4ad8f3/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",  id: "107130020643137",  image: "https://tr.rbxcdn.com/180DAY-ecc4b8916cd6ac096faedffb1c125afd/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",   id: "135506916870785",  image: "https://tr.rbxcdn.com/180DAY-2cdaf572adc6b9296fac49099680cb45/420/420/HairAccessory/Webp/noFilter" },
        
        { rarity: "epic",     id: "13433250227",      image: "https://tr.rbxcdn.com/180DAY-4cf12a193413c791dc81d1944cc1a678/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",     id: "93604871172898",   image: "https://tr.rbxcdn.com/180DAY-715ce17432db06ff5afd2928c29adbfb/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",     id: "137845197037280",  image: "https://tr.rbxcdn.com/180DAY-5a55a7a7f454c87e922d3f6beeefa5cf/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",     id: "13935245386",      image: "https://tr.rbxcdn.com/180DAY-61345cb12320ca0e44d7ff9ffa9e404e/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",     id: "81925899554541",   image: "https://tr.rbxcdn.com/180DAY-03f67b5e86364d8e8defde592e2940fa/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",     id: "75270474148686",   image: "https://tr.rbxcdn.com/180DAY-e0989480bce7fd166f84142209ac1cfd/420/420/HairAccessory/Webp/noFilter" },
        
        { rarity: "legend",   id: "116773763268018",  image: "https://tr.rbxcdn.com/180DAY-3058f61a895766f551713f791f08a5a9/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "legend",   id: "97042702952729",   image: "https://tr.rbxcdn.com/180DAY-a8838aa3c1b07ecbb554b213151b45c2/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "legend",   id: "122489049429835",  image: "https://tr.rbxcdn.com/180DAY-602a69490f11084a8f75df2f2e836309/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "legend",   id: "89956792470838",   image: "https://tr.rbxcdn.com/180DAY-548be7ecf39d1ae31b27be14fdff9e8c/420/420/HairAccessory/Webp/noFilter" },
        
        { rarity: "unknown",  id: "76105119216006",   image: "https://tr.rbxcdn.com/180DAY-7042cb2d551d1c5ffee71d4ecbb13d39/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "unknown",  id: "120448962369730",  image: "https://tr.rbxcdn.com/180DAY-c908148f0cf3bcb487510486a2fcf11b/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "unknown",  id: "110776323179739",  image: "https://tr.rbxcdn.com/180DAY-1184fb78704dce069df60a74387fe5ea/420/420/HairAccessory/Webp/noFilter" }
      ]
    },
    SHARED.hairColor,   /* ← shared */
    {
      group: "Appearance", type: "item", id: "faceType",
      title: "Face Type", subtitle: "Tipe Wajah", icon: "faceType",
      placeholder: "faceType",
      items: [
        { rarity: "common",  id: "11583760760100",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-5B83C43DD130A097A20C1F6C57137362-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "256851429792313",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-8E00D9245E8E744C25A8C8C1BC2CA928-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "22725999359559",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-F37AC947AC601872861D3666D114D30B-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "44020313085826",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-10A0373E801D15CEE0F985388E692BC7-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "95784339890657",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-150598BA9DB28260F125B9648C296724-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "161241879657544",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-38FEC40A80C2118C575176638113F013-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "53224926960513",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-F95790BE952B578BF732CD054505A6EF-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "268965847271848",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-F327962A4DD82E743EE7FE3B17DBA206-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "185212294670299",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-185697E546568F915D619D55AE987730-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "265754584674801",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-19ED28E3C43E156E3386C79105F13E92-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "common",  id: "112514393458701",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-169723185E27C3D24DCD665713AA559E-Png/420/420/DynamicHeadCostume/Webp/noFilter" },

        { rarity: "uncommon", id: "252076912784258",   image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-2DD389D5EB783EA38129BB646A0BAB94-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "130870535373154",   image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-6644804CDF6F047B300C8F10B5551350-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "51375453653771",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-6EC939909A31160C9CBAECB8401C35A4-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "57473199482519",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-25498302B3A4AE06D3C0FED0FDBA5E71-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "42126527656696",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-D7A1B847FE7FB7E97B0B9B7722135697-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "272802185373502",   image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-EDDF454F52DBFCD9488D58CB90ECAFB5-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "109048364396406",   image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-EA349816283237C5839CD0C2F3B1ECC7-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "656605033099",      image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-9903E5BDEE2D29030CE433DF7364BC64-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "138559000258933",   image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-50DC3A61B838C200EEDB597179E3EA87-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "180754292842746",   image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-67B03A107B6EE0CA955A0E1B90E3B212-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "111801399183993",   image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-B92BFE0D196157C132D43AC65B15E780-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "166992521532318",   image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-64550B2E8695AD2D71F04353A05A27DD-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "uncommon", id: "37142964334427",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-273D1AB5FCBE4803CD83F71C687FC0CC-Png/420/420/DynamicHeadCostume/Webp/noFilter" },

        { rarity: "epic",    id: "81849591245674",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-2CB66B859FA0790EE2E715E913CF7267-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "epic",    id: "27642975705960",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-6E2E8FD9F9B8865AE321C1270348117F-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "epic",    id: "67601148648881",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-AEFE5E1497BBF81D4224E315A9EB3F29-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "epic",    id: "274925626722860",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-3B64EA3E0D890D90AE540FD70B0773D0-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "epic",    id: "118566448176438",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-08A81160927F2D84A88AC87B2CC06315-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "epic",    id: "178619723024675",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-B20B1D6FEDB0B5CA21ED733FD58C4397-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "epic",    id: "133986397440473",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-A8C5C03AE10FEAF7285014C745BEDB0B-Png/420/420/DynamicHeadCostume/Webp/noFilter" },

        { rarity: "legend",  id: "197838314204572",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-90D401A8BA03FA7789ED32498545B400-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "legend",  id: "186755253423235",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-E372C959BC0AD86530CA6C53FA185C43-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "legend",  id: "109998699381967",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-F56576B0BF2237BB2E35E13292161D85-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "legend",  id: "61333727917164",     image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-0AEF7AF207A131CBB0001B6814722B70-Png/420/420/DynamicHeadCostume/Webp/noFilter" },

        { rarity: "unknown", id: "151823904142846",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-86A2669651457BC3C0B389C31ECDE9F9-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "unknown", id: "246537082958947",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-8F892B9B2159170056FE05B5F08F0F4B-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "unknown", id: "159093635943509",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-36EB199674C373005E70C70A05500EFE-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
        { rarity: "unknown", id: "202798311707123",    image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-3B2AADF8CE77998B7E4E3C5789359AE7-Png/420/420/DynamicHeadCostume/Webp/noFilter" }
      ]
    },
{
  group: "Appearance", type: "uniform", id: "uniform",
  title: "Uniform", subtitle: "Shirt + Pants (Satu Set)", icon: "uniform",
  placeholder: { shirt: "shirt", pants: "pants" },
  items: [
    { rarity: "common", name: "basic",
      shirt: { id: "99274284058977", image: "https://tr.rbxcdn.com/180DAY-adb8131cf0a9546fc7b46eee9e591844/420/420/Shirt/Webp/noFilter" },
      pants: { id: "109646850280151", image: "https://tr.rbxcdn.com/180DAY-548d1973a051f1b357d6df96963b6f4f/420/420/Pants/Webp/noFilter" } },  

{ rarity: "common", name: "berandal",
      shirt: { id: "16297746958", image: "https://tr.rbxcdn.com/180DAY-3c6b0750e11385ed0815569cae1f3d8c/420/420/Shirt/Webp/noFilter" },
      pants: { id: "109646850280151", image: "https://tr.rbxcdn.com/180DAY-548d1973a051f1b357d6df96963b6f4f/420/420/Pants/Webp/noFilter" } },

  { rarity: "uncommon", name: "Pramuka",
      shirt: { id: "113669685941259", image: "https://tr.rbxcdn.com/180DAY-cc9f7097035810f2373ec9029a17f086/420/420/Shirt/Webp/noFilter" },
      pants: { id: "127634802656605", image: "https://tr.rbxcdn.com/180DAY-f8a3a73f6b3f0149993fba5f06bf6612/420/420/Pants/Webp/noFilter" } },
      
      { rarity: "uncommon", name: "Batik",
      shirt: { id: "8466042634", image: "https://tr.rbxcdn.com/180DAY-705cf8b7f20b19e0ef2b81e49ebd3121/420/420/Shirt/Webp/noFilter" },
      pants: { id: "6378221083", image: "https://tr.rbxcdn.com/180DAY-5f5e040785a255c5951a28c58dbee57f/420/420/Pants/Webp/noFilter" } },

      { rarity: "uncommon", name: "School set 1",
      shirt: { id: "101446907611235", image: "https://tr.rbxcdn.com/180DAY-7429d3bdbab3b7f2842cabf1a6e4222c/420/420/Shirt/Webp/noFilter" },
      pants: { id: "109646850280151", image: "https://tr.rbxcdn.com/180DAY-548d1973a051f1b357d6df96963b6f4f/420/420/Pants/Webp/noFilter" } },

 { rarity: "uncommon", name: "guru",
      shirt: { id: "136723350540913", image: "https://tr.rbxcdn.com/180DAY-fbafbb435476e6db2e85d25a13cd1ce9/420/420/Shirt/Webp/noFilter" },
      pants: { id: "6378221083", image: "https://tr.rbxcdn.com/180DAY-5f5e040785a255c5951a28c58dbee57f/420/420/Pants/Webp/noFilter" } },
      
    { rarity: "epic", name: "School set 1",
      shirt: { id: "115741503077759", image: "https://tr.rbxcdn.com/180DAY-bd726421f5b9a1564a70ececfc12e572/420/420/Shirt/Webp/noFilter" },
      pants: { id: "77963100856365", image: "https://tr.rbxcdn.com/180DAY-59ae2898a5b7d027fc0c6f3b502c4141/420/420/Pants/Webp/noFilter" } },

      { rarity: "epic", name: "School set 1",
      shirt: { id: "132494407511812", image: "https://tr.rbxcdn.com/180DAY-10efdd75dd0c9f6c22b3f932962a7ffc/420/420/Shirt/Webp/noFilter" },
      pants: { id: "9997243446585", image: "https://tr.rbxcdn.com/180DAY-44bb6862882818f8cf6ffea3563daf1f/420/420/Pants/Webp/noFilter" } },

      { rarity: "epic", name: "School set 1",
      shirt: { id: "136369440189796", image: "https://tr.rbxcdn.com/180DAY-d18f339eef06a78ab1993705f28c5ed3/420/420/Shirt/Webp/noFilter" },
      pants: { id: "74892917328276", image: "https://tr.rbxcdn.com/180DAY-5ad78efb15950a41c2dcb786180d0642/420/420/Pants/Webp/noFilter" } },

      { rarity: "epic", name: "School Set 3",
        shirt: { id: "111276888176563", image: "https://tr.rbxcdn.com/180DAY-9284b9720e67d5799010e43ea78573e7/420/420/Shirt/Webp/noFilter" },
        pants: { id: "85937521259746", image: "https://tr.rbxcdn.com/180DAY-3456daf607ad417569e3305a83486873/420/420/Pants/Webp/noFilter" } },

        { rarity: "legend", name: "Name",
          shirt: { id: "71763211284719", image: "https://tr.rbxcdn.com/180DAY-65808386e6b0b4c6ab4bd38b95fe03e1/420/420/Shirt/Webp/noFilter" },
          pants: { id: "96363340844754", image: "https://tr.rbxcdn.com/180DAY-56352b45b367a49b0c3aea6f4ec27f1d/420/420/Pants/Webp/noFilter" } },

          { rarity: "legend", name: "Name",
          shirt: { id: "137692892839768", image: "https://tr.rbxcdn.com/180DAY-e242d958047bfa55725d493792ef6d34/420/420/Shirt/Webp/noFilter" },
          pants: { id: "118147777551608", image: "https://tr.rbxcdn.com/180DAY-0517f4f36cce780cd5ad10bc4a3f4534/420/420/Pants/Webp/noFilter" } },

          { rarity: "legend", name: "Name",
          shirt: { id: "121346972488930", image: "https://tr.rbxcdn.com/180DAY-d981c84f50bd374ffa38c972424e96e1/420/420/Shirt/Webp/noFilter" },
          pants: { id: "91954074548597", image: "https://tr.rbxcdn.com/180DAY-b5af42854bbfa624aba6e4977242aebf/420/420/Pants/Webp/noFilter" } },

          { rarity: "legend", name: "Name",
          shirt: { id: "139843867730186", image: "https://tr.rbxcdn.com/180DAY-1e9c2f20a699f0b597709e8dde217f86/420/420/Shirt/Webp/noFilter" },
          pants: { id: "75898423120869", image: "https://tr.rbxcdn.com/180DAY-f237f04e78645d2f3fbee3e4a10aaedb/420/420/Pants/Webp/noFilter" } },

          { rarity: "legend", name: "Name",
            shirt: { id: "16753788629", image: "https://tr.rbxcdn.com/180DAY-0e18cb5a97892996eac36407cdc8644c/420/420/Shirt/Webp/noFilter" },
            pants: { id: "15222035720", image: "https://tr.rbxcdn.com/180DAY-fabac2aea850d32dfd73a4c597e7b97a/420/420/Pants/Webp/noFilter" } },
        
        { rarity: "unknown", name: "elite",
          shirt: { id: "135116325860392", image: "https://tr.rbxcdn.com/180DAY-f5b57a484f3d2e9ad3afbf28a9dc77ff/420/420/Shirt/Webp/noFilter" },
          pants: { id: "17122896197", image: "https://tr.rbxcdn.com/180DAY-945cb08ded6ff5806e27344efd73125f/420/420/Pants/Webp/noFilter" } },
        

  ]
},

    /* ===== ACCESSORIES ===== */
    {
      group: "Accessories", type: "item", id: "headAcc",
      title: "Head Aksesoris", subtitle: "Aksesoris Kepala", icon: "head",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "88764253442067", image: "https://tr.rbxcdn.com/180DAY-3805f8c2c1f88cf0132362bfb64faac1/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "96982479065512", image: "https://tr.rbxcdn.com/180DAY-c744219f9378fa352796eb9d3209cd51/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "105268898990071", image: "https://tr.rbxcdn.com/180DAY-2edbe8450fff5641545c819b72b66909/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "125892049886895", image: "https://tr.rbxcdn.com/180DAY-849838828dd0a9c484411aef0a84908f/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "126068949088219", image: "https://tr.rbxcdn.com/180DAY-6a2eabb6efa88b61b0a784e5c9912a74/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "126483849888055", image: "https://tr.rbxcdn.com/180DAY-1656c993fb5cc51195966d85a3fb6c4f/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "102014359762498", image: "https://tr.rbxcdn.com/180DAY-093f6001565014e4c2a08156f3fb12bc/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "108150266584506", image: "https://tr.rbxcdn.com/180DAY-f910235946c8ebdbbe1e427752f8c742/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "114145255306742", image: "https://tr.rbxcdn.com/180DAY-da403f5c0723b0d52fcf333d32628fb4/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "", image: "" },
        { rarity: "uncommon", id: "6001",        image: PH.accessory }
      ]
    },
    {
      group: "Accessories", type: "item", id: "faceAcc",
      title: "Face Aksesoris", subtitle: "Aksesoris Wajah", icon: "face",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "", image: "" },
        { rarity: "uncommon", id: "1201",        image: PH.accessory }
      ]
    },
    {
      group: "Accessories", type: "item", id: "neckAcc",
      title: "Neck Aksesoris", subtitle: "Aksesoris Leher", icon: "neck",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "92838230520106", image: "https://tr.rbxcdn.com/180DAY-e2dbfac506cb6faabd831207eff54119/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "79548705091709", image: "https://tr.rbxcdn.com/180DAY-7385ee6369847d815d7a94c0b907bdd6/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "84846910564087", image: "https://tr.rbxcdn.com/180DAY-5d8916b41c2a899c103bb8d3adbfee1b/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "122296397183651", image: "https://tr.rbxcdn.com/180DAY-863171f46a0f692772b710ca7510a81e/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "75725875326977", image: "https://tr.rbxcdn.com/180DAY-cbfed50b244026a928831887ec81d969/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "117926016222909", image: "https://tr.rbxcdn.com/180DAY-de8eed4cbc65fc29bc9f50416753801f/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "93670506597689", image: "https://tr.rbxcdn.com/180DAY-d69a70b9ab4e1eb85fdefec2818eabab/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "132440931733996", image: "https://tr.rbxcdn.com/180DAY-0401d46ea20448b7c88dc81008ae93b9/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "86716866409213", image: "https://tr.rbxcdn.com/180DAY-0d48b22e024e36c916a80e7c246576d6/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "140095357150146", image: "https://tr.rbxcdn.com/180DAY-e69f3b8d7bdf538feb7241d65ac089f8/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "124991032311324", image: "https://tr.rbxcdn.com/180DAY-47de95494c32bfe0f44f2271fc0da32d/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "102388409958727", image: "https://tr.rbxcdn.com/180DAY-018c331cba2cbdacebb85e2b08d161c0/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "96659055480921", image: "https://tr.rbxcdn.com/180DAY-cd7822b7717e47ceaaad2d18796893d7/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "17402398320", image: "https://tr.rbxcdn.com/180DAY-dc9ea670c14c5815ad638175fd2bb764/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "135751999163477", image: "https://tr.rbxcdn.com/180DAY-f0b20fa15d9da55adbd5edc9db149353/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "4378579302", image: "https://tr.rbxcdn.com/180DAY-deb6401b8c70d8451d0a4b4995871d46/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "84610099159441", image: "https://tr.rbxcdn.com/180DAY-bcd9d9786a6736026d91490b5bee87d1/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "uncommon", id: "", image: "" },
        { rarity: "uncommon", id: "", image: "" },
      ]
    },
    {
      group: "Accessories", type: "item", id: "armAcc",
      title: "Arm Aksesoris", subtitle: "Aksesoris Lengan", icon: "arm",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "", image: PH.accessory },
        { rarity: "common",   id: "", image: "" },
        { rarity: "uncommon", id: "3201",           image: PH.accessory }
      ]
    },
    {
      group: "Accessories", type: "item", id: "waistAcc",
      title: "Waist Aksesoris", subtitle: "Aksesoris Pinggang", icon: "waist",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "101664457145124", image: "https://tr.rbxcdn.com/180DAY-b86be50c32e4b15d19305f4ca0511826/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "18464035695", image: "https://tr.rbxcdn.com/180DAY-45b9d9472cc67f969a4c9922c0421904/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "16452733014", image: "https://tr.rbxcdn.com/180DAY-cb506973f5f28dbb9112db29f67c0854/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "138899179312354", image: "https://tr.rbxcdn.com/180DAY-60c6f59d2a5a9f87ae71efb4eccc9825/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "78770064943996", image: "https://tr.rbxcdn.com/180DAY-d7032e91c33721c5878c1b815be734bb/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "105321881743316", image: "https://tr.rbxcdn.com/180DAY-48fc4c9dab9eea19f6159a5b904f7af1/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "103614116788410", image: "https://tr.rbxcdn.com/180DAY-5eb92acfc781068cae8af3e656975486/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "102430935261340", image: "https://tr.rbxcdn.com/180DAY-6043d504c23d0ff53545fb8da0998e86/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "17507984431", image: "https://tr.rbxcdn.com/180DAY-c53f95d6d7598e73f87af8b64bbcee04/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "common",   id: "138038800615707", image: "https://tr.rbxcdn.com/180DAY-dbb6d747ecf24def132130e0c9ac486c/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "uncommon", id: "136579430206020", image: "https://tr.rbxcdn.com/180DAY-98b46ffefa4e414682478e0de78fdbca/420/420/WaistAccessory/Webp/noFilter" }
      ]
    },
    {
      group: "Accessories", type: "item", id: "backAcc",
      title: "Back Aksesoris", subtitle: "Aksesoris Punggung", icon: "back",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "106776347578498", image: "https://tr.rbxcdn.com/180DAY-a44cd072529eef14cf92f01ab4fbb2dc/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "common",   id: "89324218109159", image: "https://tr.rbxcdn.com/180DAY-87da5a168bd4abc1e39e768e5b9d180b/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "common",   id: "", image: "" },
        { rarity: "uncommon", id: "4201",            image: PH.accessory }
      ]
    }
  ],

  female: [
    /* ===== IDENTITY ===== */
    SHARED.lastName,   /* ← shared */
    SHARED.role,       /* ← shared */

    /* ===== APPEARANCE ===== */
    SHARED.height,      /* ← shared */
    SHARED.skinColor,   /* ← shared */
    {
      group: "Appearance", type: "item", id: "hair",
      title: "Hair", subtitle: "Model Rambut", icon: "hair",
      placeholder: "hair",
      items: [
        { rarity: "common",  id: "87784309291727",   image: "https://tr.rbxcdn.com/180DAY-ef14ebca6cb6a00506e4b064105f8b6d/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",  id: "135382873245833",  image: "https://tr.rbxcdn.com/180DAY-4acf97654ee952482ef2b6d20ee60722/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",  id: "97649363988041",   image: "https://tr.rbxcdn.com/180DAY-9a51e905bb71638e190f83b1529e4be4/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",  id: "104776877071943",  image: "https://tr.rbxcdn.com/180DAY-2f2c3ab2fd5df29ee1eb89f95381f0b4/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",  id: "112554809329810",  image: "https://tr.rbxcdn.com/180DAY-37ddfca48d297c688271cceefae7b5a6/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",  id: "95425888449823",   image: "https://tr.rbxcdn.com/180DAY-64bb109f6716f7b44ef0dca606075cc8/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "common",  id: "98501800045993",   image: "https://tr.rbxcdn.com/180DAY-8f081c56e08ea89087a4cb1710dd98a9/420/420/HairAccessory/Webp/noFilter" },

        { rarity: "epic",    id: "114611379142505",  image: "https://tr.rbxcdn.com/180DAY-969481a0a992364fba185f9247dd48e3/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "140614902520941",  image: "https://tr.rbxcdn.com/180DAY-2a926d1c48a1fe514d531fd576fd8cca/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "84326145159482",   image: "https://tr.rbxcdn.com/180DAY-167316fd6c0ef910193080420120b87b/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "120761274498723",  image: "https://tr.rbxcdn.com/180DAY-b83773c4cfa7f82723558a6d58286206/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "94225724558831",   image: "https://tr.rbxcdn.com/180DAY-c2746ec2bf858e53dcc7825fce3ce1b4/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "17332551736",      image: "https://tr.rbxcdn.com/180DAY-83ae00c5765a9eaca7a46e020e7a6367/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "134195868989788",  image: "https://tr.rbxcdn.com/180DAY-a6f8ba378e6e55c3322a4000606d8066/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "16896841232",  image: "https://tr.rbxcdn.com/180DAY-82fac3437bff8c4bbb6afc3b4774234c/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "16067693675",  image: "https://tr.rbxcdn.com/180DAY-512fb3dcd585c0872acc0bd571e9d60f/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "14425359407",  image: "https://tr.rbxcdn.com/180DAY-5ebb71923acd051bdcd32df8d40fb5ef/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "epic",    id: "",  image: "" },
        { rarity: "epic",    id: "",  image: "" },

        { rarity: "legend",  id: "94135626453568",   image: "https://tr.rbxcdn.com/180DAY-89b679ca0ce32e621f58e3af9ce01f61/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "legend",  id: "135994124276740",  image: "https://tr.rbxcdn.com/180DAY-4559011b24fe4c06b44d17a2551d5c57/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "legend",  id: "17106647465",      image: "https://tr.rbxcdn.com/180DAY-eace72d77c0f859c05f0eab4442321b0/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "legend",  id: "88118574638792",   image: "https://tr.rbxcdn.com/180DAY-86ea15bc085a704b404898a8c6858d30/420/420/HairAccessory/Webp/noFilter" },

        { rarity: "unknown", id: "131080731142073",  image: "https://tr.rbxcdn.com/180DAY-c7813d0fd201ea2efb14fd41747442af/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "unknown", id: "96548342486704",   image: "https://tr.rbxcdn.com/180DAY-70807d7dda248ec3ad9a90fc80d50e52/420/420/HairAccessory/Webp/noFilter" },
        { rarity: "unknown", id: "82697008499457",   image: "https://tr.rbxcdn.com/180DAY-dc78ef7c55597549d5b928e25e295416/420/420/HairAccessory/Webp/noFilter" }
      ]
    },
    SHARED.hairColor,   /* ← shared */
{
  group: "Appearance", type: "item", id: "faceType",
  title: "Face Type", subtitle: "Tipe Wajah", icon: "faceType",
  placeholder: "faceType",
  items: [
    { rarity: "common",  id: "86532995845690", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-4B3A90F6AB6E5371282EE315B62E7E3C-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "common",  id: "226790819176871", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-24829FAC4C39ABDB128F15708A4E033C-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "common",  id: "85161982226131", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-FA0CEB3569093BB3DDCB408C12BAFDAD-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "common",  id: "279045770606861", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-B465FD5A2FA194F191EA0DFEB0468FBB-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "common",  id: "171581542283235", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-3A486FAA3B49F96A975A7BAC095B1D4F-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "common",  id: "172058644680419", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-53F0BFC0CAF170DA1AA3E49255175330-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "common",  id: "274167979189411", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-00253E73C574956D454ADBC9B075414F-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "common",  id: "", image: "" },
    { rarity: "common",  id: "", image: "" },
    { rarity: "common",  id: "", image: "" },
    { rarity: "common",  id: "", image: "" },

    { rarity: "uncommon", id: "274258700115209", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-FD2E71BD4C720A1D29098B92B701DBC2-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "uncommon", id: "85940136898605", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-CCFBEE443D65BF87B2586C26445D50CA-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "uncommon", id: "214719930411296", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-F3CA75B652469AC7AAE8C39227619A1F-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "uncommon", id: "174701902170677", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-CE69CF5458FF19315A571869CB550553-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "uncommon", id: "230320633522765", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-53FF79EA6F415EEF8E4958451E41028D-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "uncommon", id: "63058181870171", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-89C28F1506D8F75096F40CC79AE451C3-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "uncommon", id: "222505990788980", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-BAC9C18B167490DECB24CD7C94F3164C-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "uncommon", id: "224096283009972", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-2729F18BD0BCB9C38F86CABE75FF0696-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "uncommon", id: "", image: "" },
    { rarity: "uncommon", id: "", image: "" },
    { rarity: "uncommon", id: "", image: "" },
    { rarity: "uncommon", id: "", image: "" },
    { rarity: "uncommon", id: "", image: "" },

    { rarity: "epic",    id: "150214440902632", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-5680420CDB6A2C3E327C3A13DAA9CCEF-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "epic",    id: "240193424120028", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-F9243C5D6B3FA7289F2F60C54F5E34A6-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "epic",    id: "50385477524510", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-9E6416F1A64A19EB33D46A22AC170ABB-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "epic",    id: "", image: "" },
    { rarity: "epic",    id: "", image: "" },
    { rarity: "epic",    id: "", image: "" },
    { rarity: "epic",    id: "277121821014270", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-25D938941047BB60C8F7D1CDA9A61317-Png/420/420/DynamicHeadCostume/Webp/noFilter" },

    { rarity: "legend",  id: "200536876399556", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-5862331F6156407AD7698EB4B09EDD29-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "legend",  id: "76015075256293", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-90B1719505E59970F7E9E411B85DC1B7-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "legend",  id: "", image: "" },
    { rarity: "legend",  id: "", image: "" },
    { rarity: "legend",  id: "", image: "" },
    { rarity: "legend",  id: "228336922729969", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-D05CC93AB0733FF21E026D1613AA7043-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "legend",  id: "195562370295373", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-328367335481E7949055714826F7C2D2-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "legend",  id: "22479354575838", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-14F5072F183A4288D22CF75D71E0E780-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "legend",  id: "216653012764519", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-FAF19677F090D15ED811EB60AF55F2FB-Png/420/420/DynamicHeadCostume/Webp/noFilter" },

    { rarity: "unknown", id: "132921897850212", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-86EE4778012DF6CFAB4CDADD0649B118-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "unknown", id: "106776207100223", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-411C1EC64E90157453A0BEB2B48030B4-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "unknown", id: "126479946916984", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-CB941ADFD5D50B7FE0CA5583EC8ACC7B-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "unknown", id: "107093364284669", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-2AEF0C61E3478891840948BEB7548B04-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "unknown", id: "61369752896204", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-FC8FD165C45F867EF6CFAC69745A6AE4-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "unknown", id: "150634459195278", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-61F94F6539B3B6309CDA284BA6419853-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "unknown", id: "84690563071489", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-89C3307C8178B1A900DF48791C829BB0-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "unknown", id: "58083395011739", image: "https://tr.rbxcdn.com/30DAY-DynamicHeadCostume-BA57E705603CA65E8FE688BA9F2B1851-Png/420/420/DynamicHeadCostume/Webp/noFilter" },
    { rarity: "unknown", id: "", image: "" },
  ]
},
{
  group: "Appearance", type: "uniform", id: "uniform",
  title: "Uniform", subtitle: "Shirt + Pants (Satu Set)", icon: "uniform",
  placeholder: { shirt: "shirt", pants: "pants" },
  items: [
    { rarity: "common", name: "Nama",
    shirt: { id: "", image: "" },
    pants: { id: "", image: "" } },

    { rarity: "uncommon", name: "Default",
      shirt: { id: "107705089764870", image: "https://tr.rbxcdn.com/180DAY-046f9944e69699d6e18dd786cb3676c7/420/420/Shirt/Webp/noFilter" },
      pants: { id: "119150852356677", image: "https://tr.rbxcdn.com/180DAY-0e0e789ea42c60b4e6a7c08df9d444a3/420/420/Pants/Webp/noFilter" } },

      { rarity: "uncommon", name: "Nama",
      shirt: { id: "17223659532", image: "https://tr.rbxcdn.com/180DAY-6baf6b9cc3e349d520c81edae15c818c/420/420/Shirt/Webp/noFilter" },
      pants: { id: "7783996124", image: "https://tr.rbxcdn.com/180DAY-775c07ba9c07b5289a1ddc245aa22a90/420/420/Pants/Webp/noFilter" } },
      
      { rarity: "uncommon", name: "Pramuka",
      shirt: { id: "113669685941259", image: "https://tr.rbxcdn.com/180DAY-cc9f7097035810f2373ec9029a17f086/420/420/Shirt/Webp/noFilter" },
      pants: { id: "127634802656605", image: "https://tr.rbxcdn.com/180DAY-f8a3a73f6b3f0149993fba5f06bf6612/420/420/Pants/Webp/noFilter" } },

 { rarity: "uncommon", name: "guru",
      shirt: { id: "136723350540913", image: "https://tr.rbxcdn.com/180DAY-fbafbb435476e6db2e85d25a13cd1ce9/420/420/Shirt/Webp/noFilter" },
      pants: { id: "6378221083", image: "https://tr.rbxcdn.com/180DAY-5f5e040785a255c5951a28c58dbee57f/420/420/Pants/Webp/noFilter" } },


    { rarity: "epic", name: "School set 1",
      shirt: { id: "77851881450972", image: "https://tr.rbxcdn.com/180DAY-d2c9099564f63e2d7c72f21d00acc8c1/420/420/Shirt/Webp/noFilter" },
      pants: { id: "96117830429367", image: "https://tr.rbxcdn.com/180DAY-722143b0a873f28501b5915a0171d669/420/420/Pants/Webp/noFilter" } },

      { rarity: "epic", name: "School set 1",
      shirt: { id: "132494407511812", image: "https://tr.rbxcdn.com/180DAY-10efdd75dd0c9f6c22b3f932962a7ffc/420/420/Shirt/Webp/noFilter" },
      pants: { id: "99972434465851", image: "https://tr.rbxcdn.com/180DAY-75afa43955c807a575df69f992bed30a/420/420/Pants/Webp/noFilter" } },

      { rarity: "epic", name: "School set 1",
      shirt: { id: "115056634584357", image: "https://tr.rbxcdn.com/180DAY-ba49035b54957cd341a02ea454e23a3e/420/420/Shirt/Webp/noFilter" },
      pants: { id: "95011091467628", image: "https://tr.rbxcdn.com/180DAY-224a6040be0d8a178ea408613743bd40/420/420/Pants/Webp/noFilter" } },

{ rarity: "epic", name: "School set 1",
      shirt: { id: "16239690299", image: "https://tr.rbxcdn.com/180DAY-b7646f95700c5b051e31adde99ed47a6/420/420/Shirt/Webp/noFilter" },
      pants: { id: "16215002024", image: "https://tr.rbxcdn.com/180DAY-22b1bebffd6884a90fb58960dd2f0dd1/420/420/Pants/Webp/noFilter" } },

    { rarity: "epic", name: "School set 2",
      shirt: { id: "137082907575439", image: "https://tr.rbxcdn.com/180DAY-a13ce13bf3e94b4cfcf5df5859e645d2/420/420/Shirt/Webp/noFilter" },
      pants: { id: "95011091467628", image: "https://tr.rbxcdn.com/180DAY-224a6040be0d8a178ea408613743bd40/420/420/Pants/Webp/noFilter" } },

      { rarity: "epic", name: "Nama",
      shirt: { id: "102007492582992", image: "https://tr.rbxcdn.com/180DAY-01094f4eda34af2e531f9bba9774bc6b/420/420/Shirt/Webp/noFilter" },
      pants: { id: "133599110473579", image: "https://tr.rbxcdn.com/180DAY-679758bf55518f50e3f16d409384bca1/420/420/Pants/Webp/noFilter" } },
      
      { rarity: "epic", name: "Nama",
        shirt: { id: "124306264241954", image: "https://tr.rbxcdn.com/180DAY-85a7cb280005225e4cfd64dc2d87d372/420/420/Shirt/Webp/noFilter" },
        pants: { id: "12493237188", image: "https://tr.rbxcdn.com/180DAY-71ef97305e82af2afa5f2c619603f639/420/420/Pants/Webp/noFilter" } },

    { rarity: "legend", name: "School set 3",
      shirt: { id: "71763211284719", image: "https://tr.rbxcdn.com/180DAY-65808386e6b0b4c6ab4bd38b95fe03e1/420/420/Shirt/Webp/noFilter" },
      pants: { id: "95011091467628", image: "https://tr.rbxcdn.com/180DAY-224a6040be0d8a178ea408613743bd40/420/420/Pants/Webp/noFilter" } },

      { rarity: "legend", name: "Nama",
      shirt: { id: "16753788629", image: "https://tr.rbxcdn.com/180DAY-0e18cb5a97892996eac36407cdc8644c/420/420/Shirt/Webp/noFilter" },
      pants: { id: "8607545907", image: "https://tr.rbxcdn.com/180DAY-07d82ab3d1d750fe89dda682226c06c6/420/420/Pants/Webp/noFilter" } },
      
      { rarity: "legend", name: "Nama",
      shirt: { id: "12663822471", image: "https://tr.rbxcdn.com/180DAY-52d4c495b35998c809d27f8edafffdd4/420/420/Shirt/Webp/noFilter" },
      pants: { id: "125695565295118", image: "https://tr.rbxcdn.com/180DAY-64ba2344ab9c7a4674fab3832dc2024a/420/420/Pants/Webp/noFilter" } },

      { rarity: "unknown", name: "elite",
          shirt: { id: "135116325860392", image: "https://tr.rbxcdn.com/180DAY-f5b57a484f3d2e9ad3afbf28a9dc77ff/420/420/Shirt/Webp/noFilter" },
          pants: { id: "17122896197", image: "https://tr.rbxcdn.com/180DAY-945cb08ded6ff5806e27344efd73125f/420/420/Pants/Webp/noFilter" } },
        
      



  ]
},

    /* ===== ACCESSORIES ===== */
    {
      group: "Accessories", type: "item", id: "headAcc",
      title: "Head Aksesoris", subtitle: "Aksesoris Kepala", icon: "head",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "7852865776", image: "https://tr.rbxcdn.com/180DAY-4638165d9a4955fa076e4cfb21adb283/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "", image: "" },
        { rarity: "uncommon",   id: "17182247316", image: "https://tr.rbxcdn.com/180DAY-4f708ad7d5db0c374e2532bf7e96c16f/420/420/Hat/Webp/noFilter" },
        { rarity: "uncommon",   id: "96859530947838", image: "https://tr.rbxcdn.com/180DAY-51ee5ca112bcf66214152888ee141c99/420/420/Hat/Webp/noFilter" },
        { rarity: "epic",   id: "72635249575748", image: "https://tr.rbxcdn.com/180DAY-8024d64ca7677214328da5d5217defa8/420/420/Hat/Webp/noFilter" },
        { rarity: "epic",   id: "11668603778", image: "https://tr.rbxcdn.com/180DAY-0a68bab1bd61b4d1726b28a36395f530/420/420/Hat/Webp/noFilter" },
        { rarity: "common",   id: "83019188738912", image: "https://tr.rbxcdn.com/180DAY-1fdefc4bc0ef9ea929bb63d8441c0bdc/420/420/Hat/Webp/noFilter" },
        { rarity: "Unknown",   id: "78341423295233", image: "https://tr.rbxcdn.com/180DAY-a793079fb2f2493032a60e0b20e73b20/420/420/Hat/Webp/noFilter" },
        { rarity: "legend", id: "102085951637372", image: "https://tr.rbxcdn.com/180DAY-7b99ba3a104fa51852c81ded54616815/420/420/Hat/Webp/noFilter" },
      ]
    },
    {
      group: "Accessories", type: "item", id: "faceAcc",
      title: "Face Aksesoris", subtitle: "Aksesoris Wajah", icon: "face",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "95273284167511", image: "https://tr.rbxcdn.com/180DAY-58d6efff5729c3dba3a5157519a64b76/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "86227503191734", image: "https://tr.rbxcdn.com/180DAY-3cc71980d8ee09633cb029a641c020b1/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "73639179290451", image: "https://tr.rbxcdn.com/180DAY-9cc11b75f4df6b6551cbfebecf6e602d/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "109208826117988", image: "https://tr.rbxcdn.com/180DAY-9b6714368952b04fb9b2a4d7eaea22c8/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "81099194455609", image: "https://tr.rbxcdn.com/180DAY-a52c25f62e7a9489d7a35af93b3a585f/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "12583811653", image: "https://tr.rbxcdn.com/180DAY-e17a9903f5acd721ef902d157e0c4c1e/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "129832636455575", image: "https://tr.rbxcdn.com/180DAY-0a2618bb6fcf2aefc51fcfc5f1691c51/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "99699552865750", image: "https://tr.rbxcdn.com/180DAY-f10775a1b63d8edf0accc6e9e757daf3/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "16571726742", image: "https://tr.rbxcdn.com/180DAY-098c303578a419a667ed7b8ba27ca09d/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "14761459301", image: "https://tr.rbxcdn.com/180DAY-7f2cf6575a3285ce8de61d5145cf304a/420/420/FaceAccessory/Webp/noFilter" },
        { rarity: "common",   id: "", image: "" },
        { rarity: "uncommon", id: "15632819149", image: "https://tr.rbxcdn.com/180DAY-7fed62d4e0e0eef1b824cd82a2b32e9c/420/420/FaceAccessory/Webp/noFilter" }
      ]
    },
    {
      group: "Accessories", type: "item", id: "neckAcc",
      title: "Neck Aksesoris", subtitle: "Aksesoris Leher", icon: "neck",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "104702995172819", image: "https://tr.rbxcdn.com/180DAY-50d975877a42ac0754a873ef59c87c7e/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "131878261935376", image: "https://tr.rbxcdn.com/180DAY-3aaac361386217560cc5083a84c8e70c/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "134184274746272", image: "https://tr.rbxcdn.com/180DAY-9a7b98979279ccd16c9d9e2c3f1717b8/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "132503938155179", image: "https://tr.rbxcdn.com/180DAY-0be74059dac56cd8409b86d8e165add1/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "109094013153650", image: "https://tr.rbxcdn.com/180DAY-b7882d4fee627a1db71f3275d1bc2c0c/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "83600688093831", image: "https://tr.rbxcdn.com/180DAY-6d69fdac7ee08ee5baa9c6e9ae87b624/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "72372465184645", image: "https://tr.rbxcdn.com/180DAY-51fbba5a9301ed38feab8b1a804d72a1/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "135751999163477", image: "https://tr.rbxcdn.com/180DAY-f0b20fa15d9da55adbd5edc9db149353/420/420/NeckAccessory/Webp/noFilter" },
        { rarity: "common",   id: "", image: "" },
        { rarity: "uncommon", id: "", image: "" }
      ]
    },
    {
      group: "Accessories", type: "item", id: "armAcc",
      title: "Arm Aksesoris", subtitle: "Aksesoris Lengan", icon: "arm",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "79870665394807", image: PH.accessory },
        { rarity: "uncommon", id: "3202",           image: PH.accessory }
      ]
    },
    {
      group: "Accessories", type: "item", id: "waistAcc",
      title: "Waist Aksesoris", subtitle: "Aksesoris Pinggang", icon: "waist",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "17751644492", image: "https://tr.rbxcdn.com/180DAY-99ae47ce3309b8627b35176ef49dd65a/420/420/WaistAccessory/Webp/noFilter" },
        { rarity: "uncommon", id: "5202", image: "" }
      ]
    },
    {
      group: "Accessories", type: "item", id: "backAcc",
      title: "Back Aksesoris", subtitle: "Aksesoris Punggung", icon: "back",
      placeholder: "accessory",
      items: [
        { rarity: "common",   id: "99738036193450", image: "https://tr.rbxcdn.com/180DAY-5b74a79438debe9ecce016448352d131/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "common",   id: "11148975227", image: "https://tr.rbxcdn.com/180DAY-31c26b68419583c5369d94744ee73ac5/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "common",   id: "18264399521", image: "https://tr.rbxcdn.com/180DAY-ece53b4c8090bab89d0d6f6436c64052/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "common",   id: "127006644141057", image: "https://tr.rbxcdn.com/180DAY-8ee7a4703186ac392566dadcd167f928/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "common",   id: "78999591743220", image: "https://tr.rbxcdn.com/180DAY-7f8bd8a99ad4c35288e6b318b313e3e8/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "common",   id: "89424066195150", image: "https://tr.rbxcdn.com/180DAY-ed1e43315a381fd31af08b026b9f450b/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "common",   id: "", image: "" },
        { rarity: "common",   id: "", image: "" },
        { rarity: "common",   id: "", image: "" },
        { rarity: "epic",   id: "17070204546", image: "https://tr.rbxcdn.com/180DAY-b7e5cdaea7471b0fa20bca14980ef651/420/420/BackAccessory/Webp/noFilter" },
        { rarity: "uncommon", id: "18236755687",            image: "https://tr.rbxcdn.com/180DAY-a99eafac9210448ee4b70ede9114fbd9/420/420/BackAccessory/Webp/noFilter" }
      ]
    }
  ]
};