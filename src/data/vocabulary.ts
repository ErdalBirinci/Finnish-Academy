import type { VocabTopic, VocabWord } from '../types'

export const vocabTopics: VocabTopic[] = [
  {
    "id": "greetings",
    "title": "Selamlaşma ve tanışma",
    "description": "İlk karşılaşmada kullanılan selamlar, tanışma ve nezaket kalıpları."
  },
  {
    "id": "family",
    "title": "Aile ve ilişkiler",
    "description": "Aile üyeleri, medeni durum ve yakın ilişkiler."
  },
  {
    "id": "numbers",
    "title": "Sayılar ve zaman",
    "description": "Sayılar, saat, süre ve zamanla ilgili temel sözcükler."
  },
  {
    "id": "calendar",
    "title": "Günler, aylar, mevsimler",
    "description": "Haftanın günleri, aylar, mevsimler ve takvim sözcükleri."
  },
  {
    "id": "food",
    "title": "Yiyecek ve içecekler",
    "description": "Günlük yiyecekler, içecekler, öğünler ve mutfak sözcükleri."
  },
  {
    "id": "shopping",
    "title": "Alışveriş",
    "description": "Mağaza, fiyat, ödeme ve alışverişte kullanılan ifadeler."
  },
  {
    "id": "restaurant",
    "title": "Restoran ve kafeler",
    "description": "Sipariş verme, menü, hesap ve kafe kültürü."
  },
  {
    "id": "housing",
    "title": "Konut ve daireler",
    "description": "Kiralık daire, konut türleri ve oturma düzeni."
  },
  {
    "id": "furniture",
    "title": "Mobilya ve ev eşyaları",
    "description": "Evdeki eşyalar, mobilyalar ve günlük kullanım nesneleri."
  },
  {
    "id": "transport",
    "title": "Ulaşım",
    "description": "Araçlar, yol tarifi ve trafikle ilgili temel sözcükler."
  },
  {
    "id": "public-transport",
    "title": "Toplu taşıma",
    "description": "Otobüs, tramvay, tren, bilet ve durak sözcükleri."
  },
  {
    "id": "health",
    "title": "Sağlık ve hastane",
    "description": "Sağlık durumu, doktor randevusu ve hastane sözcükleri."
  },
  {
    "id": "pharmacy",
    "title": "Eczane",
    "description": "İlaç, reçete ve eczane içi iletişim."
  },
  {
    "id": "work",
    "title": "İş ve meslekler",
    "description": "Meslekler, iş arama ve çalışma hayatı."
  },
  {
    "id": "workplace",
    "title": "İş yeri iletişimi",
    "description": "Toplantı, görev, izin ve iş arkadaşlarıyla iletişim."
  },
  {
    "id": "education",
    "title": "Eğitim",
    "description": "Okul, ders, sınav ve öğrenme sözcükleri."
  },
  {
    "id": "banking",
    "title": "Banka ve finans",
    "description": "Hesap, kart, ödeme, kredi ve fatura işlemleri."
  },
  {
    "id": "government",
    "title": "Devlet hizmetleri",
    "description": "Resmî kurumlar, başvuru ve belge işlemleri."
  },
  {
    "id": "immigration",
    "title": "Göç ve oturma izni",
    "description": "Oturma izni, vatandaşlık ve göç idaresi sözcükleri."
  },
  {
    "id": "society",
    "title": "Fin toplumu",
    "description": "Toplum, eşitlik, güven ve birlikte yaşam."
  },
  {
    "id": "nature",
    "title": "Hava ve doğa",
    "description": "Hava durumu, mevsimler, orman, göl ve doğa olayları."
  },
  {
    "id": "hobbies",
    "title": "Hobiler ve spor",
    "description": "Boş zaman etkinlikleri, spor dalları ve kulüpler."
  },
  {
    "id": "technology",
    "title": "Teknoloji ve dijital hizmetler",
    "description": "Telefon, internet, uygulama ve dijital kimlik."
  },
  {
    "id": "emergencies",
    "title": "Acil durumlar",
    "description": "Acil çağrı, yangın, hırsızlık ve yardım isteme."
  },
  {
    "id": "travel",
    "title": "Seyahat",
    "description": "Seyahat planı, otel, bilet ve sınır geçişi."
  },
  {
    "id": "culture",
    "title": "Fin kültürü",
    "description": "Fin kültürü, gelenekler, sauna ve kutlamalar."
  },
  {
    "id": "politics",
    "title": "Siyaset ve kamu kurumları",
    "description": "Parlamento, seçim, belediye ve demokratik haklar."
  },
  {
    "id": "professional",
    "title": "Mesleki iletişim",
    "description": "İş görüşmesi, müzakere ve resmî yazışma dili."
  },
  {
    "id": "academic",
    "title": "İleri akademik kelime",
    "description": "Akademik metinlerde sık geçen soyut ve teknik sözcükler."
  },
  {
    "id": "idioms",
    "title": "Deyimler ve günlük ifadeler",
    "description": "Günlük konuşmada sık kullanılan deyimler ve kalıplar."
  }
]

export const vocabWords: VocabWord[] = [
  {
    "id": "v-greetings-1",
    "fi": "hei",
    "tr": "merhaba",
    "pronunciation": "hej",
    "type": "ifade",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Hei! Minun nimeni on Anna.",
    "exampleTr": "Merhaba! Benim adım Anna.",
    "related": [
      "moi",
      "terve"
    ],
    "expressions": [
      "Hei kaikki! — Herkese merhaba!"
    ]
  },
  {
    "id": "v-greetings-2",
    "fi": "moi",
    "tr": "selam",
    "pronunciation": "moy",
    "type": "ifade",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Moi, mitä kuuluu?",
    "exampleTr": "Selam, nasılsın?",
    "related": [
      "hei",
      "kuulumiset"
    ],
    "expressions": [
      "Moi moi! — Selam selam!"
    ]
  },
  {
    "id": "v-greetings-3",
    "fi": "hyvää päivää",
    "tr": "iyi günler",
    "pronunciation": "hü-vää päi-vää",
    "type": "ifade",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Hyvää päivää, olen Erdal.",
    "exampleTr": "İyi günler, ben Erdal.",
    "related": [
      "hyvää huomenta",
      "hyvää iltaa"
    ],
    "expressions": [
      "Hyvää päivää kaikille! — Herkese iyi günler!"
    ]
  },
  {
    "id": "v-greetings-4",
    "fi": "näkemiin",
    "tr": "hoşça kal",
    "pronunciation": "nä-ke-miyn",
    "type": "ifade",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Näkemiin ja hyvää viikonloppua!",
    "exampleTr": "Hoşça kal ve iyi hafta sonu!",
    "related": [
      "nähdään",
      "moi moi"
    ],
    "expressions": [
      "Näkemiin huomiseen! — Yarın görüşmek üzere!"
    ]
  },
  {
    "id": "v-greetings-5",
    "fi": "kiitos",
    "tr": "teşekkürler",
    "pronunciation": "kii-tos",
    "type": "ifade",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Kiitos avusta!",
    "exampleTr": "Yardımın için teşekkürler!",
    "related": [
      "ole hyvä",
      "kiitollinen"
    ],
    "expressions": [
      "Kiitos paljon! — Çok teşekkürler!"
    ]
  },
  {
    "id": "v-greetings-6",
    "fi": "ole hyvä",
    "tr": "buyur / rica ederim",
    "pronunciation": "o-le hü-vä",
    "type": "ifade",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Ole hyvä, tässä sinun kahvisi.",
    "exampleTr": "Buyur, bu senin kahven.",
    "related": [
      "kiitos",
      "tässä"
    ],
    "expressions": [
      "Ole hyvä! — Buyur!"
    ]
  },
  {
    "id": "v-greetings-7",
    "fi": "anteeksi",
    "tr": "affedersiniz / pardon",
    "pronunciation": "an-teek-si",
    "type": "ifade",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Anteeksi, missä on WC?",
    "exampleTr": "Affedersiniz, tuvalet nerede?",
    "related": [
      "anteeksi että",
      "valitan"
    ],
    "expressions": [
      "Anteeksi, en ymmärtänyt. — Affedersiniz, anlamadım."
    ]
  },
  {
    "id": "v-greetings-8",
    "fi": "nimi",
    "tr": "isim",
    "pronunciation": "ni-mi",
    "type": "isim",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Mikä sinun nimesi on?",
    "exampleTr": "Senin adın ne?",
    "related": [
      "sukunimi",
      "etunimi"
    ],
    "expressions": [
      "Nimeni on… — Adım…"
    ]
  },
  {
    "id": "v-greetings-9",
    "fi": "kuka",
    "tr": "kim",
    "pronunciation": "ku-ka",
    "type": "zamir",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Kuka sinä olet?",
    "exampleTr": "Sen kimsin?",
    "related": [
      "mikä",
      "missä"
    ],
    "expressions": [
      "Kuka hän on? — O kim?"
    ]
  },
  {
    "id": "v-greetings-10",
    "fi": "mitä kuuluu",
    "tr": "nasılsın",
    "pronunciation": "mi-tä kuu-luu",
    "type": "ifade",
    "level": "A0",
    "topic": "greetings",
    "exampleFi": "Mitä kuuluu? — Kiitos, hyvää.",
    "exampleTr": "Nasılsın? — Teşekkürler, iyiyim.",
    "related": [
      "kuulumiset",
      "hyvää"
    ],
    "expressions": [
      "Mitä sinulle kuuluu? — Sana ne var ne yok?"
    ]
  },
  {
    "id": "v-greetings-11",
    "fi": "hauska tutustua",
    "tr": "tanıştığımıza memnun oldum",
    "pronunciation": "haus-ka tu-tus-tua",
    "type": "ifade",
    "level": "A1",
    "topic": "greetings",
    "exampleFi": "Hauska tutustua, minä olen Liisa.",
    "exampleTr": "Tanıştığımıza memnun oldum, ben Liisa.",
    "related": [
      "tutustua",
      "esittäytyä"
    ],
    "expressions": [
      "Hauska tutustua sinuun! — Seninle tanışmak güzel!"
    ]
  },
  {
    "id": "v-greetings-12",
    "fi": "tervetuloa",
    "tr": "hoş geldiniz",
    "pronunciation": "ter-ve-tu-loa",
    "type": "ifade",
    "level": "A1",
    "topic": "greetings",
    "exampleFi": "Tervetuloa Suomeen!",
    "exampleTr": "Finlandiya'ya hoş geldiniz!",
    "related": [
      "tervehtiä",
      "vastaanottaa"
    ],
    "expressions": [
      "Tervetuloa kotiin! — Eve hoş geldin!"
    ]
  },
  {
    "id": "v-greetings-13",
    "fi": "nähdään",
    "tr": "görüşürüz",
    "pronunciation": "näh-dään",
    "type": "ifade",
    "level": "A1",
    "topic": "greetings",
    "exampleFi": "Nähdään huomenna!",
    "exampleTr": "Yarın görüşürüz!",
    "related": [
      "näkemiin",
      "tavata"
    ],
    "expressions": [
      "Nähdään pian! — Yakında görüşürüz!"
    ]
  },
  {
    "id": "v-greetings-14",
    "fi": "kuulumiset",
    "tr": "hâl hatır, son haberler",
    "pronunciation": "kuu-lu-mi-set",
    "type": "isim",
    "level": "B1",
    "topic": "greetings",
    "exampleFi": "Kerro kuulumiset!",
    "exampleTr": "Ne var ne yok anlat!",
    "related": [
      "kuulla",
      "uutiset"
    ],
    "expressions": [
      "Mitä kuulumisia? — Ne haber?"
    ]
  },
  {
    "id": "v-greetings-15",
    "fi": "esittäytyä",
    "tr": "kendini tanıtmak",
    "pronunciation": "e-sit-täy-tyä",
    "type": "fiil",
    "level": "B1",
    "topic": "greetings",
    "exampleFi": "Haluaisin esittäytyä.",
    "exampleTr": "Kendimi tanıtmak istiyorum.",
    "related": [
      "esitellä",
      "tutustua"
    ],
    "expressions": [
      "Saanko esittäytyä? — Kendimi tanıtabilir miyim?"
    ]
  },
  {
    "id": "v-greetings-16",
    "fi": "keskustella",
    "tr": "sohbet etmek",
    "pronunciation": "kes-kus-tel-la",
    "type": "fiil",
    "level": "A2",
    "topic": "greetings",
    "exampleFi": "Voimme keskustella hetken.",
    "exampleTr": "Bir süre sohbet edebiliriz.",
    "related": [
      "keskustelu",
      "puhua"
    ],
    "expressions": [
      "Keskustellaan asiasta. — Konuyu konuşalım."
    ]
  },
  {
    "id": "v-family-1",
    "fi": "äiti",
    "tr": "anne",
    "pronunciation": "äi-ti",
    "type": "isim",
    "level": "A0",
    "topic": "family",
    "exampleFi": "Minun äitini asuu Suomessa.",
    "exampleTr": "Annem Finlandiya’da yaşıyor.",
    "related": [
      "isä",
      "vanhemmat"
    ],
    "expressions": [
      "äiti ja isä — anne ve baba"
    ]
  },
  {
    "id": "v-family-2",
    "fi": "isä",
    "tr": "baba",
    "pronunciation": "i-sä",
    "type": "isim",
    "level": "A0",
    "topic": "family",
    "exampleFi": "Isäni on Turkissa.",
    "exampleTr": "Babam Türkiye’de.",
    "related": [
      "äiti",
      "isoisä"
    ],
    "expressions": [
      "isänpäivä — babalar günü"
    ]
  },
  {
    "id": "v-family-3",
    "fi": "vanhemmat",
    "tr": "ebeveynler",
    "pronunciation": "van-hem-mat",
    "type": "isim",
    "level": "A1",
    "topic": "family",
    "exampleFi": "Vanhempani tulevat huomenna.",
    "exampleTr": "Ebeveynlerim yarın geliyor.",
    "related": [
      "äiti",
      "isä"
    ],
    "expressions": [
      "vanhempainilta — veli toplantısı"
    ]
  },
  {
    "id": "v-family-4",
    "fi": "sisko",
    "tr": "kız kardeş",
    "pronunciation": "sis-ko",
    "type": "isim",
    "level": "A0",
    "topic": "family",
    "exampleFi": "Minulla on kaksi siskoa.",
    "exampleTr": "İki kız kardeşim var.",
    "related": [
      "veli",
      "lapsi"
    ],
    "expressions": [
      "pikkusisko — küçük kız kardeş"
    ]
  },
  {
    "id": "v-family-5",
    "fi": "veli",
    "tr": "erkek kardeş",
    "pronunciation": "ve-li",
    "type": "isim",
    "level": "A0",
    "topic": "family",
    "exampleFi": "Veljeni opiskelee lääketiedettä.",
    "exampleTr": "Erkek kardeşim tıp okuyor.",
    "related": [
      "sisko",
      "isoveli"
    ],
    "expressions": [
      "isoveli — büyük erkek kardeş"
    ]
  },
  {
    "id": "v-family-6",
    "fi": "lapsi",
    "tr": "çocuk",
    "pronunciation": "lap-si",
    "type": "isim",
    "level": "A0",
    "topic": "family",
    "exampleFi": "Heillä on pieni lapsi.",
    "exampleTr": "Onların küçük bir çocuğu var.",
    "related": [
      "lapset",
      "vauva"
    ],
    "expressions": [
      "lapsenlapsi — torun"
    ]
  },
  {
    "id": "v-family-7",
    "fi": "perhe",
    "tr": "aile",
    "pronunciation": "per-he",
    "type": "isim",
    "level": "A0",
    "topic": "family",
    "exampleFi": "Meidän perheemme on suuri.",
    "exampleTr": "Bizim ailemiz büyük.",
    "related": [
      "perheellinen",
      "suku"
    ],
    "expressions": [
      "ydinperhe — çekirdek aile"
    ]
  },
  {
    "id": "v-family-8",
    "fi": "isoäiti",
    "tr": "büyükanne",
    "pronunciation": "i-so-äi-ti",
    "type": "isim",
    "level": "A1",
    "topic": "family",
    "exampleFi": "Isoäitini laittaa hyvää ruokaa.",
    "exampleTr": "Büyükannem güzel yemek yapar.",
    "related": [
      "isoisä",
      "mummo"
    ],
    "expressions": [
      "mummo — nine"
    ]
  },
  {
    "id": "v-family-9",
    "fi": "isoisä",
    "tr": "büyükbaba",
    "pronunciation": "i-so-i-sä",
    "type": "isim",
    "level": "A1",
    "topic": "family",
    "exampleFi": "Isoisäni on kahdeksankymmentä vuotta vanha.",
    "exampleTr": "Büyükbabam seksen yaşında.",
    "related": [
      "isoäiti",
      "vaari"
    ],
    "expressions": [
      "vaari — dede"
    ]
  },
  {
    "id": "v-family-10",
    "fi": "aviomies",
    "tr": "koca",
    "pronunciation": "a-vio-mies",
    "type": "isim",
    "level": "A1",
    "topic": "family",
    "exampleFi": "Hänen aviomiehensä on suomalainen.",
    "exampleTr": "Onun kocası Fin.",
    "related": [
      "vaimo",
      "naimisissa"
    ],
    "expressions": [
      "aviomieheni — kocam"
    ]
  },
  {
    "id": "v-family-11",
    "fi": "vaimo",
    "tr": "eş (kadın)",
    "pronunciation": "vai-mo",
    "type": "isim",
    "level": "A1",
    "topic": "family",
    "exampleFi": "Vaimoni puhuu turkkia.",
    "exampleTr": "Eşim Türkçe konuşuyor.",
    "related": [
      "aviomies",
      "naimisissa"
    ],
    "expressions": [
      "vaimoni — eşim"
    ]
  },
  {
    "id": "v-family-12",
    "fi": "tyttöystävä",
    "tr": "kız arkadaş",
    "pronunciation": "tüt-tö-üs-tä-vä",
    "type": "isim",
    "level": "A2",
    "topic": "family",
    "exampleFi": "Tyttöystäväni asuu Helsingissä.",
    "exampleTr": "Kız arkadaşım Helsinki’de yaşıyor.",
    "related": [
      "poikaystävä",
      "seurustella"
    ],
    "expressions": [
      "seurustella — flört etmek / birlikte olmak"
    ]
  },
  {
    "id": "v-family-13",
    "fi": "sukulainen",
    "tr": "akraba",
    "pronunciation": "su-ku-lai-nen",
    "type": "isim",
    "level": "A2",
    "topic": "family",
    "exampleFi": "Kaikki sukulaiset tulevat juhliin.",
    "exampleTr": "Bütün akrabalar kutlamaya geliyor.",
    "related": [
      "suku",
      "serkku"
    ],
    "expressions": [
      "lähisukulainen — yakın akraba"
    ]
  },
  {
    "id": "v-family-14",
    "fi": "naimisissa",
    "tr": "evli",
    "pronunciation": "nai-mi-sis-sa",
    "type": "ifade",
    "level": "A2",
    "topic": "family",
    "exampleFi": "Olen naimisissa.",
    "exampleTr": "Evliyim.",
    "related": [
      "avioliitto",
      "eronnut"
    ],
    "expressions": [
      "Oletko naimisissa? — Evli misin?"
    ]
  },
  {
    "id": "v-family-15",
    "fi": "eronnut",
    "tr": "boşanmış",
    "pronunciation": "e-ron-nut",
    "type": "sıfat",
    "level": "B1",
    "topic": "family",
    "exampleFi": "Hän on eronnut.",
    "exampleTr": "O boşanmış.",
    "related": [
      "ero",
      "erota"
    ],
    "expressions": [
      "hakea avioeroa — boşanma davası açmak"
    ]
  },
  {
    "id": "v-family-16",
    "fi": "kasvattaa",
    "tr": "büyütmek (çocuk)",
    "pronunciation": "kas-vat-taa",
    "type": "fiil",
    "level": "B1",
    "topic": "family",
    "exampleFi": "He kasvattavat lapsia yhdessä.",
    "exampleTr": "Çocukları birlikte büyütüyorlar.",
    "related": [
      "kasvatus",
      "huoltaa"
    ],
    "expressions": [
      "kasvattaa lapsia — çocuk büyütmek"
    ]
  },
  {
    "id": "v-numbers-1",
    "fi": "yksi",
    "tr": "bir",
    "pronunciation": "ük-si",
    "type": "sayı",
    "level": "A0",
    "topic": "numbers",
    "exampleFi": "Minulla on yksi veli.",
    "exampleTr": "Bir erkek kardeşim var.",
    "related": [
      "kaksi",
      "kolme"
    ],
    "expressions": [
      "yksi kerrallaan — teker teker"
    ]
  },
  {
    "id": "v-numbers-2",
    "fi": "kaksi",
    "tr": "iki",
    "pronunciation": "kak-si",
    "type": "sayı",
    "level": "A0",
    "topic": "numbers",
    "exampleFi": "Ostan kaksi kahvia.",
    "exampleTr": "İki kahve alıyorum.",
    "related": [
      "yksi",
      "kolme"
    ],
    "expressions": [
      "kaksi kertaa — iki kez"
    ]
  },
  {
    "id": "v-numbers-3",
    "fi": "kolme",
    "tr": "üç",
    "pronunciation": "kol-me",
    "type": "sayı",
    "level": "A0",
    "topic": "numbers",
    "exampleFi": "Bussi tulee kolmen minuutin kuluttua.",
    "exampleTr": "Otobüs üç dakika sonra geliyor.",
    "related": [
      "neljä",
      "kaksi"
    ],
    "expressions": [
      "kolme sataa — üç yüz"
    ]
  },
  {
    "id": "v-numbers-4",
    "fi": "kymmenen",
    "tr": "on",
    "pronunciation": "küm-me-nen",
    "type": "sayı",
    "level": "A0",
    "topic": "numbers",
    "exampleFi": "Kello on kymmenen.",
    "exampleTr": "Saat on on.",
    "related": [
      "sata",
      "kaksikymmentä"
    ],
    "expressions": [
      "kymmenen euroa — on euro"
    ]
  },
  {
    "id": "v-numbers-5",
    "fi": "sata",
    "tr": "yüz",
    "pronunciation": "sa-ta",
    "type": "sayı",
    "level": "A1",
    "topic": "numbers",
    "exampleFi": "Tämä maksaa sata euroa.",
    "exampleTr": "Bu yüz euro tutuyor.",
    "related": [
      "tuhat",
      "kymmenen"
    ],
    "expressions": [
      "sata prosenttia — yüzde yüz"
    ]
  },
  {
    "id": "v-numbers-6",
    "fi": "tuhat",
    "tr": "bin",
    "pronunciation": "tu-hat",
    "type": "sayı",
    "level": "A1",
    "topic": "numbers",
    "exampleFi": "Kaupungissa asuu tuhat ihmistä.",
    "exampleTr": "Şehirde bin kişi yaşıyor.",
    "related": [
      "sata",
      "miljoona"
    ],
    "expressions": [
      "tuhat kiitos — binlerce teşekkür"
    ]
  },
  {
    "id": "v-numbers-7",
    "fi": "puoli",
    "tr": "yarım",
    "pronunciation": "puo-li",
    "type": "isim",
    "level": "A1",
    "topic": "numbers",
    "exampleFi": "Kello on puoli kuusi.",
    "exampleTr": "Saat beş buçuk.",
    "related": [
      "puolikas",
      "vajaa"
    ],
    "expressions": [
      "puoli tuntia — yarım saat"
    ]
  },
  {
    "id": "v-numbers-8",
    "fi": "ensimmäinen",
    "tr": "birinci",
    "pronunciation": "en-sim-mäi-nen",
    "type": "sıfat",
    "level": "A1",
    "topic": "numbers",
    "exampleFi": "Tämä on ensimmäinen oppitunti.",
    "exampleTr": "Bu ilk ders.",
    "related": [
      "toinen",
      "viimeinen"
    ],
    "expressions": [
      "ensimmäinen kerta — ilk kez"
    ]
  },
  {
    "id": "v-numbers-9",
    "fi": "toinen",
    "tr": "ikinci",
    "pronunciation": "toi-nen",
    "type": "sıfat",
    "level": "A1",
    "topic": "numbers",
    "exampleFi": "Toinen kerros on ylhäällä.",
    "exampleTr": "İkinci kat yukarıda.",
    "related": [
      "ensimmäinen",
      "kolmas"
    ],
    "expressions": [
      "toinen toistaan — birbirinden"
    ]
  },
  {
    "id": "v-numbers-10",
    "fi": "viimeinen",
    "tr": "son",
    "pronunciation": "vii-mei-nen",
    "type": "sıfat",
    "level": "A1",
    "topic": "numbers",
    "exampleFi": "Tämä on viimeinen bussi.",
    "exampleTr": "Bu son otobüs.",
    "related": [
      "ensimmäinen",
      "viime"
    ],
    "expressions": [
      "viimeinen hetki — son an"
    ]
  },
  {
    "id": "v-numbers-11",
    "fi": "kello",
    "tr": "saat / saat (cihaz)",
    "pronunciation": "kel-lo",
    "type": "isim",
    "level": "A0",
    "topic": "numbers",
    "exampleFi": "Paljonko kello on?",
    "exampleTr": "Saat kaç?",
    "related": [
      "tunti",
      "minuutti"
    ],
    "expressions": [
      "kello kuusi — saat altı"
    ]
  },
  {
    "id": "v-numbers-12",
    "fi": "tunti",
    "tr": "saat (süre)",
    "pronunciation": "tun-ti",
    "type": "isim",
    "level": "A1",
    "topic": "numbers",
    "exampleFi": "Odotin tunnin.",
    "exampleTr": "Bir saat bekledim.",
    "related": [
      "minuutti",
      "puoli"
    ],
    "expressions": [
      "tunnin päästä — bir saat sonra"
    ]
  },
  {
    "id": "v-numbers-13",
    "fi": "minuutti",
    "tr": "dakika",
    "pronunciation": "mi-nuut-ti",
    "type": "isim",
    "level": "A0",
    "topic": "numbers",
    "exampleFi": "Odota yksi minuutti.",
    "exampleTr": "Bir dakika bekle.",
    "related": [
      "sekunti",
      "tunti"
    ],
    "expressions": [
      "minuutin kuluttua — bir dakika içinde"
    ]
  },
  {
    "id": "v-numbers-14",
    "fi": "sekunti",
    "tr": "saniye",
    "pronunciation": "se-kun-ti",
    "type": "isim",
    "level": "A1",
    "topic": "numbers",
    "exampleFi": "Se kestää vain sekunnin.",
    "exampleTr": "Sadece bir saniye sürer.",
    "related": [
      "minuutti",
      "hetki"
    ],
    "expressions": [
      "sekunnissa — saniyeler içinde"
    ]
  },
  {
    "id": "v-numbers-15",
    "fi": "aikainen",
    "tr": "erken",
    "pronunciation": "ai-kai-nen",
    "type": "sıfat",
    "level": "A2",
    "topic": "numbers",
    "exampleFi": "Herään aikaisin.",
    "exampleTr": "Erken uyanırım.",
    "related": [
      "myöhäinen",
      "ajoissa"
    ],
    "expressions": [
      "aikainen aamu — erken sabah"
    ]
  },
  {
    "id": "v-numbers-16",
    "fi": "myöhässä",
    "tr": "geç (kalmış)",
    "pronunciation": "mü-häs-sä",
    "type": "zarf",
    "level": "A2",
    "topic": "numbers",
    "exampleFi": "Olen viisi minuuttia myöhässä.",
    "exampleTr": "Beş dakika geç kaldım.",
    "related": [
      "myöhäinen",
      "aikainen"
    ],
    "expressions": [
      "juna on myöhässä — tren gecikti"
    ]
  },
  {
    "id": "v-calendar-1",
    "fi": "päivä",
    "tr": "gün",
    "pronunciation": "päi-vä",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Millainen päivä sinulla oli?",
    "exampleTr": "Günün nasıldı?",
    "related": [
      "viikko",
      "kuukausi"
    ],
    "expressions": [
      "hyvää päivää — iyi günler"
    ]
  },
  {
    "id": "v-calendar-2",
    "fi": "viikko",
    "tr": "hafta",
    "pronunciation": "viik-ko",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Nähdään ensi viikolla.",
    "exampleTr": "Gelecek hafta görüşürüz.",
    "related": [
      "kuukausi",
      "päivä"
    ],
    "expressions": [
      "viikonloppu — hafta sonu"
    ]
  },
  {
    "id": "v-calendar-3",
    "fi": "kuukausi",
    "tr": "ay (takvim)",
    "pronunciation": "kuu-kau-si",
    "type": "isim",
    "level": "A1",
    "topic": "calendar",
    "exampleFi": "Vuokra maksetaan joka kuukausi.",
    "exampleTr": "Kira her ay ödenir.",
    "related": [
      "vuosi",
      "viikko"
    ],
    "expressions": [
      "kuukausimaksu — aylık ödeme"
    ]
  },
  {
    "id": "v-calendar-4",
    "fi": "vuosi",
    "tr": "yıl",
    "pronunciation": "vuo-si",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Asun Suomessa kaksi vuotta.",
    "exampleTr": "Finlandiya’da iki yıl yaşıyorum.",
    "related": [
      "kuukausi",
      "päivä"
    ],
    "expressions": [
      "uusi vuosi — yeni yıl"
    ]
  },
  {
    "id": "v-calendar-5",
    "fi": "maanantai",
    "tr": "pazartesi",
    "pronunciation": "maa-nan-tai",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Maanantaina minulla on kokous.",
    "exampleTr": "Pazartesi toplantım var.",
    "related": [
      "tiistai",
      "sunnuntai"
    ],
    "expressions": [
      "ensi maanantaina — gelecek pazartesi"
    ]
  },
  {
    "id": "v-calendar-6",
    "fi": "perjantai",
    "tr": "cuma",
    "pronunciation": "per-jan-tai",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Perjantai on viikon paras päivä.",
    "exampleTr": "Cuma haftanın en iyi günü.",
    "related": [
      "lauantai",
      "torstai"
    ],
    "expressions": [
      "perjantai-iltana — cuma akşamı"
    ]
  },
  {
    "id": "v-calendar-7",
    "fi": "lauantai",
    "tr": "cumartesi",
    "pronunciation": "lau-an-tai",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Lauantaina käymme saunassa.",
    "exampleTr": "Cumartesi saunaya gidiyoruz.",
    "related": [
      "sunnuntai",
      "perjantai"
    ],
    "expressions": [
      "lauantai-aamu — cumartesi sabahı"
    ]
  },
  {
    "id": "v-calendar-8",
    "fi": "sunnuntai",
    "tr": "pazar",
    "pronunciation": "sun-nun-tai",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Sunnuntaina lepään.",
    "exampleTr": "Pazar günü dinlenirim.",
    "related": [
      "lauantai",
      "maanantai"
    ],
    "expressions": [
      "sunnuntaisin — pazar günleri"
    ]
  },
  {
    "id": "v-calendar-9",
    "fi": "tammikuu",
    "tr": "ocak",
    "pronunciation": "tam-mi-kuu",
    "type": "isim",
    "level": "A1",
    "topic": "calendar",
    "exampleFi": "Tammikuussa on kylmä.",
    "exampleTr": "Ocak ayında hava soğuk.",
    "related": [
      "helmikuu",
      "joulukuu"
    ],
    "expressions": [
      "tammikuun alussa — ocak başında"
    ]
  },
  {
    "id": "v-calendar-10",
    "fi": "kesäkuu",
    "tr": "haziran",
    "pronunciation": "ke-sä-kuu",
    "type": "isim",
    "level": "A1",
    "topic": "calendar",
    "exampleFi": "Kesäkuussa päivät ovat pitkiä.",
    "exampleTr": "Haziranda günler uzundur.",
    "related": [
      "heinäkuu",
      "kesä"
    ],
    "expressions": [
      "kesäkuun lopussa — haziran sonunda"
    ]
  },
  {
    "id": "v-calendar-11",
    "fi": "joulukuu",
    "tr": "aralık",
    "pronunciation": "jou-lu-kuu",
    "type": "isim",
    "level": "A1",
    "topic": "calendar",
    "exampleFi": "Joulukuussa vietetään joulua.",
    "exampleTr": "Aralıkta Noel kutlanır.",
    "related": [
      "joulu",
      "tammikuu"
    ],
    "expressions": [
      "joulukuun puolivälissä — aralık ortasında"
    ]
  },
  {
    "id": "v-calendar-12",
    "fi": "kevät",
    "tr": "ilkbahar",
    "pronunciation": "ke-vät",
    "type": "isim",
    "level": "A1",
    "topic": "calendar",
    "exampleFi": "Kevät on kaunis aika Suomessa.",
    "exampleTr": "İlkbahar Finlandiya’da güzel bir mevsim.",
    "related": [
      "kesä",
      "talvi"
    ],
    "expressions": [
      "keväällä — ilkbaharda"
    ]
  },
  {
    "id": "v-calendar-13",
    "fi": "kesä",
    "tr": "yaz",
    "pronunciation": "ke-sä",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Kesällä on valoisaa myös yöllä.",
    "exampleTr": "Yazın gece de aydınlık olur.",
    "related": [
      "talvi",
      "kevät"
    ],
    "expressions": [
      "kesällä — yazın"
    ]
  },
  {
    "id": "v-calendar-14",
    "fi": "syksy",
    "tr": "sonbahar",
    "pronunciation": "sük-sü",
    "type": "isim",
    "level": "A1",
    "topic": "calendar",
    "exampleFi": "Syksyllä sataa usein.",
    "exampleTr": "Sonbaharda sık sık yağmur yağar.",
    "related": [
      "talvi",
      "kevät"
    ],
    "expressions": [
      "syksyllä — sonbaharda"
    ]
  },
  {
    "id": "v-calendar-15",
    "fi": "talvi",
    "tr": "kış",
    "pronunciation": "tal-vi",
    "type": "isim",
    "level": "A0",
    "topic": "calendar",
    "exampleFi": "Talvella on paljon lunta.",
    "exampleTr": "Kışın çok kar var.",
    "related": [
      "kesä",
      "syksy"
    ],
    "expressions": [
      "talvella — kışın"
    ]
  },
  {
    "id": "v-calendar-16",
    "fi": "viikonloppu",
    "tr": "hafta sonu",
    "pronunciation": "vii-kon-lop-pu",
    "type": "isim",
    "level": "A1",
    "topic": "calendar",
    "exampleFi": "Mitä teet viikonloppuna?",
    "exampleTr": "Hafta sonu ne yapıyorsun?",
    "related": [
      "lauantai",
      "sunnuntai"
    ],
    "expressions": [
      "hyvää viikonloppua! — iyi hafta sonları!"
    ]
  },
  {
    "id": "v-food-1",
    "fi": "ruoka",
    "tr": "yemek",
    "pronunciation": "ruo-ka",
    "type": "isim",
    "level": "A0",
    "topic": "food",
    "exampleFi": "Suomalainen ruoka on yksinkertaista.",
    "exampleTr": "Fin yemeği sade.",
    "related": [
      "ruokailu",
      "ateria"
    ],
    "expressions": [
      "ruokaa ja juomaa — yiyecek ve içecek"
    ]
  },
  {
    "id": "v-food-2",
    "fi": "leipä",
    "tr": "ekmek",
    "pronunciation": "lei-pä",
    "type": "isim",
    "level": "A0",
    "topic": "food",
    "exampleFi": "Ostan kaupasta tuoretta leipää.",
    "exampleTr": "Marketten taze ekmek alıyorum.",
    "related": [
      "ruisleipä",
      "vehnäleipä"
    ],
    "expressions": [
      "ruisleipä — çavdar ekmeği"
    ]
  },
  {
    "id": "v-food-3",
    "fi": "maito",
    "tr": "süt",
    "pronunciation": "mai-to",
    "type": "isim",
    "level": "A0",
    "topic": "food",
    "exampleFi": "Lapset juovat maitoa.",
    "exampleTr": "Çocuklar süt içer.",
    "related": [
      "juusto",
      "vesi"
    ],
    "expressions": [
      "lasillinen maitoa — bir bardak süt"
    ]
  },
  {
    "id": "v-food-4",
    "fi": "juusto",
    "tr": "peynir",
    "pronunciation": "juus-to",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Haluaisin juustoa leivän päälle.",
    "exampleTr": "Ekmeğin üstüne peynir istiyorum.",
    "related": [
      "maito",
      "leipä"
    ],
    "expressions": [
      "juustoviipale — dilim peynir"
    ]
  },
  {
    "id": "v-food-5",
    "fi": "kala",
    "tr": "balık",
    "pronunciation": "ka-la",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Syömme kalaa perjantaina.",
    "exampleTr": "Cuma günü balık yiyoruz.",
    "related": [
      "lohi",
      "liha"
    ],
    "expressions": [
      "paistettu kala — kızarmış balık"
    ]
  },
  {
    "id": "v-food-6",
    "fi": "liha",
    "tr": "et",
    "pronunciation": "li-ha",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "En syö lihaa.",
    "exampleTr": "Et yemiyorum.",
    "related": [
      "kana",
      "kala"
    ],
    "expressions": [
      "naudanliha — sığır eti"
    ]
  },
  {
    "id": "v-food-7",
    "fi": "vesi",
    "tr": "şu",
    "pronunciation": "ve-si",
    "type": "isim",
    "level": "A0",
    "topic": "food",
    "exampleFi": "Saanko lasin vettä?",
    "exampleTr": "Bir bardak şu alabilir miyim?",
    "related": [
      "maito",
      "kahvi"
    ],
    "expressions": [
      "hanavesi — musluk suyu"
    ]
  },
  {
    "id": "v-food-8",
    "fi": "kahvi",
    "tr": "kahve",
    "pronunciation": "kah-vi",
    "type": "isim",
    "level": "A0",
    "topic": "food",
    "exampleFi": "Suomalaiset juovat paljon kahvia.",
    "exampleTr": "Finler çok kahve içer.",
    "related": [
      "tee",
      "vesi"
    ],
    "expressions": [
      "maitokahvi — sütlü kahve"
    ]
  },
  {
    "id": "v-food-9",
    "fi": "tee",
    "tr": "çay",
    "pronunciation": "tee",
    "type": "isim",
    "level": "A0",
    "topic": "food",
    "exampleFi": "Juon teetä aamulla.",
    "exampleTr": "Sabah çay içerim.",
    "related": [
      "kahvi",
      "juoma"
    ],
    "expressions": [
      "yrttitee — bitki çayı"
    ]
  },
  {
    "id": "v-food-10",
    "fi": "omena",
    "tr": "elma",
    "pronunciation": "o-me-na",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Omena on makea.",
    "exampleTr": "Elma tatlı.",
    "related": [
      "hedelmä",
      "banaani"
    ],
    "expressions": [
      "omenamehu — elma suyu"
    ]
  },
  {
    "id": "v-food-11",
    "fi": "peruna",
    "tr": "patateş",
    "pronunciation": "pe-ru-na",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Keitetyt perunat ovat hyviä.",
    "exampleTr": "Haşlanmış patateşler güzel.",
    "related": [
      "riisi",
      "vihannes"
    ],
    "expressions": [
      "perunasalaatti — patates salatası"
    ]
  },
  {
    "id": "v-food-12",
    "fi": "riisi",
    "tr": "pirinç",
    "pronunciation": "rii-si",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Kanaa ja riisiä, kiitos.",
    "exampleTr": "Tavuk ve pirinç, lütfen.",
    "related": [
      "peruna",
      "kana"
    ],
    "expressions": [
      "riisipuuro — pirinç lapası"
    ]
  },
  {
    "id": "v-food-13",
    "fi": "sokeri",
    "tr": "şeker",
    "pronunciation": "so-ke-ri",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Haluatko sokeria kahviin?",
    "exampleTr": "Kahveye şeker ister misin?",
    "related": [
      "suola",
      "makea"
    ],
    "expressions": [
      "sokeriton — şekersiz"
    ]
  },
  {
    "id": "v-food-14",
    "fi": "suola",
    "tr": "tuz",
    "pronunciation": "suo-la",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Anna minulle suolaa, kiitos.",
    "exampleTr": "Bana tuz ver, lütfen.",
    "related": [
      "sokeri",
      "pippuri"
    ],
    "expressions": [
      "suolaton — tuzsuz"
    ]
  },
  {
    "id": "v-food-15",
    "fi": "aamiainen",
    "tr": "kahvaltı",
    "pronunciation": "aa-miai-nen",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Syön aamiaista seitsemältä.",
    "exampleTr": "Yedide kahvaltı ederim.",
    "related": [
      "lounas",
      "illallinen"
    ],
    "expressions": [
      "aamiaispöytä — kahvaltı sofrası"
    ]
  },
  {
    "id": "v-food-16",
    "fi": "illallinen",
    "tr": "akşam yemeği",
    "pronunciation": "il-lal-li-nen",
    "type": "isim",
    "level": "A1",
    "topic": "food",
    "exampleFi": "Illallinen on valmis.",
    "exampleTr": "Akşam yemeği hazır.",
    "related": [
      "aamiainen",
      "lounas"
    ],
    "expressions": [
      "kutsua illalliselle — akşam yemeğine davet etmek"
    ]
  },
  {
    "id": "v-shopping-1",
    "fi": "kauppa",
    "tr": "mağaza / market",
    "pronunciation": "kaup-pa",
    "type": "isim",
    "level": "A0",
    "topic": "shopping",
    "exampleFi": "Kauppa sulkeutuu yhdeksältä.",
    "exampleTr": "Mağaza dokuzda kapanıyor.",
    "related": [
      "kaupat",
      "myymälä"
    ],
    "expressions": [
      "ruokakauppa — gıda marketi"
    ]
  },
  {
    "id": "v-shopping-2",
    "fi": "ostaa",
    "tr": "satın almak",
    "pronunciation": "os-taa",
    "type": "fiil",
    "level": "A0",
    "topic": "shopping",
    "exampleFi": "Haluan ostaa tämän paidan.",
    "exampleTr": "Bu gömleği almak istiyorum.",
    "related": [
      "myydä",
      "ostos"
    ],
    "expressions": [
      "ostaa jotain — bir şey satın almak"
    ]
  },
  {
    "id": "v-shopping-3",
    "fi": "myydä",
    "tr": "satmak",
    "pronunciation": "müü-dä",
    "type": "fiil",
    "level": "A1",
    "topic": "shopping",
    "exampleFi": "He myyvät tuoreita vihanneksia.",
    "exampleTr": "Taze sebze satıyorlar.",
    "related": [
      "ostaa",
      "myyjä"
    ],
    "expressions": [
      "myydä loppuun — tüketmek"
    ]
  },
  {
    "id": "v-shopping-4",
    "fi": "hinta",
    "tr": "fiyat",
    "pronunciation": "hin-ta",
    "type": "isim",
    "level": "A1",
    "topic": "shopping",
    "exampleFi": "Mikä tämän hinta on?",
    "exampleTr": "Bunun fiyatı ne?",
    "related": [
      "euro",
      "alennus"
    ],
    "expressions": [
      "hinta-laatusuhde — fiyat kalite oranı"
    ]
  },
  {
    "id": "v-shopping-5",
    "fi": "raha",
    "tr": "para",
    "pronunciation": "ra-ha",
    "type": "isim",
    "level": "A0",
    "topic": "shopping",
    "exampleFi": "Minulla ei ole käteistä rahaa.",
    "exampleTr": "Nakit param yok.",
    "related": [
      "euro",
      "kortti"
    ],
    "expressions": [
      "rahalla — parayla"
    ]
  },
  {
    "id": "v-shopping-6",
    "fi": "kassa",
    "tr": "kasa",
    "pronunciation": "kas-sa",
    "type": "isim",
    "level": "A1",
    "topic": "shopping",
    "exampleFi": "Kassa on tuolla.",
    "exampleTr": "Kasa orada.",
    "related": [
      "maksaa",
      "jono"
    ],
    "expressions": [
      "kassalla — kasada"
    ]
  },
  {
    "id": "v-shopping-7",
    "fi": "alennus",
    "tr": "indirim",
    "pronunciation": "a-len-nus",
    "type": "isim",
    "level": "A2",
    "topic": "shopping",
    "exampleFi": "Kaikissa tuotteissa on kaksikymmentä prosenttia alennusta.",
    "exampleTr": "Bütün ürünlerde yüzde yirmi indirim var.",
    "related": [
      "tarjous",
      "hinta"
    ],
    "expressions": [
      "alennusmyynti — indirim satışı"
    ]
  },
  {
    "id": "v-shopping-8",
    "fi": "kuitti",
    "tr": "fiş / makbuz",
    "pronunciation": "kuit-ti",
    "type": "isim",
    "level": "A2",
    "topic": "shopping",
    "exampleFi": "Säilytä kuitti.",
    "exampleTr": "Fişi saklayın.",
    "related": [
      "maksaa",
      "tosite"
    ],
    "expressions": [
      "saada kuitti — fiş almak"
    ]
  },
  {
    "id": "v-shopping-9",
    "fi": "kassi",
    "tr": "poşet / çanta",
    "pronunciation": "kas-si",
    "type": "isim",
    "level": "A1",
    "topic": "shopping",
    "exampleFi": "Tarvitsetko kassin?",
    "exampleTr": "Poşete ihtiyacın var mı?",
    "related": [
      "muovipussi",
      "laukku"
    ],
    "expressions": [
      "muovikassi — naylon poşet"
    ]
  },
  {
    "id": "v-shopping-10",
    "fi": "pankkikortti",
    "tr": "banka kartı",
    "pronunciation": "pank-ki-kort-ti",
    "type": "isim",
    "level": "A1",
    "topic": "shopping",
    "exampleFi": "Voitko maksaa pankkikortilla?",
    "exampleTr": "Banka kartıyla ödeyebilir misin?",
    "related": [
      "kortti",
      "maksaa"
    ],
    "expressions": [
      "kortilla — kartla"
    ]
  },
  {
    "id": "v-shopping-11",
    "fi": "käteinen",
    "tr": "nakit",
    "pronunciation": "kä-tei-nen",
    "type": "isim",
    "level": "A2",
    "topic": "shopping",
    "exampleFi": "Maksan käteisellä.",
    "exampleTr": "Nakit ödeyeceğim.",
    "related": [
      "raha",
      "kortti"
    ],
    "expressions": [
      "käteisellä — nakit"
    ]
  },
  {
    "id": "v-shopping-12",
    "fi": "kilo",
    "tr": "kilo",
    "pronunciation": "ki-lo",
    "type": "isim",
    "level": "A1",
    "topic": "shopping",
    "exampleFi": "Kilo omenoita, kiitos.",
    "exampleTr": "Bir kilo elma, lütfen.",
    "related": [
      "gramma",
      "litra"
    ],
    "expressions": [
      "kilohinta — kilo fiyatı"
    ]
  },
  {
    "id": "v-shopping-13",
    "fi": "tuote",
    "tr": "ürün",
    "pronunciation": "tuo-te",
    "type": "isim",
    "level": "A2",
    "topic": "shopping",
    "exampleFi": "Tämä tuote on uusi.",
    "exampleTr": "Bu ürün yeni.",
    "related": [
      "tavara",
      "hinta"
    ],
    "expressions": [
      "kotimainen tuote — yerli ürün"
    ]
  },
  {
    "id": "v-shopping-14",
    "fi": "tarjous",
    "tr": "kampanya / teklif",
    "pronunciation": "tar-jous",
    "type": "isim",
    "level": "A2",
    "topic": "shopping",
    "exampleFi": "Kahvi on tällä viikolla tarjouksessa.",
    "exampleTr": "Kahve bu hafta kampanyada.",
    "related": [
      "alennus",
      "hinta"
    ],
    "expressions": [
      "erikoistarjous — özel teklif"
    ]
  },
  {
    "id": "v-shopping-15",
    "fi": "tavaratalo",
    "tr": "büyük mağaza",
    "pronunciation": "ta-va-ra-ta-lo",
    "type": "isim",
    "level": "A2",
    "topic": "shopping",
    "exampleFi": "Tavaratalo on keskustassa.",
    "exampleTr": "Büyük mağaza şehir merkezinde.",
    "related": [
      "kauppa",
      "ostoskeskus"
    ],
    "expressions": [
      "ostoskeskus — alışveriş merkezi"
    ]
  },
  {
    "id": "v-shopping-16",
    "fi": "jonottaa",
    "tr": "sıra beklemek",
    "pronunciation": "jo-not-taa",
    "type": "fiil",
    "level": "B1",
    "topic": "shopping",
    "exampleFi": "Jouduimme jonottamaan pitkään.",
    "exampleTr": "Uzun süre sıra beklemek zorunda kaldık.",
    "related": [
      "jono",
      "odottaa"
    ],
    "expressions": [
      "jonottaa kassalle — kasada sıra beklemek"
    ]
  },
  {
    "id": "v-restaurant-1",
    "fi": "ruokalista",
    "tr": "menü",
    "pronunciation": "ruo-ka-lis-ta",
    "type": "isim",
    "level": "A1",
    "topic": "restaurant",
    "exampleFi": "Saanko ruokalistan?",
    "exampleTr": "Menüyü alabilir miyim?",
    "related": [
      "menu",
      "annos"
    ],
    "expressions": [
      "lasten ruokalista — çocuk menüsü"
    ]
  },
  {
    "id": "v-restaurant-2",
    "fi": "tilata",
    "tr": "sipariş vermek",
    "pronunciation": "ti-la-ta",
    "type": "fiil",
    "level": "A1",
    "topic": "restaurant",
    "exampleFi": "Haluaisin tilata kahvin.",
    "exampleTr": "Bir kahve sipariş etmek istiyorum.",
    "related": [
      "tilaus",
      "tarjoilija"
    ],
    "expressions": [
      "tilata ruokaa — yemek siparişi vermek"
    ]
  },
  {
    "id": "v-restaurant-3",
    "fi": "tarjoilija",
    "tr": "garson",
    "pronunciation": "tar-toi-li-ja",
    "type": "isim",
    "level": "A2",
    "topic": "restaurant",
    "exampleFi": "Tarjoilija toi laskun.",
    "exampleTr": "Garson hesabı getirdi.",
    "related": [
      "tarjoilla",
      "asiakas"
    ],
    "expressions": [
      "tarjoilija, saisinko… — garson, alabilir miyim…"
    ]
  },
  {
    "id": "v-restaurant-4",
    "fi": "lasku",
    "tr": "hesap / fatura",
    "pronunciation": "las-ku",
    "type": "isim",
    "level": "A1",
    "topic": "restaurant",
    "exampleFi": "Saisimmeko laskun?",
    "exampleTr": "Hesabı alabilir miyiz?",
    "related": [
      "maksaa",
      "kuitti"
    ],
    "expressions": [
      "maksaa lasku — hesabı ödemek"
    ]
  },
  {
    "id": "v-restaurant-5",
    "fi": "pöytä",
    "tr": "masa",
    "pronunciation": "pöü-tä",
    "type": "isim",
    "level": "A1",
    "topic": "restaurant",
    "exampleFi": "Pöytä kahdelle, kiitos.",
    "exampleTr": "İki kişilik masa, lütfen.",
    "related": [
      "tuoli",
      "varaus"
    ],
    "expressions": [
      "varata pöytä — masa ayırtmak"
    ]
  },
  {
    "id": "v-restaurant-6",
    "fi": "varaus",
    "tr": "rezervasyon",
    "pronunciation": "va-raus",
    "type": "isim",
    "level": "A2",
    "topic": "restaurant",
    "exampleFi": "Minulla on varaus seitsemäksi.",
    "exampleTr": "Yedide rezervasyonum var.",
    "related": [
      "varata",
      "pöytä"
    ],
    "expressions": [
      "tehdä varaus — rezervasyon yapmak"
    ]
  },
  {
    "id": "v-restaurant-7",
    "fi": "annos",
    "tr": "porsiyon",
    "pronunciation": "an-nos",
    "type": "isim",
    "level": "A2",
    "topic": "restaurant",
    "exampleFi": "Tämä annos on iso.",
    "exampleTr": "Bu porsiyon büyük.",
    "related": [
      "ateria",
      "ruoka"
    ],
    "expressions": [
      "päivän annos — günün menüsü"
    ]
  },
  {
    "id": "v-restaurant-8",
    "fi": "juoda",
    "tr": "içmek",
    "pronunciation": "juo-da",
    "type": "fiil",
    "level": "A1",
    "topic": "restaurant",
    "exampleFi": "Mitä haluat juoda?",
    "exampleTr": "Ne içmek istersin?",
    "related": [
      "juoma",
      "vesi"
    ],
    "expressions": [
      "juoda lasillinen — bir bardak içmek"
    ]
  },
  {
    "id": "v-restaurant-9",
    "fi": "alkuruoka",
    "tr": "başlangıç yemeği",
    "pronunciation": "al-ku-ruo-ka",
    "type": "isim",
    "level": "A2",
    "topic": "restaurant",
    "exampleFi": "Alkuruoaksi otan keiton.",
    "exampleTr": "Başlangıç olarak çorba alıyorum.",
    "related": [
      "pääruoka",
      "jälkiruoka"
    ],
    "expressions": [
      "alkuruoka ja pääruoka — başlangıç ve ana yemek"
    ]
  },
  {
    "id": "v-restaurant-10",
    "fi": "jälkiruoka",
    "tr": "tatlı",
    "pronunciation": "jäl-ki-ruo-ka",
    "type": "isim",
    "level": "A2",
    "topic": "restaurant",
    "exampleFi": "Haluatko jälkiruokaa?",
    "exampleTr": "Tatlı ister misin?",
    "related": [
      "makea",
      "kahvi"
    ],
    "expressions": [
      "jälkiruokalista — tatlı menüsü"
    ]
  },
  {
    "id": "v-restaurant-11",
    "fi": "maukas",
    "tr": "lezzetli",
    "pronunciation": "mau-kas",
    "type": "sıfat",
    "level": "A2",
    "topic": "restaurant",
    "exampleFi": "Ruoka oli todella maukasta.",
    "exampleTr": "Yemek gerçekten lezzetliydi.",
    "related": [
      "hyvä",
      "herkullinen"
    ],
    "expressions": [
      "maukasta ruokaa — lezzetli yemek"
    ]
  },
  {
    "id": "v-restaurant-12",
    "fi": "kasvisruoka",
    "tr": "vejetaryen yemek",
    "pronunciation": "kas-vis-ruo-ka",
    "type": "isim",
    "level": "A2",
    "topic": "restaurant",
    "exampleFi": "Onko teillä kasvisruokaa?",
    "exampleTr": "Vejetaryen yemeğiniz var mı?",
    "related": [
      "kasvis",
      "vegaani"
    ],
    "expressions": [
      "kasvisvaihtoehto — vejetaryen seçenek"
    ]
  },
  {
    "id": "v-restaurant-13",
    "fi": "allergia",
    "tr": "alerji (gıda)",
    "pronunciation": "al-ler-gia",
    "type": "isim",
    "level": "A2",
    "topic": "restaurant",
    "exampleFi": "Minulla on pähkinäallergia.",
    "exampleTr": "Fındık alerjim var.",
    "related": [
      "allerginen",
      "ruoka"
    ],
    "expressions": [
      "allerginen jollekin — bir şeye alerjik"
    ]
  },
  {
    "id": "v-restaurant-14",
    "fi": "suositus",
    "tr": "tavsiye",
    "pronunciation": "suo-si-tus",
    "type": "isim",
    "level": "B1",
    "topic": "restaurant",
    "exampleFi": "Mitä suosittelette?",
    "exampleTr": "Ne tavsiye edersiniz?",
    "related": [
      "suositella",
      "neuvo"
    ],
    "expressions": [
      "suositella lämpimästi — içtenlikle tavsiye etmek"
    ]
  },
  {
    "id": "v-restaurant-15",
    "fi": "noutaa",
    "tr": "gelip almak",
    "pronunciation": "nou-taa",
    "type": "fiil",
    "level": "B1",
    "topic": "restaurant",
    "exampleFi": "Tulen noutamaan tilauksen kuudelta.",
    "exampleTr": "Siparişi altıda almaya geleceğim.",
    "related": [
      "hakea",
      "noutopöytä"
    ],
    "expressions": [
      "noutoruoka — gel-al yemek"
    ]
  },
  {
    "id": "v-restaurant-16",
    "fi": "tottua",
    "tr": "alışmak",
    "pronunciation": "tot-tua",
    "type": "fiil",
    "level": "B1",
    "topic": "restaurant",
    "exampleFi": "Olen tottunut suomalaiseen ruokaan.",
    "exampleTr": "Fin yemeğine alıştım.",
    "related": [
      "tottumus",
      "oppia"
    ],
    "expressions": [
      "tottua johonkin — bir şeye alışmak"
    ]
  },
  {
    "id": "v-housing-1",
    "fi": "asunto",
    "tr": "konut / daire",
    "pronunciation": "a-sun-to",
    "type": "isim",
    "level": "A1",
    "topic": "housing",
    "exampleFi": "Etsin pientä asuntoa.",
    "exampleTr": "Küçük bir daire arıyorum.",
    "related": [
      "vuokra",
      "asua"
    ],
    "expressions": [
      "vuokra-asunto — kiralık daire"
    ]
  },
  {
    "id": "v-housing-2",
    "fi": "vuokra",
    "tr": "kira",
    "pronunciation": "vuok-ra",
    "type": "isim",
    "level": "A2",
    "topic": "housing",
    "exampleFi": "Vuokra on yhdeksänsataa euroa kuukaudessa.",
    "exampleTr": "Kira ayda dokuz yüz euro.",
    "related": [
      "vuokranantaja",
      "maksaa"
    ],
    "expressions": [
      "vuokra sisältää veden — kira su dahil"
    ]
  },
  {
    "id": "v-housing-3",
    "fi": "vuokranantaja",
    "tr": "ev sahibi",
    "pronunciation": "vuok-ran-an-ta-ja",
    "type": "isim",
    "level": "B1",
    "topic": "housing",
    "exampleFi": "Vuokranantaja allekirjoitti sopimuksen.",
    "exampleTr": "Ev sahibi sözleşmeyi imzaladı.",
    "related": [
      "vuokralainen",
      "sopimus"
    ],
    "expressions": [
      "ottaa yhteyttä vuokranantajaan — ev sahibine ulaşmak"
    ]
  },
  {
    "id": "v-housing-4",
    "fi": "kerros",
    "tr": "kat",
    "pronunciation": "ker-ros",
    "type": "isim",
    "level": "A2",
    "topic": "housing",
    "exampleFi": "Asun kolmannessa kerroksessa.",
    "exampleTr": "Üçüncü katta oturuyorum.",
    "related": [
      "hissi",
      "kerrostalo"
    ],
    "expressions": [
      "ylimmässä kerroksessa — en üst katta"
    ]
  },
  {
    "id": "v-housing-5",
    "fi": "hissi",
    "tr": "asansör",
    "pronunciation": "his-si",
    "type": "isim",
    "level": "A2",
    "topic": "housing",
    "exampleFi": "Hissi on rikki.",
    "exampleTr": "Asansör bozuk.",
    "related": [
      "portaat",
      "kerros"
    ],
    "expressions": [
      "hissillä — asansörle"
    ]
  },
  {
    "id": "v-housing-6",
    "fi": "parveke",
    "tr": "balkon",
    "pronunciation": "par-ve-ke",
    "type": "isim",
    "level": "A2",
    "topic": "housing",
    "exampleFi": "Asunnossa on lasitettu parveke.",
    "exampleTr": "Dairede camlı balkon var.",
    "related": [
      "asunto",
      "ulko"
    ],
    "expressions": [
      "parvekkeella — balkonda"
    ]
  },
  {
    "id": "v-housing-7",
    "fi": "kylpyhuone",
    "tr": "banyo",
    "pronunciation": "kül-pü-hu-o-ne",
    "type": "isim",
    "level": "A1",
    "topic": "housing",
    "exampleFi": "Kylpyhuone on pieni mutta siisti.",
    "exampleTr": "Banyo küçük ama temiz.",
    "related": [
      "keittiö",
      "suihku"
    ],
    "expressions": [
      "kylpyhuone ja sauna — banyo ve sauna"
    ]
  },
  {
    "id": "v-housing-8",
    "fi": "keittiö",
    "tr": "mutfak",
    "pronunciation": "keit-ti-ö",
    "type": "isim",
    "level": "A1",
    "topic": "housing",
    "exampleFi": "Keittiössä on uusi liesi.",
    "exampleTr": "Mutfakta yeni ocak var.",
    "related": [
      "jääkaappi",
      "olohuone"
    ],
    "expressions": [
      "avokeittiö — açık mutfak"
    ]
  },
  {
    "id": "v-housing-9",
    "fi": "makuuhuone",
    "tr": "yatak odası",
    "pronunciation": "ma-kuu-hu-o-ne",
    "type": "isim",
    "level": "A1",
    "topic": "housing",
    "exampleFi": "Makuuhuoneessa on kaksi ikkunaa.",
    "exampleTr": "Yatak odasında iki pencere var.",
    "related": [
      "sänky",
      "olohuone"
    ],
    "expressions": [
      "makuuhuoneen koko — yatak odasının boyutu"
    ]
  },
  {
    "id": "v-housing-10",
    "fi": "olohuone",
    "tr": "oturma odası",
    "pronunciation": "o-lo-hu-o-ne",
    "type": "isim",
    "level": "A1",
    "topic": "housing",
    "exampleFi": "Olohuone on valoisa.",
    "exampleTr": "Oturma odası aydınlık.",
    "related": [
      "sohva",
      "keittiö"
    ],
    "expressions": [
      "olohuoneessa — oturma odasında"
    ]
  },
  {
    "id": "v-housing-11",
    "fi": "neliö",
    "tr": "metrekare",
    "pronunciation": "ne-li-ö",
    "type": "isim",
    "level": "A2",
    "topic": "housing",
    "exampleFi": "Asunto on neljäkymmentä neliötä.",
    "exampleTr": "Daire kırk metrekare.",
    "related": [
      "metri",
      "koko"
    ],
    "expressions": [
      "neliömetri — metrekare"
    ]
  },
  {
    "id": "v-housing-12",
    "fi": "sopimus",
    "tr": "sözleşme",
    "pronunciation": "so-pi-mus",
    "type": "isim",
    "level": "A2",
    "topic": "housing",
    "exampleFi": "Luen sopimuksen ennen allekirjoitusta.",
    "exampleTr": "İmzadan önce sözleşmeyi okurum.",
    "related": [
      "allekirjoittaa",
      "vuokra"
    ],
    "expressions": [
      "tehdä sopimus — sözleşme yapmak"
    ]
  },
  {
    "id": "v-housing-13",
    "fi": "muuttaa",
    "tr": "taşınmak",
    "pronunciation": "muut-taa",
    "type": "fiil",
    "level": "A2",
    "topic": "housing",
    "exampleFi": "Muutamme uuteen asuntoon ensi kuussa.",
    "exampleTr": "Gelecek ay yeni daireye taşınıyoruz.",
    "related": [
      "muutto",
      "asua"
    ],
    "expressions": [
      "muuttaa pois — taşınıp gitmek"
    ]
  },
  {
    "id": "v-housing-14",
    "fi": "taloyhtiö",
    "tr": "apartman yönetimi",
    "pronunciation": "ta-lo-üh-ti-ö",
    "type": "isim",
    "level": "B1",
    "topic": "housing",
    "exampleFi": "Taloyhtiö vastaa korjauksista.",
    "exampleTr": "Apartman yönetimi onarımlardan sorumlu.",
    "related": [
      "huoltoyhtiö",
      "isännöitsijä"
    ],
    "expressions": [
      "taloyhtiön kokous — apartman yönetim toplantısı"
    ]
  },
  {
    "id": "v-housing-15",
    "fi": "naapuri",
    "tr": "komşu",
    "pronunciation": "naa-pu-ri",
    "type": "isim",
    "level": "A1",
    "topic": "housing",
    "exampleFi": "Naapurini on mukava.",
    "exampleTr": "Komşum cana yakın.",
    "related": [
      "naapurusto",
      "ystävä"
    ],
    "expressions": [
      "hyvät naapurit — iyi komşular"
    ]
  },
  {
    "id": "v-housing-16",
    "fi": "siisti",
    "tr": "temiz / derli toplu",
    "pronunciation": "siis-ti",
    "type": "sıfat",
    "level": "A2",
    "topic": "housing",
    "exampleFi": "Asunto on hyvin siisti.",
    "exampleTr": "Daire çok temiz.",
    "related": [
      "puhdas",
      "siivota"
    ],
    "expressions": [
      "siisti ja rauhallinen — temiz ve sakin"
    ]
  },
  {
    "id": "v-furniture-1",
    "fi": "tuoli",
    "tr": "sandalye",
    "pronunciation": "tuo-li",
    "type": "isim",
    "level": "A0",
    "topic": "furniture",
    "exampleFi": "Voinko istua tälle tuolille?",
    "exampleTr": "Bu sandalyeye oturabilir miyim?",
    "related": [
      "pöytä",
      "istua"
    ],
    "expressions": [
      "istua tuolilla — sandalyede oturmak"
    ]
  },
  {
    "id": "v-furniture-2",
    "fi": "sänky",
    "tr": "yatak",
    "pronunciation": "sän-kü",
    "type": "isim",
    "level": "A0",
    "topic": "furniture",
    "exampleFi": "Sänky on liian kova.",
    "exampleTr": "Yatak çok sert.",
    "related": [
      "tyyny",
      "peitto"
    ],
    "expressions": [
      "mennä sänkyyn — yatağa girmek"
    ]
  },
  {
    "id": "v-furniture-3",
    "fi": "sohva",
    "tr": "kanepe",
    "pronunciation": "soh-va",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Sohva on olohuoneessa.",
    "exampleTr": "Kanepe oturma odasında.",
    "related": [
      "tuoli",
      "olohuone"
    ],
    "expressions": [
      "nukkua sohvalla — kanepede uyumak"
    ]
  },
  {
    "id": "v-furniture-4",
    "fi": "kaappi",
    "tr": "dolap",
    "pronunciation": "kaap-pi",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Vaatteet ovat kaapissa.",
    "exampleTr": "Kıyafetler dolapta.",
    "related": [
      "hylly",
      "laatikko"
    ],
    "expressions": [
      "vaatekaappi — gardırop"
    ]
  },
  {
    "id": "v-furniture-5",
    "fi": "hylly",
    "tr": "raf",
    "pronunciation": "hül-lü",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Kirjat ovat hyllyllä.",
    "exampleTr": "Kitaplar rafta.",
    "related": [
      "kaappi",
      "kirja"
    ],
    "expressions": [
      "kirjahylly — kitaplık"
    ]
  },
  {
    "id": "v-furniture-6",
    "fi": "lamppu",
    "tr": "lamba",
    "pronunciation": "lam-pu",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Sytytä lamppu, kiitos.",
    "exampleTr": "Lambayı yak, lütfen.",
    "related": [
      "valo",
      "pöytä"
    ],
    "expressions": [
      "kattolamppu — tavan lambası"
    ]
  },
  {
    "id": "v-furniture-7",
    "fi": "matto",
    "tr": "halı",
    "pronunciation": "mat-to",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Matto on pehmeä.",
    "exampleTr": "Halı yumuşak.",
    "related": [
      "lattia",
      "pehmeä"
    ],
    "expressions": [
      "villamatto — yün halı"
    ]
  },
  {
    "id": "v-furniture-8",
    "fi": "peili",
    "tr": "ayna",
    "pronunciation": "pei-li",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Katson itseäni peilistä.",
    "exampleTr": "Aynada kendime bakıyorum.",
    "related": [
      "kylpyhuone",
      "nähdä"
    ],
    "expressions": [
      "peilikuva — ayna görüntüsü"
    ]
  },
  {
    "id": "v-furniture-9",
    "fi": "verho",
    "tr": "perde",
    "pronunciation": "ver-ho",
    "type": "isim",
    "level": "A2",
    "topic": "furniture",
    "exampleFi": "Sulje verhot, ulkona on valoisaa.",
    "exampleTr": "Perdeleri kapat, dışarısı aydınlık.",
    "related": [
      "ikkuna",
      "valo"
    ],
    "expressions": [
      "avata verhot — perdeleri açmak"
    ]
  },
  {
    "id": "v-furniture-10",
    "fi": "jääkaappi",
    "tr": "buzdolabı",
    "pronunciation": "jää-kaap-pi",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Maito on jääkaapissa.",
    "exampleTr": "Süt buzdolabında.",
    "related": [
      "keittiö",
      "pakastin"
    ],
    "expressions": [
      "laittaa jääkaappiin — buzdolabına koymak"
    ]
  },
  {
    "id": "v-furniture-11",
    "fi": "pesukone",
    "tr": "çamaşır makinesi",
    "pronunciation": "pe-su-ko-ne",
    "type": "isim",
    "level": "A2",
    "topic": "furniture",
    "exampleFi": "Pesukone on kylpyhuoneessa.",
    "exampleTr": "Çamaşır makinesi banyoda.",
    "related": [
      "pyykki",
      "kuivausrumpu"
    ],
    "expressions": [
      "pestä pyykkiä — çamaşır yıkamak"
    ]
  },
  {
    "id": "v-furniture-12",
    "fi": "astia",
    "tr": "kap / tabak",
    "pronunciation": "as-tia",
    "type": "isim",
    "level": "A2",
    "topic": "furniture",
    "exampleFi": "Laita astiat pöytään.",
    "exampleTr": "Tabakları masaya koy.",
    "related": [
      "lautanen",
      "lasi"
    ],
    "expressions": [
      "astianpesukone — bulaşık makinesi"
    ]
  },
  {
    "id": "v-furniture-13",
    "fi": "haarukka",
    "tr": "çatal",
    "pronunciation": "haa-ruk-ka",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Tarvitsen haarukan.",
    "exampleTr": "Çatala ihtiyacım var.",
    "related": [
      "veitsi",
      "lusikka"
    ],
    "expressions": [
      "haarukka ja veitsi — çatal ve bıçak"
    ]
  },
  {
    "id": "v-furniture-14",
    "fi": "veitsi",
    "tr": "bıçak",
    "pronunciation": "veit-si",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Veitsi on terävä.",
    "exampleTr": "Bıçak keskin.",
    "related": [
      "haarukka",
      "leikata"
    ],
    "expressions": [
      "leipäveitsi — ekmek bıçağı"
    ]
  },
  {
    "id": "v-furniture-15",
    "fi": "lusikka",
    "tr": "kaşık",
    "pronunciation": "lu-sik-ka",
    "type": "isim",
    "level": "A1",
    "topic": "furniture",
    "exampleFi": "Syön keittoa lusikalla.",
    "exampleTr": "Çorbayı kaşıkla içiyorum.",
    "related": [
      "haarukka",
      "keitto"
    ],
    "expressions": [
      "teelusikka — çay kaşığı"
    ]
  },
  {
    "id": "v-furniture-16",
    "fi": "siivota",
    "tr": "temizlik yapmak",
    "pronunciation": "sii-vo-ta",
    "type": "fiil",
    "level": "A2",
    "topic": "furniture",
    "exampleFi": "Siivoan kotini lauantaina.",
    "exampleTr": "Cumartesi evimi temizlerim.",
    "related": [
      "siisti",
      "imuri"
    ],
    "expressions": [
      "siivota huone — odayı temizlemek"
    ]
  },
  {
    "id": "v-transport-1",
    "fi": "auto",
    "tr": "araba",
    "pronunciation": "au-to",
    "type": "isim",
    "level": "A0",
    "topic": "transport",
    "exampleFi": "Autoni on punainen.",
    "exampleTr": "Arabam kırmızı.",
    "related": [
      "ajaa",
      "bensiini"
    ],
    "expressions": [
      "autolla — arabayla"
    ]
  },
  {
    "id": "v-transport-2",
    "fi": "bussi",
    "tr": "otobüs",
    "pronunciation": "bus-si",
    "type": "isim",
    "level": "A0",
    "topic": "transport",
    "exampleFi": "Bussi tulee viiden minuutin päästä.",
    "exampleTr": "Otobüs beş dakika sonra geliyor.",
    "related": [
      "pysäkki",
      "juna"
    ],
    "expressions": [
      "bussilla — otobüsle"
    ]
  },
  {
    "id": "v-transport-3",
    "fi": "juna",
    "tr": "tren",
    "pronunciation": "ju-na",
    "type": "isim",
    "level": "A0",
    "topic": "transport",
    "exampleFi": "Juna lähtee raiteelta neljä.",
    "exampleTr": "Tren dördüncü perondan kalkıyor.",
    "related": [
      "asema",
      "bussi"
    ],
    "expressions": [
      "junalla — trenle"
    ]
  },
  {
    "id": "v-transport-4",
    "fi": "polkupyörä",
    "tr": "bisiklet",
    "pronunciation": "pol-ku-pü-rä",
    "type": "isim",
    "level": "A1",
    "topic": "transport",
    "exampleFi": "Ajan polkupyörällä töihin.",
    "exampleTr": "İşe bisikletle giderim.",
    "related": [
      "pyöräillä",
      "kypärä"
    ],
    "expressions": [
      "pyöräily — bisiklet sürmek"
    ]
  },
  {
    "id": "v-transport-5",
    "fi": "lentokone",
    "tr": "uçak",
    "pronunciation": "len-to-ko-ne",
    "type": "isim",
    "level": "A1",
    "topic": "transport",
    "exampleFi": "Lentokone laskeutuu kello kymmenen.",
    "exampleTr": "Uçak saat onda iniyor.",
    "related": [
      "lentokenttä",
      "lentää"
    ],
    "expressions": [
      "lentokoneella — uçakla"
    ]
  },
  {
    "id": "v-transport-6",
    "fi": "laiva",
    "tr": "gemi",
    "pronunciation": "lai-va",
    "type": "isim",
    "level": "A1",
    "topic": "transport",
    "exampleFi": "Laiva matkaa Tukholmaan.",
    "exampleTr": "Gemi Stockholm’e gidiyor.",
    "related": [
      "satama",
      "matka"
    ],
    "expressions": [
      "risteilylaiva — kruvaziyer gemisi"
    ]
  },
  {
    "id": "v-transport-7",
    "fi": "tie",
    "tr": "yol",
    "pronunciation": "tie",
    "type": "isim",
    "level": "A0",
    "topic": "transport",
    "exampleFi": "Tie on jäinen.",
    "exampleTr": "Yol buzlu.",
    "related": [
      "katu",
      "reitti"
    ],
    "expressions": [
      "maantie — karayolu"
    ]
  },
  {
    "id": "v-transport-8",
    "fi": "risteys",
    "tr": "kavşak",
    "pronunciation": "ris-teüs",
    "type": "isim",
    "level": "A2",
    "topic": "transport",
    "exampleFi": "Käänny oikealle seuraavassa risteyksessä.",
    "exampleTr": "Sonraki kavşakta sağa dön.",
    "related": [
      "kääntyä",
      "liikennevalot"
    ],
    "expressions": [
      "risteyksen jälkeen — kavşaktan sonra"
    ]
  },
  {
    "id": "v-transport-9",
    "fi": "liikennevalot",
    "tr": "trafik lambaları",
    "pronunciation": "lii-ken-ne-va-lot",
    "type": "isim",
    "level": "A2",
    "topic": "transport",
    "exampleFi": "Odota, kunnes liikennevalot vaihtuvat.",
    "exampleTr": "Trafik lambaları değişene kadar bekle.",
    "related": [
      "valo",
      "liikenne"
    ],
    "expressions": [
      "punaiset valot — kırmızı ışık"
    ]
  },
  {
    "id": "v-transport-10",
    "fi": "pysäköinti",
    "tr": "park etme",
    "pronunciation": "pü-sä-köin-ti",
    "type": "isim",
    "level": "A2",
    "topic": "transport",
    "exampleFi": "Pysäköinti on maksutonta.",
    "exampleTr": "Park etmek ücretsiz.",
    "related": [
      "parkkipaikka",
      "pysäköidä"
    ],
    "expressions": [
      "pysäköintialue — park alanı"
    ]
  },
  {
    "id": "v-transport-11",
    "fi": "ajaa",
    "tr": "sürmek",
    "pronunciation": "a-jaa",
    "type": "fiil",
    "level": "A0",
    "topic": "transport",
    "exampleFi": "Ajan töihin joka päivä.",
    "exampleTr": "Her gün işe araba sürerim.",
    "related": [
      "kuljettaja",
      "auto"
    ],
    "expressions": [
      "ajaa autoa — araba sürmek"
    ]
  },
  {
    "id": "v-transport-12",
    "fi": "matkustaa",
    "tr": "seyahat etmek",
    "pronunciation": "mat-kus-taa",
    "type": "fiil",
    "level": "A2",
    "topic": "transport",
    "exampleFi": "Matkustan mielelläni junalla.",
    "exampleTr": "Trenle seyahat etmeyi severim.",
    "related": [
      "matka",
      "matkustaja"
    ],
    "expressions": [
      "matkustaa ulkomaille — yurt dışına seyahat etmek"
    ]
  },
  {
    "id": "v-transport-13",
    "fi": "kartta",
    "tr": "harita",
    "pronunciation": "kart-ta",
    "type": "isim",
    "level": "A1",
    "topic": "transport",
    "exampleFi": "Katsokaa karttaa yhdessä.",
    "exampleTr": "Birlikte haritaya bakın.",
    "related": [
      "reitti",
      "suunta"
    ],
    "expressions": [
      "kartalla — haritada"
    ]
  },
  {
    "id": "v-transport-14",
    "fi": "suunta",
    "tr": "yön",
    "pronunciation": "suun-ta",
    "type": "isim",
    "level": "A2",
    "topic": "transport",
    "exampleFi": "Mihin suuntaan keskusta on?",
    "exampleTr": "Şehir merkezi hangi yönde?",
    "related": [
      "kääntyä",
      "oikea"
    ],
    "expressions": [
      "oikeaan suuntaan — doğru yönde"
    ]
  },
  {
    "id": "v-transport-15",
    "fi": "lähellä",
    "tr": "yakında",
    "pronunciation": "lä-hel-lä",
    "type": "zarf",
    "level": "A1",
    "topic": "transport",
    "exampleFi": "Asema on lähellä.",
    "exampleTr": "İstasyon yakın.",
    "related": [
      "kaukana",
      "vieressä"
    ],
    "expressions": [
      "lähellä keskustaa — merkeze yakın"
    ]
  },
  {
    "id": "v-transport-16",
    "fi": "kaukana",
    "tr": "uzakta",
    "pronunciation": "kau-ka-na",
    "type": "zarf",
    "level": "A1",
    "topic": "transport",
    "exampleFi": "Kauppa ei ole kaukana.",
    "exampleTr": "Market uzak değil.",
    "related": [
      "lähellä",
      "matka"
    ],
    "expressions": [
      "kaukana kotoa — evden uzakta"
    ]
  },
  {
    "id": "v-public-transport-1",
    "fi": "pysäkki",
    "tr": "durak",
    "pronunciation": "pü-säk-ki",
    "type": "isim",
    "level": "A1",
    "topic": "public-transport",
    "exampleFi": "Jää pois seuraavalla pysäkillä.",
    "exampleTr": "Sonraki durakta in.",
    "related": [
      "bussi",
      "odottaa"
    ],
    "expressions": [
      "bussipysäkki — otobüs durağı"
    ]
  },
  {
    "id": "v-public-transport-2",
    "fi": "lippu",
    "tr": "bilet",
    "pronunciation": "lip-pu",
    "type": "isim",
    "level": "A0",
    "topic": "public-transport",
    "exampleFi": "Ostin lipun kännykällä.",
    "exampleTr": "Bileti telefonla aldım.",
    "related": [
      "maksaa",
      "matkakortti"
    ],
    "expressions": [
      "ostaa lippu — bilet almak"
    ]
  },
  {
    "id": "v-public-transport-3",
    "fi": "aikataulu",
    "tr": "tarife",
    "pronunciation": "ai-ka-taulu",
    "type": "isim",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Aikataulu on asemalla.",
    "exampleTr": "Tarife istasyonda.",
    "related": [
      "myöhässä",
      "vuoro"
    ],
    "expressions": [
      "aikataulun mukaan — tarifeye göre"
    ]
  },
  {
    "id": "v-public-transport-4",
    "fi": "reitti",
    "tr": "hat",
    "pronunciation": "reit-ti",
    "type": "isim",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Bussi 55 kulkee eri reittiä.",
    "exampleTr": "55 numaralı otobüs farklı bir hat izliyor.",
    "related": [
      "linja",
      "suunta"
    ],
    "expressions": [
      "paras reitti — en iyi hat"
    ]
  },
  {
    "id": "v-public-transport-5",
    "fi": "metro",
    "tr": "metro",
    "pronunciation": "met-ro",
    "type": "isim",
    "level": "A1",
    "topic": "public-transport",
    "exampleFi": "Metro on nopein tapa mennä keskustaan.",
    "exampleTr": "Metro merkeze gitmenin en hızlı yolu.",
    "related": [
      "juna",
      "asema"
    ],
    "expressions": [
      "metrolla — metroyla"
    ]
  },
  {
    "id": "v-public-transport-6",
    "fi": "raitiovaunu",
    "tr": "tramvay",
    "pronunciation": "rai-tio-vau-nu",
    "type": "isim",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Raitiovaunu numero neljä menee satamaan.",
    "exampleTr": "Dört numaralı tramvay limana gidiyor.",
    "related": [
      "spora",
      "kisko"
    ],
    "expressions": [
      "ratikalla — tramvayla"
    ]
  },
  {
    "id": "v-public-transport-7",
    "fi": "asema",
    "tr": "istasyon",
    "pronunciation": "a-se-ma",
    "type": "isim",
    "level": "A0",
    "topic": "public-transport",
    "exampleFi": "Tapaan sinut asemalla.",
    "exampleTr": "Seninle istasyonda buluşurum.",
    "related": [
      "juna",
      "laituri"
    ],
    "expressions": [
      "rautatieasema — tren istasyonu"
    ]
  },
  {
    "id": "v-public-transport-8",
    "fi": "vaihtaa",
    "tr": "değiştirmek / aktarma yapmak",
    "pronunciation": "vaih-taa",
    "type": "fiil",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Vaihda junaa Pasilassa.",
    "exampleTr": "Pasila’da trene aktarma yap.",
    "related": [
      "vaihto",
      "linja"
    ],
    "expressions": [
      "vaihtaa bussia — otobüs değiştirmek"
    ]
  },
  {
    "id": "v-public-transport-9",
    "fi": "kuulutus",
    "tr": "anons",
    "pronunciation": "kuu-lu-tus",
    "type": "isim",
    "level": "B1",
    "topic": "public-transport",
    "exampleFi": "Kuulutus kertoi myöhästymisestä.",
    "exampleTr": "Anons gecikmeyi bildirdi.",
    "related": [
      "kuulla",
      "ilmoitus"
    ],
    "expressions": [
      "kuulutus asemalla — istasyondaki anons"
    ]
  },
  {
    "id": "v-public-transport-10",
    "fi": "myöhässä",
    "tr": "gecikmiş",
    "pronunciation": "mü-häs-sä",
    "type": "zarf",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Juna on kymmenen minuuttia myöhässä.",
    "exampleTr": "Tren on dakika gecikmiş.",
    "related": [
      "myöhästyä",
      "aikataulu"
    ],
    "expressions": [
      "olla myöhässä — gecikmiş olmak"
    ]
  },
  {
    "id": "v-public-transport-11",
    "fi": "satama",
    "tr": "liman",
    "pronunciation": "sa-ta-ma",
    "type": "isim",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Laiva lähtee satamasta kahdeksalta.",
    "exampleTr": "Gemi limandan sekizde kalkıyor.",
    "related": [
      "laiva",
      "terminaali"
    ],
    "expressions": [
      "länsisatama — batı limanı"
    ]
  },
  {
    "id": "v-public-transport-12",
    "fi": "terminaali",
    "tr": "terminal",
    "pronunciation": "ter-mi-naa-li",
    "type": "isim",
    "level": "B1",
    "topic": "public-transport",
    "exampleFi": "Bussi lähtee terminaalista.",
    "exampleTr": "Otobüs terminalden kalkıyor.",
    "related": [
      "satama",
      "lentokenttä"
    ],
    "expressions": [
      "linja-autoasema — otogar"
    ]
  },
  {
    "id": "v-public-transport-13",
    "fi": "kertalippu",
    "tr": "tek bilet",
    "pronunciation": "ker-ta-lip-pu",
    "type": "isim",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Ostan kertalipun.",
    "exampleTr": "Tek bilet alıyorum.",
    "related": [
      "kausilippu",
      "lippu"
    ],
    "expressions": [
      "kertalippu ja kausilippu — tek bilet ve abonman"
    ]
  },
  {
    "id": "v-public-transport-14",
    "fi": "kausilippu",
    "tr": "abonman kartı",
    "pronunciation": "kau-si-lip-pu",
    "type": "isim",
    "level": "B1",
    "topic": "public-transport",
    "exampleFi": "Kausilippu on halvempi kuin kertaliput.",
    "exampleTr": "Abonman, tek biletlerden daha ucuz.",
    "related": [
      "kertalippu",
      "matkakortti"
    ],
    "expressions": [
      "kuukausilippu — aylık abonman"
    ]
  },
  {
    "id": "v-public-transport-15",
    "fi": "matkakortti",
    "tr": "ulaşım kartı",
    "pronunciation": "mat-ka-kort-ti",
    "type": "isim",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Lataa matkakortti.",
    "exampleTr": "Ulaşım kartına yükleme yap.",
    "related": [
      "kortti",
      "ladata"
    ],
    "expressions": [
      "ladata matkakortti — ulaşım kartına yükleme yapmak"
    ]
  },
  {
    "id": "v-public-transport-16",
    "fi": "nousta",
    "tr": "binmek",
    "pronunciation": "nous-ta",
    "type": "fiil",
    "level": "A2",
    "topic": "public-transport",
    "exampleFi": "Nouse kyytiin seuraavalla pysäkillä.",
    "exampleTr": "Sonraki durakta bin.",
    "related": [
      "nousta kyytiin",
      "jäädä pois"
    ],
    "expressions": [
      "nousta bussiin — otobüse binmek"
    ]
  },
  {
    "id": "v-health-1",
    "fi": "terveys",
    "tr": "sağlık",
    "pronunciation": "ter-veüs",
    "type": "isim",
    "level": "A2",
    "topic": "health",
    "exampleFi": "Terveys on tärkeintä.",
    "exampleTr": "Sağlık en önemlisidir.",
    "related": [
      "terve",
      "sairas"
    ],
    "expressions": [
      "terveydenhuolto — sağlık hizmeti"
    ]
  },
  {
    "id": "v-health-2",
    "fi": "sairas",
    "tr": "hasta",
    "pronunciation": "sai-ras",
    "type": "sıfat",
    "level": "A0",
    "topic": "health",
    "exampleFi": "Olen sairas tänään.",
    "exampleTr": "Bugün hastayım.",
    "related": [
      "sairaus",
      "kipu"
    ],
    "expressions": [
      "olla sairas — hasta olmak"
    ]
  },
  {
    "id": "v-health-3",
    "fi": "lääkäri",
    "tr": "doktor",
    "pronunciation": "lää-kä-ri",
    "type": "isim",
    "level": "A0",
    "topic": "health",
    "exampleFi": "Varaan ajan lääkäriltä.",
    "exampleTr": "Doktordan randevu alıyorum.",
    "related": [
      "hoitaja",
      "vastaanotto"
    ],
    "expressions": [
      "mennä lääkäriin — doktora gitmek"
    ]
  },
  {
    "id": "v-health-4",
    "fi": "hoitaja",
    "tr": "hemşire",
    "pronunciation": "hoi-ta-ja",
    "type": "isim",
    "level": "A1",
    "topic": "health",
    "exampleFi": "Hoitaja otti verikokeen.",
    "exampleTr": "Hemşire kan aldı.",
    "related": [
      "lääkäri",
      "hoito"
    ],
    "expressions": [
      "sairaanhoitaja — hemşire"
    ]
  },
  {
    "id": "v-health-5",
    "fi": "sairaala",
    "tr": "hastane",
    "pronunciation": "sai-raa-la",
    "type": "isim",
    "level": "A1",
    "topic": "health",
    "exampleFi": "Sairaala on lähellä kotia.",
    "exampleTr": "Hastane eve yakın.",
    "related": [
      "terveyskeskus",
      "ensiapu"
    ],
    "expressions": [
      "mennä sairaalaan — hastaneye gitmek"
    ]
  },
  {
    "id": "v-health-6",
    "fi": "terveyskeskus",
    "tr": "sağlık merkezi",
    "pronunciation": "ter-veüs-kes-kus",
    "type": "isim",
    "level": "A2",
    "topic": "health",
    "exampleFi": "Soita terveyskeskukseen aamulla.",
    "exampleTr": "Sabah sağlık merkezini ara.",
    "related": [
      "sairaala",
      "ajanvaraus"
    ],
    "expressions": [
      "terveyskeskuksen ajanvaraus — sağlık merkezi randevu hattı"
    ]
  },
  {
    "id": "v-health-7",
    "fi": "ajanvaraus",
    "tr": "randevu",
    "pronunciation": "a-jan-va-raus",
    "type": "isim",
    "level": "A2",
    "topic": "health",
    "exampleFi": "Tarvitsen ajanvarauksen.",
    "exampleTr": "Randevuya ihtiyacım var.",
    "related": [
      "varata",
      "aika"
    ],
    "expressions": [
      "varata aika — randevu almak"
    ]
  },
  {
    "id": "v-health-8",
    "fi": "oire",
    "tr": "belirti",
    "pronunciation": "oi-re",
    "type": "isim",
    "level": "B1",
    "topic": "health",
    "exampleFi": "Mitkä ovat oireet?",
    "exampleTr": "Belirtiler neler?",
    "related": [
      "sairaus",
      "flunssa"
    ],
    "expressions": [
      "oireita ja löydöksiä — belirtiler ve bulgular"
    ]
  },
  {
    "id": "v-health-9",
    "fi": "kuume",
    "tr": "ateş",
    "pronunciation": "kuu-me",
    "type": "isim",
    "level": "A2",
    "topic": "health",
    "exampleFi": "Minulla on korkea kuume.",
    "exampleTr": "Yüksek ateşim var.",
    "related": [
      "flunssa",
      "sairas"
    ],
    "expressions": [
      "kuume nousee — ateş yükseliyor"
    ]
  },
  {
    "id": "v-health-10",
    "fi": "kipu",
    "tr": "ağrı",
    "pronunciation": "ki-pu",
    "type": "isim",
    "level": "A2",
    "topic": "health",
    "exampleFi": "Minulla on kipua selässä.",
    "exampleTr": "Sırtımda ağrı var.",
    "related": [
      "särkyä",
      "kipulääke"
    ],
    "expressions": [
      "kipu on kova — ağrı şiddetli"
    ]
  },
  {
    "id": "v-health-11",
    "fi": "resepti",
    "tr": "reçete",
    "pronunciation": "re-sep-ti",
    "type": "isim",
    "level": "A2",
    "topic": "health",
    "exampleFi": "Lääkäri kirjoitti reseptin.",
    "exampleTr": "Doktor reçete yazdı.",
    "related": [
      "lääke",
      "apteekki"
    ],
    "expressions": [
      "reseptilääke — reçeteli ilaç"
    ]
  },
  {
    "id": "v-health-12",
    "fi": "tutkimus",
    "tr": "tetkik / inceleme",
    "pronunciation": "tut-ki-mus",
    "type": "isim",
    "level": "B1",
    "topic": "health",
    "exampleFi": "Tutkimus tehdään huomenna.",
    "exampleTr": "Tetkik yarın yapılacak.",
    "related": [
      "tutkia",
      "verikoe"
    ],
    "expressions": [
      "laboratoriotutkimus — laboratuvar tetkiki"
    ]
  },
  {
    "id": "v-health-13",
    "fi": "verikoe",
    "tr": "kan testi",
    "pronunciation": "ve-ri-koe",
    "type": "isim",
    "level": "B1",
    "topic": "health",
    "exampleFi": "Verikoe otetaan aamulla.",
    "exampleTr": "Kan testi sabah alınır.",
    "related": [
      "tutkimus",
      "laboratorio"
    ],
    "expressions": [
      "verikoe ja röntgen — kan testi ve röntgen"
    ]
  },
  {
    "id": "v-health-14",
    "fi": "rokote",
    "tr": "aşı",
    "pronunciation": "ro-kot-te",
    "type": "isim",
    "level": "B1",
    "topic": "health",
    "exampleFi": "Ota influenssarokote.",
    "exampleTr": "Grip aşısı ol.",
    "related": [
      "rokottaa",
      "terveys"
    ],
    "expressions": [
      "rokotusohjelma — aşı programı"
    ]
  },
  {
    "id": "v-health-15",
    "fi": "parantua",
    "tr": "iyileşmek",
    "pronunciation": "pa-ran-tua",
    "type": "fiil",
    "level": "B1",
    "topic": "health",
    "exampleFi": "Toivottavasti paranet pian.",
    "exampleTr": "Umarım yakında iyileşirsin.",
    "related": [
      "parantaa",
      "terve"
    ],
    "expressions": [
      "parantua nopeasti — hızla iyileşmek"
    ]
  },
  {
    "id": "v-health-16",
    "fi": "ensiapu",
    "tr": "ilk yardım",
    "pronunciation": "en-si-a-pu",
    "type": "isim",
    "level": "B1",
    "topic": "health",
    "exampleFi": "Tarvitsemme ensiapua!",
    "exampleTr": "İlk yardıma ihtiyacımız var!",
    "related": [
      "hätänumero",
      "apua"
    ],
    "expressions": [
      "ensiapukoulutus — ilk yardım eğitimi"
    ]
  },
  {
    "id": "v-pharmacy-1",
    "fi": "apteekki",
    "tr": "eczane",
    "pronunciation": "ap-teek-ki",
    "type": "isim",
    "level": "A1",
    "topic": "pharmacy",
    "exampleFi": "Missä on lähin apteekki?",
    "exampleTr": "En yakın eczane nerede?",
    "related": [
      "lääke",
      "farmaseutti"
    ],
    "expressions": [
      "apteekin aukioloajat — eczanenin açılış saatleri"
    ]
  },
  {
    "id": "v-pharmacy-2",
    "fi": "lääke",
    "tr": "ilaç",
    "pronunciation": "lää-ke",
    "type": "isim",
    "level": "A1",
    "topic": "pharmacy",
    "exampleFi": "Ota lääke ruoan jälkeen.",
    "exampleTr": "İlacı yemekten sonra al.",
    "related": [
      "resepti",
      "tabletti"
    ],
    "expressions": [
      "reseptilääke — reçeteli ilaç"
    ]
  },
  {
    "id": "v-pharmacy-3",
    "fi": "särkylääke",
    "tr": "ağrı kesici",
    "pronunciation": "sär-kü-lää-ke",
    "type": "isim",
    "level": "A2",
    "topic": "pharmacy",
    "exampleFi": "Tarvitsetko särkylääkettä?",
    "exampleTr": "Ağrı kesiciye ihtiyacın var mı?",
    "related": [
      "kipu",
      "lääke"
    ],
    "expressions": [
      "ottaa särkylääkettä — ağrı kesici almak"
    ]
  },
  {
    "id": "v-pharmacy-4",
    "fi": "annos",
    "tr": "doz",
    "pronunciation": "an-nos",
    "type": "isim",
    "level": "B1",
    "topic": "pharmacy",
    "exampleFi": "Ota yksi annos kaksi kertaa päivässä.",
    "exampleTr": "Günde iki kez bir doz al.",
    "related": [
      "tabletti",
      "ohje"
    ],
    "expressions": [
      "päiväannos — günlük doz"
    ]
  },
  {
    "id": "v-pharmacy-5",
    "fi": "tabletti",
    "tr": "tablet",
    "pronunciation": "tab-let-ti",
    "type": "isim",
    "level": "A2",
    "topic": "pharmacy",
    "exampleFi": "Nielemä yksi tabletti.",
    "exampleTr": "Bir tablet yut.",
    "related": [
      "kapseli",
      "annos"
    ],
    "expressions": [
      "purutabletti — çiğneme tableti"
    ]
  },
  {
    "id": "v-pharmacy-6",
    "fi": "voide",
    "tr": "merhem / krem",
    "pronunciation": "voi-de",
    "type": "isim",
    "level": "B1",
    "topic": "pharmacy",
    "exampleFi": "Levitä voidetta iholle.",
    "exampleTr": "Kremi cilde sür.",
    "related": [
      "rasva",
      "iho"
    ],
    "expressions": [
      "kortisonivoide — kortizonlu krem"
    ]
  },
  {
    "id": "v-pharmacy-7",
    "fi": "side",
    "tr": "bandaj",
    "pronunciation": "si-de",
    "type": "isim",
    "level": "B1",
    "topic": "pharmacy",
    "exampleFi": "Laita side haavan päälle.",
    "exampleTr": "Bandajı yaranın üstüne koy.",
    "related": [
      "laastari",
      "haava"
    ],
    "expressions": [
      "sideharso — gazlı bez"
    ]
  },
  {
    "id": "v-pharmacy-8",
    "fi": "vitamiini",
    "tr": "vitamin",
    "pronunciation": "vi-ta-mii-ni",
    "type": "isim",
    "level": "A2",
    "topic": "pharmacy",
    "exampleFi": "Ostan D-vitamiinia talvella.",
    "exampleTr": "Kışın D vitamini alırım.",
    "related": [
      "ravinne",
      "terveys"
    ],
    "expressions": [
      "D-vitamiini — D vitamini"
    ]
  },
  {
    "id": "v-pharmacy-9",
    "fi": "farmaseutti",
    "tr": "eczacı",
    "pronunciation": "far-ma-seut-ti",
    "type": "isim",
    "level": "B1",
    "topic": "pharmacy",
    "exampleFi": "Farmaseutti neuvoi minua.",
    "exampleTr": "Eczacı bana danışmanlık yaptı.",
    "related": [
      "apteekki",
      "neuvo"
    ],
    "expressions": [
      "kysy farmaseutilta — eczacıya sor"
    ]
  },
  {
    "id": "v-pharmacy-10",
    "fi": "käsikauppa",
    "tr": "reçetesiz satış",
    "pronunciation": "kä-si-kaup-pa",
    "type": "isim",
    "level": "B1",
    "topic": "pharmacy",
    "exampleFi": "Tämä lääke on käsikaupassa.",
    "exampleTr": "Bu ilaç reçetesiz satılıyor.",
    "related": [
      "resepti",
      "lääke"
    ],
    "expressions": [
      "käsikauppalääke — reçetesiz ilaç"
    ]
  },
  {
    "id": "v-pharmacy-11",
    "fi": "sivuvaikutus",
    "tr": "yan etki",
    "pronunciation": "si-vu-vai-ku-tus",
    "type": "isim",
    "level": "B2",
    "topic": "pharmacy",
    "exampleFi": "Lääkkeellä voi olla sivuvaikutuksia.",
    "exampleTr": "İlacın yan etkileri olabilir.",
    "related": [
      "vaikutus",
      "lääke"
    ],
    "expressions": [
      "haitallinen sivuvaikutus — zararlı yan etki"
    ]
  },
  {
    "id": "v-pharmacy-12",
    "fi": "resepti",
    "tr": "reçete (ilaç için)",
    "pronunciation": "re-sep-ti",
    "type": "isim",
    "level": "A2",
    "topic": "pharmacy",
    "exampleFi": "Resepti on voimassa vuoden.",
    "exampleTr": "Reçete bir yıl geçerli.",
    "related": [
      "lääkäri",
      "uusia"
    ],
    "expressions": [
      "uusia resepti — reçeteyi yenilemek"
    ]
  },
  {
    "id": "v-pharmacy-13",
    "fi": "uusia",
    "tr": "yenilemek",
    "pronunciation": "uu-sia",
    "type": "fiil",
    "level": "B1",
    "topic": "pharmacy",
    "exampleFi": "Voitko uusia reseptini?",
    "exampleTr": "Reçetemi yenileyebilir misin?",
    "related": [
      "resepti",
      "uusinta"
    ],
    "expressions": [
      "uusia resepti — reçeteyi yenilemek"
    ]
  },
  {
    "id": "v-pharmacy-14",
    "fi": "allergia",
    "tr": "alerji",
    "pronunciation": "al-ler-gia",
    "type": "isim",
    "level": "A2",
    "topic": "pharmacy",
    "exampleFi": "Minulla on penisilliiniallergia.",
    "exampleTr": "Penisilin alerjim var.",
    "related": [
      "allerginen",
      "lääke"
    ],
    "expressions": [
      "allergialääke — alerji ilacı"
    ]
  },
  {
    "id": "v-pharmacy-15",
    "fi": "säilyttää",
    "tr": "saklamak",
    "pronunciation": "säi-lüt-tää",
    "type": "fiil",
    "level": "B2",
    "topic": "pharmacy",
    "exampleFi": "Säilytä lääke viileässä.",
    "exampleTr": "İlacı serin yerde sakla.",
    "related": [
      "säilytys",
      "viileä"
    ],
    "expressions": [
      "säilyttää lasten ulottumattomissa — çocukların erişemeyeceği yerde saklamak"
    ]
  },
  {
    "id": "v-pharmacy-16",
    "fi": "neuvoa",
    "tr": "danışmanlık vermek / tavsiye etmek",
    "pronunciation": "neu-voa",
    "type": "fiil",
    "level": "B1",
    "topic": "pharmacy",
    "exampleFi": "Voitko neuvoa minua?",
    "exampleTr": "Bana yardımcı olabilir misin?",
    "related": [
      "neuvo",
      "opastaa"
    ],
    "expressions": [
      "neuvoa asiakkaita — müşterilere yardım etmek"
    ]
  },
  {
    "id": "v-work-1",
    "fi": "työ",
    "tr": "iş",
    "pronunciation": "tü-ö",
    "type": "isim",
    "level": "A0",
    "topic": "work",
    "exampleFi": "Pidän työstäni.",
    "exampleTr": "İşimi seviyorum.",
    "related": [
      "työpaikka",
      "tehdä"
    ],
    "expressions": [
      "tehdä työtä — iş yapmak"
    ]
  },
  {
    "id": "v-work-2",
    "fi": "työpaikka",
    "tr": "iş yeri",
    "pronunciation": "tü-ö-paik-ka",
    "type": "isim",
    "level": "A1",
    "topic": "work",
    "exampleFi": "Työpaikkani on keskustassa.",
    "exampleTr": "İş yerim merkezde.",
    "related": [
      "työ",
      "työnantaja"
    ],
    "expressions": [
      "etsiä työpaikkaa — iş aramak"
    ]
  },
  {
    "id": "v-work-3",
    "fi": "työntekijä",
    "tr": "çalışan",
    "pronunciation": "tü-ön-te-ki-jä",
    "type": "isim",
    "level": "A2",
    "topic": "work",
    "exampleFi": "Yrityksessä on sata työntekijää.",
    "exampleTr": "Şirkette yüz çalışan var.",
    "related": [
      "työnantaja",
      "kollega"
    ],
    "expressions": [
      "osaava työntekijä — yetkin çalışan"
    ]
  },
  {
    "id": "v-work-4",
    "fi": "työnantaja",
    "tr": "işveren",
    "pronunciation": "tü-ön-an-ta-ja",
    "type": "isim",
    "level": "A2",
    "topic": "work",
    "exampleFi": "Työnantaja tarjoaa koulutusta.",
    "exampleTr": "İşveren eğitim sunuyor.",
    "related": [
      "työntekijä",
      "sopimus"
    ],
    "expressions": [
      "työnantajan velvollisuudet — işverenin yükümlülükleri"
    ]
  },
  {
    "id": "v-work-5",
    "fi": "hakemus",
    "tr": "başvuru",
    "pronunciation": "ha-ke-mus",
    "type": "isim",
    "level": "B1",
    "topic": "work",
    "exampleFi": "Lähetin hakemuksen eilen.",
    "exampleTr": "Başvuruyu dün gönderdim.",
    "related": [
      "hakea",
      "ansioluettelo"
    ],
    "expressions": [
      "työhakemus — iş başvurusu"
    ]
  },
  {
    "id": "v-work-6",
    "fi": "ansioluettelo",
    "tr": "öz geçmiş (CV)",
    "pronunciation": "an-si-o-luet-te-lo",
    "type": "isim",
    "level": "B1",
    "topic": "work",
    "exampleFi": "Päivitä ansioluettelo ennen hakemista.",
    "exampleTr": "Başvurmadan önce CV’yi güncelle.",
    "related": [
      "hakemus",
      "koulutus"
    ],
    "expressions": [
      "lähettää ansioluettelo — CV göndermek"
    ]
  },
  {
    "id": "v-work-7",
    "fi": "haastattelu",
    "tr": "mülakat",
    "pronunciation": "haas-tat-te-lu",
    "type": "isim",
    "level": "B1",
    "topic": "work",
    "exampleFi": "Työhaastattelu on huomenna.",
    "exampleTr": "İş görüşmesi yarın.",
    "related": [
      "haastatella",
      "työ"
    ],
    "expressions": [
      "työhaastattelu — iş görüşmesi"
    ]
  },
  {
    "id": "v-work-8",
    "fi": "palkka",
    "tr": "maaş",
    "pronunciation": "palk-ka",
    "type": "isim",
    "level": "A2",
    "topic": "work",
    "exampleFi": "Palkka maksetaan kuun lopussa.",
    "exampleTr": "Maaş ay sonunda ödenir.",
    "related": [
      "palkkaus",
      "tili"
    ],
    "expressions": [
      "kuukausipalkka — aylık maaş"
    ]
  },
  {
    "id": "v-work-9",
    "fi": "työsopimus",
    "tr": "iş sözleşmesi",
    "pronunciation": "tü-ö-so-pi-mus",
    "type": "isim",
    "level": "B1",
    "topic": "work",
    "exampleFi": "Lue työsopimus huolella.",
    "exampleTr": "İş sözleşmesini dikkatle oku.",
    "related": [
      "sopimus",
      "työnantaja"
    ],
    "expressions": [
      "määräaikainen työsopimus — belirli süreli iş sözleşmesi"
    ]
  },
  {
    "id": "v-work-10",
    "fi": "kokopäivä",
    "tr": "tam zamanlı",
    "pronunciation": "ko-ko-päi-vä",
    "type": "isim",
    "level": "B1",
    "topic": "work",
    "exampleFi": "Etsin kokopäivätyötä.",
    "exampleTr": "Tam zamanlı iş arıyorum.",
    "related": [
      "osapäivä",
      "työ"
    ],
    "expressions": [
      "kokopäivätyö — tam zamanlı iş"
    ]
  },
  {
    "id": "v-work-11",
    "fi": "osapäivä",
    "tr": "yarı zamanlı",
    "pronunciation": "o-sa-päi-vä",
    "type": "isim",
    "level": "B1",
    "topic": "work",
    "exampleFi": "Teen osapäivätyötä.",
    "exampleTr": "Yarı zamanlı çalışıyorum.",
    "related": [
      "kokopäivä",
      "tunti"
    ],
    "expressions": [
      "osapäivätyö — yarı zamanlı iş"
    ]
  },
  {
    "id": "v-work-12",
    "fi": "vuorotyö",
    "tr": "vardiyalı iş",
    "pronunciation": "vuo-ro-tü-ö",
    "type": "isim",
    "level": "B1",
    "topic": "work",
    "exampleFi": "Vuorotyö sopii minulle.",
    "exampleTr": "Vardiyalı iş bana uygun.",
    "related": [
      "yövuoro",
      "aikataulu"
    ],
    "expressions": [
      "kolmivuorotyö — üç vardiyalı çalışma"
    ]
  },
  {
    "id": "v-work-13",
    "fi": "loma",
    "tr": "tatil / izin",
    "pronunciation": "lo-ma",
    "type": "isim",
    "level": "A2",
    "topic": "work",
    "exampleFi": "Pidän lomaa heinäkuussa.",
    "exampleTr": "Temmuzda izin kullanıyorum.",
    "related": [
      "vapaapäivä",
      "vuosiloma"
    ],
    "expressions": [
      "kesäloma — yaz tatili"
    ]
  },
  {
    "id": "v-work-14",
    "fi": "työtön",
    "tr": "işsiz",
    "pronunciation": "tü-ö-tön",
    "type": "sıfat",
    "level": "A2",
    "topic": "work",
    "exampleFi": "Olen tällä hetkellä työtön.",
    "exampleTr": "Şu anda işsizim.",
    "related": [
      "työttömyys",
      "työ"
    ],
    "expressions": [
      "työttömyyskorvaus — işsizlik ödeneği"
    ]
  },
  {
    "id": "v-work-15",
    "fi": "irtisanoutua",
    "tr": "istifa etmek",
    "pronunciation": "ir-ti-sa-nou-tua",
    "type": "fiil",
    "level": "B2",
    "topic": "work",
    "exampleFi": "Hän irtisanoutui töistä.",
    "exampleTr": "İşinden istifa etti.",
    "related": [
      "irtisanoa",
      "työ"
    ],
    "expressions": [
      "irtisanoutua tehtävästä — görevden istifa etmek"
    ]
  },
  {
    "id": "v-work-16",
    "fi": "ammatti",
    "tr": "meslek",
    "pronunciation": "am-mat-ti",
    "type": "isim",
    "level": "A1",
    "topic": "work",
    "exampleFi": "Mikä sinun ammattisi on?",
    "exampleTr": "Mesleğin ne?",
    "related": [
      "työ",
      "koulutus"
    ],
    "expressions": [
      "ammattitaito — mesleki beceri"
    ]
  },
  {
    "id": "v-workplace-1",
    "fi": "kokous",
    "tr": "toplantı",
    "pronunciation": "ko-kous",
    "type": "isim",
    "level": "A2",
    "topic": "workplace",
    "exampleFi": "Kokous alkaa yhdeksältä.",
    "exampleTr": "Toplantı dokuzda başlıyor.",
    "related": [
      "palaveri",
      "esimies"
    ],
    "expressions": [
      "pitää kokous — toplantı yapmak"
    ]
  },
  {
    "id": "v-workplace-2",
    "fi": "esimies",
    "tr": "yönetici / amir",
    "pronunciation": "e-si-mies",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Kysy esimieheltä lupa.",
    "exampleTr": "İzni yöneticinden iste.",
    "related": [
      "johtaja",
      "alaiset"
    ],
    "expressions": [
      "lähiesimies — birinci amir"
    ]
  },
  {
    "id": "v-workplace-3",
    "fi": "kollega",
    "tr": "iş arkadaşı",
    "pronunciation": "kol-le-ga",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Kollegani auttaa minua.",
    "exampleTr": "İş arkadaşım bana yardım ediyor.",
    "related": [
      "työkaveri",
      "tiimi"
    ],
    "expressions": [
      "läheinen kollega — yakın iş arkadaşı"
    ]
  },
  {
    "id": "v-workplace-4",
    "fi": "tehtävä",
    "tr": "görev",
    "pronunciation": "teh-tä-vä",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Tämä tehtävä on kiireellinen.",
    "exampleTr": "Bu görev acil.",
    "related": [
      "työ",
      "vastuu"
    ],
    "expressions": [
      "työtehtävä — iş görevi"
    ]
  },
  {
    "id": "v-workplace-5",
    "fi": "projekti",
    "tr": "proje",
    "pronunciation": "pro-jek-ti",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Projekti valmistuu ensi viikolla.",
    "exampleTr": "Proje gelecek hafta bitiyor.",
    "related": [
      "aikataulu",
      "tiimi"
    ],
    "expressions": [
      "projektin aikataulu — proje takvimi"
    ]
  },
  {
    "id": "v-workplace-6",
    "fi": "sähköposti",
    "tr": "e-posta",
    "pronunciation": "säh-kö-poys-ti",
    "type": "isim",
    "level": "A2",
    "topic": "workplace",
    "exampleFi": "Lähetä sähköposti asiasta.",
    "exampleTr": "Bu konuda e-posta gönder.",
    "related": [
      "viesti",
      "liite"
    ],
    "expressions": [
      "sähköpostiosoite — e-posta adresi"
    ]
  },
  {
    "id": "v-workplace-7",
    "fi": "raportti",
    "tr": "rapor",
    "pronunciation": "ra-port-ti",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Kirjoitan raportin perjantaihin mennessä.",
    "exampleTr": "Raporu cumaya kadar yazacağım.",
    "related": [
      "raportoida",
      "selvitys"
    ],
    "expressions": [
      "kirjoittaa raportti — rapor yazmak"
    ]
  },
  {
    "id": "v-workplace-8",
    "fi": "lounastauko",
    "tr": "öğle arası",
    "pronunciation": "lou-nas-tau-ko",
    "type": "isim",
    "level": "A2",
    "topic": "workplace",
    "exampleFi": "Lounastauko on kello kaksitoista.",
    "exampleTr": "Öğle arası saat on ikide.",
    "related": [
      "kahvitauko",
      "tauko"
    ],
    "expressions": [
      "pitää lounastauko — öğle arası vermek"
    ]
  },
  {
    "id": "v-workplace-9",
    "fi": "etätyö",
    "tr": "uzaktan çalışma",
    "pronunciation": "e-tä-tü-ö",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Teen etätyötä kaksi päivää viikossa.",
    "exampleTr": "Haftada iki gün uzaktan çalışıyorum.",
    "related": [
      "etä",
      "työ"
    ],
    "expressions": [
      "etätyöpäivä — uzaktan çalışma günü"
    ]
  },
  {
    "id": "v-workplace-10",
    "fi": "loma-anomus",
    "tr": "izin talebi",
    "pronunciation": "lo-ma-a-no-mus",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Jätin loma-anomuksen esimiehelle.",
    "exampleTr": "İzin talebini yöneticiye verdim.",
    "related": [
      "loma",
      "hakemus"
    ],
    "expressions": [
      "täyttää loma-anomus — izin talebini doldurmak"
    ]
  },
  {
    "id": "v-workplace-11",
    "fi": "kehityskeskustelu",
    "tr": "performans görüşmesi",
    "pronunciation": "ke-hi-tüs-kes-kus-te-lu",
    "type": "isim",
    "level": "B2",
    "topic": "workplace",
    "exampleFi": "Kehityskeskustelu on kerran vuodessa.",
    "exampleTr": "Performans görüşmesi yılda bir kez.",
    "related": [
      "palaute",
      "esimies"
    ],
    "expressions": [
      "kehityskeskustelu esimiehen kanssa — yöneticiyle performans görüşmesi"
    ]
  },
  {
    "id": "v-workplace-12",
    "fi": "palaute",
    "tr": "geri bildirim",
    "pronunciation": "pa-lau-te",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Kiitos rakentavasta palautteesta.",
    "exampleTr": "Yapıcı geri bildirim için teşekkürler.",
    "related": [
      "palauttaa",
      "arviointi"
    ],
    "expressions": [
      "antaa palautetta — geri bildirim vermek"
    ]
  },
  {
    "id": "v-workplace-13",
    "fi": "kiireinen",
    "tr": "aceleci / yoğun",
    "pronunciation": "kii-rei-nen",
    "type": "sıfat",
    "level": "A2",
    "topic": "workplace",
    "exampleFi": "Olen tänään hyvin kiireinen.",
    "exampleTr": "Bugün çok yoğunum.",
    "related": [
      "kiire",
      "työ"
    ],
    "expressions": [
      "kiireinen aikataulu — yoğun program"
    ]
  },
  {
    "id": "v-workplace-14",
    "fi": "sopia",
    "tr": "anlaşmak / kararlaştırmak",
    "pronunciation": "so-pia",
    "type": "fiil",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Sovitaan tapaaminen huomiselle.",
    "exampleTr": "Yarın için bir toplantı kararlaştıralım.",
    "related": [
      "sopimus",
      "neuvotella"
    ],
    "expressions": [
      "sopia tapaaminen — toplantı kararlaştırmak"
    ]
  },
  {
    "id": "v-workplace-15",
    "fi": "ilmoittaa",
    "tr": "bildirmek",
    "pronunciation": "il-moit-taa",
    "type": "fiil",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Ilmoita poissaolosta hyvissä ajoin.",
    "exampleTr": "Devamsızlığı önceden bildir.",
    "related": [
      "ilmoitus",
      "tiedottaa"
    ],
    "expressions": [
      "ilmoittaa asiasta — konuyu bildirmek"
    ]
  },
  {
    "id": "v-workplace-16",
    "fi": "tiimi",
    "tr": "ekip",
    "pronunciation": "tii-mi",
    "type": "isim",
    "level": "B1",
    "topic": "workplace",
    "exampleFi": "Tiimimme on pieni.",
    "exampleTr": "Ekibimiz küçük.",
    "related": [
      "ryhmä",
      "kollega"
    ],
    "expressions": [
      "tiimityö — ekip çalışması"
    ]
  },
  {
    "id": "v-education-1",
    "fi": "koulu",
    "tr": "okul",
    "pronunciation": "kou-lu",
    "type": "isim",
    "level": "A0",
    "topic": "education",
    "exampleFi": "Koulu alkaa kahdeksalta.",
    "exampleTr": "Okul sekizde başlıyor.",
    "related": [
      "opiskelija",
      "opettaja"
    ],
    "expressions": [
      "peruskoulu — temel okul"
    ]
  },
  {
    "id": "v-education-2",
    "fi": "opiskelija",
    "tr": "öğrenci",
    "pronunciation": "o-pis-ke-li-ja",
    "type": "isim",
    "level": "A1",
    "topic": "education",
    "exampleFi": "Olen suomen kielen opiskelija.",
    "exampleTr": "Fince öğrencisiyim.",
    "related": [
      "opiskella",
      "koulu"
    ],
    "expressions": [
      "vaihto-opiskelija — değişim öğrencisi"
    ]
  },
  {
    "id": "v-education-3",
    "fi": "opettaja",
    "tr": "öğretmen",
    "pronunciation": "o-pet-ta-ja",
    "type": "isim",
    "level": "A0",
    "topic": "education",
    "exampleFi": "Opettaja selittää säännön.",
    "exampleTr": "Öğretmen kuralı açıklıyor.",
    "related": [
      "opettaa",
      "oppilas"
    ],
    "expressions": [
      "suomen kielen opettaja — Fince öğretmeni"
    ]
  },
  {
    "id": "v-education-4",
    "fi": "kurssi",
    "tr": "kurs",
    "pronunciation": "kurs-si",
    "type": "isim",
    "level": "A1",
    "topic": "education",
    "exampleFi": "Ilmoittauduin kurssille.",
    "exampleTr": "Kursa kaydoldum.",
    "related": [
      "oppitunti",
      "koulutus"
    ],
    "expressions": [
      "ilmoittautua kurssille — kursa kaydolmak"
    ]
  },
  {
    "id": "v-education-5",
    "fi": "oppitunti",
    "tr": "ders",
    "pronunciation": "op-pi-tun-ti",
    "type": "isim",
    "level": "A1",
    "topic": "education",
    "exampleFi": "Oppitunti kestää kaksi tuntia.",
    "exampleTr": "Ders iki saat sürüyor.",
    "related": [
      "kurssi",
      "opettaja"
    ],
    "expressions": [
      "oppitunnilla — derste"
    ]
  },
  {
    "id": "v-education-6",
    "fi": "tentti",
    "tr": "sınav",
    "pronunciation": "tent-ti",
    "type": "isim",
    "level": "A2",
    "topic": "education",
    "exampleFi": "Tentti on ensi viikolla.",
    "exampleTr": "Sınav gelecek hafta.",
    "related": [
      "koe",
      "arvosana"
    ],
    "expressions": [
      "läpäistä tentti — sınavı geçmek"
    ]
  },
  {
    "id": "v-education-7",
    "fi": "arvosana",
    "tr": "not",
    "pronunciation": "ar-vo-sa-na",
    "type": "isim",
    "level": "A2",
    "topic": "education",
    "exampleFi": "Sain hyvän arvosanan.",
    "exampleTr": "İyi bir not aldım.",
    "related": [
      "arviointi",
      "tentti"
    ],
    "expressions": [
      "antaa arvosana — not vermek"
    ]
  },
  {
    "id": "v-education-8",
    "fi": "läksy",
    "tr": "ödev",
    "pronunciation": "läk-sü",
    "type": "isim",
    "level": "A1",
    "topic": "education",
    "exampleFi": "Teen läksyt illalla.",
    "exampleTr": "Akşam ödevleri yaparım.",
    "related": [
      "kotitehtävä",
      "opiskella"
    ],
    "expressions": [
      "tehdä läksyt — ödev yapmak"
    ]
  },
  {
    "id": "v-education-9",
    "fi": "koulutus",
    "tr": "eğitim",
    "pronunciation": "kou-lu-tus",
    "type": "isim",
    "level": "B1",
    "topic": "education",
    "exampleFi": "Suomessa koulutus on ilmaista.",
    "exampleTr": "Finlandiya’da eğitim ücretsizdir.",
    "related": [
      "kouluttaa",
      "opetus"
    ],
    "expressions": [
      "ammatillinen koulutus — mesleki eğitim"
    ]
  },
  {
    "id": "v-education-10",
    "fi": "yliopisto",
    "tr": "üniversite",
    "pronunciation": "ü-lio-pis-to",
    "type": "isim",
    "level": "A2",
    "topic": "education",
    "exampleFi": "Hän opiskelee Helsingin yliopistossa.",
    "exampleTr": "Helsinki Üniversitesi’nde okuyor.",
    "related": [
      "korkeakoulu",
      "opiskelija"
    ],
    "expressions": [
      "yliopiston opiskelija — üniversite öğrencisi"
    ]
  },
  {
    "id": "v-education-11",
    "fi": "ammattikorkeakoulu",
    "tr": "meslek yüksekokulu",
    "pronunciation": "am-mat-ti-kor-kea-kou-lu",
    "type": "isim",
    "level": "B1",
    "topic": "education",
    "exampleFi": "Hän valmistui ammattikorkeakoulusta.",
    "exampleTr": "Meslek yüksekokulundan mezun oldu.",
    "related": [
      "yliopisto",
      "koulutus"
    ],
    "expressions": [
      "AMK — meslek yüksekokulu"
    ]
  },
  {
    "id": "v-education-12",
    "fi": "todistus",
    "tr": "diploma / belge",
    "pronunciation": "to-dis-tus",
    "type": "isim",
    "level": "B1",
    "topic": "education",
    "exampleFi": "Tarvitsen todistuksen kurssista.",
    "exampleTr": "Kurstan belgesine ihtiyacım var.",
    "related": [
      "todistaa",
      "arvosana"
    ],
    "expressions": [
      "kurssitodistus — kurs belgesi"
    ]
  },
  {
    "id": "v-education-13",
    "fi": "valmistua",
    "tr": "mezun olmak",
    "pronunciation": "val-mis-tua",
    "type": "fiil",
    "level": "B1",
    "topic": "education",
    "exampleFi": "Valmistun ensi keväänä.",
    "exampleTr": "Gelecek ilkbaharda mezun oluyorum.",
    "related": [
      "valmis",
      "tutkinto"
    ],
    "expressions": [
      "valmistua yliopistosta — üniversiteden mezun olmak"
    ]
  },
  {
    "id": "v-education-14",
    "fi": "oppia",
    "tr": "öğrenmek",
    "pronunciation": "op-pia",
    "type": "fiil",
    "level": "A1",
    "topic": "education",
    "exampleFi": "Haluan oppia suomea nopeasti.",
    "exampleTr": "Finceyi hızlı öğrenmek istiyorum.",
    "related": [
      "opiskella",
      "oppitunti"
    ],
    "expressions": [
      "oppia virheistä — hatalardan öğrenmek"
    ]
  },
  {
    "id": "v-education-15",
    "fi": "opettaa",
    "tr": "öğretmek",
    "pronunciation": "o-pet-taa",
    "type": "fiil",
    "level": "A1",
    "topic": "education",
    "exampleFi": "Hän opettaa suomea maahanmuuttajille.",
    "exampleTr": "Göçmenlere Fince öğretiyor.",
    "related": [
      "opettaja",
      "oppia"
    ],
    "expressions": [
      "opettaa lapsia — çocuklara öğretmek"
    ]
  },
  {
    "id": "v-education-16",
    "fi": "ilmoittautua",
    "tr": "kaydolmak",
    "pronunciation": "il-moit-tau-tua",
    "type": "fiil",
    "level": "B1",
    "topic": "education",
    "exampleFi": "Ilmoittaudu kurssille netissä.",
    "exampleTr": "Kursa internetten kaydol.",
    "related": [
      "ilmoittaa",
      "kurssi"
    ],
    "expressions": [
      "ilmoittautua mukaan — katılmak için kaydolmak"
    ]
  },
  {
    "id": "v-banking-1",
    "fi": "pankki",
    "tr": "banka",
    "pronunciation": "pank-ki",
    "type": "isim",
    "level": "A0",
    "topic": "banking",
    "exampleFi": "Pankki on auki yhdeksästä neljään.",
    "exampleTr": "Banka dokuzdan dörde kadar açık.",
    "related": [
      "tili",
      "kortti"
    ],
    "expressions": [
      "pankin aukioloajat — bankanın açılış saatleri"
    ]
  },
  {
    "id": "v-banking-2",
    "fi": "tili",
    "tr": "hesap",
    "pronunciation": "ti-li",
    "type": "isim",
    "level": "A1",
    "topic": "banking",
    "exampleFi": "Avatkaa uusi tili.",
    "exampleTr": "Yeni bir hesap açın.",
    "related": [
      "pankki",
      "verkkopankki"
    ],
    "expressions": [
      "avata tili — hesap açmak"
    ]
  },
  {
    "id": "v-banking-3",
    "fi": "verkkopankki",
    "tr": "internet bankacılığı",
    "pronunciation": "verk-ko-pank-ki",
    "type": "isim",
    "level": "A2",
    "topic": "banking",
    "exampleFi": "Maksan laskut verkkopankissa.",
    "exampleTr": "Faturaları internet bankacılığında öderim.",
    "related": [
      "pankki",
      "tunnus"
    ],
    "expressions": [
      "verkkopankkitunnukset — internet bankacılığı şifreleri"
    ]
  },
  {
    "id": "v-banking-4",
    "fi": "tilisiirto",
    "tr": "havale",
    "pronunciation": "ti-li-siir-to",
    "type": "isim",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Tein tilisiirron vuokranantajalle.",
    "exampleTr": "Ev sahibine havale yaptım.",
    "related": [
      "siirtää",
      "maksu"
    ],
    "expressions": [
      "pikasiirto — hızlı havale"
    ]
  },
  {
    "id": "v-banking-5",
    "fi": "laina",
    "tr": "kredi",
    "pronunciation": "lai-na",
    "type": "isim",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Hain lainaa asuntoa varten.",
    "exampleTr": "Daire için kredi başvurusu yaptım.",
    "related": [
      "korko",
      "lyhennys"
    ],
    "expressions": [
      "asuntolaina — konut kredisi"
    ]
  },
  {
    "id": "v-banking-6",
    "fi": "korko",
    "tr": "faiz",
    "pronunciation": "kor-ko",
    "type": "isim",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Lainan korko on alhainen.",
    "exampleTr": "Kredinin faizi düşük.",
    "related": [
      "laina",
      "prosentti"
    ],
    "expressions": [
      "kiinteä korko — sabit faiz"
    ]
  },
  {
    "id": "v-banking-7",
    "fi": "lasku",
    "tr": "fatura",
    "pronunciation": "las-ku",
    "type": "isim",
    "level": "A2",
    "topic": "banking",
    "exampleFi": "Lasku erääntyy viidestoista päivä.",
    "exampleTr": "Faturan son ödeme günü ayın on beşi.",
    "related": [
      "eräpäivä",
      "maksaa"
    ],
    "expressions": [
      "maksaa lasku — faturayı ödemek"
    ]
  },
  {
    "id": "v-banking-8",
    "fi": "eräpäivä",
    "tr": "son ödeme tarihi",
    "pronunciation": "e-rä-päi-vä",
    "type": "isim",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Tarkista laskun eräpäivä.",
    "exampleTr": "Faturan son ödeme tarihini kontrol et.",
    "related": [
      "lasku",
      "maksu"
    ],
    "expressions": [
      "eräpäivä ylittyi — son ödeme tarihi geçti"
    ]
  },
  {
    "id": "v-banking-9",
    "fi": "e-lasku",
    "tr": "e-fatura",
    "pronunciation": "e-las-ku",
    "type": "isim",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Tilaan kaikki laskut e-laskuina.",
    "exampleTr": "Bütün faturaları e-fatura olarak alıyorum.",
    "related": [
      "lasku",
      "verkkopankki"
    ],
    "expressions": [
      "tilata e-lasku — e-fatura talep etmek"
    ]
  },
  {
    "id": "v-banking-10",
    "fi": "nostaa",
    "tr": "çekmek (para)",
    "pronunciation": "nos-taa",
    "type": "fiil",
    "level": "A2",
    "topic": "banking",
    "exampleFi": "Nostan rahaa automaatista.",
    "exampleTr": "Bankamatikten para çekiyorum.",
    "related": [
      "käteinen",
      "automaatti"
    ],
    "expressions": [
      "nostaa rahaa — para çekmek"
    ]
  },
  {
    "id": "v-banking-11",
    "fi": "tallettaa",
    "tr": "yatırmak (para)",
    "pronunciation": "tal-let-taa",
    "type": "fiil",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Talletan palkan tilille.",
    "exampleTr": "Maaşı hesaba yatırırım.",
    "related": [
      "talletus",
      "tili"
    ],
    "expressions": [
      "tallettaa rahaa — para yatırmak"
    ]
  },
  {
    "id": "v-banking-12",
    "fi": "vakuutus",
    "tr": "sigorta",
    "pronunciation": "va-kuu-tus",
    "type": "isim",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Tarvitsen kotivakuutuksen.",
    "exampleTr": "Ev sigortasına ihtiyacım var.",
    "related": [
      "vakuuttaa",
      "turva"
    ],
    "expressions": [
      "ottaa vakuutus — sigorta yaptırmak"
    ]
  },
  {
    "id": "v-banking-13",
    "fi": "säästää",
    "tr": "biriktirmek",
    "pronunciation": "sääs-tää",
    "type": "fiil",
    "level": "A2",
    "topic": "banking",
    "exampleFi": "Säästän rahaa joka kuukausi.",
    "exampleTr": "Her ay para biriktiririm.",
    "related": [
      "säästö",
      "raha"
    ],
    "expressions": [
      "säästää rahaa — para biriktirmek"
    ]
  },
  {
    "id": "v-banking-14",
    "fi": "pankkitunnukset",
    "tr": "banka şifreleri",
    "pronunciation": "pank-ki-tun-nuk-set",
    "type": "isim",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Tarvitset pankkitunnukset kirjautumiseen.",
    "exampleTr": "Giriş için banka şifrelerine ihtiyacın var.",
    "related": [
      "verkkopankki",
      "tunnus"
    ],
    "expressions": [
      "vahva tunnistautuminen — güçlü kimlik doğrulama"
    ]
  },
  {
    "id": "v-banking-15",
    "fi": "maksaa",
    "tr": "ödemek",
    "pronunciation": "mak-saa",
    "type": "fiil",
    "level": "A0",
    "topic": "banking",
    "exampleFi": "Voinko maksaa kortilla?",
    "exampleTr": "Kartla ödeyebilir miyim?",
    "related": [
      "maksu",
      "lasku"
    ],
    "expressions": [
      "maksaa käteisellä — nakit ödemek"
    ]
  },
  {
    "id": "v-banking-16",
    "fi": "velka",
    "tr": "borç",
    "pronunciation": "vel-ka",
    "type": "isim",
    "level": "B1",
    "topic": "banking",
    "exampleFi": "Minulla ei ole velkaa.",
    "exampleTr": "Borcum yok.",
    "related": [
      "laina",
      "maksaa"
    ],
    "expressions": [
      "olla velkaa — borçlu olmak"
    ]
  },
  {
    "id": "v-government-1",
    "fi": "virasto",
    "tr": "daire / kurum",
    "pronunciation": "vi-ras-to",
    "type": "isim",
    "level": "A2",
    "topic": "government",
    "exampleFi": "Virasto on auki arkisin.",
    "exampleTr": "Kurum hafta içi açık.",
    "related": [
      "viranomainen",
      "asiointi"
    ],
    "expressions": [
      "Maahanmuuttovirasto — Göç İdaresi"
    ]
  },
  {
    "id": "v-government-2",
    "fi": "viranomainen",
    "tr": "resmî makam",
    "pronunciation": "vi-ran-omai-nen",
    "type": "isim",
    "level": "B1",
    "topic": "government",
    "exampleFi": "Viranomainen tekee päätöksen.",
    "exampleTr": "Resmî makam kararı verir.",
    "related": [
      "virasto",
      "päätös"
    ],
    "expressions": [
      "toimivaltainen viranomainen — yetkili makam"
    ]
  },
  {
    "id": "v-government-3",
    "fi": "lomake",
    "tr": "form",
    "pronunciation": "lo-ma-ke",
    "type": "isim",
    "level": "A2",
    "topic": "government",
    "exampleFi": "Täytä lomake huolellisesti.",
    "exampleTr": "Formu dikkatlice döldür.",
    "related": [
      "täyttää",
      "hakemus"
    ],
    "expressions": [
      "täyttää lomake — form doldurmak"
    ]
  },
  {
    "id": "v-government-4",
    "fi": "liite",
    "tr": "ek / belge",
    "pronunciation": "lii-te",
    "type": "isim",
    "level": "B1",
    "topic": "government",
    "exampleFi": "Liitä mukaan kopio passista.",
    "exampleTr": "Pasaport kopyasını ekle.",
    "related": [
      "liittää",
      "hakemus"
    ],
    "expressions": [
      "pakollinen liite — zorunlu ek"
    ]
  },
  {
    "id": "v-government-5",
    "fi": "allekirjoitus",
    "tr": "imza",
    "pronunciation": "al-le-kir-joi-tus",
    "type": "isim",
    "level": "B1",
    "topic": "government",
    "exampleFi": "Tarvitaan allekirjoitus.",
    "exampleTr": "İmza gerekli.",
    "related": [
      "allekirjoittaa",
      "sopimus"
    ],
    "expressions": [
      "oma allekirjoitus — kendi imzası"
    ]
  },
  {
    "id": "v-government-6",
    "fi": "henkilötunnus",
    "tr": "kimlik numarası",
    "pronunciation": "hen-ki-lö-tun-nus",
    "type": "isim",
    "level": "B1",
    "topic": "government",
    "exampleFi": "Anna henkilötunnuksesi lomakkeeseen.",
    "exampleTr": "Kimlik numaranı forma yaz.",
    "related": [
      "tunnus",
      "DVV"
    ],
    "expressions": [
      "suomalainen henkilötunnus — Fin kimlik numarası"
    ]
  },
  {
    "id": "v-government-7",
    "fi": "passi",
    "tr": "pasaport",
    "pronunciation": "pas-si",
    "type": "isim",
    "level": "A1",
    "topic": "government",
    "exampleFi": "Passini on voimassa vielä kaksi vuotta.",
    "exampleTr": "Pasaportum iki yıl daha geçerli.",
    "related": [
      "henkilökortti",
      "matkustaa"
    ],
    "expressions": [
      "passin voimassaolo — pasaportun geçerliliği"
    ]
  },
  {
    "id": "v-government-8",
    "fi": "käsittely",
    "tr": "işlem / değerlendirme",
    "pronunciation": "kä-sit-te-lü",
    "type": "isim",
    "level": "B2",
    "topic": "government",
    "exampleFi": "Hakemuksen käsittely kestää kuukauden.",
    "exampleTr": "Başvurunun işlenmesi bir ay sürer.",
    "related": [
      "käsitellä",
      "hakemus"
    ],
    "expressions": [
      "käsittelyaika — işlem süresi"
    ]
  },
  {
    "id": "v-government-9",
    "fi": "päätös",
    "tr": "karar",
    "pronunciation": "pää-tös",
    "type": "isim",
    "level": "B1",
    "topic": "government",
    "exampleFi": "Sain myönteisen päätöksen.",
    "exampleTr": "Olumlu karar aldım.",
    "related": [
      "päättää",
      "valitus"
    ],
    "expressions": [
      "myönteinen päätös — olumlu karar"
    ]
  },
  {
    "id": "v-government-10",
    "fi": "valitus",
    "tr": "itiraz",
    "pronunciation": "va-li-tus",
    "type": "isim",
    "level": "B2",
    "topic": "government",
    "exampleFi": "Voit tehdä valituksen päätöksestä.",
    "exampleTr": "Karara itiraz edebilirsin.",
    "related": [
      "valittaa",
      "oikeus"
    ],
    "expressions": [
      "tehdä valitus — itiraz etmek"
    ]
  },
  {
    "id": "v-government-11",
    "fi": "asiointi",
    "tr": "resmî işlem",
    "pronunciation": "a-si-oin-ti",
    "type": "isim",
    "level": "B1",
    "topic": "government",
    "exampleFi": "Asiointi onnistuu myös verkossa.",
    "exampleTr": "Resmî işlemler internetten de yapılabilir.",
    "related": [
      "asioida",
      "palvelu"
    ],
    "expressions": [
      "verkkoasiointi — online resmî işlem"
    ]
  },
  {
    "id": "v-government-12",
    "fi": "palvelu",
    "tr": "hizmet",
    "pronunciation": "pal-ve-lu",
    "type": "isim",
    "level": "A2",
    "topic": "government",
    "exampleFi": "Julkinen palvelu on maksutonta.",
    "exampleTr": "Kamu hizmeti ücretsizdir.",
    "related": [
      "palvella",
      "asiakas"
    ],
    "expressions": [
      "julkinen palvelu — kamu hizmeti"
    ]
  },
  {
    "id": "v-government-13",
    "fi": "neuvonta",
    "tr": "danışma",
    "pronunciation": "neu-von-ta",
    "type": "isim",
    "level": "B1",
    "topic": "government",
    "exampleFi": "Kysy neuvoa virastosta.",
    "exampleTr": "Kurumdan danışmanlık al.",
    "related": [
      "neuvoa",
      "opastus"
    ],
    "expressions": [
      "maahanmuuttajien neuvonta — göçmen danışma hizmeti"
    ]
  },
  {
    "id": "v-government-14",
    "fi": "sähköinen",
    "tr": "elektronik",
    "pronunciation": "säh-köi-nen",
    "type": "sıfat",
    "level": "B1",
    "topic": "government",
    "exampleFi": "Hakemus tehdään sähköisesti.",
    "exampleTr": "Başvuru elektronik olarak yapılır.",
    "related": [
      "digitaalinen",
      "verkkopalvelu"
    ],
    "expressions": [
      "sähköinen asiointi — elektronik işlem"
    ]
  },
  {
    "id": "v-government-15",
    "fi": "toimisto",
    "tr": "ofis / büro",
    "pronunciation": "toi-mis-to",
    "type": "isim",
    "level": "A2",
    "topic": "government",
    "exampleFi": "Toimisto sijaitsee keskustassa.",
    "exampleTr": "Ofis merkezde bulunuyor.",
    "related": [
      "virasto",
      "asiakaspalvelu"
    ],
    "expressions": [
      "asiakaspalvelutoimisto — müşteri hizmetleri ofisi"
    ]
  },
  {
    "id": "v-government-16",
    "fi": "ohje",
    "tr": "yönerge / talimat",
    "pronunciation": "oh-je",
    "type": "isim",
    "level": "A2",
    "topic": "government",
    "exampleFi": "Lue ohjeet ennen hakemista.",
    "exampleTr": "Başvurmadan önce talimatları oku.",
    "related": [
      "neuvo",
      "opastaa"
    ],
    "expressions": [
      "noudattaa ohjeita — talimatlara uymak"
    ]
  },
  {
    "id": "v-immigration-1",
    "fi": "oleskelulupa",
    "tr": "oturma izni",
    "pronunciation": "o-les-ke-lu-lu-pa",
    "type": "isim",
    "level": "A2",
    "topic": "immigration",
    "exampleFi": "Oleskelulupani on voimassa kaksi vuotta.",
    "exampleTr": "Oturma iznim iki yıl geçerli.",
    "related": [
      "lupa",
      "hakemus"
    ],
    "expressions": [
      "pysyvä oleskelulupa — kalıcı oturma izni"
    ]
  },
  {
    "id": "v-immigration-2",
    "fi": "kansalaisuus",
    "tr": "vatandaşlık",
    "pronunciation": "kan-sa-lai-suus",
    "type": "isim",
    "level": "B1",
    "topic": "immigration",
    "exampleFi": "Hän haki Suomen kansalaisuutta.",
    "exampleTr": "Finlandiya vatandaşlığına başvurdu.",
    "related": [
      "kansalainen",
      "hakemus"
    ],
    "expressions": [
      "kansalaisuushakemus — vatandaşlık başvurusu"
    ]
  },
  {
    "id": "v-immigration-3",
    "fi": "maahanmuutto",
    "tr": "göç",
    "pronunciation": "maa-han-muut-to",
    "type": "isim",
    "level": "B1",
    "topic": "immigration",
    "exampleFi": "Maahanmuutto on lisääntynyt.",
    "exampleTr": "Göç artmıştır.",
    "related": [
      "maahanmuuttaja",
      "muuttaa"
    ],
    "expressions": [
      "työperusteinen maahanmuutto — iş amaçlı göç"
    ]
  },
  {
    "id": "v-immigration-4",
    "fi": "maahanmuuttaja",
    "tr": "göçmen",
    "pronunciation": "maa-han-muut-ta-ja",
    "type": "isim",
    "level": "A2",
    "topic": "immigration",
    "exampleFi": "Maahanmuuttajat saavat kotoutumistukea.",
    "exampleTr": "Göçmenler uyum desteği alır.",
    "related": [
      "kotoutuminen",
      "maahanmuutto"
    ],
    "expressions": [
      "maahanmuuttajataustainen — göçmen kökenli"
    ]
  },
  {
    "id": "v-immigration-5",
    "fi": "turvapaikka",
    "tr": "iltica",
    "pronunciation": "tur-va-paik-ka",
    "type": "isim",
    "level": "B1",
    "topic": "immigration",
    "exampleFi": "Hän haki turvapaikkaa.",
    "exampleTr": "İltica başvurusu yaptı.",
    "related": [
      "turvapaikanhakija",
      "suoja"
    ],
    "expressions": [
      "hakea turvapaikkaa — iltica başvurusu yapmak"
    ]
  },
  {
    "id": "v-immigration-6",
    "fi": "työlupa",
    "tr": "çalışma izni",
    "pronunciation": "tü-ö-lu-pa",
    "type": "isim",
    "level": "B1",
    "topic": "immigration",
    "exampleFi": "Tarvitset työluvan ennen työn alkua.",
    "exampleTr": "İş başlamadan önce çalışma iznine ihtiyacın var.",
    "related": [
      "oleskelulupa",
      "työ"
    ],
    "expressions": [
      "työlupahakemus — çalışma izni başvurusu"
    ]
  },
  {
    "id": "v-immigration-7",
    "fi": "perheenyhdistäminen",
    "tr": "aile birleşimi",
    "pronunciation": "per-heen-üh-dis-tä-mi-nen",
    "type": "isim",
    "level": "B2",
    "topic": "immigration",
    "exampleFi": "Perheenyhdistäminen vaatii selvityksen tuloista.",
    "exampleTr": "Aile birleşimi gelir belgesi gerektirir.",
    "related": [
      "perhe",
      "hakemus"
    ],
    "expressions": [
      "hakea perheenyhdistämistä — aile birleşimi başvurusu yapmak"
    ]
  },
  {
    "id": "v-immigration-8",
    "fi": "pysyvä",
    "tr": "kalıcı",
    "pronunciation": "püsü-vä",
    "type": "sıfat",
    "level": "B1",
    "topic": "immigration",
    "exampleFi": "Sain pysyvän oleskeluluvan.",
    "exampleTr": "Kalıcı oturma izni aldım.",
    "related": [
      "määräaikainen",
      "jatkuva"
    ],
    "expressions": [
      "pysyvä asuinpaikka — kalıcı ikamet"
    ]
  },
  {
    "id": "v-immigration-9",
    "fi": "määräaikainen",
    "tr": "belirli süreli",
    "pronunciation": "mää-rä-ai-kai-nen",
    "type": "sıfat",
    "level": "B1",
    "topic": "immigration",
    "exampleFi": "Lupa on määräaikainen.",
    "exampleTr": "İzin belirli süreli.",
    "related": [
      "pysyvä",
      "aika"
    ],
    "expressions": [
      "määräaikainen sopimus — belirli süreli sözleşme"
    ]
  },
  {
    "id": "v-immigration-10",
    "fi": "kielitaito",
    "tr": "dil becerisi",
    "pronunciation": "kie-li-tai-to",
    "type": "isim",
    "level": "B1",
    "topic": "immigration",
    "exampleFi": "Kielitaito auttaa työnhaussa.",
    "exampleTr": "Dil becerisi iş aramada yardımcı olur.",
    "related": [
      "kieli",
      "taito"
    ],
    "expressions": [
      "kielitaidon osoittaminen — dil becerisini kanıtlama"
    ]
  },
  {
    "id": "v-immigration-11",
    "fi": "kotoutuminen",
    "tr": "topluma uyum",
    "pronunciation": "ko-tou-tu-mi-nen",
    "type": "isim",
    "level": "B2",
    "topic": "immigration",
    "exampleFi": "Kotoutuminen vie aikaa.",
    "exampleTr": "Topluma uyum zaman alır.",
    "related": [
      "kotouttaa",
      "integraatio"
    ],
    "expressions": [
      "kotoutumissuunnitelma — uyum planı"
    ]
  },
  {
    "id": "v-immigration-12",
    "fi": "henkilöllisyys",
    "tr": "kimlik",
    "pronunciation": "hen-ki-löl-li-süüs",
    "type": "isim",
    "level": "B2",
    "topic": "immigration",
    "exampleFi": "Todista henkilöllisyytesi.",
    "exampleTr": "Kimliğini kanıtla.",
    "related": [
      "henkilökortti",
      "passi"
    ],
    "expressions": [
      "henkilöllisyystodistus — kimlik belgesi"
    ]
  },
  {
    "id": "v-immigration-13",
    "fi": "hakemus",
    "tr": "başvuru (göç işlemi)",
    "pronunciation": "ha-ke-mus",
    "type": "isim",
    "level": "A2",
    "topic": "immigration",
    "exampleFi": "Jätä hakemus sähköisesti.",
    "exampleTr": "Başvuruyu elektronik olarak yap.",
    "related": [
      "hakea",
      "liite"
    ],
    "expressions": [
      "täyttää hakemus — başvuruyu doldurmak"
    ]
  },
  {
    "id": "v-immigration-14",
    "fi": "voimassa",
    "tr": "geçerli",
    "pronunciation": "voi-mas-sa",
    "type": "ifade",
    "level": "A2",
    "topic": "immigration",
    "exampleFi": "Passi on voimassa vuoteen 2030 asti.",
    "exampleTr": "Pasaport 2030’a kadar geçerli.",
    "related": [
      "voimassaolo",
      "lupa"
    ],
    "expressions": [
      "olla voimassa — geçerli olmak"
    ]
  },
  {
    "id": "v-immigration-15",
    "fi": "rekisteröityä",
    "tr": "kayıt olmak",
    "pronunciation": "re-kis-te-röi-tüä",
    "type": "fiil",
    "level": "B1",
    "topic": "immigration",
    "exampleFi": "Rekisteröidy DVV:hen muuton jälkeen.",
    "exampleTr": "Taşındıktan sonra DVV’ye kayıt ol.",
    "related": [
      "rekisteri",
      "ilmoittaa"
    ],
    "expressions": [
      "rekisteröityä asukkaaksi — ikamet kaydı yapmak"
    ]
  },
  {
    "id": "v-immigration-16",
    "fi": "selvitys",
    "tr": "belge / açıklama",
    "pronunciation": "sel-vi-tüs",
    "type": "isim",
    "level": "B2",
    "topic": "immigration",
    "exampleFi": "Toimita selvitys tuloista.",
    "exampleTr": "Gelir belgesini teslim et.",
    "related": [
      "selvittää",
      "liite"
    ],
    "expressions": [
      "toimittaa selvitys — belge sunmak"
    ]
  },
  {
    "id": "v-society-1",
    "fi": "yhteiskunta",
    "tr": "toplum",
    "pronunciation": "üh-teis-kun-ta",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Suomalainen yhteiskunta arvostaa koulutusta.",
    "exampleTr": "Fin toplumu eğitime değer verir.",
    "related": [
      "yhteisö",
      "kansa"
    ],
    "expressions": [
      "tietoyhteiskunta — bilgi toplumu"
    ]
  },
  {
    "id": "v-society-2",
    "fi": "tasa-arvo",
    "tr": "eşitlik",
    "pronunciation": "ta-sa-ar-vo",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Tasa-arvo on tärkeä arvo.",
    "exampleTr": "Eşitlik önemli bir değerdir.",
    "related": [
      "yhdenvertaisuus",
      "oikeudenmukaisuus"
    ],
    "expressions": [
      "sukupuolten tasa-arvo — cinsiyet eşitliği"
    ]
  },
  {
    "id": "v-society-3",
    "fi": "yhdenvertaisuus",
    "tr": "ayrımcılık yasağı / eşit muamele",
    "pronunciation": "üh-den-ver-tai-suus",
    "type": "isim",
    "level": "B2",
    "topic": "society",
    "exampleFi": "Laki turvaa yhdenvertaisuuden.",
    "exampleTr": "Kanun eşit muameleyi güvence altına alır.",
    "related": [
      "tasa-arvo",
      "syrjintä"
    ],
    "expressions": [
      "yhdenvertaisuuslaki — eşitlik kanunu"
    ]
  },
  {
    "id": "v-society-4",
    "fi": "suvaitsevaisuus",
    "tr": "hoşgörü",
    "pronunciation": "su-vait-se-vai-suus",
    "type": "isim",
    "level": "B2",
    "topic": "society",
    "exampleFi": "Suvaitsevaisuus vahvistaa yhteisöä.",
    "exampleTr": "Hoşgörü toplumu güçlendirir.",
    "related": [
      "kunnioitus",
      "monikulttuurisuus"
    ],
    "expressions": [
      "osoittaa suvaitsevaisuutta — hoşgörü göstermek"
    ]
  },
  {
    "id": "v-society-5",
    "fi": "luottamus",
    "tr": "güven",
    "pronunciation": "luot-ta-mus",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Luottamus viranomaisiin on Suomessa korkea.",
    "exampleTr": "Finlandiya’da makamlara güven yüksektir.",
    "related": [
      "luottaa",
      "turvallisuus"
    ],
    "expressions": [
      "luottamus toisiin ihmisiin — insanlara güven"
    ]
  },
  {
    "id": "v-society-6",
    "fi": "hyvinvointi",
    "tr": "refah",
    "pronunciation": "hü-vin-voin-ti",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Hyvinvointi perustuu työhön ja tukeen.",
    "exampleTr": "Refah işe ve desteğe dayanır.",
    "related": [
      "hyvinvointivaltio",
      "terveys"
    ],
    "expressions": [
      "hyvinvointivaltio — refah devleti"
    ]
  },
  {
    "id": "v-society-7",
    "fi": "sosiaaliturva",
    "tr": "sosyal güvenlik",
    "pronunciation": "so-siaa-li-tur-va",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Sosiaaliturva auttaa vaikeassa tilanteessa.",
    "exampleTr": "Sosyal güvenlik zor durumda yardımcı olur.",
    "related": [
      "etuus",
      "Kela"
    ],
    "expressions": [
      "sosiaaliturvajärjestelmä — sosyal güvenlik sistemi"
    ]
  },
  {
    "id": "v-society-8",
    "fi": "demokratia",
    "tr": "demokrasi",
    "pronunciation": "de-mo-kra-tia",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Demokratia tarkoittaa kansan valtaa.",
    "exampleTr": "Demokrasi halkın iktidarı demektir.",
    "related": [
      "vaalit",
      "äänestää"
    ],
    "expressions": [
      "edustuksellinen demokratia — temsili demokrasi"
    ]
  },
  {
    "id": "v-society-9",
    "fi": "sananvapaus",
    "tr": "ifade özgürlüğü",
    "pronunciation": "sa-nan-va-paus",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Sananvapaus kuuluu perusoikeuksiin.",
    "exampleTr": "İfade özgürlüğü temel haklardandır.",
    "related": [
      "mielipide",
      "oikeus"
    ],
    "expressions": [
      "sananvapauden rajoitukset — ifade özgürlüğü sınırları"
    ]
  },
  {
    "id": "v-society-10",
    "fi": "uskonnonvapaus",
    "tr": "din özgürlüğü",
    "pronunciation": "us-kon-non-va-paus",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Uskonnonvapaus on turvattu laissa.",
    "exampleTr": "Din özgürlüğü kanunla korunmuştur.",
    "related": [
      "uskonto",
      "vapaus"
    ],
    "expressions": [
      "uskonnonvapauslaki — din özgürlüğü kanunu"
    ]
  },
  {
    "id": "v-society-11",
    "fi": "vastuu",
    "tr": "sorumluluk",
    "pronunciation": "vas-tuu",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Jokaisella on vastuu omasta elämästään.",
    "exampleTr": "Herkesin kendi hayatından sorumluluğu vardır.",
    "related": [
      "vastata",
      "velvollisuus"
    ],
    "expressions": [
      "ottaa vastuu — sorumluluk almak"
    ]
  },
  {
    "id": "v-society-12",
    "fi": "yhteisö",
    "tr": "topluluk",
    "pronunciation": "üh-tei-sö",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Paikallinen yhteisö järjesti tapahtuman.",
    "exampleTr": "Yerel topluluk etkinliği düzenledi.",
    "related": [
      "yhteiskunta",
      "ryhmä"
    ],
    "expressions": [
      "paikallisyhteisö — yerel topluluk"
    ]
  },
  {
    "id": "v-society-13",
    "fi": "vapaaehtoistyö",
    "tr": "gönüllü çalışma",
    "pronunciation": "va-paa-eh-tois-tü-ö",
    "type": "isim",
    "level": "B2",
    "topic": "society",
    "exampleFi": "Teen vapaaehtoistyötä kirjastossa.",
    "exampleTr": "Kütüphanede gönüllü çalışıyorum.",
    "related": [
      "vapaaehtoinen",
      "auttaa"
    ],
    "expressions": [
      "tehdä vapaaehtoistyötä — gönüllü çalışmak"
    ]
  },
  {
    "id": "v-society-14",
    "fi": "osallistua",
    "tr": "katılmak",
    "pronunciation": "o-sal-lis-tua",
    "type": "fiil",
    "level": "A2",
    "topic": "society",
    "exampleFi": "Haluan osallistua yhteiskuntaan.",
    "exampleTr": "Topluma katılmak istiyorum.",
    "related": [
      "osallistuminen",
      "mukaan"
    ],
    "expressions": [
      "osallistua keskusteluun — tartışmaya katılmak"
    ]
  },
  {
    "id": "v-society-15",
    "fi": "monikulttuurinen",
    "tr": "çok kültürlü",
    "pronunciation": "mo-ni-kul-tuu-ri-nen",
    "type": "sıfat",
    "level": "B2",
    "topic": "society",
    "exampleFi": "Helsinki on monikulttuurinen kaupunki.",
    "exampleTr": "Helsinki çok kültürlü bir şehir.",
    "related": [
      "kulttuuri",
      "monimuotoisuus"
    ],
    "expressions": [
      "monikulttuurinen yhteiskunta — çok kültürlü toplum"
    ]
  },
  {
    "id": "v-society-16",
    "fi": "yksinäisyys",
    "tr": "yalnızlık",
    "pronunciation": "ük-si-näi-süüs",
    "type": "isim",
    "level": "B1",
    "topic": "society",
    "exampleFi": "Yksinäisyys on yleinen ongelma.",
    "exampleTr": "Yalnızlık yaygın bir sorundur.",
    "related": [
      "yksinäinen",
      "apu"
    ],
    "expressions": [
      "kokea yksinäisyyttä — yalnızlık yaşamak"
    ]
  },
  {
    "id": "v-nature-1",
    "fi": "luonto",
    "tr": "doğa",
    "pronunciation": "luon-to",
    "type": "isim",
    "level": "A1",
    "topic": "nature",
    "exampleFi": "Suomen luonto on kaunis.",
    "exampleTr": "Finlandiya’nın doğası güzeldir.",
    "related": [
      "metsä",
      "järvi"
    ],
    "expressions": [
      "luonnossa — doğada"
    ]
  },
  {
    "id": "v-nature-2",
    "fi": "metsä",
    "tr": "orman",
    "pronunciation": "met-sä",
    "type": "isim",
    "level": "A1",
    "topic": "nature",
    "exampleFi": "Kävelemme metsässä sunnuntaina.",
    "exampleTr": "Pazar günü ormanda yürüyoruz.",
    "related": [
      "puu",
      "luonto"
    ],
    "expressions": [
      "metsäretki — orman gezisi"
    ]
  },
  {
    "id": "v-nature-3",
    "fi": "järvi",
    "tr": "göl",
    "pronunciation": "jär-vi",
    "type": "isim",
    "level": "A1",
    "topic": "nature",
    "exampleFi": "Suomessa on tuhansia järviä.",
    "exampleTr": "Finlandiya’da binlerce göl var.",
    "related": [
      "vesi",
      "ranta"
    ],
    "expressions": [
      "järven rannalla — göl kıyısında"
    ]
  },
  {
    "id": "v-nature-4",
    "fi": "meri",
    "tr": "deniz",
    "pronunciation": "me-ri",
    "type": "isim",
    "level": "A1",
    "topic": "nature",
    "exampleFi": "Merivesi on kylmää.",
    "exampleTr": "Deniz suyu soğuk.",
    "related": [
      "ranta",
      "saari"
    ],
    "expressions": [
      "meren rannalla — deniz kıyısında"
    ]
  },
  {
    "id": "v-nature-5",
    "fi": "saari",
    "tr": "ada",
    "pronunciation": "saa-ri",
    "type": "isim",
    "level": "A1",
    "topic": "nature",
    "exampleFi": "Asumme saaressa kesällä.",
    "exampleTr": "Yazın adada yaşıyoruz.",
    "related": [
      "meri",
      "laiva"
    ],
    "expressions": [
      "saaristossa — takımadalarda"
    ]
  },
  {
    "id": "v-nature-6",
    "fi": "tunturi",
    "tr": "kutup tepesi",
    "pronunciation": "tun-tu-ri",
    "type": "isim",
    "level": "B1",
    "topic": "nature",
    "exampleFi": "Lapissa on tuntureita.",
    "exampleTr": "Lapland’da tepeler var.",
    "related": [
      "vuori",
      "Lappi"
    ],
    "expressions": [
      "tunturin huipulla — tepenin zirvesinde"
    ]
  },
  {
    "id": "v-nature-7",
    "fi": "sää",
    "tr": "hava durumu",
    "pronunciation": "sää",
    "type": "isim",
    "level": "A0",
    "topic": "nature",
    "exampleFi": "Millainen sää on huomenna?",
    "exampleTr": "Yarın hava nasıl?",
    "related": [
      "ilma",
      "lumi"
    ],
    "expressions": [
      "sääennuste — hava tahmini"
    ]
  },
  {
    "id": "v-nature-8",
    "fi": "aurinko",
    "tr": "güneş",
    "pronunciation": "au-rin-ko",
    "type": "isim",
    "level": "A0",
    "topic": "nature",
    "exampleFi": "Aurinko paistaa tänään.",
    "exampleTr": "Bugün güneş parlıyor.",
    "related": [
      "valo",
      "kesä"
    ],
    "expressions": [
      "auringonpaiste — güneş ışığı"
    ]
  },
  {
    "id": "v-nature-9",
    "fi": "sade",
    "tr": "yağmur",
    "pronunciation": "sa-de",
    "type": "isim",
    "level": "A1",
    "topic": "nature",
    "exampleFi": "Sade alkaa illalla.",
    "exampleTr": "Yağmur akşam başlıyor.",
    "related": [
      "sataa",
      "pilvi"
    ],
    "expressions": [
      "sade ja tuuli — yağmur ve rüzgâr"
    ]
  },
  {
    "id": "v-nature-10",
    "fi": "lumi",
    "tr": "kar",
    "pronunciation": "lu-mi",
    "type": "isim",
    "level": "A0",
    "topic": "nature",
    "exampleFi": "Lumi peittää maan.",
    "exampleTr": "Kar yeri kaplıyor.",
    "related": [
      "talvi",
      "pakkanen"
    ],
    "expressions": [
      "ensilumi — ilk kar"
    ]
  },
  {
    "id": "v-nature-11",
    "fi": "tuuli",
    "tr": "rüzgâr",
    "pronunciation": "tuu-li",
    "type": "isim",
    "level": "A1",
    "topic": "nature",
    "exampleFi": "Tuuli on voimakas tänään.",
    "exampleTr": "Bugün rüzgâr kuvvetli.",
    "related": [
      "myrsky",
      "sää"
    ],
    "expressions": [
      "tuulinen päivä — rüzgârlı gün"
    ]
  },
  {
    "id": "v-nature-12",
    "fi": "myrsky",
    "tr": "fırtına",
    "pronunciation": "mür-skü",
    "type": "isim",
    "level": "B1",
    "topic": "nature",
    "exampleFi": "Myrsky katkaisi sähköt.",
    "exampleTr": "Fırtına elektriği kesti.",
    "related": [
      "tuuli",
      "varoitus"
    ],
    "expressions": [
      "raju myrsky — şiddetli fırtına"
    ]
  },
  {
    "id": "v-nature-13",
    "fi": "pakkanen",
    "tr": "don",
    "pronunciation": "pak-ka-nen",
    "type": "isim",
    "level": "B1",
    "topic": "nature",
    "exampleFi": "Kova pakkanen jatkuu.",
    "exampleTr": "Şiddetli don sürüyor.",
    "related": [
      "kylmä",
      "talvi"
    ],
    "expressions": [
      "kymmenen astetta pakkasta — sıfırın altında on derece"
    ]
  },
  {
    "id": "v-nature-14",
    "fi": "ilma",
    "tr": "hava",
    "pronunciation": "il-ma",
    "type": "isim",
    "level": "A1",
    "topic": "nature",
    "exampleFi": "Ilma on raikas.",
    "exampleTr": "Hava temiz.",
    "related": [
      "sää",
      "hengittää"
    ],
    "expressions": [
      "raikas ilma — temiz hava"
    ]
  },
  {
    "id": "v-nature-15",
    "fi": "ympäristö",
    "tr": "çevre",
    "pronunciation": "üm-pä-ris-tö",
    "type": "isim",
    "level": "B1",
    "topic": "nature",
    "exampleFi": "Meidän pitää suojella ympäristöä.",
    "exampleTr": "Çevreyi korumalıyız.",
    "related": [
      "luonto",
      "kestävä"
    ],
    "expressions": [
      "ympäristönsuojelu — çevre koruma"
    ]
  },
  {
    "id": "v-nature-16",
    "fi": "kerätä",
    "tr": "toplamak",
    "pronunciation": "ke-rä-tä",
    "type": "fiil",
    "level": "A2",
    "topic": "nature",
    "exampleFi": "Keräämme mustikoita metsästä.",
    "exampleTr": "Ormandan yaban mersini topluyoruz.",
    "related": [
      "marja",
      "sieni"
    ],
    "expressions": [
      "kerätä marjoja — meyve toplamak"
    ]
  },
  {
    "id": "v-hobbies-1",
    "fi": "harrastus",
    "tr": "hobi",
    "pronunciation": "har-ras-tus",
    "type": "isim",
    "level": "A2",
    "topic": "hobbies",
    "exampleFi": "Mikä on sinun harrastuksesi?",
    "exampleTr": "Senin hobin ne?",
    "related": [
      "harrastaa",
      "vapaa-aika"
    ],
    "expressions": [
      "harrastaa liikuntaa — spor yapmak"
    ]
  },
  {
    "id": "v-hobbies-2",
    "fi": "liikunta",
    "tr": "fiziksel egzersiz",
    "pronunciation": "lii-kun-ta",
    "type": "isim",
    "level": "A2",
    "topic": "hobbies",
    "exampleFi": "Liikunta parantaa terveyttä.",
    "exampleTr": "Egzersiz sağlığı iyileştirir.",
    "related": [
      "urheilu",
      "kunto"
    ],
    "expressions": [
      "harrastaa liikuntaa — spor yapmak"
    ]
  },
  {
    "id": "v-hobbies-3",
    "fi": "jalkapallo",
    "tr": "futbol",
    "pronunciation": "jal-ka-pal-lo",
    "type": "isim",
    "level": "A1",
    "topic": "hobbies",
    "exampleFi": "Pelaan jalkapalloa kavereiden kanssa.",
    "exampleTr": "Arkadaşlarla futbol oynuyorum.",
    "related": [
      "pallo",
      "peli"
    ],
    "expressions": [
      "pelata jalkapalloa — futbol oynamak"
    ]
  },
  {
    "id": "v-hobbies-4",
    "fi": "jääkiekko",
    "tr": "buz hokeyi",
    "pronunciation": "jää-kiek-ko",
    "type": "isim",
    "level": "A2",
    "topic": "hobbies",
    "exampleFi": "Jääkiekko on suosittu laji Suomessa.",
    "exampleTr": "Buz hokeyi Finlandiya’da popüler bir spordur.",
    "related": [
      "urheilu",
      "luistin"
    ],
    "expressions": [
      "katsoa jääkiekkoa — buz hokeyi izlemek"
    ]
  },
  {
    "id": "v-hobbies-5",
    "fi": "uinti",
    "tr": "yüzme",
    "pronunciation": "uin-ti",
    "type": "isim",
    "level": "A2",
    "topic": "hobbies",
    "exampleFi": "Uinti on rentouttavaa.",
    "exampleTr": "Yüzmek rahatlatıcıdır.",
    "related": [
      "uida",
      "uimahalli"
    ],
    "expressions": [
      "mennä uimaan — yüzmeye gitmek"
    ]
  },
  {
    "id": "v-hobbies-6",
    "fi": "hiihto",
    "tr": "kayak sporu",
    "pronunciation": "hiih-to",
    "type": "isim",
    "level": "A2",
    "topic": "hobbies",
    "exampleFi": "Hiihto on talvella mukavaa.",
    "exampleTr": "Kışın kayak yapmak güzeldir.",
    "related": [
      "hiihtää",
      "lumi"
    ],
    "expressions": [
      "maastohiihto — kır kayağı"
    ]
  },
  {
    "id": "v-hobbies-7",
    "fi": "lenkkeily",
    "tr": "koşu / yürüyüş",
    "pronunciation": "lenk-kei-lü",
    "type": "isim",
    "level": "B1",
    "topic": "hobbies",
    "exampleFi": "Lenkkeily auttaa jaksamaan.",
    "exampleTr": "Koşu, gücü korumaya yardımcı olur.",
    "related": [
      "juosta",
      "lenkki"
    ],
    "expressions": [
      "mennä lenkille — koşuya çıkmak"
    ]
  },
  {
    "id": "v-hobbies-8",
    "fi": "jooga",
    "tr": "yoga",
    "pronunciation": "joo-ga",
    "type": "isim",
    "level": "B1",
    "topic": "hobbies",
    "exampleFi": "Harrastan joogaa kotona.",
    "exampleTr": "Evde yoga yapıyorum.",
    "related": [
      "venyttely",
      "rentoutua"
    ],
    "expressions": [
      "joogatunti — yoga dersi"
    ]
  },
  {
    "id": "v-hobbies-9",
    "fi": "valokuvaus",
    "tr": "fotoğrafçılık",
    "pronunciation": "va-lo-ku-vaus",
    "type": "isim",
    "level": "B1",
    "topic": "hobbies",
    "exampleFi": "Valokuvaus on uusi harrastukseni.",
    "exampleTr": "Fotoğrafçılık yeni hobim.",
    "related": [
      "kuva",
      "kamera"
    ],
    "expressions": [
      "harrastaa valokuvausta — fotoğrafçılık yapmak"
    ]
  },
  {
    "id": "v-hobbies-10",
    "fi": "lukeminen",
    "tr": "okuma",
    "pronunciation": "lu-ke-mi-nen",
    "type": "isim",
    "level": "A2",
    "topic": "hobbies",
    "exampleFi": "Lukeminen laajentaa sanavarastoa.",
    "exampleTr": "Okumak kelime dağarcığını genişletir.",
    "related": [
      "lukea",
      "kirja"
    ],
    "expressions": [
      "lukeminen illalla — akşam okuması"
    ]
  },
  {
    "id": "v-hobbies-11",
    "fi": "kalastus",
    "tr": "balıkçılık",
    "pronunciation": "ka-las-tus",
    "type": "isim",
    "level": "A2",
    "topic": "hobbies",
    "exampleFi": "Kalastus on rauhallista.",
    "exampleTr": "Balık tutmak huzurludur.",
    "related": [
      "kalastaa",
      "järvi"
    ],
    "expressions": [
      "mennä kalastamaan — balığa gitmek"
    ]
  },
  {
    "id": "v-hobbies-12",
    "fi": "pelata",
    "tr": "oyun oynamak",
    "pronunciation": "pe-la-ta",
    "type": "fiil",
    "level": "A1",
    "topic": "hobbies",
    "exampleFi": "Pelaamme korttipelejä.",
    "exampleTr": "Kart oyunları oynuyoruz.",
    "related": [
      "peli",
      "pelikonsoli"
    ],
    "expressions": [
      "pelata videopelejä — video oyunları oynamak"
    ]
  },
  {
    "id": "v-hobbies-13",
    "fi": "kuntosali",
    "tr": "spor salonu",
    "pronunciation": "kun-to-sa-li",
    "type": "isim",
    "level": "A2",
    "topic": "hobbies",
    "exampleFi": "Käyn kuntosalilla kolme kertaa viikossa.",
    "exampleTr": "Haftada üç kez spor salonuna gidiyorum.",
    "related": [
      "liikunta",
      "kunto"
    ],
    "expressions": [
      "kuntosalikortti — spor salonu üyeliği"
    ]
  },
  {
    "id": "v-hobbies-14",
    "fi": "joukkue",
    "tr": "takım",
    "pronunciation": "jou-kue",
    "type": "isim",
    "level": "B1",
    "topic": "hobbies",
    "exampleFi": "Pelaan paikallisessa joukkueessa.",
    "exampleTr": "Yerel takımda oynuyorum.",
    "related": [
      "tiimi",
      "peli"
    ],
    "expressions": [
      "joukkuepeli — takım oyunu"
    ]
  },
  {
    "id": "v-hobbies-15",
    "fi": "rentoutua",
    "tr": "rahatlamak",
    "pronunciation": "ren-tou-tua",
    "type": "fiil",
    "level": "B1",
    "topic": "hobbies",
    "exampleFi": "Rentoudun musiikkia kuunnellen.",
    "exampleTr": "Müzik dinleyerek rahatlıyorum.",
    "related": [
      "rento",
      "levätä"
    ],
    "expressions": [
      "rentoutua kotona — evde rahatlamak"
    ]
  },
  {
    "id": "v-hobbies-16",
    "fi": "kerho",
    "tr": "kulüp / dernek",
    "pronunciation": "ker-ho",
    "type": "isim",
    "level": "B1",
    "topic": "hobbies",
    "exampleFi": "Käyn suomen kielen kerhossa.",
    "exampleTr": "Fince kulübüne gidiyorum.",
    "related": [
      "yhdistys",
      "ryhmä"
    ],
    "expressions": [
      "liittyä kerhoon — kulübe katılmak"
    ]
  },
  {
    "id": "v-technology-1",
    "fi": "tietokone",
    "tr": "bilgisayar",
    "pronunciation": "tie-to-ko-ne",
    "type": "isim",
    "level": "A1",
    "topic": "technology",
    "exampleFi": "Tietokone on rikki.",
    "exampleTr": "Bilgisayar bozuk.",
    "related": [
      "näyttö",
      "näppäimistö"
    ],
    "expressions": [
      "kannettava tietokone — dizüstü bilgisayar"
    ]
  },
  {
    "id": "v-technology-2",
    "fi": "puhelin",
    "tr": "telefon",
    "pronunciation": "pu-he-lin",
    "type": "isim",
    "level": "A0",
    "topic": "technology",
    "exampleFi": "Puhelimeni akku on loppu.",
    "exampleTr": "Telefonumun şarjı bitti.",
    "related": [
      "älypuhelin",
      "soittaa"
    ],
    "expressions": [
      "matkapuhelin — cep telefonu"
    ]
  },
  {
    "id": "v-technology-3",
    "fi": "älypuhelin",
    "tr": "akıllı telefon",
    "pronunciation": "älü-pu-he-lin",
    "type": "isim",
    "level": "A2",
    "topic": "technology",
    "exampleFi": "Käytän älypuhelinta joka päivä.",
    "exampleTr": "Her gün akıllı telefon kullanıyorum.",
    "related": [
      "puhelin",
      "sovellus"
    ],
    "expressions": [
      "älypuhelinsovellus — akıllı telefon uygulaması"
    ]
  },
  {
    "id": "v-technology-4",
    "fi": "internet",
    "tr": "internet",
    "pronunciation": "in-ter-net",
    "type": "isim",
    "level": "A1",
    "topic": "technology",
    "exampleFi": "Internet-yhteys on hidas.",
    "exampleTr": "İnternet bağlantısı yavaş.",
    "related": [
      "verkko",
      "yhteys"
    ],
    "expressions": [
      "internetissä — internette"
    ]
  },
  {
    "id": "v-technology-5",
    "fi": "sovellus",
    "tr": "uygulama",
    "pronunciation": "so-vel-lus",
    "type": "isim",
    "level": "A2",
    "topic": "technology",
    "exampleFi": "Lataa sovellus puhelimeen.",
    "exampleTr": "Uygulamayı telefona indir.",
    "related": [
      "ladata",
      "ohjelma"
    ],
    "expressions": [
      "mobiilisovellus — mobil uygulama"
    ]
  },
  {
    "id": "v-technology-6",
    "fi": "salasana",
    "tr": "şifre",
    "pronunciation": "sa-la-sa-na",
    "type": "isim",
    "level": "A2",
    "topic": "technology",
    "exampleFi": "Unohdin salasanani.",
    "exampleTr": "Şifremi unuttum.",
    "related": [
      "tunnus",
      "turvallisuus"
    ],
    "expressions": [
      "vaihtaa salasana — şifreyi değiştirmek"
    ]
  },
  {
    "id": "v-technology-7",
    "fi": "verkkoyhteys",
    "tr": "ağ bağlantısı",
    "pronunciation": "verk-ko-üh-teüs",
    "type": "isim",
    "level": "B1",
    "topic": "technology",
    "exampleFi": "Verkkoyhteys katkesi.",
    "exampleTr": "Ağ bağlantısı kesildi.",
    "related": [
      "internet",
      "wifi"
    ],
    "expressions": [
      "langaton verkkoyhteys — kablosuz ağ bağlantısı"
    ]
  },
  {
    "id": "v-technology-8",
    "fi": "ladata",
    "tr": "indirmek / yüklemek",
    "pronunciation": "la-da-ta",
    "type": "fiil",
    "level": "A2",
    "topic": "technology",
    "exampleFi": "Lataan tiedoston koneelle.",
    "exampleTr": "Dosyayı bilgisayara indiriyorum.",
    "related": [
      "lataus",
      "sovellus"
    ],
    "expressions": [
      "ladata akku — şarj etmek"
    ]
  },
  {
    "id": "v-technology-9",
    "fi": "päivittää",
    "tr": "güncellemek",
    "pronunciation": "päi-vit-tää",
    "type": "fiil",
    "level": "B1",
    "topic": "technology",
    "exampleFi": "Muista päivittää sovellus.",
    "exampleTr": "Uygulamayı güncellemeyi unutma.",
    "related": [
      "päivitys",
      "uusi"
    ],
    "expressions": [
      "päivittää järjestelmä — sistemi güncellemek"
    ]
  },
  {
    "id": "v-technology-10",
    "fi": "tulostaa",
    "tr": "yazdırmak",
    "pronunciation": "tu-los-taa",
    "type": "fiil",
    "level": "B1",
    "topic": "technology",
    "exampleFi": "Voitko tulostaa tämän?",
    "exampleTr": "Bunu yazdırabilir misin?",
    "related": [
      "tulostin",
      "paperi"
    ],
    "expressions": [
      "tulostaa asiakirja — belge yazdırmak"
    ]
  },
  {
    "id": "v-technology-11",
    "fi": "näyttö",
    "tr": "ekran",
    "pronunciation": "näüt-tö",
    "type": "isim",
    "level": "A2",
    "topic": "technology",
    "exampleFi": "Näyttö on liian pieni.",
    "exampleTr": "Ekran çok küçük.",
    "related": [
      "tietokone",
      "puhelin"
    ],
    "expressions": [
      "kosketusnäyttö — dokunmatik ekran"
    ]
  },
  {
    "id": "v-technology-12",
    "fi": "tunnistautuminen",
    "tr": "kimlik doğrulama",
    "pronunciation": "tun-nis-tau-tu-mi-nen",
    "type": "isim",
    "level": "B2",
    "topic": "technology",
    "exampleFi": "Tunnistautuminen vaaditaan.",
    "exampleTr": "Kimlik doğrulama gerekli.",
    "related": [
      "pankkitunnukset",
      "kirjautua"
    ],
    "expressions": [
      "vahva tunnistautuminen — güçlü kimlik doğrulama"
    ]
  },
  {
    "id": "v-technology-13",
    "fi": "pilvipalvelu",
    "tr": "bulut hizmeti",
    "pronunciation": "pil-vi-pal-ve-lu",
    "type": "isim",
    "level": "B2",
    "topic": "technology",
    "exampleFi": "Tallennan kuvat pilvipalveluun.",
    "exampleTr": "Fotoğrafları bulut hizmetine kaydediyorum.",
    "related": [
      "tallentaa",
      "palvelu"
    ],
    "expressions": [
      "pilvitallennus — bulut depolama"
    ]
  },
  {
    "id": "v-technology-14",
    "fi": "tekoäly",
    "tr": "yapay zekâ",
    "pronunciation": "te-ko-ä-lü",
    "type": "isim",
    "level": "B2",
    "topic": "technology",
    "exampleFi": "Tekoäly auttaa kielen opiskelussa.",
    "exampleTr": "Yapay zekâ dil öğrenmede yardımcı olur.",
    "related": [
      "älykäs",
      "ohjelma"
    ],
    "expressions": [
      "tekoälysovellus — yapay zekâ uygulaması"
    ]
  },
  {
    "id": "v-technology-15",
    "fi": "digitaalinen",
    "tr": "dijital",
    "pronunciation": "di-gi-taa-li-nen",
    "type": "sıfat",
    "level": "B1",
    "topic": "technology",
    "exampleFi": "Digitaalinen asiointi on nopeaa.",
    "exampleTr": "Dijital işlemler hızlıdır.",
    "related": [
      "sähköinen",
      "verkko"
    ],
    "expressions": [
      "digitaalinen palvelu — dijital hizmet"
    ]
  },
  {
    "id": "v-technology-16",
    "fi": "kirjautua",
    "tr": "giriş yapmak",
    "pronunciation": "kir-jau-tua",
    "type": "fiil",
    "level": "B1",
    "topic": "technology",
    "exampleFi": "Kirjaudu sisään tunnuksilla.",
    "exampleTr": "Şifrelerle giriş yap.",
    "related": [
      "sisäänkirjautuminen",
      "tunnus"
    ],
    "expressions": [
      "kirjautua ulos — çıkış yapmak"
    ]
  },
  {
    "id": "v-emergencies-1",
    "fi": "hätä",
    "tr": "acil durum",
    "pronunciation": "hä-tä",
    "type": "isim",
    "level": "A2",
    "topic": "emergencies",
    "exampleFi": "Hädässä soita 112.",
    "exampleTr": "Acil durumda 112’yi ara.",
    "related": [
      "hätänumero",
      "apu"
    ],
    "expressions": [
      "olla hädässä — acil durumda olmak"
    ]
  },
  {
    "id": "v-emergencies-2",
    "fi": "hätänumero",
    "tr": "acil numara",
    "pronunciation": "hä-tä-nu-me-ro",
    "type": "isim",
    "level": "A1",
    "topic": "emergencies",
    "exampleFi": "Hätänumero on 112.",
    "exampleTr": "Acil numara 112.",
    "related": [
      "hätä",
      "soittaa"
    ],
    "expressions": [
      "soittaa hätänumeroon — acil numarayı aramak"
    ]
  },
  {
    "id": "v-emergencies-3",
    "fi": "tulipalo",
    "tr": "yangın",
    "pronunciation": "tu-li-pa-lo",
    "type": "isim",
    "level": "B1",
    "topic": "emergencies",
    "exampleFi": "Tulipalo syttyi kerrostalossa.",
    "exampleTr": "Apartmanda yangın çıktı.",
    "related": [
      "palo",
      "sammutin"
    ],
    "expressions": [
      "tulipalon syttyminen — yangının çıkması"
    ]
  },
  {
    "id": "v-emergencies-4",
    "fi": "ambulanssi",
    "tr": "ambulans",
    "pronunciation": "am-bu-lans-si",
    "type": "isim",
    "level": "A2",
    "topic": "emergencies",
    "exampleFi": "Ambulanssi tuli nopeasti.",
    "exampleTr": "Ambulans hızlı geldi.",
    "related": [
      "sairaala",
      "ensiapu"
    ],
    "expressions": [
      "soittaa ambulanssi — ambulans çağırmak"
    ]
  },
  {
    "id": "v-emergencies-5",
    "fi": "poliisi",
    "tr": "polis",
    "pronunciation": "po-lii-si",
    "type": "isim",
    "level": "A1",
    "topic": "emergencies",
    "exampleFi": "Poliisi tutkii asiaa.",
    "exampleTr": "Polis olayı araştırıyor.",
    "related": [
      "rikos",
      "ilmoitus"
    ],
    "expressions": [
      "tehdä rikosilmoitus — suç duyurusu yapmak"
    ]
  },
  {
    "id": "v-emergencies-6",
    "fi": "pelastuslaitos",
    "tr": "itfaiye",
    "pronunciation": "pe-las-tus-lai-tos",
    "type": "isim",
    "level": "B1",
    "topic": "emergencies",
    "exampleFi": "Pelastuslaitos auttoi ihmisiä.",
    "exampleTr": "İtfaiye insanlara yardım etti.",
    "related": [
      "tulipalo",
      "pelastaa"
    ],
    "expressions": [
      "pelastuslaitoksen tehtävä — itfaiyenin görevi"
    ]
  },
  {
    "id": "v-emergencies-7",
    "fi": "onnettomuus",
    "tr": "kaza",
    "pronunciation": "on-net-to-muus",
    "type": "isim",
    "level": "A2",
    "topic": "emergencies",
    "exampleFi": "Tieliikenteessä sattui onnettomuus.",
    "exampleTr": "Karayolunda kaza oldu.",
    "related": [
      "loukkaantua",
      "vahinko"
    ],
    "expressions": [
      "joutua onnettomuuteen — kazaya karışmak"
    ]
  },
  {
    "id": "v-emergencies-8",
    "fi": "loukkaantua",
    "tr": "yaralanmak",
    "pronunciation": "louk-kaan-tua",
    "type": "fiil",
    "level": "B1",
    "topic": "emergencies",
    "exampleFi": "Kaksi ihmistä loukkaantui.",
    "exampleTr": "İki kişi yaralandı.",
    "related": [
      "vamma",
      "hoito"
    ],
    "expressions": [
      "loukkaantua vakavasti — ağır yaralanmak"
    ]
  },
  {
    "id": "v-emergencies-9",
    "fi": "apua",
    "tr": "yardım",
    "pronunciation": "a-pua",
    "type": "ifade",
    "level": "A0",
    "topic": "emergencies",
    "exampleFi": "Apua! Soittakaa ambulanssi!",
    "exampleTr": "Yardım edin! Ambulans çağırın!",
    "related": [
      "auttaa",
      "apu"
    ],
    "expressions": [
      "tarvitsen apua — yardıma ihtiyacım var"
    ]
  },
  {
    "id": "v-emergencies-10",
    "fi": "hätäpuhelu",
    "tr": "acil çağrı",
    "pronunciation": "hä-tä-pu-he-lu",
    "type": "isim",
    "level": "B1",
    "topic": "emergencies",
    "exampleFi": "Hätäpuhelu yhdistettiin palokunnalle.",
    "exampleTr": "Acil çağrı itfaiyeye bağlandı.",
    "related": [
      "soittaa",
      "hätänumero"
    ],
    "expressions": [
      "soittaa hätäpuhelu — acil çağrı yapmak"
    ]
  },
  {
    "id": "v-emergencies-11",
    "fi": "varoitus",
    "tr": "uyarı",
    "pronunciation": "va-roi-tus",
    "type": "isim",
    "level": "B1",
    "topic": "emergencies",
    "exampleFi": "Saimme varoituksen myrskystä.",
    "exampleTr": "Fırtına uyarısı aldık.",
    "related": [
      "varoittaa",
      "turvallisuus"
    ],
    "expressions": [
      "antaa varoitus — uyarı vermek"
    ]
  },
  {
    "id": "v-emergencies-12",
    "fi": "evakuoida",
    "tr": "tahliye etmek",
    "pronunciation": "e-va-ku-oi-da",
    "type": "fiil",
    "level": "B2",
    "topic": "emergencies",
    "exampleFi": "Rakennus evakuoitiin.",
    "exampleTr": "Bina tahliye edildi.",
    "related": [
      "evakuointi",
      "poistua"
    ],
    "expressions": [
      "evakuoida rakennus — binayı tahliye etmek"
    ]
  },
  {
    "id": "v-emergencies-13",
    "fi": "sammutin",
    "tr": "yangın söndürücü",
    "pronunciation": "sam-mu-tin",
    "type": "isim",
    "level": "B1",
    "topic": "emergencies",
    "exampleFi": "Sammutin on seinällä.",
    "exampleTr": "Yangın söndürücü duvarda.",
    "related": [
      "tulipalo",
      "sammuttaa"
    ],
    "expressions": [
      "käyttää sammutinta — söndürücü kullanmak"
    ]
  },
  {
    "id": "v-emergencies-14",
    "fi": "hätäuloskäynti",
    "tr": "acil çıkış",
    "pronunciation": "hä-tä-u-los-käün-ti",
    "type": "isim",
    "level": "B1",
    "topic": "emergencies",
    "exampleFi": "Hätäuloskäynti on käytävän päässä.",
    "exampleTr": "Acil çıkış koridorun sonunda.",
    "related": [
      "poistua",
      "turva"
    ],
    "expressions": [
      "hätäuloskäyntikyltti — acil çıkış tabelası"
    ]
  },
  {
    "id": "v-emergencies-15",
    "fi": "kadota",
    "tr": "kaybolmak",
    "pronunciation": "ka-do-ta",
    "type": "fiil",
    "level": "A2",
    "topic": "emergencies",
    "exampleFi": "Lapsi katosi kauppakeskuksessa.",
    "exampleTr": "Çocuk alışveriş merkezinde kayboldu.",
    "related": [
      "kadonnut",
      "löytää"
    ],
    "expressions": [
      "kadota jäljettömiin — iz bırakmadan kaybolmak"
    ]
  },
  {
    "id": "v-emergencies-16",
    "fi": "ryöstö",
    "tr": "soygun",
    "pronunciation": "rüös-tö",
    "type": "isim",
    "level": "B1",
    "topic": "emergencies",
    "exampleFi": "Poliisi tutkii ryöstöä.",
    "exampleTr": "Polis soygunu araştırıyor.",
    "related": [
      "varastaa",
      "rikos"
    ],
    "expressions": [
      "aseellinen ryöstö — silahlı soygun"
    ]
  },
  {
    "id": "v-travel-1",
    "fi": "matka",
    "tr": "yolculuk",
    "pronunciation": "mat-ka",
    "type": "isim",
    "level": "A0",
    "topic": "travel",
    "exampleFi": "Matka kestää neljä tuntia.",
    "exampleTr": "Yolculuk dört saat sürer.",
    "related": [
      "matkustaa",
      "määränpää"
    ],
    "expressions": [
      "hyvää matkaa! — iyi yolculuklar!"
    ]
  },
  {
    "id": "v-travel-2",
    "fi": "matkalaukku",
    "tr": "valiz",
    "pronunciation": "mat-ka-lauk-ku",
    "type": "isim",
    "level": "A1",
    "topic": "travel",
    "exampleFi": "Matkalaukkuni on liian painava.",
    "exampleTr": "Valizim çok ağır.",
    "related": [
      "laukku",
      "pakata"
    ],
    "expressions": [
      "pakata matkalaukku — valiz toplamak"
    ]
  },
  {
    "id": "v-travel-3",
    "fi": "lentokenttä",
    "tr": "havalimanı",
    "pronunciation": "len-to-kent-tä",
    "type": "isim",
    "level": "A1",
    "topic": "travel",
    "exampleFi": "Lentokenttä on kaukana keskustasta.",
    "exampleTr": "Havalimanı merkezden uzak.",
    "related": [
      "lentokone",
      "lähtö"
    ],
    "expressions": [
      "mennä lentokentälle — havalimanına gitmek"
    ]
  },
  {
    "id": "v-travel-4",
    "fi": "hotelli",
    "tr": "otel",
    "pronunciation": "ho-tel-li",
    "type": "isim",
    "level": "A0",
    "topic": "travel",
    "exampleFi": "Yövyimme pienessä hotellissa.",
    "exampleTr": "Küçük bir otelde kaldık.",
    "related": [
      "huone",
      "majoitus"
    ],
    "expressions": [
      "varata hotelli — otel ayırtmak"
    ]
  },
  {
    "id": "v-travel-5",
    "fi": "hotellihuone",
    "tr": "otel odası",
    "pronunciation": "ho-tel-li-hu-o-ne",
    "type": "isim",
    "level": "A1",
    "topic": "travel",
    "exampleFi": "Hotellihuone on kahdelle hengelle.",
    "exampleTr": "Otel odası iki kişilik.",
    "related": [
      "hotelli",
      "avain"
    ],
    "expressions": [
      "yhden hengen huone — tek kişilik oda"
    ]
  },
  {
    "id": "v-travel-6",
    "fi": "määränpää",
    "tr": "varış noktası",
    "pronunciation": "mää-rän-pää",
    "type": "isim",
    "level": "B1",
    "topic": "travel",
    "exampleFi": "Määränpää on Tampere.",
    "exampleTr": "Varış noktası Tampere.",
    "related": [
      "matka",
      "saapuminen"
    ],
    "expressions": [
      "saapua määränpäähän — varış noktasına ulaşmak"
    ]
  },
  {
    "id": "v-travel-7",
    "fi": "retki",
    "tr": "gezi",
    "pronunciation": "ret-ki",
    "type": "isim",
    "level": "A2",
    "topic": "travel",
    "exampleFi": "Teemme retken saaristoon.",
    "exampleTr": "Takımadalara bir gezi yapıyoruz.",
    "related": [
      "matka",
      "vaellus"
    ],
    "expressions": [
      "päiväretki — günübirlik gezi"
    ]
  },
  {
    "id": "v-travel-8",
    "fi": "opas",
    "tr": "rehber",
    "pronunciation": "o-pas",
    "type": "isim",
    "level": "A2",
    "topic": "travel",
    "exampleFi": "Opas puhui englantia.",
    "exampleTr": "Rehber İngilizce konuştu.",
    "related": [
      "opastaa",
      "matkailu"
    ],
    "expressions": [
      "matkaopas — tur rehberi"
    ]
  },
  {
    "id": "v-travel-9",
    "fi": "matkailu",
    "tr": "turizm",
    "pronunciation": "mat-kai-lu",
    "type": "isim",
    "level": "B1",
    "topic": "travel",
    "exampleFi": "Matkailu on tärkeä elinkeino.",
    "exampleTr": "Turizm önemli bir geçim kaynağı.",
    "related": [
      "turisti",
      "matka"
    ],
    "expressions": [
      "matkailukeskus — turizm merkezi"
    ]
  },
  {
    "id": "v-travel-10",
    "fi": "viisumi",
    "tr": "vize",
    "pronunciation": "vii-su-mi",
    "type": "isim",
    "level": "B1",
    "topic": "travel",
    "exampleFi": "Tarvitset viisumin matkalle.",
    "exampleTr": "Yolculuk için vize gerekli.",
    "related": [
      "passi",
      "lupa"
    ],
    "expressions": [
      "hakea viisumia — vize başvurusu yapmak"
    ]
  },
  {
    "id": "v-travel-11",
    "fi": "lähtö",
    "tr": "kalkış",
    "pronunciation": "läh-tö",
    "type": "isim",
    "level": "A2",
    "topic": "travel",
    "exampleFi": "Lähtö on kello kuusi.",
    "exampleTr": "Kalkış saat altıda.",
    "related": [
      "saapuminen",
      "asema"
    ],
    "expressions": [
      "lähtöselvitys — check-in"
    ]
  },
  {
    "id": "v-travel-12",
    "fi": "saapuminen",
    "tr": "varış",
    "pronunciation": "saa-pu-mi-nen",
    "type": "isim",
    "level": "A2",
    "topic": "travel",
    "exampleFi": "Saapuminen viivästyy tunnilla.",
    "exampleTr": "Varış bir saat gecikiyor.",
    "related": [
      "lähtö",
      "määränpää"
    ],
    "expressions": [
      "saapumisaika — varış saati"
    ]
  },
  {
    "id": "v-travel-13",
    "fi": "turisti",
    "tr": "turist",
    "pronunciation": "tu-ris-ti",
    "type": "isim",
    "level": "A1",
    "topic": "travel",
    "exampleFi": "Turistit käyvät Suomenlinnassa.",
    "exampleTr": "Turistler Suomenlinna’yı ziyaret eder.",
    "related": [
      "matkailu",
      "opas"
    ],
    "expressions": [
      "turistinähtävyys — turistik yer"
    ]
  },
  {
    "id": "v-travel-14",
    "fi": "matkatoimisto",
    "tr": "seyahat acentesi",
    "pronunciation": "mat-ka-toi-mis-to",
    "type": "isim",
    "level": "B1",
    "topic": "travel",
    "exampleFi": "Varaus tehtiin matkatoimistossa.",
    "exampleTr": "Rezervasyon seyahat acentesinde yapıldı.",
    "related": [
      "varata",
      "matka"
    ],
    "expressions": [
      "matkatoimiston tarjous — seyahat acentesi teklifi"
    ]
  },
  {
    "id": "v-travel-15",
    "fi": "risteily",
    "tr": "kruvaziyer",
    "pronunciation": "ris-tei-lü",
    "type": "isim",
    "level": "B1",
    "topic": "travel",
    "exampleFi": "Risteily Tukholmaan lähtee illalla.",
    "exampleTr": "Stockholm kruvaziyeri akşam kalkıyor.",
    "related": [
      "laiva",
      "satama"
    ],
    "expressions": [
      "risteilyllä — kruvaziyerde"
    ]
  },
  {
    "id": "v-travel-16",
    "fi": "vaellus",
    "tr": "doğa yürüyüşü",
    "pronunciation": "vael-lus",
    "type": "isim",
    "level": "B1",
    "topic": "travel",
    "exampleFi": "Vaellus kestää koko päivän.",
    "exampleTr": "Doğa yürüyüşü bütün gün sürer.",
    "related": [
      "retki",
      "metsä"
    ],
    "expressions": [
      "mennä vaellukselle — doğa yürüyüşüne çıkmak"
    ]
  },
  {
    "id": "v-culture-1",
    "fi": "kulttuuri",
    "tr": "kültür",
    "pronunciation": "kul-tuu-ri",
    "type": "isim",
    "level": "A2",
    "topic": "culture",
    "exampleFi": "Tutustun suomalaiseen kulttuuriin.",
    "exampleTr": "Fin kültürünü tanıyorum.",
    "related": [
      "perinne",
      "taide"
    ],
    "expressions": [
      "kulttuuritarjonta — kültür etkinlikleri"
    ]
  },
  {
    "id": "v-culture-2",
    "fi": "perinne",
    "tr": "gelenek",
    "pronunciation": "pe-rin-ne",
    "type": "isim",
    "level": "B1",
    "topic": "culture",
    "exampleFi": "Juhannus on vanha perinne.",
    "exampleTr": "Juhannus eski bir gelenektir.",
    "related": [
      "perinteinen",
      "juhla"
    ],
    "expressions": [
      "kansanperinne — halk geleneği"
    ]
  },
  {
    "id": "v-culture-3",
    "fi": "juhla",
    "tr": "kutlama / bayram",
    "pronunciation": "juh-la",
    "type": "isim",
    "level": "A2",
    "topic": "culture",
    "exampleFi": "Juhla kestää myöhään.",
    "exampleTr": "Kutlama geç saate kadar sürer.",
    "related": [
      "juhlia",
      "joulu"
    ],
    "expressions": [
      "juhlapäivä — bayram günü"
    ]
  },
  {
    "id": "v-culture-4",
    "fi": "joulu",
    "tr": "Noel",
    "pronunciation": "jou-lu",
    "type": "isim",
    "level": "A1",
    "topic": "culture",
    "exampleFi": "Joulu on tärkein juhla Suomessa.",
    "exampleTr": "Noel Finlandiya’daki en önemli bayramdır.",
    "related": [
      "juhla",
      "lahja"
    ],
    "expressions": [
      "hyvää joulua! — mutlu Noeller!"
    ]
  },
  {
    "id": "v-culture-5",
    "fi": "juhannus",
    "tr": "yaz ortası bayramı",
    "pronunciation": "ju-han-nus",
    "type": "isim",
    "level": "B1",
    "topic": "culture",
    "exampleFi": "Juhannusta vietetään kesäkuussa.",
    "exampleTr": "Yaz ortası bayramı haziranda kutlanır.",
    "related": [
      "kesä",
      "perinne"
    ],
    "expressions": [
      "viettää juhannusta — yaz ortası bayramını kutlamak"
    ]
  },
  {
    "id": "v-culture-6",
    "fi": "vappu",
    "tr": "1 Mayıs",
    "pronunciation": "vap-pu",
    "type": "isim",
    "level": "B1",
    "topic": "culture",
    "exampleFi": "Vappuna opiskelijat juhlivat kaduilla.",
    "exampleTr": "1 Mayıs’ta öğrenciler sokaklarda kutlar.",
    "related": [
      "juhla",
      "kevät"
    ],
    "expressions": [
      "vappuaatto — 1 Mayıs arifesi"
    ]
  },
  {
    "id": "v-culture-7",
    "fi": "sauna",
    "tr": "sauna",
    "pronunciation": "sau-na",
    "type": "isim",
    "level": "A1",
    "topic": "culture",
    "exampleFi": "Sauna on lämmin.",
    "exampleTr": "Sauna sıcak.",
    "related": [
      "löyly",
      "kiuas"
    ],
    "expressions": [
      "mennä saunaan — saunaya gitmek"
    ]
  },
  {
    "id": "v-culture-8",
    "fi": "löyly",
    "tr": "sauna buharı",
    "pronunciation": "löü-lü",
    "type": "isim",
    "level": "B1",
    "topic": "culture",
    "exampleFi": "Heitä lisää löylyä.",
    "exampleTr": "Biraz daha buhar ver.",
    "related": [
      "sauna",
      "kuuma"
    ],
    "expressions": [
      "heittää löylyä — saunaya su dökmek"
    ]
  },
  {
    "id": "v-culture-9",
    "fi": "kahvitauko",
    "tr": "kahve molası",
    "pronunciation": "kah-vi-tau-ko",
    "type": "isim",
    "level": "A2",
    "topic": "culture",
    "exampleFi": "Kahvitauko on osa työpäivää.",
    "exampleTr": "Kahve molası iş gününün parçası.",
    "related": [
      "kahvi",
      "tauko"
    ],
    "expressions": [
      "pitää kahvitauko — kahve molası vermek"
    ]
  },
  {
    "id": "v-culture-10",
    "fi": "taide",
    "tr": "sanat",
    "pronunciation": "tai-de",
    "type": "isim",
    "level": "B1",
    "topic": "culture",
    "exampleFi": "Käymme taidemuseossa.",
    "exampleTr": "Sanat müzesine gidiyoruz.",
    "related": [
      "taiteilija",
      "museo"
    ],
    "expressions": [
      "nykytaide — çağdaş sanat"
    ]
  },
  {
    "id": "v-culture-11",
    "fi": "musiikki",
    "tr": "müzik",
    "pronunciation": "mu-siik-ki",
    "type": "isim",
    "level": "A1",
    "topic": "culture",
    "exampleFi": "Kuuntelen suomalaista musiikkia.",
    "exampleTr": "Fin müziği dinliyorum.",
    "related": [
      "laulu",
      "kuunnella"
    ],
    "expressions": [
      "musiikkifestivaali — müzik festivali"
    ]
  },
  {
    "id": "v-culture-12",
    "fi": "kirjallisuus",
    "tr": "edebiyat",
    "pronunciation": "kir-jal-li-suus",
    "type": "isim",
    "level": "B2",
    "topic": "culture",
    "exampleFi": "Suomalainen kirjallisuus on monipuolista.",
    "exampleTr": "Fin edebiyatı çeşitlidir.",
    "related": [
      "kirja",
      "kirjailija"
    ],
    "expressions": [
      "kaunokirjallisuus — kurmaca edebiyat"
    ]
  },
  {
    "id": "v-culture-13",
    "fi": "sisu",
    "tr": "azim / dayanıklılık",
    "pronunciation": "si-su",
    "type": "isim",
    "level": "B2",
    "topic": "culture",
    "exampleFi": "Sisu kuvaa suomalaista luonnetta.",
    "exampleTr": "Sisu, Fin karakterini anlatır.",
    "related": [
      "sisukas",
      "rohkeus"
    ],
    "expressions": [
      "sisua riittää — azim yeterli"
    ]
  },
  {
    "id": "v-culture-14",
    "fi": "hiljaisuus",
    "tr": "sessizlik",
    "pronunciation": "hil-jai-suus",
    "type": "isim",
    "level": "B2",
    "topic": "culture",
    "exampleFi": "Hiljaisuus on osa suomalaista keskustelua.",
    "exampleTr": "Sessizlik Fin sohbetinin bir parçasıdır.",
    "related": [
      "hiljainen",
      "rauha"
    ],
    "expressions": [
      "kunnioittaa hiljaisuutta — sessizliğe saygı göstermek"
    ]
  },
  {
    "id": "v-culture-15",
    "fi": "täsmällisyys",
    "tr": "dakiklik",
    "pronunciation": "täs-mäl-li-süüs",
    "type": "isim",
    "level": "B2",
    "topic": "culture",
    "exampleFi": "Täsmällisyys on tärkeä tapa Suomessa.",
    "exampleTr": "Dakiklik Finlandiya’da önemli bir alışkanlıktır.",
    "related": [
      "täsmällinen",
      "aikataulu"
    ],
    "expressions": [
      "täsmällinen aikataulu — dakik program"
    ]
  },
  {
    "id": "v-culture-16",
    "fi": "tapa",
    "tr": "alışkanlık / gelenek",
    "pronunciation": "ta-pa",
    "type": "isim",
    "level": "B1",
    "topic": "culture",
    "exampleFi": "Kengät jätetään eteiseen, se on tapa.",
    "exampleTr": "Ayakkabılar girişe bırakılır, bu bir alışkanlıktır.",
    "related": [
      "perinne",
      "kulttuuri"
    ],
    "expressions": [
      "hyvät tavat — görgü kuralları"
    ]
  },
  {
    "id": "v-politics-1",
    "fi": "politiikka",
    "tr": "siyaset",
    "pronunciation": "po-li-tiik-ka",
    "type": "isim",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Seuraan politiikkaa uutisista.",
    "exampleTr": "Siyaseti haberlerden takip ederim.",
    "related": [
      "poliitikko",
      "vaalit"
    ],
    "expressions": [
      "sisäpolitiikka — iç siyaset"
    ]
  },
  {
    "id": "v-politics-2",
    "fi": "eduskunta",
    "tr": "parlamento",
    "pronunciation": "e-dus-kun-ta",
    "type": "isim",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Eduskunnassa on 200 kansanedustajaa.",
    "exampleTr": "Parlamentoda 200 milletvekili var.",
    "related": [
      "kansanedustaja",
      "laki"
    ],
    "expressions": [
      "eduskuntavaalit — genel seçimler"
    ]
  },
  {
    "id": "v-politics-3",
    "fi": "presidentti",
    "tr": "cumhurbaşkanı",
    "pronunciation": "pre-si-dent-ti",
    "type": "isim",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Presidentti valitaan kuudeksi vuodeksi.",
    "exampleTr": "Cumhurbaşkanı altı yıl için seçilir.",
    "related": [
      "vaalit",
      "valtio"
    ],
    "expressions": [
      "tasavallan presidentti — cumhuriyetin cumhurbaşkanı"
    ]
  },
  {
    "id": "v-politics-4",
    "fi": "hallitus",
    "tr": "hükümet",
    "pronunciation": "hal-li-tus",
    "type": "isim",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Hallitus esitteli budjetin.",
    "exampleTr": "Hükümet bütçeyi sundu.",
    "related": [
      "pääministeri",
      "ministeriö"
    ],
    "expressions": [
      "muodostaa hallitus — hükümet kurmak"
    ]
  },
  {
    "id": "v-politics-5",
    "fi": "pääministeri",
    "tr": "başbakan",
    "pronunciation": "pää-mi-nis-te-ri",
    "type": "isim",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Pääministeri johtaa hallitusta.",
    "exampleTr": "Başbakan hükümeti yönetir.",
    "related": [
      "hallitus",
      "ministeri"
    ],
    "expressions": [
      "pääministerin kyselytunti — başbakanın soru saati"
    ]
  },
  {
    "id": "v-politics-6",
    "fi": "kunta",
    "tr": "belediye",
    "pronunciation": "kun-ta",
    "type": "isim",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Kunta vastaa kouluista.",
    "exampleTr": "Belediye okullardan sorumludur.",
    "related": [
      "kunnanvaltuusto",
      "palvelu"
    ],
    "expressions": [
      "kotikunta — ikamet edilen belediye"
    ]
  },
  {
    "id": "v-politics-7",
    "fi": "kunnanvaltuusto",
    "tr": "belediye meclisi",
    "pronunciation": "kun-nan-val-tuus-to",
    "type": "isim",
    "level": "B2",
    "topic": "politics",
    "exampleFi": "Kunnanvaltuusto päättää kaavoituksesta.",
    "exampleTr": "Belediye meclisi imar planına karar verir.",
    "related": [
      "kunta",
      "valtuutettu"
    ],
    "expressions": [
      "kuntavaalit — yerel seçimler"
    ]
  },
  {
    "id": "v-politics-8",
    "fi": "vaalit",
    "tr": "seçimler",
    "pronunciation": "vaa-lit",
    "type": "isim",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Vaalit järjestetään joka neljäs vuosi.",
    "exampleTr": "Seçimler her dört yılda bir yapılır.",
    "related": [
      "äänestää",
      "ehdokas"
    ],
    "expressions": [
      "ennenaikaiset vaalit — erken seçimler"
    ]
  },
  {
    "id": "v-politics-9",
    "fi": "äänestää",
    "tr": "oy vermek",
    "pronunciation": "ää-nes-tää",
    "type": "fiil",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Äänestän vaaleissa.",
    "exampleTr": "Seçimlerde oy veriyorum.",
    "related": [
      "ääni",
      "vaalit"
    ],
    "expressions": [
      "äänestää tyhjää — boş oy vermek"
    ]
  },
  {
    "id": "v-politics-10",
    "fi": "puolue",
    "tr": "siyasi parti",
    "pronunciation": "puo-lue",
    "type": "isim",
    "level": "B1",
    "topic": "politics",
    "exampleFi": "Puolue sai eniten ääniä.",
    "exampleTr": "Parti en çok oyu aldı.",
    "related": [
      "politiikka",
      "vaalit"
    ],
    "expressions": [
      "puoluekanta — parti görüşü"
    ]
  },
  {
    "id": "v-politics-11",
    "fi": "kansanedustaja",
    "tr": "milletvekili",
    "pronunciation": "kan-sa-n-e-dus-ta-ja",
    "type": "isim",
    "level": "B2",
    "topic": "politics",
    "exampleFi": "Kansanedustaja pitää puheen.",
    "exampleTr": "Milletvekili konuşma yapıyor.",
    "related": [
      "eduskunta",
      "vaalit"
    ],
    "expressions": [
      "kansanedustajan tehtävä — milletvekili görevi"
    ]
  },
  {
    "id": "v-politics-12",
    "fi": "perustuslaki",
    "tr": "anayasa",
    "pronunciation": "pe-rus-tus-la-ki",
    "type": "isim",
    "level": "B2",
    "topic": "politics",
    "exampleFi": "Perustuslaki turvaa perusoikeudet.",
    "exampleTr": "Anayasa temel hakları korur.",
    "related": [
      "laki",
      "oikeus"
    ],
    "expressions": [
      "perustuslain muutos — anayasa değişikliği"
    ]
  },
  {
    "id": "v-politics-13",
    "fi": "oikeusvaltio",
    "tr": "hukuk devleti",
    "pronunciation": "oi-keus-val-tio",
    "type": "isim",
    "level": "B2",
    "topic": "politics",
    "exampleFi": "Suomi on oikeusvaltio.",
    "exampleTr": "Finlandiya bir hukuk devletidir.",
    "related": [
      "laki",
      "oikeus"
    ],
    "expressions": [
      "oikeusvaltion periaate — hukuk devleti ilkesi"
    ]
  },
  {
    "id": "v-politics-14",
    "fi": "laki",
    "tr": "kanun",
    "pronunciation": "la-ki",
    "type": "isim",
    "level": "A2",
    "topic": "politics",
    "exampleFi": "Laki tulee voimaan ensi vuonna.",
    "exampleTr": "Kanun gelecek yıl yürürlüğe giriyor.",
    "related": [
      "asetus",
      "oikeus"
    ],
    "expressions": [
      "noudattaa lakia — kanuna uymak"
    ]
  },
  {
    "id": "v-politics-15",
    "fi": "vero",
    "tr": "vergi",
    "pronunciation": "ve-ro",
    "type": "isim",
    "level": "A2",
    "topic": "politics",
    "exampleFi": "Maksan verot joka kuukausi.",
    "exampleTr": "Her ay vergi ödüyorum.",
    "related": [
      "verotus",
      "palkka"
    ],
    "expressions": [
      "tulovero — gelir vergisi"
    ]
  },
  {
    "id": "v-politics-16",
    "fi": "kansalaisvaikuttaminen",
    "tr": "vatandaş katılımı",
    "pronunciation": "kan-sa-lais-vai-kut-ta-mi-nen",
    "type": "isim",
    "level": "C1",
    "topic": "politics",
    "exampleFi": "Kansalaisvaikuttaminen vahvistaa demokratiaa.",
    "exampleTr": "Vatandaş katılımı demokrasiyi güçlendirir.",
    "related": [
      "vaikuttaa",
      "demokratia"
    ],
    "expressions": [
      "kansalaisaloite — vatandaş girişimi"
    ]
  },
  {
    "id": "v-professional-1",
    "fi": "neuvottelu",
    "tr": "müzakere",
    "pronunciation": "neu-vot-te-lu",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Neuvottelu kestää kaksi tuntia.",
    "exampleTr": "Müzakere iki saat sürer.",
    "related": [
      "neuvotella",
      "sopimus"
    ],
    "expressions": [
      "käydä neuvotteluja — müzakereler yürütmek"
    ]
  },
  {
    "id": "v-professional-2",
    "fi": "esitys",
    "tr": "sunum / öneri",
    "pronunciation": "e-si-tüs",
    "type": "isim",
    "level": "B1",
    "topic": "professional",
    "exampleFi": "Pidän esityksen tiimille.",
    "exampleTr": "Ekibe bir sunum yapacağım.",
    "related": [
      "esittää",
      "esityslista"
    ],
    "expressions": [
      "pitää esitys — sunum yapmak"
    ]
  },
  {
    "id": "v-professional-3",
    "fi": "asiakas",
    "tr": "müşteri",
    "pronunciation": "a-si-akas",
    "type": "isim",
    "level": "A2",
    "topic": "professional",
    "exampleFi": "Asiakas odottaa vastausta.",
    "exampleTr": "Müşteri cevap bekliyor.",
    "related": [
      "asiakkuus",
      "palvella"
    ],
    "expressions": [
      "asiakaspalvelu — müşteri hizmetleri"
    ]
  },
  {
    "id": "v-professional-4",
    "fi": "liiketoiminta",
    "tr": "iş faaliyeti",
    "pronunciation": "lii-ke-toi-min-ta",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Liiketoiminta kasvaa Euroopassa.",
    "exampleTr": "İş faaliyeti Avrupa’da büyüyor.",
    "related": [
      "yritys",
      "kauppa"
    ],
    "expressions": [
      "liiketoimintasuunnitelma — iş planı"
    ]
  },
  {
    "id": "v-professional-5",
    "fi": "strategia",
    "tr": "strateji",
    "pronunciation": "stra-te-gia",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Strategia päivitettiin tänä vuonna.",
    "exampleTr": "Strateji bu yıl güncellendi.",
    "related": [
      "tavoite",
      "suunnitelma"
    ],
    "expressions": [
      "yritysstrategia — kurumsal strateji"
    ]
  },
  {
    "id": "v-professional-6",
    "fi": "tavoite",
    "tr": "hedef",
    "pronunciation": "ta-voi-te",
    "type": "isim",
    "level": "B1",
    "topic": "professional",
    "exampleFi": "Tavoite on kasvattaa myyntiä.",
    "exampleTr": "Hedef satışları artırmak.",
    "related": [
      "tavoittaa",
      "suunnitelma"
    ],
    "expressions": [
      "asettaa tavoite — hedef koymak"
    ]
  },
  {
    "id": "v-professional-7",
    "fi": "budjetti",
    "tr": "bütçe",
    "pronunciation": "bud-jet-ti",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Budjetti on jo käytetty.",
    "exampleTr": "Bütçe zaten kullanıldı.",
    "related": [
      "kulut",
      "raha"
    ],
    "expressions": [
      "budjetin laatiminen — bütçe hazırlamak"
    ]
  },
  {
    "id": "v-professional-8",
    "fi": "muistio",
    "tr": "tutanak / not",
    "pronunciation": "muis-tio",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Kirjoitan muistion kokouksesta.",
    "exampleTr": "Toplantı tutanağını yazıyorum.",
    "related": [
      "muistiinpano",
      "kokous"
    ],
    "expressions": [
      "kokousmuistio — toplantı tutanağı"
    ]
  },
  {
    "id": "v-professional-9",
    "fi": "vastuualue",
    "tr": "sorumluluk alanı",
    "pronunciation": "vas-tuu-a-lue",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Tämä on minun vastuualueeni.",
    "exampleTr": "Bu benim sorumluluk alanım.",
    "related": [
      "vastuu",
      "tehtävä"
    ],
    "expressions": [
      "selkeä vastuualue — net sorumluluk alanı"
    ]
  },
  {
    "id": "v-professional-10",
    "fi": "verkostoitua",
    "tr": "ağ kurmak",
    "pronunciation": "ver-kos-toi-tua",
    "type": "fiil",
    "level": "C1",
    "topic": "professional",
    "exampleFi": "Verkostoidun messuilla.",
    "exampleTr": "Fuarda ağ kuruyorum.",
    "related": [
      "verkosto",
      "kontakti"
    ],
    "expressions": [
      "verkostoitua kollegoiden kanssa — meslektaşlarla ağ kurmak"
    ]
  },
  {
    "id": "v-professional-11",
    "fi": "kannattavuus",
    "tr": "kârlılık",
    "pronunciation": "kan-nat-ta-vuus",
    "type": "isim",
    "level": "C1",
    "topic": "professional",
    "exampleFi": "Kannattavuus parani viime vuonna.",
    "exampleTr": "Kârlılık geçen yıl iyileşti.",
    "related": [
      "kannattava",
      "tulos"
    ],
    "expressions": [
      "kannattavuuslaskelma — kârlılık hesabı"
    ]
  },
  {
    "id": "v-professional-12",
    "fi": "sopimuskumppani",
    "tr": "sözleşme ortağı",
    "pronunciation": "so-pi-mus-kump-pa-ni",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Sopimuskumppani hyväksyi ehdot.",
    "exampleTr": "Sözleşme ortağı şartları kabul etti.",
    "related": [
      "sopimus",
      "kumppani"
    ],
    "expressions": [
      "luotettava sopimuskumppani — güvenilir sözleşme ortağı"
    ]
  },
  {
    "id": "v-professional-13",
    "fi": "toimitusjohtaja",
    "tr": "genel müdür",
    "pronunciation": "toi-mi-tus-joh-ta-ja",
    "type": "isim",
    "level": "B1",
    "topic": "professional",
    "exampleFi": "Toimitusjohtaja allekirjoitti sopimuksen.",
    "exampleTr": "Genel müdür sözleşmeyi imzaladı.",
    "related": [
      "johtaja",
      "yritys"
    ],
    "expressions": [
      "toimitusjohtajan päätös — genel müdürün kararı"
    ]
  },
  {
    "id": "v-professional-14",
    "fi": "henkilöstö",
    "tr": "personel",
    "pronunciation": "hen-ki-lös-tö",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Henkilöstö koulutetaan uuteen järjestelmään.",
    "exampleTr": "Personel yeni sisteme eğitilecek.",
    "related": [
      "työntekijä",
      "osasto"
    ],
    "expressions": [
      "henkilöstöhallinto — insan kaynakları"
    ]
  },
  {
    "id": "v-professional-15",
    "fi": "rekrytointi",
    "tr": "işe alım",
    "pronunciation": "rek-ry-toin-ti",
    "type": "isim",
    "level": "B2",
    "topic": "professional",
    "exampleFi": "Rekrytointi alkaa ensi kuussa.",
    "exampleTr": "İşe alım gelecek ay başlıyor.",
    "related": [
      "rekrytoida",
      "hakemus"
    ],
    "expressions": [
      "rekrytointiprosessi — işe alım süreci"
    ]
  },
  {
    "id": "v-professional-16",
    "fi": "tuloksellinen",
    "tr": "verimli / sonuç getiren",
    "pronunciation": "tu-lok-sel-li-nen",
    "type": "sıfat",
    "level": "C1",
    "topic": "professional",
    "exampleFi": "Yhteistyö oli tuloksellista.",
    "exampleTr": "İş birliği verimliydi.",
    "related": [
      "tulos",
      "tehokas"
    ],
    "expressions": [
      "tuloksellinen työ — verimli çalışma"
    ]
  },
  {
    "id": "v-academic-1",
    "fi": "tutkielma",
    "tr": "tez / akademik çalışma",
    "pronunciation": "tut-kiel-ma",
    "type": "isim",
    "level": "C1",
    "topic": "academic",
    "exampleFi": "Tutkielma käsittelee maahanmuuttoa.",
    "exampleTr": "Tez, göç konusunu ele alıyor.",
    "related": [
      "tutkia",
      "väitöskirja"
    ],
    "expressions": [
      "pro gradu -tutkielma — yüksek lisans tezi"
    ]
  },
  {
    "id": "v-academic-2",
    "fi": "väitöskirja",
    "tr": "doktora tezi",
    "pronunciation": "väi-tös-kir-ja",
    "type": "isim",
    "level": "C1",
    "topic": "academic",
    "exampleFi": "Hän viimeistelee väitöskirjaansa.",
    "exampleTr": "Doktora tezini tamamlıyor.",
    "related": [
      "tutkielma",
      "tohtori"
    ],
    "expressions": [
      "väitöstilaisuus — doktora savunma töreni"
    ]
  },
  {
    "id": "v-academic-3",
    "fi": "hypoteesi",
    "tr": "hipotez",
    "pronunciation": "hü-po-tee-si",
    "type": "isim",
    "level": "C1",
    "topic": "academic",
    "exampleFi": "Hypoteesi osoittautui oikeaksi.",
    "exampleTr": "Hipotez doğru çıktı.",
    "related": [
      "teoria",
      "olettamus"
    ],
    "expressions": [
      "asettaa hypoteesi — hipotez kurmak"
    ]
  },
  {
    "id": "v-academic-4",
    "fi": "menetelmä",
    "tr": "yöntem",
    "pronunciation": "me-ne-tel-mä",
    "type": "isim",
    "level": "B2",
    "topic": "academic",
    "exampleFi": "Menetelmä sopii laadulliseen tutkimukseen.",
    "exampleTr": "Yöntem nitel araştırmaya uygundur.",
    "related": [
      "tutkimus",
      "tapa"
    ],
    "expressions": [
      "tutkimusmenetelmä — araştırma yöntemi"
    ]
  },
  {
    "id": "v-academic-5",
    "fi": "aineisto",
    "tr": "veri seti / materyal",
    "pronunciation": "ai-neis-to",
    "type": "isim",
    "level": "C1",
    "topic": "academic",
    "exampleFi": "Aineisto kerättiin haastatteluilla.",
    "exampleTr": "Veri seti görüşmelerle toplandı.",
    "related": [
      "data",
      "kerätä"
    ],
    "expressions": [
      "tutkimusaineisto — araştırma verisi"
    ]
  },
  {
    "id": "v-academic-6",
    "fi": "analyysi",
    "tr": "analiz",
    "pronunciation": "a-na-lüü-si",
    "type": "isim",
    "level": "B2",
    "topic": "academic",
    "exampleFi": "Analyysi paljasti kolme teemaa.",
    "exampleTr": "Analiz üç tema ortaya çıkardı.",
    "related": [
      "analysoida",
      "tulos"
    ],
    "expressions": [
      "tilastollinen analyysi — istatistiksel analiz"
    ]
  },
  {
    "id": "v-academic-7",
    "fi": "johtopäätös",
    "tr": "sonuç / çıkarım",
    "pronunciation": "joh-to-pää-tös",
    "type": "isim",
    "level": "B2",
    "topic": "academic",
    "exampleFi": "Johtopäätös on selkeä.",
    "exampleTr": "Sonuç açık.",
    "related": [
      "päätellä",
      "tulos"
    ],
    "expressions": [
      "tehdä johtopäätös — sonuç çıkarmak"
    ]
  },
  {
    "id": "v-academic-8",
    "fi": "viite",
    "tr": "atıf / referans",
    "pronunciation": "vii-te",
    "type": "isim",
    "level": "C1",
    "topic": "academic",
    "exampleFi": "Lähde merkitään viitteeseen.",
    "exampleTr": "Kaynak, referansa yazılır.",
    "related": [
      "lähde",
      "lähdeluettelo"
    ],
    "expressions": [
      "viitata tutkimukseen — bir araştırmaya atıf yapmak"
    ]
  },
  {
    "id": "v-academic-9",
    "fi": "lähde",
    "tr": "kaynak",
    "pronunciation": "läh-de",
    "type": "isim",
    "level": "B1",
    "topic": "academic",
    "exampleFi": "Käytä luotettavia lähteitä.",
    "exampleTr": "Güvenilir kaynaklar kullan.",
    "related": [
      "viite",
      "lähdeluettelo"
    ],
    "expressions": [
      "ensisijainen lähde — birincil kaynak"
    ]
  },
  {
    "id": "v-academic-10",
    "fi": "akateeminen",
    "tr": "akademik",
    "pronunciation": "a-ka-tee-mi-nen",
    "type": "sıfat",
    "level": "B2",
    "topic": "academic",
    "exampleFi": "Akateeminen kirjoittaminen on täsmällistä.",
    "exampleTr": "Akademik yazı kesindir.",
    "related": [
      "tieteellinen",
      "yliopisto"
    ],
    "expressions": [
      "akateeminen vapaus — akademik özgürlük"
    ]
  },
  {
    "id": "v-academic-11",
    "fi": "tiedekunta",
    "tr": "fakülte",
    "pronunciation": "tie-de-kun-ta",
    "type": "isim",
    "level": "B2",
    "topic": "academic",
    "exampleFi": "Hän opiskelee humanistisessa tiedekunnassa.",
    "exampleTr": "Beşeri bilimler fakültesinde okuyor.",
    "related": [
      "yliopisto",
      "laitos"
    ],
    "expressions": [
      "tiedekunnan dekaani — fakülte dekanı"
    ]
  },
  {
    "id": "v-academic-12",
    "fi": "professori",
    "tr": "profesör",
    "pronunciation": "pro-fes-so-ri",
    "type": "isim",
    "level": "B1",
    "topic": "academic",
    "exampleFi": "Professori johtaa tutkimusryhmää.",
    "exampleTr": "Profesör araştırma grubunu yönetiyor.",
    "related": [
      "tutkija",
      "luento"
    ],
    "expressions": [
      "professorin virka — profesör kadrosu"
    ]
  },
  {
    "id": "v-academic-13",
    "fi": "luento",
    "tr": "konferans / ders",
    "pronunciation": "luen-to",
    "type": "isim",
    "level": "B1",
    "topic": "academic",
    "exampleFi": "Luento alkaa kello kymmenen.",
    "exampleTr": "Ders saat onda başlıyor.",
    "related": [
      "luennoida",
      "seminaari"
    ],
    "expressions": [
      "pitää luento — ders vermek"
    ]
  },
  {
    "id": "v-academic-14",
    "fi": "seminaari",
    "tr": "seminer",
    "pronunciation": "se-mi-naa-ri",
    "type": "isim",
    "level": "B2",
    "topic": "academic",
    "exampleFi": "Seminaarissa keskustellaan tutkielmista.",
    "exampleTr": "Seminerde tezler tartışılır.",
    "related": [
      "luento",
      "keskustelu"
    ],
    "expressions": [
      "seminaarityö — seminer çalışması"
    ]
  },
  {
    "id": "v-academic-15",
    "fi": "julkaisu",
    "tr": "yayın",
    "pronunciation": "jul-kai-su",
    "type": "isim",
    "level": "B2",
    "topic": "academic",
    "exampleFi": "Julkaisu ilmestyi tieteellisessä lehdessä.",
    "exampleTr": "Yayın bilimsel dergide çıktı.",
    "related": [
      "julkaista",
      "artikkeli"
    ],
    "expressions": [
      "vertaisarvioitu julkaisu — hakemeli yayın"
    ]
  },
  {
    "id": "v-academic-16",
    "fi": "teoreettinen",
    "tr": "teorik",
    "pronunciation": "te-o-reet-ti-nen",
    "type": "sıfat",
    "level": "C1",
    "topic": "academic",
    "exampleFi": "Teoreettinen viitekehys esitellään alussa.",
    "exampleTr": "Teorik çerçeve başta sunulur.",
    "related": [
      "teoria",
      "käsite"
    ],
    "expressions": [
      "teoreettinen viitekehys — teorik çerçeve"
    ]
  },
  {
    "id": "v-idioms-1",
    "fi": "Ei se mitään",
    "tr": "Önemli değil",
    "pronunciation": "ei se mi-tään",
    "type": "ifade",
    "level": "A2",
    "topic": "idioms",
    "exampleFi": "Anteeksi, että myöhästyin. — Ei se mitään.",
    "exampleTr": "Geç kaldığım için özür dilerim. — Önemli değil.",
    "related": [
      "ei kestä",
      "anteeksi"
    ],
    "expressions": [
      "Ei se mitään, ei haittaa. — Sorun değil, zararı yok."
    ]
  },
  {
    "id": "v-idioms-2",
    "fi": "ottaa rennosti",
    "tr": "rahat olmak",
    "pronunciation": "ot-taa ren-nos-ti",
    "type": "ifade",
    "level": "B1",
    "topic": "idioms",
    "exampleFi": "Ota rennosti, kaikki järjestyy.",
    "exampleTr": "Rahat ol, her şey yoluna girer.",
    "related": [
      "rentoutua",
      "rauhallinen"
    ],
    "expressions": [
      "Ota iisisti! — Sakin ol!"
    ]
  },
  {
    "id": "v-idioms-3",
    "fi": "olla pihalla",
    "tr": "hiçbir şey anlamamak (mecaz)",
    "pronunciation": "ol-la pi-hal-la",
    "type": "ifade",
    "level": "B2",
    "topic": "idioms",
    "exampleFi": "Olen ihan pihalla tästä asiasta.",
    "exampleTr": "Bu konuda hiçbir şey anlamadım.",
    "related": [
      "ymmärtää",
      "sekava"
    ],
    "expressions": [
      "Olla ihan pihalla — kafası hiç basmamak"
    ]
  },
  {
    "id": "v-idioms-4",
    "fi": "mennä pieleen",
    "tr": "ters gitmek",
    "pronunciation": "men-nä pie-leen",
    "type": "ifade",
    "level": "B1",
    "topic": "idioms",
    "exampleFi": "Suunnitelma meni pieleen.",
    "exampleTr": "Plan ters gitti.",
    "related": [
      "epäonnistua",
      "virhe"
    ],
    "expressions": [
      "Mikä meni pieleen? — Ne ters gitti?"
    ]
  },
  {
    "id": "v-idioms-5",
    "fi": "ei kestä",
    "tr": "bir şey değil / rica ederim",
    "pronunciation": "ei kes-tä",
    "type": "ifade",
    "level": "A2",
    "topic": "idioms",
    "exampleFi": "Kiitos avusta! — Ei kestä.",
    "exampleTr": "Yardım için teşekkürler! — Bir şey değil.",
    "related": [
      "ole hyvä",
      "kiitos"
    ],
    "expressions": [
      "Ei kestä kiittää. — Teşekküre gerek yok."
    ]
  },
  {
    "id": "v-idioms-6",
    "fi": "sataa kaatamalla",
    "tr": "bardaktan boşanırcasına yağmak",
    "pronunciation": "sa-taa kaa-ta-mal-la",
    "type": "ifade",
    "level": "B1",
    "topic": "idioms",
    "exampleFi": "Ulkona sataa kaatamalla.",
    "exampleTr": "Dışarıda bardaktan boşanırcasına yağmur yağıyor.",
    "related": [
      "sade",
      "sataa"
    ],
    "expressions": [
      "Sataa kuin saavista kaataen. — Kova gibi yağıyor."
    ]
  },
  {
    "id": "v-idioms-7",
    "fi": "olla samaa mieltä",
    "tr": "aynı fikirde olmak",
    "pronunciation": "ol-la sa-maa miel-tä",
    "type": "ifade",
    "level": "B1",
    "topic": "idioms",
    "exampleFi": "Olen samaa mieltä kanssasi.",
    "exampleTr": "Seninle aynı fikirdeyim.",
    "related": [
      "mielipide",
      "sopia"
    ],
    "expressions": [
      "Olla eri mieltä — farklı düşünmek"
    ]
  },
  {
    "id": "v-idioms-8",
    "fi": "pitää hauskaa",
    "tr": "eğlenmek",
    "pronunciation": "pi-tää haus-kaa",
    "type": "ifade",
    "level": "A2",
    "topic": "idioms",
    "exampleFi": "Pidimme hauskaa koko illan.",
    "exampleTr": "Bütün akşam eğlendik.",
    "related": [
      "hauska",
      "juhlia"
    ],
    "expressions": [
      "Pitäkää hauskaa! — İyi eğlenceler!"
    ]
  },
  {
    "id": "v-idioms-9",
    "fi": "ottaa selvää",
    "tr": "araştırıp öğrenmek",
    "pronunciation": "ot-taa sel-vää",
    "type": "ifade",
    "level": "B1",
    "topic": "idioms",
    "exampleFi": "Otan selvää aikataulusta.",
    "exampleTr": "Takvimi araştırıp öğreneceğim.",
    "related": [
      "selvittää",
      "kysyä"
    ],
    "expressions": [
      "Ota selvää asiasta! — Konuyu araştır!"
    ]
  },
  {
    "id": "v-idioms-10",
    "fi": "olla menossa",
    "tr": "gitmek üzere olmak",
    "pronunciation": "ol-la me-nos-sa",
    "type": "ifade",
    "level": "A2",
    "topic": "idioms",
    "exampleFi": "Olen menossa kauppaan.",
    "exampleTr": "Markete gitmek üzereyim.",
    "related": [
      "mennä",
      "matkalla"
    ],
    "expressions": [
      "Olla tulossa — gelmek üzere olmak"
    ]
  },
  {
    "id": "v-idioms-11",
    "fi": "ei huvita",
    "tr": "canım istemiyor",
    "pronunciation": "ei hu-vi-ta",
    "type": "ifade",
    "level": "B1",
    "topic": "idioms",
    "exampleFi": "Ei huvita mennä ulos tänään.",
    "exampleTr": "Bugün dışarı çıkasım yok.",
    "related": [
      "huvittaa",
      "jaksaa"
    ],
    "expressions": [
      "Ei huvita yhtään. — Hiç canım istemiyor."
    ]
  },
  {
    "id": "v-idioms-12",
    "fi": "tulla toimeen",
    "tr": "geçinmek / iyi anlaşmak",
    "pronunciation": "tul-la toi-meen",
    "type": "ifade",
    "level": "B1",
    "topic": "idioms",
    "exampleFi": "Tulen hyvin toimeen naapurieni kanssa.",
    "exampleTr": "Komşularımla iyi anlaşıyorum.",
    "related": [
      "pärjätä",
      "sopia"
    ],
    "expressions": [
      "Tulla toimeen rahalla — parayla geçinmek"
    ]
  },
  {
    "id": "v-idioms-13",
    "fi": "olla perillä",
    "tr": "varmak / bilgi sahibi olmak",
    "pronunciation": "ol-la pe-ril-lä",
    "type": "ifade",
    "level": "B1",
    "topic": "idioms",
    "exampleFi": "Olemme nyt perillä.",
    "exampleTr": "Şimdi vardık.",
    "related": [
      "saapua",
      "tietää"
    ],
    "expressions": [
      "Olla perillä asiasta — konuyu bilmek"
    ]
  },
  {
    "id": "v-idioms-14",
    "fi": "antaa periksi",
    "tr": "pes etmek",
    "pronunciation": "an-taa pe-rik-si",
    "type": "ifade",
    "level": "B2",
    "topic": "idioms",
    "exampleFi": "Älä anna periksi!",
    "exampleTr": "Pes etme!",
    "related": [
      "luovuttaa",
      "jatkaa"
    ],
    "expressions": [
      "Ei anna periksi. — Pes etmiyor."
    ]
  },
  {
    "id": "v-idioms-15",
    "fi": "pitää kiirettä",
    "tr": "acele etmek",
    "pronunciation": "pi-tää kii-ret-tä",
    "type": "ifade",
    "level": "A2",
    "topic": "idioms",
    "exampleFi": "Minun pitää pitää kiirettä.",
    "exampleTr": "Acele etmem gerek.",
    "related": [
      "kiire",
      "nopea"
    ],
    "expressions": [
      "Pidä kiirettä! — Acele et!"
    ]
  },
  {
    "id": "v-idioms-16",
    "fi": "olla hyvällä tuulella",
    "tr": "keyfi yerinde olmak",
    "pronunciation": "ol-la hü-väl-lä tuu-lel-la",
    "type": "ifade",
    "level": "B2",
    "topic": "idioms",
    "exampleFi": "Hän on tänään hyvällä tuulella.",
    "exampleTr": "Bugün keyfi yerinde.",
    "related": [
      "iloinen",
      "tunnelma"
    ],
    "expressions": [
      "Olla huonolla tuulella — keyfi kaçık olmak"
    ]
  }
]
