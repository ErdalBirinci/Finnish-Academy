import type { ReadingText } from '../types'
import { readingB1B2Texts } from './reading-b1b2'

export const readingTexts: ReadingText[] = [
  {
    "id": "re-a0-1",
    "level": "A0",
    "title": "Kahvilassa — Küçük bir kafe",
    "kind": "Tabela ve kısa cümleler",
    "paragraphs": [
      {
        "fi": "Tämä on pieni kahvila. Kahvila on Mannerheimintiellä. Kahvila on auki arkisin kello seitsemästä kuuteen. Lauantaina kahvila on auki kello yhdeksästä kahteen. Sunnuntaina kahvila on kiinni.",
        "tr": "Bu küçük bir kafe. Kafe Mannerheimintiellä. Kafe hafta içi saat yediden altıya kadar açık. Cumartesi kafe saat dokuzdan ikiye kadar açık. Pazar günü kafe kapalı."
      },
      {
        "fi": "Menu: kahvi 2 euroa, tee 2 euroa, pulla 3 euroa, voileipä 5 euroa. Maksu kortilla tai käteisellä. Meillä on myös vettä ilmaiseksi.",
        "tr": "Menü: kahve 2 euro, çay 2 euro, çörek 3 euro, sandviç 5 euro. Ödeme kartla veya nakit. Bizde ayrıca ücretsiz şu var."
      },
      {
        "fi": "Myyjä: Hei! Mitä sinulle? Asiakas: Yksi kahvi ja yksi pulla, kiitos. Myyjä: Se on viisi euroa. Asiakas: Kiitos paljon. Näkemiin!",
        "tr": "Satıcı: Merhaba! Size ne? Müşteri: Bir kahve ve bir çörek, lütfen. Satıcı: Beş euro. Müşteri: Çok teşekkürler. Görüşürüz!"
      }
    ],
    "glossary": [
      {
        "fi": "kahvila",
        "tr": "kafe",
        "note": "-la/-lä eki yer bildirir: kahvi + la."
      },
      {
        "fi": "auki",
        "tr": "açık"
      },
      {
        "fi": "arkisin",
        "tr": "hafta içi (günlerde)",
        "note": "-sin eki alışkanlık bildirir."
      },
      {
        "fi": "kiinni",
        "tr": "kapalı"
      },
      {
        "fi": "maksu",
        "tr": "ödeme"
      },
      {
        "fi": "käteinen",
        "tr": "nakit",
        "note": "käteisellä = nakit olarak (adessive)."
      },
      {
        "fi": "myyjä",
        "tr": "satıcı"
      },
      {
        "fi": "asiakas",
        "tr": "müşteri"
      },
      {
        "fi": "pulla",
        "tr": "çörek"
      }
    ],
    "questions": [
      {
        "id": "re-a0-1-q1",
        "type": "multiple-choice",
        "prompt": "Kafe hangi günler açık?",
        "options": [
          "Hafta içi her gün",
          "Sadece cumartesi",
          "Sadece pazar",
          "Hiçbir gün"
        ],
        "answer": "Hafta içi her gün",
        "explanation": "Metin \"Kahvila on auki arkişin\" der; arkişin = hafta içi günlerde."
      },
      {
        "id": "re-a0-1-q2",
        "type": "true-false",
        "prompt": "Kafe pazar günü kapalıdır.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "Metnin son cümlesi: \"Sunnuntaina kahvila on kiinni.\" kiinni = kapalı."
      },
      {
        "id": "re-a0-1-q3",
        "type": "multiple-choice",
        "prompt": "Bir kahve ve bir çörek toplam kaç euro?",
        "options": [
          "5 euro",
          "2 euro",
          "3 euro",
          "7 euro"
        ],
        "answer": "5 euro",
        "explanation": "Kahvi 2 euroa + pulla 3 euroa = 5 euroa. \"Se on viisi euroa\" cümlesi de bunu doğrular."
      },
      {
        "id": "re-a0-1-q4",
        "type": "fill-blank",
        "prompt": "Boşluğu metne göre döldür.",
        "finnish": "Pulla maksaa ___ euroa.",
        "answer": "3",
        "explanation": "Menüde pulla 3 euroa olarak yazılıdır."
      },
      {
        "id": "re-a0-1-q5",
        "type": "multiple-choice",
        "prompt": "Ödeme nasıl yapılabilir?",
        "options": [
          "Kartla veya nakit",
          "Sadece nakit",
          "Sadece kart",
          "Sadece telefonla"
        ],
        "answer": "Kartla veya nakit",
        "explanation": "\"Maksu kortilla tai käteisellä\" = ödeme kartla veya nakit. tai = veya."
      }
    ]
  },
  {
    "id": "re-a0-2",
    "level": "A0",
    "title": "Minun perheeni — Benim ailem",
    "kind": "Kısa tanıtım",
    "paragraphs": [
      {
        "fi": "Minä olen Emre. Minä olen Turkista. Minä asun Helsingissä. Minulla on vaimo ja kaksi lasta. Vaimon nimi on Selin. Lasten nimet ovat Ada ja Can.",
        "tr": "Ben Emre. Türkiye'denim. Helsinki'de yaşıyorum. Bir eşim ve iki çocuğum var. Eşimin adı Selin. Çocukların adları Ada ve Can."
      },
      {
        "fi": "Me asumme kerrostalossa. Meidän asunto on kolmannessa kerroksessa. Asunnossa on kaksi huonetta ja keittiö. Keittiö on pieni, mutta se on valoisa.",
        "tr": "Biz bir apartmanda yaşıyoruz. Bizim dairemiz üçüncü katta. Dairede iki oda ve bir mutfak var. Mutfak küçük ama aydınlık."
      },
      {
        "fi": "Ada on kuusi vuotta ja Can on neljä vuotta. He käyvät päiväkodissa. Minä opiskelen suomea ja käyn töissä. Selin on kotona lasten kanssa.",
        "tr": "Ada altı yaşında ve Can dört yaşında. Onlar kreşe gidiyorlar. Ben Fince öğreniyorum ve işe gidiyorum. Selin çocuklarla evde."
      },
      {
        "fi": "Meillä on myös kissa. Sen nimi on Miu. Miu on musta ja valkoinen. Se tykkää nukkua sohvalla.",
        "tr": "Bizim ayrıca bir kedimiz var. Onun adı Miu. Miu siyah ve beyaz. O kanepede uyumayı sever."
      }
    ],
    "glossary": [
      {
        "fi": "vaimo",
        "tr": "eş (kadın)"
      },
      {
        "fi": "lapset",
        "tr": "çocuklar",
        "note": "lapsi → lapset (çoğul)."
      },
      {
        "fi": "kerrostalo",
        "tr": "apartman (katlı bina)"
      },
      {
        "fi": "kolmannessa kerroksessa",
        "tr": "üçüncü katta",
        "note": "-ssa inessive: içinde/üzerinde."
      },
      {
        "fi": "valoisa",
        "tr": "aydınlık"
      },
      {
        "fi": "päiväkoti",
        "tr": "kreş"
      },
      {
        "fi": "käydä töissä",
        "tr": "işe gitmek",
        "note": "käydä + -ssa: düzenli gidip gelmek."
      },
      {
        "fi": "sohva",
        "tr": "kanepe"
      }
    ],
    "questions": [
      {
        "id": "re-a0-2-q1",
        "type": "multiple-choice",
        "prompt": "Emre hangi şehirde yaşıyor?",
        "options": [
          "Helsinki",
          "Tampere",
          "Turku",
          "Kuopio"
        ],
        "answer": "Helsinki",
        "explanation": "Metin \"Minä asun Helsingissä\" der. -ssä eki \"içinde\" anlamı verir."
      },
      {
        "id": "re-a0-2-q2",
        "type": "true-false",
        "prompt": "Aile üçüncü katta oturuyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "\"Asunto on kolmannessa kerroksessa\" = daire üçüncü katta."
      },
      {
        "id": "re-a0-2-q3",
        "type": "multiple-choice",
        "prompt": "Ada kaç yaşında?",
        "options": [
          "6",
          "4",
          "2",
          "8"
        ],
        "answer": "6",
        "explanation": "\"Ada on kuusi vuotta\" = Ada altı yaşında. vuotta = yıl (partitiivi)."
      },
      {
        "id": "re-a0-2-q4",
        "type": "fill-blank",
        "prompt": "Boşluğu döldür.",
        "finnish": "Kissan nimi on ___.",
        "answer": "Miu",
        "explanation": "Son paragraf: \"Sen nimi on Miu.\""
      },
      {
        "id": "re-a0-2-q5",
        "type": "multiple-choice",
        "prompt": "Selin ne yapıyor?",
        "options": [
          "Çocuklarla evde",
          "Okulda öğretmen",
          "Kafede çalışıyor",
          "Fince öğreniyor"
        ],
        "answer": "Çocuklarla evde",
        "explanation": "\"Selin on kotona lasten kanssa\" = Selin çocuklarla evde."
      }
    ]
  },
  {
    "id": "re-a0-3",
    "level": "A0",
    "title": "Bussipysäkillä — Durakta",
    "kind": "Tabela ve sayılar",
    "paragraphs": [
      {
        "fi": "Tämä on bussipysäkki. Pysäkin numero on 1204. Bussi 14 menee keskustaan. Bussi 18 menee sairaalaan. Bussi 55 menee rautatieasemalle.",
        "tr": "Bu bir otobüs durağı. Durağın numarası 1204. 14 numaralı otobüs merkeze gider. 18 numaralı otobüs hastaneye gider. 55 numaralı otobüs tren istasyonuna gider."
      },
      {
        "fi": "Bussi tulee kello 8.15. Seuraava bussi tulee kello 8.35. Matka keskustaan kestää kaksikymmentä minuuttia. Lippu maksaa kolme euroa.",
        "tr": "Otobüs saat 8.15 te gelir. Sonraki otobüs saat 8.35 te gelir. Merkeze yolculuk yirmi dakika sürer. Bilet üç euro."
      },
      {
        "fi": "Osta lippu sovelluksesta tai kuljettajalta. Muista näyttää lippu! Istu ikkunan vieressä. Seuraava pysäkki: Keskustori.",
        "tr": "Bileti uygulamadan veya şoförden satın al. Bileti göstermeyi unutma! Pencere kenarında otur. Sonraki durak: Keskustori."
      }
    ],
    "glossary": [
      {
        "fi": "bussipysäkki",
        "tr": "otobüs durağı"
      },
      {
        "fi": "keskusta",
        "tr": "şehir merkezi"
      },
      {
        "fi": "sairaala",
        "tr": "hastane"
      },
      {
        "fi": "rautatieasema",
        "tr": "tren istasyonu"
      },
      {
        "fi": "seuraava",
        "tr": "sonraki"
      },
      {
        "fi": "matka",
        "tr": "yolculuk"
      },
      {
        "fi": "kestää",
        "tr": "sürmek"
      },
      {
        "fi": "lippu",
        "tr": "bilet"
      },
      {
        "fi": "kuljettaja",
        "tr": "şoför"
      },
      {
        "fi": "pysäkki",
        "tr": "durak"
      }
    ],
    "questions": [
      {
        "id": "re-a0-3-q1",
        "type": "multiple-choice",
        "prompt": "Hastaneye hangi otobüs gider?",
        "options": [
          "18",
          "14",
          "55",
          "1204"
        ],
        "answer": "18",
        "explanation": "\"Bussi 18 menee sairaalaan.\" sairaalaan = hastaneye (illative)."
      },
      {
        "id": "re-a0-3-q2",
        "type": "true-false",
        "prompt": "Merkeze yolculuk yarım saat sürer.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Kaksikymmentä minuuttia\" = yirmi dakika. Yarım saat otuz dakikadır."
      },
      {
        "id": "re-a0-3-q3",
        "type": "multiple-choice",
        "prompt": "Bilet kaç euro?",
        "options": [
          "3",
          "2",
          "5",
          "4"
        ],
        "answer": "3",
        "explanation": "Metin: \"Lippu maksaa kolme euroa.\""
      },
      {
        "id": "re-a0-3-q4",
        "type": "fill-blank",
        "prompt": "Sonraki durak hangisi?",
        "finnish": "Seuraava pysäkki: ___",
        "answer": "Keskustori",
        "explanation": "Metnin son cümlesi sonraki durağı söyler: Keskustori."
      },
      {
        "id": "re-a0-3-q5",
        "type": "multiple-choice",
        "prompt": "Bilet nereden alınabilir?",
        "options": [
          "Uygulamadan veya şoförden",
          "Sadece duraktan",
          "Sadece marketten",
          "Sadece internetten"
        ],
        "answer": "Uygulamadan veya şoförden",
        "explanation": "\"Osta lippu sovelluksesta tai kuljettajalta\" = uygulamadan veya şoförden."
      }
    ]
  },
  {
    "id": "re-a1-1",
    "level": "A1",
    "title": "Ystävälle lähetetty viesti — Arkadaşa mesaj",
    "kind": "Kısa mesaj",
    "paragraphs": [
      {
        "fi": "Moi Liisa! Mitä sinulle kuuluu? Minä olen nyt Tampereella. Muutin tänne viime viikolla. Uusi asuntoni on pieni mutta valoisa, ja ikkunasta näkyy puisto.",
        "tr": "Merhaba Liisa! Nasılsın? Ben şimdi Tampere'deyim. Geçen hafta buraya taşındım. Yeni dairem küçük ama aydınlık ve pencereden park görünüyor."
      },
      {
        "fi": "Minulla on paljon töitä, mutta työkaverit ovat mukavia. He auttavat minua, kun en ymmärrä jotain. Yritän puhua suomea joka päivä, vaikka se on vielä vaikeaa.",
        "tr": "Çok işim var ama iş arkadaşlarım hoş insanlar. Bir şeyi anlamadığımda bana yardım ediyorlar. Her gün Fince konuşmaya çalışıyorum, gerçi bu hâlâ zor."
      },
      {
        "fi": "Huomenna minulla on vapaapäivä. Mennäänkö kahville keskustaan? Sinä tunnet tämän kaupungin paljon paremmin kuin minä. Kahvila voisi olla lähellä rautatieasemaa.",
        "tr": "Yarın izin günüm. Merkezde kahve içmeye gidelim mi? Sen bu şehri benden çok daha iyi tanıyorsun. Kafe tren istasyonuna yakın olabilir."
      },
      {
        "fi": "Vastaa pian, jotta voimme sopia ajan. Terkuin, Ayşe",
        "tr": "Yakında cevap ver, böylece zamanı kararlaştırabiliriz. Sevgiler, Ayşe"
      }
    ],
    "glossary": [
      {
        "fi": "muuttaa",
        "tr": "taşınmak",
        "note": "muutin = taşındım (imperfekti)."
      },
      {
        "fi": "näkyä",
        "tr": "görünmek",
        "note": "näkyy = görünüyor."
      },
      {
        "fi": "työkaveri",
        "tr": "iş arkadaşı"
      },
      {
        "fi": "mukava",
        "tr": "hoş, keyifli"
      },
      {
        "fi": "yrittää",
        "tr": "denemek"
      },
      {
        "fi": "vaikka",
        "tr": "gerçi, -e rağmen"
      },
      {
        "fi": "vapaapäivä",
        "tr": "izin günü"
      },
      {
        "fi": "sopia",
        "tr": "kararlaştırmak, uygun olmak"
      },
      {
        "fi": "terkuin",
        "tr": "sevgilerle (samimi kapanış)"
      }
    ],
    "questions": [
      {
        "id": "re-a1-1-q1",
        "type": "multiple-choice",
        "prompt": "Ayşe nereye taşındı?",
        "options": [
          "Tampere",
          "Helsinki",
          "Turku",
          "Oulu"
        ],
        "answer": "Tampere",
        "explanation": "\"Minä olen nyt Tampereella\" ve \"Muutin tänne\" = buraya (Tampere) taşındım."
      },
      {
        "id": "re-a1-1-q2",
        "type": "true-false",
        "prompt": "Ayşe nin yeni dairesi büyük.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Uusi asuntoni on pieni mutta valoisa\" = yeni dairem küçük ama aydınlık."
      },
      {
        "id": "re-a1-1-q3",
        "type": "multiple-choice",
        "prompt": "İş arkadaşları ne yapıyor?",
        "options": [
          "Anlamadığında ona yardım ediyorlar",
          "Onunla Fince konuşmuyorlar",
          "Her gün ona kahve alıyorlar",
          "Onu işten çıkarıyorlar"
        ],
        "answer": "Anlamadığında ona yardım ediyorlar",
        "explanation": "\"He auttavat minua, kun en ymmärrä jotain\" = bir şey anlamadığımda bana yardım ediyorlar."
      },
      {
        "id": "re-a1-1-q4",
        "type": "fill-blank",
        "prompt": "Boşluğu döldür.",
        "finnish": "Huomenna minulla on ___.",
        "answer": "vapaapäivä",
        "explanation": "\"Huomenna minulla on vapaapäivä\" = yarın izin günüm var."
      },
      {
        "id": "re-a1-1-q5",
        "type": "multiple-choice",
        "prompt": "Ayşe neden yakında cevap istiyor?",
        "options": [
          "Zamanı kararlaştırmak için",
          "Para istemek için",
          "Yeni evi göstermek için",
          "İşe dönmek için"
        ],
        "answer": "Zamanı kararlaştırmak için",
        "explanation": "\"Vastaa pian, jotta voimme sopia ajan\" = yakında cevap ver, böylece zamanı kararlaştırabiliriz."
      }
    ]
  },
  {
    "id": "re-a1-2",
    "level": "A1",
    "title": "Vuokrailmoitus — Kiralık daire ilanı",
    "kind": "İlan",
    "paragraphs": [
      {
        "fi": "Vuokrataan kaksio Töölöstä. Asunnossa on kaksi huonetta, keittiö ja parveke. Asunnon pinta-ala on 48 neliömetriä. Asunto on kolmannessa kerroksessa, ja talossa on hissi.",
        "tr": "Töölö de iki odalı daire kiralanır. Dairede iki oda, mutfak ve balkon var. Dairenin alanı 48 metrekare. Daire üçüncü katta ve binada asansör var."
      },
      {
        "fi": "Vuokra on 980 euroa kuukaudessa. Sähkö ja vesi eivät sisälly vuokraan. Asunto on vapaa 1. maaliskuuta alkaen. Kalustettu asunto: sänky, sohva, pöytä ja neljä tuolia.",
        "tr": "Kira ayda 980 euro. Elektrik ve şu kiraya dahil değil. Daire 1 Mart tan itibaren boş. Eşyalı daire: yatak, kanepe, masa ve dört sandalye."
      },
      {
        "fi": "Toivomme rauhallista vuokralaista. Asunnossa ei saa pitää lemmikkejä. Tupakointi on kielletty. Vuokrasopimus on toistaiseksi voimassa oleva, ja irtisanomisaika on yksi kuukausi.",
        "tr": "Sakin bir kiracı arıyoruz. Dairede evcil hayvan beslemek yasak. Sigara içmek yasak. Kira sözleşmesi süresiz geçerlidir ve fesih süresi bir aydır."
      },
      {
        "fi": "Lisätietoja ja näyttö: soita numeroon 040 123 4567 arkisin kello 17 jälkeen tai lähetä sähköpostia osoitteeseen vuokra@kotikulma.fi.",
        "tr": "Ek bilgi ve daireyi görme: hafta içi saat 17 den sonra 040 123 4567 numarasını arayın veya vuokra@kotikulma.fi adresine e-posta gönderin."
      }
    ],
    "glossary": [
      {
        "fi": "vuokrata",
        "tr": "kiralamak",
        "note": "Vuokrataan = kiralanır (pasif)."
      },
      {
        "fi": "kaksio",
        "tr": "iki odalı daire"
      },
      {
        "fi": "parveke",
        "tr": "balkon"
      },
      {
        "fi": "pinta-ala",
        "tr": "alan (yüzey)"
      },
      {
        "fi": "neliömetri",
        "tr": "metrekare"
      },
      {
        "fi": "hissi",
        "tr": "asansör"
      },
      {
        "fi": "sisältyä",
        "tr": "dahil olmak",
        "note": "eivät sisälly = dahil değil."
      },
      {
        "fi": "kalustettu",
        "tr": "eşyalı"
      },
      {
        "fi": "lemmikki",
        "tr": "evcil hayvan"
      },
      {
        "fi": "irtisanomisaika",
        "tr": "fesih süresi"
      }
    ],
    "questions": [
      {
        "id": "re-a1-2-q1",
        "type": "multiple-choice",
        "prompt": "Daire kaç metrekare?",
        "options": [
          "48",
          "38",
          "58",
          "980"
        ],
        "answer": "48",
        "explanation": "\"Pinta-ala on 48 neliömetriä\" = alan 48 metrekare."
      },
      {
        "id": "re-a1-2-q2",
        "type": "true-false",
        "prompt": "Elektrik kiraya dahildir.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Sähkö ja vesi eivät sisälly vuokraan\" = elektrik ve şu kiraya dahil değil."
      },
      {
        "id": "re-a1-2-q3",
        "type": "multiple-choice",
        "prompt": "Daire ne zaman boş?",
        "options": [
          "1 Mart tan itibaren",
          "1 Mayıs tan itibaren",
          "Hemen",
          "1 Ocak tan itibaren"
        ],
        "answer": "1 Mart tan itibaren",
        "explanation": "\"Asunto on vapaa 1. maaliskuuta alkaen\" = 1 Mart tan itibaren boş."
      },
      {
        "id": "re-a1-2-q4",
        "type": "multiple-choice",
        "prompt": "Dairede ne yasak?",
        "options": [
          "Evcil hayvan ve sigara",
          "Sadece sigara",
          "Sadece evcil hayvan",
          "Müzik dinlemek"
        ],
        "answer": "Evcil hayvan ve sigara",
        "explanation": "\"Ei saa pitää lemmikkejä\" ve \"Tupakointi on kielletty\" = evcil hayvan ve sigara yasak."
      },
      {
        "id": "re-a1-2-q5",
        "type": "fill-blank",
        "prompt": "Kirayı döldür.",
        "finnish": "Vuokra on ___ euroa kuukaudessa.",
        "answer": "980",
        "explanation": "\"Vuokra on 980 euroa kuukaudessa.\""
      }
    ]
  },
  {
    "id": "re-a1-3",
    "level": "A1",
    "title": "Minun arkipäiväni — Benim günlük hayatım",
    "kind": "Kısa betimleme",
    "paragraphs": [
      {
        "fi": "Minä herään joka aamu kello puoli seitsemän. En heti nouse ylös, vaan luen uutiset puhelimesta. Sitten juon kahvia ja syön puuroa. Puuro on minulle tärkeä, koska se pitää nälän poissa pitkään.",
        "tr": "Her sabah altı buçukta uyanıyorum. Hemen kalkmıyorum, telefonumdan haberleri okuyorum. Sonra kahve içiyorum ve yulaf lapası yiyorum. Yulaf lapası benim için önemli çünkü açlığı uzun süre uzak tutuyor."
      },
      {
        "fi": "Kello kahdeksalta lähden töihin. Minä menen bussilla. Työmatka kestää noin kaksikymmentäviisi minuuttia. Työssä minä vastaan puhelimeen ja kirjoitan sähköposteja. Minulla on lounastauko kello yksitoista.",
        "tr": "Saat sekizde işe çıkıyorum. Otobüsle gidiyorum. İş yolu yaklaşık yirmi beş dakika sürüyor. İşte telefona bakıyorum ve e-posta yazıyorum. Saat on birde öğle yemeği molam var."
      },
      {
        "fi": "Illalla käyn usein salilla tai uimahallissa. Tiistaisin minulla on suomen kurssi. Kun tulen kotiin, teen ruokaa ja katson televisiosta suomalaisia uutisia. Yritän oppia uusia sanoja. Menen nukkumaan kello kymmenen tai yksitoista.",
        "tr": "Akşamları sık sık spor salonuna veya yüzme havuzuna gidiyorum. Salı günleri Fince kursum var. Eve geldiğimde yemek yapıyorum ve televizyonda Fin haberlerini izliyorum. Yeni kelimeler öğrenmeye çalışıyorum. Saat on veya on birde uyumaya gidiyorum."
      },
      {
        "fi": "Viikonloppuisin minulla on enemmän aikaa. Käyn kaupassa, siivoan asunnon ja tapaan ystäviä. Lauantaina käymme saunassa ja uimme järvessä, myös talvella!",
        "tr": "Hafta sonları daha çok zamanım oluyor. Markete gidiyorum, evi temizliyorum ve arkadaşlarla buluşuyorum. Cumartesi saunaya gidiyoruz ve gölde yüzüyoruz, kışın da!"
      }
    ],
    "glossary": [
      {
        "fi": "herätä",
        "tr": "uyanmak",
        "note": "minä herään = ben uyanıyorum."
      },
      {
        "fi": "nousta ylös",
        "tr": "kalkmak (yataktan)"
      },
      {
        "fi": "puuro",
        "tr": "yulaf lapası"
      },
      {
        "fi": "pitää poissa",
        "tr": "uzak tutmak"
      },
      {
        "fi": "lounastauko",
        "tr": "öğle molası"
      },
      {
        "fi": "uimahalli",
        "tr": "yüzme havuzu (kapalı)"
      },
      {
        "fi": "siivota",
        "tr": "temizlemek"
      },
      {
        "fi": "järvi",
        "tr": "göl"
      },
      {
        "fi": "myös",
        "tr": "ayrıca, da/de"
      }
    ],
    "questions": [
      {
        "id": "re-a1-3-q1",
        "type": "multiple-choice",
        "prompt": "Kişi kaçta uyanıyor?",
        "options": [
          "6.30",
          "7.30",
          "8.00",
          "5.30"
        ],
        "answer": "6.30",
        "explanation": "\"Puoli seitsemän\" = yedi buçuk = 6.30. Fince yarım saat önceki saati söyler."
      },
      {
        "id": "re-a1-3-q2",
        "type": "true-false",
        "prompt": "İşe otobüsle gidiyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "\"Minä menen bussilla\" = otobüsle gidiyorum. -lla eki araç bildirir."
      },
      {
        "id": "re-a1-3-q3",
        "type": "multiple-choice",
        "prompt": "Salı günleri ne var?",
        "options": [
          "Fince kursu",
          "Yüzme",
          "Sauna",
          "Spor salonu"
        ],
        "answer": "Fince kursu",
        "explanation": "\"Tiistaisin minulla on suomen kurssi\" = salı günleri Fince kursum var."
      },
      {
        "id": "re-a1-3-q4",
        "type": "multiple-choice",
        "prompt": "Hafta sonu ne yapıyorlar?",
        "options": [
          "Saunaya gidip gölde yüzüyorlar",
          "İşe gidiyorlar",
          "Sadece uyuyorlar",
          "Kursa gidiyorlar"
        ],
        "answer": "Saunaya gidip gölde yüzüyorlar",
        "explanation": "\"Lauantaina käymme saunassa ja uimme järvessä\" = cumartesi saunaya gidiyoruz ve gölde yüzüyoruz."
      },
      {
        "id": "re-a1-3-q5",
        "type": "fill-blank",
        "prompt": "Boşluğu döldür.",
        "finnish": "Työmatka kestää noin ___ minuuttia.",
        "answer": "kaksikymmentäviisi",
        "explanation": "\"Noin kaksikymmentäviisi minuuttia\" = yaklaşık yirmi beş dakika."
      }
    ]
  },
  {
    "id": "re-a1-4",
    "level": "A1",
    "title": "Kortti mummulta — Büyükanneden kart",
    "kind": "Tebrik kartı",
    "paragraphs": [
      {
        "fi": "Rakas Ayşe, kiitos kirjeestäsi! Minun on ikävä sinua. Täällä Kuopiossa on nyt kaunista. Järvi on vielä lämmin, ja metsässä on paljon mustikoita.",
        "tr": "Sevgili Ayşe, mektubun için teşekkürler! Seni özlüyorum. Burada Kuopio'da şimdi güzel. Göl hâlâ ılık ve ormanda çok yaban mersini var."
      },
      {
        "fi": "Eilen minä kävin mökillä veljesi kanssa. Me uitimme, joimme kahvia ja söimme mustikkapiirakkaa. Illalla menimme saunaan. Se oli ihana päivä.",
        "tr": "Dün kardeşinle yazlık evdeydim. Yüzdük, kahve içtik ve yaban mersinli turta yedik. Akşam saunaya gittik. Harika bir gündü."
      },
      {
        "fi": "Mitä sinulle kuuluu? Onko sinulla paljon töitä? Muista levätä ja syödä hyvin. Tule käymään ensi kesänä. Minä teen sinulle lempiruokaasi: lohikeittoa.",
        "tr": "Sen nasılsın? Çok işin var mı? Dinlenmeyi ve iyi yemeyi unutma. Gelecek yaz ziyarete gel. Sana en sevdiğin yemeği yapacağım: somon çorbası."
      },
      {
        "fi": "Paljon terveisiä myös Emrelle ja lapsille. Halauksia, Mummo Leena",
        "tr": "Emre ye ve çocuklara da çok selam. Kucak doluşu sevgiler, Büyükanne Leena"
      }
    ],
    "glossary": [
      {
        "fi": "ikävä",
        "tr": "özlem",
        "note": "Minun on ikävä sinua = seni özlüyorum."
      },
      {
        "fi": "metsä",
        "tr": "orman"
      },
      {
        "fi": "mustikka",
        "tr": "yaban mersini"
      },
      {
        "fi": "mökki",
        "tr": "yazlık ev, kulübe"
      },
      {
        "fi": "uida",
        "tr": "yüzmek",
        "note": "me uitimme = yüzdük (imperfekti)."
      },
      {
        "fi": "mustikkapiirakka",
        "tr": "yaban mersinli turta"
      },
      {
        "fi": "levätä",
        "tr": "dinlenmek"
      },
      {
        "fi": "lohikeitto",
        "tr": "somon çorbası"
      },
      {
        "fi": "halaus",
        "tr": "sarılma, kucaklama"
      }
    ],
    "questions": [
      {
        "id": "re-a1-4-q1",
        "type": "multiple-choice",
        "prompt": "Kart nereden geliyor?",
        "options": [
          "Kuopio",
          "Helsinki",
          "Tampere",
          "Turku"
        ],
        "answer": "Kuopio",
        "explanation": "\"Täällä Kuopiossa on nyt kaunista\" = burada Kuopio'da şimdi güzel."
      },
      {
        "id": "re-a1-4-q2",
        "type": "true-false",
        "prompt": "Dün yazlık evde yüzdüler ve saunaya gittiler.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "Metin yüzdüklerini, kahve içtiklerini ve akşam saunaya gittiklerini söyler."
      },
      {
        "id": "re-a1-4-q3",
        "type": "multiple-choice",
        "prompt": "Büyükanne hangi yemeği yapacak?",
        "options": [
          "Somon çorbası",
          "Yaban mersinli turta",
          "Yulaf lapası",
          "Etli güveç"
        ],
        "answer": "Somon çorbası",
        "explanation": "\"Minä teen sinulle lempiruokaasi: lohikeittoa\" = sana en sevdiğin yemeği yapacağım: somon çorbası."
      },
      {
        "id": "re-a1-4-q4",
        "type": "fill-blank",
        "prompt": "Boşluğu döldür.",
        "finnish": "Tule käymään ensi ___.",
        "answer": "kesänä",
        "explanation": "\"Ensi kesänä\" = gelecek yaz. kesä → kesänä (essive)."
      },
      {
        "id": "re-a1-4-q5",
        "type": "multiple-choice",
        "prompt": "Ayşe ye ne tavsiye ediyor?",
        "options": [
          "Dinlenmesini ve iyi yemesini",
          "Daha çok çalışmasını",
          "Taşınmasını",
          "Fince öğrenmemesini"
        ],
        "answer": "Dinlenmesini ve iyi yemesini",
        "explanation": "\"Muista levätä ja syödä hyvin\" = dinlenmeyi ve iyi yemeyi unutma."
      }
    ]
  },
  {
    "id": "re-a1-5",
    "level": "A1",
    "title": "Kauppalappu ja lohikeitto — Alışveriş listesi ve tarif",
    "kind": "Liste ve basit tarif",
    "paragraphs": [
      {
        "fi": "Kauppalappu: maito, leipä, voi, juusto, kaksi sipulia, kolme perunaa, yksi porkkana, tilliä, lohi (500 g), suola ja pippuri. Muista ostaa myös kahvia!",
        "tr": "Alışveriş listesi: süt, ekmek, tereyağı, peynir, iki soğan, üç patateş, bir havuç, dereotu, somon (500 g), tuz ve karabiber. Kahve almayı da unutma!"
      },
      {
        "fi": "Lohikeitto on helppo ruoka. Ensimmäinen vaihe: kuori ja pilko perunat, sipulit ja porkkana. Toinen vaihe: laita vesi kattilaan ja keitä kasvikset noin kymmenen minuuttia.",
        "tr": "Somon çorbası kolay bir yemektir. Birinci adım: patateşleri, soğanları ve havucu soy ve doğra. İkinci adım: tencereye şu koy ve sebzeleri yaklaşık on dakika kaynat."
      },
      {
        "fi": "Kolmas vaihe: lisää lohi ja keitä viisi minuuttia. Neljäs vaihe: lisää kerma, suola, pippuri ja tilli. Älä keitä enää! Tarjoile leivän kanssa.",
        "tr": "Üçüncü adım: somonu ekle ve beş dakika kaynat. Dördüncü adım: krema, tuz, karabiber ve dereotu ekle. Artık kaynatma! Ekmekle servis yap."
      },
      {
        "fi": "Ruoka on valmis noin kahdessakymmenessä minuutissa. Hyvää ruokahalua!",
        "tr": "Yemek yaklaşık yirmi dakikada hazır. Afiyet olsun!"
      }
    ],
    "glossary": [
      {
        "fi": "kauppalappu",
        "tr": "alışveriş listesi"
      },
      {
        "fi": "sipuli",
        "tr": "soğan"
      },
      {
        "fi": "porkkana",
        "tr": "havuç"
      },
      {
        "fi": "tilli",
        "tr": "dereotu",
        "note": "tilliä = biraz dereotu (partitiivi)."
      },
      {
        "fi": "kuoria",
        "tr": "soymak"
      },
      {
        "fi": "pilkoa",
        "tr": "doğramak"
      },
      {
        "fi": "kattila",
        "tr": "tencere"
      },
      {
        "fi": "keittää",
        "tr": "kaynatmak, pişirmek"
      },
      {
        "fi": "kerma",
        "tr": "krema"
      },
      {
        "fi": "tarjoilla",
        "tr": "servis yapmak"
      }
    ],
    "questions": [
      {
        "id": "re-a1-5-q1",
        "type": "multiple-choice",
        "prompt": "Listede kaç soğan var?",
        "options": [
          "2",
          "3",
          "1",
          "5"
        ],
        "answer": "2",
        "explanation": "\"Kaksi sipulia\" = iki soğan."
      },
      {
        "id": "re-a1-5-q2",
        "type": "true-false",
        "prompt": "Sebzeler önce kaynatılır, sonra soyulur.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "Birinci adım soymak ve doğramak, ikinci adım kaynatmaktır."
      },
      {
        "id": "re-a1-5-q3",
        "type": "multiple-choice",
        "prompt": "Somon kaç dakika kaynatılır?",
        "options": [
          "5 dakika",
          "10 dakika",
          "20 dakika",
          "1 dakika"
        ],
        "answer": "5 dakika",
        "explanation": "\"Lisää lohi ja keitä viisi minuuttia\" = somonu ekle ve beş dakika kaynat."
      },
      {
        "id": "re-a1-5-q4",
        "type": "fill-blank",
        "prompt": "Boşluğu döldür.",
        "finnish": "Lisää kerma, suola, pippuri ja ___.",
        "answer": "tilli",
        "explanation": "Dördüncü adımda tilli (dereotu) eklenir."
      },
      {
        "id": "re-a1-5-q5",
        "type": "multiple-choice",
        "prompt": "Yemek ne kadar sürede hazır olur?",
        "options": [
          "Yaklaşık 20 dakika",
          "Yaklaşık 5 dakika",
          "Yaklaşık 1 saat",
          "Yaklaşık 40 dakika"
        ],
        "answer": "Yaklaşık 20 dakika",
        "explanation": "\"Ruoka on valmis noin kahdessakymmenessä minuutissa\" = yaklaşık yirmi dakikada hazır."
      }
    ]
  },
  {
    "id": "re-a2-1",
    "level": "A2",
    "title": "Kirje Kelasta — Kela kararı",
    "kind": "Resmî mektup",
    "paragraphs": [
      {
        "fi": "Hyvä hakija, olemme käsitelleet hakemuksesi yleisestä asumistuesta. Päätöksen mukaan sinulla on oikeus asumistukeen 1.2.2026 alkaen. Tuki maksetaan kuukauden ensimmäisenä pankkipäivänä tilillesi.",
        "tr": "Sayın başvurucu, genel konut yardımı başvurunuzu işleme aldık. Karara göre 1.2.2026 tarihinden itibaren konut yardımı alma hakkınız var. Yardım, her ayın ilk banka gününde hesabınıza ödenir."
      },
      {
        "fi": "Tuen määrä riippuu asunnon vuokrasta, tuloistasi ja perheesi koosta. Tässä päätöksessä tuki on 410 euroa kuukaudessa. Jos tulosi muuttuvat, sinun täytyy ilmoittaa siitä Kelaan kahden viikon kuluessa.",
        "tr": "Yardımın miktarı konut kirasına, gelirinize ve ailenizin büyüklüğüne bağlıdır. Bu kararda yardım ayda 410 eurodur. Geliriniz değişirse iki hafta içinde Kela'ya bildirmeniz gerekir."
      },
      {
        "fi": "Jos olet eri mieltä päätöksestä, voit tehdä oikaisuvaatimuksen. Vaatimus täytyy lähettää 30 päivän kuluessa päätöksen päivämäärästä. Lomake löytyy Kela.fi-sivustolta. Voit myös soittaa asiakaspalveluun ja kysyä lisätietoja.",
        "tr": "Karara katılmıyorsanız itiraz başvurusu yapabilirsiniz. Başvuru, karar tarihinden itibaren 30 gün içinde gönderilmelidir. Form Kela.fi sitesinde bulunur. Ayrıca müşteri hizmetlerini arayıp ek bilgi isteyebilirsiniz."
      },
      {
        "fi": "Muista, että tämä kirje on esimerkki päätöksestä. Todellinen päätös sisältää aina henkilökohtaiset tietosi ja tarkan laskelman. Säilytä päätös vähintään vuoden ajan.",
        "tr": "Unutmayın, bu mektup örnek bir karardır. Gerçek karar her zaman kişisel bilgilerinizi ve kesin hesaplamayı içerir. Kararı en az bir yıl saklayın."
      }
    ],
    "glossary": [
      {
        "fi": "hakija",
        "tr": "başvurucu"
      },
      {
        "fi": "käsitellä",
        "tr": "işleme almak, ele almak",
        "note": "olemme käsitelleet = işleme aldık (perfect)."
      },
      {
        "fi": "asumistuki",
        "tr": "konut yardımı"
      },
      {
        "fi": "päätös",
        "tr": "karar"
      },
      {
        "fi": "oikeus",
        "tr": "hak"
      },
      {
        "fi": "määrä",
        "tr": "miktar"
      },
      {
        "fi": "tulo",
        "tr": "gelir"
      },
      {
        "fi": "ilmoittaa",
        "tr": "bildirmek"
      },
      {
        "fi": "oikaisuvaatimus",
        "tr": "itiraz başvurusu"
      },
      {
        "fi": "kuluessa",
        "tr": "içinde (süre)"
      }
    ],
    "questions": [
      {
        "id": "re-a2-1-q1",
        "type": "multiple-choice",
        "prompt": "Yardım ne zamandan itibaren ödeniyor?",
        "options": [
          "1.2.2026",
          "1.1.2026",
          "1.3.2026",
          "Başvuru gününden"
        ],
        "answer": "1.2.2026",
        "explanation": "\"1.2.2026 alkaen\" = 1 Şubat 2026 dan itibaren. alkaen = itibaren."
      },
      {
        "id": "re-a2-1-q2",
        "type": "true-false",
        "prompt": "Gelir değişirse iki hafta içinde bildirilmelidir.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "\"Sinun täytyy ilmoittaa siitä Kelaan kahden viikon kuluessa\" = iki hafta içinde Kela'ya bildirmelisin."
      },
      {
        "id": "re-a2-1-q3",
        "type": "multiple-choice",
        "prompt": "İtiraz süresi ne kadar?",
        "options": [
          "30 gün",
          "14 gün",
          "60 gün",
          "3 ay"
        ],
        "answer": "30 gün",
        "explanation": "\"Vaatimus täytyy lähettää 30 päivän kuluessa\" = başvuru 30 gün içinde gönderilmelidir."
      },
      {
        "id": "re-a2-1-q4",
        "type": "fill-blank",
        "prompt": "Boşluğu döldür.",
        "finnish": "Tuki maksetaan kuukauden ensimmäisenä ___.",
        "answer": "pankkipäivänä",
        "explanation": "\"Ensimmäisenä pankkipäivänä\" = ilk banka gününde. essive -nä."
      },
      {
        "id": "re-a2-1-q5",
        "type": "multiple-choice",
        "prompt": "Yardım miktarı neye bağlı değildir?",
        "options": [
          "Komşuların sayısına",
          "Kira miktarına",
          "Gelire",
          "Ailenin büyüklüğüne"
        ],
        "answer": "Komşuların sayısına",
        "explanation": "Metin kira, gelir ve aile büyüklüğünü sayar; komşu sayısı geçmez."
      }
    ]
  },
  {
    "id": "re-a2-2",
    "level": "A2",
    "title": "Kirjaston ilmoitus — Kütüphane duyurusu",
    "kind": "Duyuru",
    "paragraphs": [
      {
        "fi": "Hyvät asiakkaat! Kirjasto on remontin vuoksi suljettu 12.–20. tammikuuta. Remontin aikana kirjoja voi palauttaa ulkoilmaan sijoitettuun palautusluukkuun. Myöhästymismaksuja ei peritä sulkemisen ajalta.",
        "tr": "Sayın müşteriler! Kütüphane tadilat nedeniyle 12–20 Ocak tarihleri arasında kapalıdır. Tadilat sırasında kitaplar dışarıya yerleştirilmiş iade kutusuna bırakılabilir. Kapalı olduğu süre için gecikme ücreti alınmaz."
      },
      {
        "fi": "Kirjasto avataan uudelleen 21. tammikuuta kello 10. Uusi toinen kerros on tarkoitettu opiskelulle: siellä on hiljainen lukusali, ryhmätyöhuoneita ja kymmenen tietokonetta. Lisäksi lapsille on uusi satuhuone.",
        "tr": "Kütüphane 21 Ocak ta saat 10 da yeniden açılacak. Yeni ikinci kat çalışmaya ayrıldı: orada sessiz okuma salonu, grup çalışma odaları ve on bilgisayar var. Ayrıca çocuklar için yeni bir masal odası var."
      },
      {
        "fi": "Lainausaika on edelleen neljä viikkoa. Kirjan voi uusia kolme kertaa verkkopalvelussa. Jos kirja on varattu, uusiminen ei ole mahdollista. Uusi verkkosivu avataan samana päivänä.",
        "tr": "Ödünç süresi hâlâ dört hafta. Kitap çevrimiçi hizmette üç kez yenilenebilir. Kitap rezerve edilmişse yenileme mümkün değildir. Yeni web sitesi aynı gün açılacak."
      },
      {
        "fi": "Tervetuloa tutustumaan uuteen kirjastoon! Henkilökunta auttaa sinua mielellään.",
        "tr": "Yeni kütüphaneyi görmeye hoş geldiniz! Personel size memnuniyetle yardım eder."
      }
    ],
    "glossary": [
      {
        "fi": "remontti",
        "tr": "tadilat, onarım"
      },
      {
        "fi": "suljettu",
        "tr": "kapalı"
      },
      {
        "fi": "palauttaa",
        "tr": "iade etmek"
      },
      {
        "fi": "palautusluukku",
        "tr": "iade kutusu"
      },
      {
        "fi": "myöhästymismaksu",
        "tr": "gecikme ücreti"
      },
      {
        "fi": "periä",
        "tr": "tahsil etmek, almak",
        "note": "ei peritä = alınmaz (pasif)."
      },
      {
        "fi": "lukusali",
        "tr": "okuma salonu"
      },
      {
        "fi": "lainausaika",
        "tr": "ödünç süresi"
      },
      {
        "fi": "uusia",
        "tr": "yenilemek"
      },
      {
        "fi": "varata",
        "tr": "rezerve etmek"
      }
    ],
    "questions": [
      {
        "id": "re-a2-2-q1",
        "type": "multiple-choice",
        "prompt": "Kütüphane neden kapalı?",
        "options": [
          "Tadilat nedeniyle",
          "Tatil nedeniyle",
          "Personel eksikliği nedeniyle",
          "Taşınma nedeniyle"
        ],
        "answer": "Tadilat nedeniyle",
        "explanation": "\"Remontin vuoksi suljettu\" = tadilat nedeniyle kapalı. vuoksi = nedeniyle."
      },
      {
        "id": "re-a2-2-q2",
        "type": "true-false",
        "prompt": "Kapalı günler için gecikme ücreti alınır.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Myöhästymismaksuja ei peritä sülkemisen ajalta\" = kapalı süre için gecikme ücreti alınmaz."
      },
      {
        "id": "re-a2-2-q3",
        "type": "multiple-choice",
        "prompt": "Yeni ikinci katta ne yok?",
        "options": [
          "Kafe",
          "Sessiz okuma salonu",
          "Grup çalışma odaları",
          "Bilgisayarlar"
        ],
        "answer": "Kafe",
        "explanation": "Metin okuma salonu, grup odaları ve bilgisayarları sayar; kafe geçmez."
      },
      {
        "id": "re-a2-2-q4",
        "type": "fill-blank",
        "prompt": "Ödünç süresi ne kadar?",
        "finnish": "Lainausaika on ___ viikkoa.",
        "answer": "neljä",
        "explanation": "\"Lainausaika on neljä viikkoa\" = dört hafta."
      },
      {
        "id": "re-a2-2-q5",
        "type": "multiple-choice",
        "prompt": "Yenileme ne zaman mümkün değil?",
        "options": [
          "Kitap rezerve edilmişse",
          "Kitap yeni değilse",
          "Süre bitmemişse",
          "Kütüphane kapalıysa"
        ],
        "answer": "Kitap rezerve edilmişse",
        "explanation": "\"Jos kirja on varattu, uusiminen ei ole mahdollista\" = kitap rezerve edilmişse yenileme mümkün değil."
      }
    ]
  },
  {
    "id": "re-a2-3",
    "level": "A2",
    "title": "Ensimmäinen talvi — İlk kış",
    "kind": "Kısa hikâye",
    "paragraphs": [
      {
        "fi": "Kun Mateo muutti Suomeen, hän oli iloinen mutta myös väsynyt. Hän tuli Espanjasta ja hänen ensimmäinen työpaikkansa oli siivousyrityksessä. Hän oppi nopeasti, miten bussiin noustaan ja miten ruokakaupassa maksetaan.",
        "tr": "Mateo Finlandiya'ya taşındığında mutluydu ama aynı zamanda yorgundu. İspanya'dan gelmişti ve ilk işi bir temizlik şirketindeydi. Otobüse nasıl binildiğini ve markette nasıl ödeme yapıldığını hızlı öğrendi."
      },
      {
        "fi": "Marraskuussa alkoi pimeä aika. Aurinko laski jo kolmelta. Mateo tunsi itsensä yksinäiseksi, koska hän ei ymmärtänyt työkavereiden puhetta kahvihuoneessa. He puhuivat nopeasti ja käyttivät sanoja, joita hän ei tuntenut.",
        "tr": "Kasımda karanlık dönem başladı. Güneş artık üçte batıyordu. Mateo kendini yalnız hissetti çünkü kahve odasında iş arkadaşlarının konuşmasını anlamıyordu. Hızlı konuşuyorlar ve bilmediği kelimeler kullanıyorlardı."
      },
      {
        "fi": "Eräänä päivänä työkaveri Päivi pyysi hänet lounaalle. Hän puhui hitaasti ja selitti vaikeat sanat. Mateo rohkaistui. Hän sanoi: Minä haluan oppia, mutta minua hävettää puhua. Päivi vastasi: Se ei haittaa. Tärkeintä on yrittää.",
        "tr": "Bir gün iş arkadaşı Päivi onu öğle yemeğine çağırdı. Yavaş konuştu ve zor kelimeleri açıkladı. Mateo cesaretlendi. Şöyle dedi: Öğrenmek istiyorum ama konuşurken utanıyorum. Päivi şöyle yanıtladı: Sorun değil. En önemlisi denemek."
      },
      {
        "fi": "Talvi oli pitkä, mutta keväällä Mateo huomasi muutoksen. Hän ymmärsi kokouksissa melkein kaiken. Hän ei pelännyt enää puhelinta. Hän jopa auttoi uutta työntekijää, joka tuli Puolasta ja oli yhtä väsynyt kuin hän oli ollut.",
        "tr": "Kış uzundu ama ilkbaharda Mateo değişikliği fark etti. Toplantılarda neredeyse her şeyi anlıyordu. Artık telefondan korkmuyordu. Hatta Polonya'dan gelen ve bir zamanlar kendisi kadar yorgun olan yeni bir çalışana yardım etti."
      }
    ],
    "glossary": [
      {
        "fi": "siivousyritys",
        "tr": "temizlik şirketi"
      },
      {
        "fi": "pimeä",
        "tr": "karanlık"
      },
      {
        "fi": "laskea",
        "tr": "batmak (güneş)"
      },
      {
        "fi": "tuntea itsensä",
        "tr": "kendini hissetmek",
        "note": "tunsi itsensä yksinäiseksi = kendini yalnız hissetti."
      },
      {
        "fi": "yksinäinen",
        "tr": "yalnız"
      },
      {
        "fi": "rohkaistua",
        "tr": "cesaretlenmek"
      },
      {
        "fi": "hävetä",
        "tr": "utanmak"
      },
      {
        "fi": "haittaa",
        "tr": "sorun, zarar",
        "note": "Se ei haittaa = sorun değil."
      },
      {
        "fi": "huomata",
        "tr": "fark etmek"
      },
      {
        "fi": "pelätä",
        "tr": "korkmak"
      }
    ],
    "questions": [
      {
        "id": "re-a2-3-q1",
        "type": "multiple-choice",
        "prompt": "Mateo nereden geldi?",
        "options": [
          "İspanya",
          "Polonya",
          "İtalya",
          "Portekiz"
        ],
        "answer": "İspanya",
        "explanation": "\"Hän tuli Espanjasta\" = İspanya'dan geldi."
      },
      {
        "id": "re-a2-3-q2",
        "type": "true-false",
        "prompt": "Mateo ilk başta iş arkadaşlarını anlamakta zorlandı.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "Metin, kahve odasında konuşulanları anlamadığını söyler."
      },
      {
        "id": "re-a2-3-q3",
        "type": "multiple-choice",
        "prompt": "Päivi ne yaptı?",
        "options": [
          "Yavaş konuştu ve zor kelimeleri açıkladı",
          "Onunla İspanyolca konuştu",
          "Onu işten çıkardı",
          "Ona kitap verdi"
        ],
        "answer": "Yavaş konuştu ve zor kelimeleri açıkladı",
        "explanation": "\"Hän puhui hitaasti ja selitti vaikeat sanat\" = yavaş konuştu ve zor kelimeleri açıkladı."
      },
      {
        "id": "re-a2-3-q4",
        "type": "fill-blank",
        "prompt": "Päivi nin cevabını tamamla.",
        "finnish": "Se ei ___. Tärkeintä on yrittää.",
        "answer": "haittaa",
        "explanation": "\"Se ei haittaa\" = sorun değil. Bu ifade cesaret vermek için kullanılır."
      },
      {
        "id": "re-a2-3-q5",
        "type": "multiple-choice",
        "prompt": "İlkbaharda ne değişti?",
        "options": [
          "Toplantıları neredeyse tam anlıyordu",
          "İşini bıraktı",
          "Finlandiya'dan ayrıldı",
          "Yeni bir eve taşındı"
        ],
        "answer": "Toplantıları neredeyse tam anlıyordu",
        "explanation": "\"Hän ymmärsi kokouksissa melkein kaiken\" = toplantılarda neredeyse her şeyi anlıyordu."
      }
    ]
  },
  {
    "id": "re-a2-4",
    "level": "A2",
    "title": "Sähköposti opettajalle — Öğretmene e-posta",
    "kind": "E-posta",
    "paragraphs": [
      {
        "fi": "Hei Anna-opettaja, minä olen Fatima, teidän A2-kurssin opiskelija. Minä en päässyt kurssille viime torstaina, koska minun lapseni oli sairas. Minä olin hänen kanssaan terveyskeskuksessa koko päivän.",
        "tr": "Merhaba Anna öğretmen, ben Fatima, sizin A2 kursunuzun öğrencisi. Geçen perşembe kursa gelemedim çünkü çocuğum hastaydı. Bütün gün onunla sağlık merkezindeydim."
      },
      {
        "fi": "Voitteko lähettää minulle kotitehtävät? Haluaisin tehdä ne ennen seuraavaa tuntia. Minulla on myös yksi kysymys: miten partitiivi käytetään sanan paljon kanssa? Kirjassa on kaksi esimerkkiä, mutta minä en ymmärrä eroa.",
        "tr": "Bana ödevi gönderebilir misiniz? Onları bir sonraki dersten önce yapmak isterim. Bir sorum da var: partitiivi, paljon kelimesiyle nasıl kullanılır? Kitapta iki örnek var ama farkı anlamıyorum."
      },
      {
        "fi": "Jos teillä on aikaa, voitteko selittää sen tunnilla? Minä voin myös tulla vastaanottoonne maanantaina kello 14 jälkeen. Kiitos paljon avustanne. Ystävällisin terveisin, Fatima Demir",
        "tr": "Vaktiniz varsa bunu derste açıklayabilir misiniz? Pazartesi saat 14 ten sonra ofisinize de gelebilirim. Yardımınız için çok teşekkürler. Saygılarımla, Fatima Demir"
      }
    ],
    "glossary": [
      {
        "fi": "päästä",
        "tr": "gidebilmek, yetişebilmek",
        "note": "en päässyt = gidemedim."
      },
      {
        "fi": "sairas",
        "tr": "hasta"
      },
      {
        "fi": "terveyskeskus",
        "tr": "sağlık merkezi"
      },
      {
        "fi": "kotitehtävä",
        "tr": "ev ödevi"
      },
      {
        "fi": "ero",
        "tr": "fark"
      },
      {
        "fi": "selittää",
        "tr": "açıklamak"
      },
      {
        "fi": "tunti",
        "tr": "ders (saat)"
      },
      {
        "fi": "vastaanotto",
        "tr": "kabul, ofis (görüşme)"
      },
      {
        "fi": "ystävällisin terveisin",
        "tr": "saygılarımla (resmî kapanış)"
      }
    ],
    "questions": [
      {
        "id": "re-a2-4-q1",
        "type": "multiple-choice",
        "prompt": "Fatima neden kursa gelemedi?",
        "options": [
          "Çocuğu hastaydı",
          "Kendisi hastaydı",
          "İşi vardı",
          "Tatildeydi"
        ],
        "answer": "Çocuğu hastaydı",
        "explanation": "\"Minun lapseni oli sairas\" = çocuğum hastaydı."
      },
      {
        "id": "re-a2-4-q2",
        "type": "true-false",
        "prompt": "Fatima ödevleri bir sonraki dersten önce yapmak istiyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "\"Haluaisin tehdä ne ennen seuraavaa tuntia\" = onları bir sonraki dersten önce yapmak isterim."
      },
      {
        "id": "re-a2-4-q3",
        "type": "multiple-choice",
        "prompt": "Fatima nerede zorlanıyor?",
        "options": [
          "paljon ile partitiivi kullanımı",
          "Fiil çekimleri",
          "Sayılar",
          "Telaffuz"
        ],
        "answer": "paljon ile partitiivi kullanımı",
        "explanation": "\"Miten partitiivi käytetään sanan paljon kanssa?\" = paljon kelimesiyle partitiivi nasıl kullanılır?"
      },
      {
        "id": "re-a2-4-q4",
        "type": "fill-blank",
        "prompt": "E-postayı uygun şekilde kapat.",
        "finnish": "Ystävällisin ___, Fatima Demir",
        "answer": "terveisin",
        "explanation": "Resmî e-postalarda \"Ystävällisin terveisin\" (saygılarımla) kullanılır."
      },
      {
        "id": "re-a2-4-q5",
        "type": "multiple-choice",
        "prompt": "Fatima ne zaman ofise gelebilir?",
        "options": [
          "Pazartesi saat 14 ten sonra",
          "Perşembe sabah",
          "Cuma öğlen",
          "Her gün saat 9"
        ],
        "answer": "Pazartesi saat 14 ten sonra",
        "explanation": "\"Maanantaina kello 14 jälkeen\" = pazartesi saat 14 ten sonra."
      }
    ]
  },
  {
    "id": "re-a2-5",
    "level": "A2",
    "title": "Uusi uimahalli avataan — Yeni yüzme salonu açılıyor",
    "kind": "Yerel haber",
    "paragraphs": [
      {
        "fi": "Kaupungin uusi uimahalli avataan ensi lauantaina kello 9. Rakennus on ollut rakenteilla kaksi vuotta. Uimahallissa on iso allas, lasten allas ja kaksi saunaa. Lisäksi siellä on kahvila, josta voi ostaa syötävää.",
        "tr": "Şehrin yeni yüzme salonu gelecek cumartesi saat 9 da açılıyor. Bina iki yıldır inşa halindeydi. Yüzme salonunda büyük bir havuz, çocuk havuzu ve iki sauna var. Ayrıca yiyecek alınabilecek bir kafe var."
      },
      {
        "fi": "Avajaisviikolla liput ovat tavallista halvempia. Aikuisen lippu maksaa viisi euroa ja lapsen lippu kaksi euroa. Koululaiset pääsevät ilmaiseksi, kun he näyttävät koulukortin. Perjantaisin halli on auki kello 22 asti.",
        "tr": "Açılış haftasında biletler normalden ucuz. Yetişkin bileti beş euro, çocuk bileti iki euro. Okul çocukları okul kartını gösterdiklerinde ücretsiz girebilir. Cuma günleri salon saat 22 ye kadar açık."
      },
      {
        "fi": "Kaupungin liikuntapäällikkö sanoo: Halusimme paikan, jossa perheet voivat viettää aikaa yhdessä. Uimahalli on tärkeä myös siksi, että kaikki lapset oppivat uimaan. Uimataito on Suomessa tärkeä taito.",
        "tr": "Şehrin spor müdürü şöyle diyor: Ailelerin birlikte vakit geçirebileceği bir yer istedik. Yüzme salonu aynı zamanda bütün çocukların yüzmeyi öğrenmesi için önemli. Yüzme becerisi Finlandiya'da önemli bir beceridir."
      },
      {
        "fi": "Uimahalli sijaitsee rautatieaseman lähellä, joten sinne on helppo tulla bussilla tai pyörällä. Halli on avoinna maanantaista sunnuntaihin. Tarkat aukioloajat löytyvät kaupungin verkkosivuilta.",
        "tr": "Yüzme salonu tren istasyonunun yakınında, bu yüzden otobüsle veya bisikletle gelmek kolay. Salon pazartesiden pazara açık. Kesin açılış saatleri şehrin web sitesinde bulunur."
      }
    ],
    "glossary": [
      {
        "fi": "uimahalli",
        "tr": "kapalı yüzme havuzu"
      },
      {
        "fi": "allas",
        "tr": "havuz"
      },
      {
        "fi": "rakenteilla",
        "tr": "inşaat halinde"
      },
      {
        "fi": "avajaisviikko",
        "tr": "açılış haftası"
      },
      {
        "fi": "tavallista halvempi",
        "tr": "normalden ucuz"
      },
      {
        "fi": "ilmaiseksi",
        "tr": "ücretsiz olarak"
      },
      {
        "fi": "liikuntapäällikkö",
        "tr": "spor müdürü"
      },
      {
        "fi": "viettää aikaa",
        "tr": "vakit geçirmek"
      },
      {
        "fi": "uimataito",
        "tr": "yüzme becerisi"
      },
      {
        "fi": "aukioloaika",
        "tr": "açılış saati"
      }
    ],
    "questions": [
      {
        "id": "re-a2-5-q1",
        "type": "multiple-choice",
        "prompt": "Yüzme salonu ne zaman açılıyor?",
        "options": [
          "Cumartesi saat 9",
          "Pazar saat 10",
          "Cuma saat 22",
          "Pazartesi saat 9"
        ],
        "answer": "Cumartesi saat 9",
        "explanation": "\"Avataan ensi lauantaina kello 9\" = gelecek cumartesi saat 9 da açılıyor."
      },
      {
        "id": "re-a2-5-q2",
        "type": "true-false",
        "prompt": "Açılış haftasında biletler daha pahalı.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Liput ovat tavallista halvempia\" = biletler normalden ucuz."
      },
      {
        "id": "re-a2-5-q3",
        "type": "multiple-choice",
        "prompt": "Öğrenciler ne zaman ücretsiz girer?",
        "options": [
          "Okul kartını gösterince",
          "Her gün",
          "Sadece cumartesi",
          "Hiçbir zaman"
        ],
        "answer": "Okul kartını gösterince",
        "explanation": "\"Koululaiset pääsevät ilmaiseksi, kun he näyttävät koulukortin.\""
      },
      {
        "id": "re-a2-5-q4",
        "type": "fill-blank",
        "prompt": "Yetişkin bileti ne kadar?",
        "finnish": "Aikuisen lippu maksaa ___ euroa.",
        "answer": "viisi",
        "explanation": "\"Aikuisen lippu maksaa viisi euroa\" = yetişkin bileti beş euro."
      },
      {
        "id": "re-a2-5-q5",
        "type": "multiple-choice",
        "prompt": "Spor müdürü neden yüzme salonunu önemli buluyor?",
        "options": [
          "Çocuklar yüzmeyi öğrendiği için",
          "Biletler pahalı olduğu için",
          "Bina yeni olduğu için",
          "Kafe çok büyük olduğu için"
        ],
        "answer": "Çocuklar yüzmeyi öğrendiği için",
        "explanation": "\"Uimahalli on tärkeä myös siksi, että kaikki lapset oppivat uimaan.\""
      }
    ]
  },
  {
    "id": "re-b1-1",
    "level": "B1",
    "title": "Uusi terveysasema avattiin — Yeni sağlık merkezi açıldı",
    "kind": "Gazete haberi",
    "paragraphs": [
      {
        "fi": "Itä-Helsingin uusi terveysasema aloitti toimintansa maanantaina. Rakennus sijaitsee metroaseman vieressä, joten sinne on helppo tulla myös ilman autoa. Terveysasemalla työskentelee noin kuusikymmentä työntekijää, joista puolet on hoitajia.",
        "tr": "Doğu Helsinki'nin yeni sağlık merkezi pazartesi günü çalışmaya başladı. Bina metro istasyonunun yanında, bu yüzden arabasız da gelmek kolay. Sağlık merkezinde yaklaşık altmış çalışan var; bunların yarısı hemşire."
      },
      {
        "fi": "Uudistuksen tavoitteena on lyhentää jonotusaikoja. Aiemmin kiireettömään lääkäriaikaan saattoi joutua odottamaan yli kaksi viikkoa. Nyt tavoite on kolme arkipäivää. Lisäksi asemalla on uusi digitaalinen ajanvaraus, jossa potilas voi kuvata oireensa ja saada hoitajan arvion vuorokauden kuluessa.",
        "tr": "Reformun amacı bekleme sürelerini kısaltmak. Daha önce acil olmayan doktor randevusu için iki haftadan fazla beklemek gerekebiliyordu. Şimdi hedef üç iş günü. Ayrıca merkezde yeni bir dijital randevu sistemi var; hasta belirtilerini tanımlayıp bir gün içinde hemşire değerlendirmesi alabiliyor."
      },
      {
        "fi": "Kaupungin terveysjohtaja Sari Korhonen pitää muutosta tärkeänä: Meillä on ollut ongelmia erityisesti maahanmuuttajien palveluissa. Moni ei tiedä, miten ajan saa tai mistä apua haetaan. Siksi asemalla on nyt myös neuvontapiste, jossa voi asioida suomeksi, ruotsiksi ja englanniksi.",
        "tr": "Şehir sağlık müdürü Sari Korhonen değişikliği önemli buluyor: Özellikle göçmen hizmetlerinde sorunlar yaşadık. Çoğu kişi randevunun nasıl alınacağını veya yardımın nereden isteneceğini bilmiyor. Bu yüzden merkezde artık Fince, İsveççe ve İngilizce hizmet veren bir danışma noktası da var."
      },
      {
        "fi": "Potilasjärjestöt suhtautuvat uudistukseen pääosin myönteisesti, mutta muistuttavat, ettei digitaalinen palvelu sovi kaikille. Vanhukset ja henkilöt, joilla ei ole vahvaa kielitaitoa, tarvitsevat edelleen henkilökohtaista apua. Kaupungin mukaan puhelinpalvelu säilyy ennallaan.",
        "tr": "Hasta dernekleri reforma büyük ölçüde olumlu bakıyor ama dijital hizmetin herkese uygun olmadığını hatırlatıyor. Yaşlılar ve güçlü dil becerisi olmayan kişiler hâlâ kişisel yardıma ihtiyaç duyuyor. Şehre göre telefon hizmeti olduğu gibi kalacak."
      }
    ],
    "glossary": [
      {
        "fi": "terveysasema",
        "tr": "sağlık merkezi"
      },
      {
        "fi": "aloittaa toimintansa",
        "tr": "faaliyete geçmek"
      },
      {
        "fi": "sijaita",
        "tr": "bulunmak"
      },
      {
        "fi": "jonotusaika",
        "tr": "bekleme süresi"
      },
      {
        "fi": "kiireetön",
        "tr": "acil olmayan"
      },
      {
        "fi": "saattaa joutua",
        "tr": "zorunda kalabilmek",
        "note": "saattoi joutua odottamaan = beklemek zorunda kalabiliyordu."
      },
      {
        "fi": "ajanvaraus",
        "tr": "randevu (alma)"
      },
      {
        "fi": "oire",
        "tr": "belirti"
      },
      {
        "fi": "neuvontapiste",
        "tr": "danışma noktası"
      },
      {
        "fi": "suhtautua",
        "tr": "yaklaşmak, tavır almak"
      },
      {
        "fi": "säilyä ennallaan",
        "tr": "aynı kalmak"
      }
    ],
    "questions": [
      {
        "id": "re-b1-1-q1",
        "type": "multiple-choice",
        "prompt": "Yeni sağlık merkezinin temel amacı ne?",
        "options": [
          "Bekleme sürelerini kısaltmak",
          "Daha fazla doktor işe almak",
          "Binayı büyütmek",
          "Ücretleri düşürmek"
        ],
        "answer": "Bekleme sürelerini kısaltmak",
        "explanation": "\"Uudistuksen tavoitteena on lyhentää jonotusaikoja\" = reformun amacı bekleme sürelerini kısaltmak."
      },
      {
        "id": "re-b1-1-q2",
        "type": "multiple-choice",
        "prompt": "Acil olmayan randevu için yeni hedef ne kadar?",
        "options": [
          "Üç iş günü",
          "İki hafta",
          "Bir gün",
          "Bir ay"
        ],
        "answer": "Üç iş günü",
        "explanation": "\"Nyt tavoite on kolme arkipäivää\" = şimdi hedef üç iş günü."
      },
      {
        "id": "re-b1-1-q3",
        "type": "true-false",
        "prompt": "Danışma noktası sadece Fince hizmet veriyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "Danışma noktası Fince, İsveççe ve İngilizce hizmet veriyor."
      },
      {
        "id": "re-b1-1-q4",
        "type": "fill-blank",
        "prompt": "Boşluğu metne göre döldür.",
        "finnish": "Potilas voi kuvata ___ ja saada hoitajan arvion.",
        "answer": "oireensa",
        "explanation": "\"Potilas voi kuvata oireensa\" = hasta belirtilerini tanımlayabilir."
      },
      {
        "id": "re-b1-1-q5",
        "type": "multiple-choice",
        "prompt": "Hasta dernekleri neye dikkat çekiyor?",
        "options": [
          "Dijital hizmet herkese uygun değil",
          "Bina çok küçük",
          "Doktor sayısı yetersiz",
          "Otopark yok"
        ],
        "answer": "Dijital hizmet herkese uygun değil",
        "explanation": "\"Muistuttavat, ettei digitaalinen palvelu sovi kaikille\" = dijital hizmetin herkese uygun olmadığını hatırlatıyorlar."
      }
    ]
  },
  {
    "id": "re-b1-2",
    "level": "B1",
    "title": "Kokouskutsu ja pöytäkirja — Toplantı daveti ve tutanak",
    "kind": "İş yazışması",
    "paragraphs": [
      {
        "fi": "Aihe: Kokous torstaina 14.3. kello 10–11, neuvotteluhuone Aurora. Osallistujat: tiimin jäsenet, projektipäällikkö ja asiakaspalvelun edustaja. Kokouksen tarkoituksena on päättää uuden verkkokaupan aikataulusta.",
        "tr": "Konu: 14.3. perşembe 10–11 toplantısı, Aurora toplantı odası. Katılımcılar: ekip üyeleri, proje yöneticisi ve müşteri hizmetleri temsilcisi. Toplantının amacı yeni çevrimiçi mağazanın takvimini kararlaştırmak."
      },
      {
        "fi": "Esityslista: 1) Tilannekatsaus, 2) Testauksen aikataulu, 3) Markkinoinnin budjetti, 4) Riskit ja vastuut, 5) Muut asiat. Pyydämme jokaista osallistujaa valmistautumaan lyhyesti oman alueensa osalta. Materiaalit löytyvät jaetusta kansiosta perjantaihin kello 12 mennessä.",
        "tr": "Gündem: 1) Durum özeti, 2) Test takvimi, 3) Pazarlama bütçesi, 4) Riskler ve sorumluluklar, 5) Diğer konular. Her katılımcıdan kendi alanıyla ilgili kısa bir hazırlık yapmasını rica ediyoruz. Materyaller cuma saat 12 ye kadar paylaşılan klasörde olacak."
      },
      {
        "fi": "Pöytäkirja (lyhennetty): Testaus alkaa 1.4. ja kestää kolme viikkoa. Markkinointibudjetti pysyy ennallaan, mutta sosiaalisen median osuutta kasvatetaan. Päätettiin, että asiakaspalvelu koulutetaan uuteen järjestelmään huhtikuun aikana.",
        "tr": "Tutanak (kısaltılmış): Test 1.4. de başlıyor ve üç hafta sürüyor. Pazarlama bütçesi aynı kalıyor ama sosyal medya payı artırılıyor. Müşteri hizmetlerinin nisan ayında yeni sisteme eğitilmesine karar verildi."
      },
      {
        "fi": "Avoimeksi jäi kysymys verkkokaupan kieliversioista. Päätettiin selvittää, kuinka paljon ruotsin- ja englanninkielisten sivujen toteuttaminen maksaa. Asia palaa käsittelyyn seuraavassa kokouksessa 28.3. Vastuuhenkilö: Marko Nieminen.",
        "tr": "Çevrimiçi mağazan dil sürümleri sorusu açık kaldı. İsveççe ve İngilizce sayfaların uygulanmasının ne kadar tutacağının araştırılmasına karar verildi. Konu 28.3. tarihli bir sonraki toplantıda tekrar ele alınacak. Sorumlu kişi: Marko Nieminen."
      }
    ],
    "glossary": [
      {
        "fi": "kokouskutsu",
        "tr": "toplantı daveti"
      },
      {
        "fi": "pöytäkirja",
        "tr": "tutanak"
      },
      {
        "fi": "esityslista",
        "tr": "gündem"
      },
      {
        "fi": "tilannekatsaus",
        "tr": "durum özeti"
      },
      {
        "fi": "budjetti",
        "tr": "bütçe"
      },
      {
        "fi": "vastuu",
        "tr": "sorumluluk"
      },
      {
        "fi": "valmistautua",
        "tr": "hazırlanmak",
        "note": "valmistautua + illative: oman alueensa osalta."
      },
      {
        "fi": "kasvattaa",
        "tr": "artırmak"
      },
      {
        "fi": "selvittää",
        "tr": "araştırmak, netleştirmek"
      },
      {
        "fi": "vastuuhenkilö",
        "tr": "sorumlu kişi"
      }
    ],
    "questions": [
      {
        "id": "re-b1-2-q1",
        "type": "multiple-choice",
        "prompt": "Toplantının amacı ne?",
        "options": [
          "Yeni çevrimiçi mağazanın takvimini kararlaştırmak",
          "Yeni çalışan işe almak",
          "Bütçeyi tamamen kesmek",
          "Ofisi taşımak"
        ],
        "answer": "Yeni çevrimiçi mağazanın takvimini kararlaştırmak",
        "explanation": "\"Kokouksen tarkoituksena on päättää uuden verkkokaupan aikataulusta.\""
      },
      {
        "id": "re-b1-2-q2",
        "type": "true-false",
        "prompt": "Pazarlama bütçesi azaltıldı.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Markkinointibudjetti pysyy ennallaan\" = bütçe aynı kalıyor; sadece sosyal medya payı artıyor."
      },
      {
        "id": "re-b1-2-q3",
        "type": "multiple-choice",
        "prompt": "Hangi konu açık kaldı?",
        "options": [
          "Dil sürümleri",
          "Test takvimi",
          "Bütçe",
          "Eğitim"
        ],
        "answer": "Dil sürümleri",
        "explanation": "\"Avoimeksi jäi kysymys verkkokaupan kieliversioista\" = dil sürümleri sorusu açık kaldı."
      },
      {
        "id": "re-b1-2-q4",
        "type": "fill-blank",
        "prompt": "Materyaller ne zamana kadar hazır olmalı?",
        "finnish": "Perjantaihin kello ___ mennessä.",
        "answer": "12",
        "explanation": "\"Perjantaihin kello 12 mennessä\" = cuma saat 12 ye kadar."
      },
      {
        "id": "re-b1-2-q5",
        "type": "multiple-choice",
        "prompt": "Test ne zaman başlıyor?",
        "options": [
          "1.4.",
          "14.3.",
          "28.3.",
          "1.3."
        ],
        "answer": "1.4.",
        "explanation": "Tutanakta \"Testaus alkaa 1.4.\" yazıyor."
      }
    ]
  },
  {
    "id": "re-b1-3",
    "level": "B1",
    "title": "Miten haen töitä Suomessa — Finlandiya'da iş başvurusu",
    "kind": "Kamu hizmeti bilgisi",
    "paragraphs": [
      {
        "fi": "Työn hakeminen Suomessa tapahtuu nykyään pääosin verkossa. Useimmat työnantajat julkaisevat ilmoituksensa Työmarkkinatorilla tai omilla sivuillaan. Hakemus koostuu yleensä vapaamuotoisesta hakukirjeestä ja ansioluettelosta eli CV:stä.",
        "tr": "Finlandiya'da iş başvurusu günümüzde büyük ölçüde çevrimiçi yapılıyor. İşverenlerin çoğu ilanlarını Työmarkkinatori'nda veya kendi sitelerinde yayımlıyor. Başvuru genellikle serbest biçimli bir başvuru mektubu ve özgeçmiş yani CV'den oluşuyor."
      },
      {
        "fi": "Hakukirjeessä kannattaa kertoa, miksi juuri tämä työ kiinnostaa ja mitä osaamista sinulla on. Suomalaisessa työkulttuurissa arvostetaan suoruutta: liioitteleminen ei kannata. Kerro konkreettisesti, mitä olet tehnyt ja mitä osaat. Myös kielitaito kannattaa mainita, vaikka se olisi vielä kehittyvä.",
        "tr": "Başvuru mektubunda tam olarak bu işin neden ilginizi çektiğini ve hangi becerilere sahip olduğunuzu anlatmak yararlı olur. Fin iş kültüründe doğruluk değerlidir: abartmak işe yaramaz. Ne yaptığınızı ve ne bildiğinizi somut biçimde anlatın. Dil becerisi hâlâ gelişme aşamasında olsa bile ondan da söz etmek yararlıdır."
      },
      {
        "fi": "Jos sinut kutsutaan haastatteluun, ole ajoissa paikalla. Haastattelussa kysytään usein, miksi haet työtä ja miten ratkaiset ongelmia. Voit valmistautua miettimällä etukäteen kaksi tai kolme esimerkkiä omasta työstäsi. Myös omat kysymykset työnantajalle ovat suositeltavia.",
        "tr": "Mülakata çağrılırsanız zamanında orada olun. Mülakatta sık sık neden iş başvurduğunuz ve sorunları nasıl çözdüğünüz sorulur. Kendi işinizden iki veya üç örnek önceden düşünerek hazırlanabilirsiniz. İşverene kendi sorularınızı sormanız da önerilir."
      },
      {
        "fi": "Jos et tule valituksi, kysy rohkeasti palautetta. Se auttaa seuraavassa haussa. Muista myös, että TE-palvelut tarjoavat neuvontaa ja koulutusta työnhakuun. Monilla paikkakunnilla on lisäksi matalan kynnyksen kohtaamispaikkoja, joissa voi harjoitella suomea ja saada apua asiakirjojen kirjoittamiseen.",
        "tr": "Seçilmezseniz cesaretle geri bildirim isteyin. Bu, sonraki başvuruda yardımcı olur. Ayrıca TE hizmetlerinin iş aramaya yönelik danışmanlık ve eğitim sunduğunu unutmayın. Birçok yerde ayrıca Fince pratik yapabileceğiniz ve belge yazımında yardım alabileceğiniz kolay erişimli buluşma yerleri var."
      }
    ],
    "glossary": [
      {
        "fi": "työnhakija",
        "tr": "iş arayan"
      },
      {
        "fi": "työnantaja",
        "tr": "işveren"
      },
      {
        "fi": "hakemus",
        "tr": "başvuru"
      },
      {
        "fi": "hakukirje",
        "tr": "başvuru mektubu"
      },
      {
        "fi": "ansioluettelo",
        "tr": "özgeçmiş"
      },
      {
        "fi": "osaaminen",
        "tr": "beceri, yetkinlik"
      },
      {
        "fi": "arvostaa",
        "tr": "değer vermek"
      },
      {
        "fi": "liioitella",
        "tr": "abartmak"
      },
      {
        "fi": "haastattelu",
        "tr": "mülakat"
      },
      {
        "fi": "palaute",
        "tr": "geri bildirim"
      },
      {
        "fi": "matalan kynnyksen",
        "tr": "kolay erişimli",
        "note": "kelime anlamı: düşük eşikli."
      }
    ],
    "questions": [
      {
        "id": "re-b1-3-q1",
        "type": "multiple-choice",
        "prompt": "Başvuru genellikle nelerden oluşur?",
        "options": [
          "Başvuru mektubu ve CV",
          "Sadece CV",
          "Sadece sertifika",
          "Telefon görüşmesi ve fotoğraf"
        ],
        "answer": "Başvuru mektubu ve CV",
        "explanation": "\"Hakemus koostuu ... hakukirjeestä ja ansioluettelosta\" = başvuru mektubu ve özgeçmişten oluşur."
      },
      {
        "id": "re-b1-3-q2",
        "type": "true-false",
        "prompt": "Metne göre başvuruda abartmak yararlıdır.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Liioitteleminen ei kannata\" = abartmak işe yaramaz."
      },
      {
        "id": "re-b1-3-q3",
        "type": "multiple-choice",
        "prompt": "Mülakata giderken ne öneriliyor?",
        "options": [
          "Zamanında orada olmak",
          "Çok konuşmak",
          "CV yi gizlemek",
          "Dil becerisinden söz etmemek"
        ],
        "answer": "Zamanında orada olmak",
        "explanation": "\"Ole ajoissa paikalla\" = zamanında orada ol."
      },
      {
        "id": "re-b1-3-q4",
        "type": "fill-blank",
        "prompt": "Seçilmezsen ne istemelisin?",
        "finnish": "Kysy rohkeasti ___.",
        "answer": "palautetta",
        "explanation": "\"Kysy rohkeasti palautetta\" = cesaretle geri bildirim iste. partitiivi."
      },
      {
        "id": "re-b1-3-q5",
        "type": "multiple-choice",
        "prompt": "TE hizmetleri ne sunuyor?",
        "options": [
          "İş arama danışmanlığı ve eğitimi",
          "Sadece iş ilanları",
          "Ücretsiz konut",
          "Dil sertifikası"
        ],
        "answer": "İş arama danışmanlığı ve eğitimi",
        "explanation": "\"TE-palvelut tarjoavat neuvontaa ja koulutusta työnhakuun.\""
      }
    ]
  },
  {
    "id": "re-b1-4",
    "level": "B1",
    "title": "Mielipide: Pyöräilyä ei ole tehty helpoksi — Görüş: Bisiklet sürmek kolaylaştırılmadı",
    "kind": "Görüş yazısı",
    "paragraphs": [
      {
        "fi": "Kaupungissamme puhutaan paljon pyöräilystä ja ilmastosta. Käytännössä pyöräilijä kohtaa kuitenkin joka päivä ongelmia, joita ei mainita kaupungin tiedotteissa. Pyörätiet loppuvat kesken, ja talvella ne jäävät usein auraamatta.",
        "tr": "Şehrimizde bisiklet ve iklim hakkında çok konuşuluyor. Ancak pratikte bisikletçi her gün, şehrin duyurularında geçmeyen sorunlarla karşılaşıyor. Bisiklet yolları aniden kesiliyor ve kışın çoğu zaman kardan temizlenmiyor."
      },
      {
        "fi": "Ymmärrän, että autoilu on monelle välttämätöntä erityisesti haja-asutusalueilla. Keskustassa tilanne on kuitenkin toinen. Siellä lyhyet matkat voisi hyvin tehdä pyörällä, jos reitit olisivat turvallisia ja yhtenäisiä. Nyt vanhemmat eivät uskalla päästää lapsia pyörällä kouluun.",
        "tr": "Araba kullanmanın özellikle seyrek yerleşim bölgelerinde birçok kişi için zorunlu olduğunu anlıyorum. Ama merkezde durum farklı. Orada güzergâhlar güvenli ve sürekli olsaydı kısa mesafeler pekâlâ bisikletle gidilebilirdi. Şimdi ebeveynler çocukları okula bisikletle göndermeye cesaret edemiyor."
      },
      {
        "fi": "Ratkaisu ei ole vain uusien pyöräteiden rakentaminen. Tarvitaan myös selkeitä sääntöjä ja valvontaa. Esimerkiksi sähköpotkulautojen pysäköinti jalkakäytävälle on vaarallista näkövammaisille. Lisäksi pyörävarkaudet ovat yleisiä, ja turvallisia säilytyspaikkoja on liian vähän.",
        "tr": "Çözüm sadece yeni bisiklet yolları yapmak değil. Ayrıca açık kurallar ve denetim gerekiyor. Örneğin elektrikli scooterların kaldırıma park edilmesi görme engelliler için tehlikeli. Bunun yanında bisiklet hırsızlığı yaygın ve güvenli park yerleri çok az."
      },
      {
        "fi": "Kaupungin pitäisi asettaa tavoitteet, jotka ovat mitattavissa. Kuinka monta kilometriä uutta pyörätietä rakennetaan vuodessa? Kuinka nopeasti lumi aurataan pyöräteiltä? Ilman lukuja keskustelu jää puheeksi. Pyöräily ei ole vain harrastus vaan osa toimivaa arkea.",
        "tr": "Şehir ölçülebilir hedefler koymalı. Yılda kaç kilometre yeni bisiklet yolu yapılacak? Bisiklet yollarındaki kar ne kadar hızlı temizlenecek? Sayılar olmadan tartışma sözde kalıyor. Bisiklet sürmek sadece bir hobi değil, işleyen bir günlük hayatın parçası."
      }
    ],
    "glossary": [
      {
        "fi": "tiedote",
        "tr": "basın açıklaması, duyuru"
      },
      {
        "fi": "aurata",
        "tr": "karı küremek"
      },
      {
        "fi": "välttämätön",
        "tr": "zorunlu, kaçınılmaz"
      },
      {
        "fi": "haja-asutusalue",
        "tr": "seyrek yerleşim bölgesi"
      },
      {
        "fi": "yhtenäinen",
        "tr": "sürekli, bütünlüklü"
      },
      {
        "fi": "jalkakäytävä",
        "tr": "kaldırım"
      },
      {
        "fi": "näkövammainen",
        "tr": "görme engelli"
      },
      {
        "fi": "säilytyspaikka",
        "tr": "park yeri, saklama yeri"
      },
      {
        "fi": "mitattavissa",
        "tr": "ölçülebilir"
      },
      {
        "fi": "jäädä puheeksi",
        "tr": "sözde kalmak"
      }
    ],
    "questions": [
      {
        "id": "re-b1-4-q1",
        "type": "multiple-choice",
        "prompt": "Yazarın temel eleştirisi ne?",
        "options": [
          "Bisiklet için pratik koşullar yetersiz",
          "Bisiklet sürmek tehlikeli bir spor",
          "Arabalar tamamen yasaklanmalı",
          "Şehir çok büyük"
        ],
        "answer": "Bisiklet için pratik koşullar yetersiz",
        "explanation": "Yazar bisiklet yollarının kesildiğini ve kışın temizlenmediğini söylüyor: pratik koşullar yetersiz."
      },
      {
        "id": "re-b1-4-q2",
        "type": "true-false",
        "prompt": "Yazar arabayı her yerde gereksiz buluyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "Yazar, seyrek yerleşimde arabanın birçok kişi için zorunlu olduğunu kabul ediyor."
      },
      {
        "id": "re-b1-4-q3",
        "type": "multiple-choice",
        "prompt": "Metne göre hangi sorun görme engelliler için tehlikeli?",
        "options": [
          "Scooterların kaldırıma park edilmesi",
          "Bisiklet yolları",
          "Kar temizliği",
          "Trafik ışıkları"
        ],
        "answer": "Scooterların kaldırıma park edilmesi",
        "explanation": "\"Sähköpotkulautojen pysäköinti jalkakäytävälle on vaarallista näkövammaisille.\""
      },
      {
        "id": "re-b1-4-q4",
        "type": "fill-blank",
        "prompt": "Yazar ne tür hedefler istiyor?",
        "finnish": "Kaupungin pitäisi asettaa tavoitteet, jotka ovat ___.",
        "answer": "mitattavissa",
        "explanation": "\"Tavoitteet, jotka ovat mitattavissa\" = ölçülebilir hedefler."
      },
      {
        "id": "re-b1-4-q5",
        "type": "multiple-choice",
        "prompt": "Metnin sonunda yazar neyi vurguluyor?",
        "options": [
          "Bisikletin günlük hayatın parçası olduğunu",
          "Bisikletin sadece hobi olduğunu",
          "Scooterların yasaklanmasını",
          "Yeni yolların gereksizliğini"
        ],
        "answer": "Bisikletin günlük hayatın parçası olduğunu",
        "explanation": "\"Pyöräily ei ole vain harrastus vaan osa toimivaa arkea.\""
      }
    ]
  },
  {
    "id": "re-b1-5",
    "level": "B1",
    "title": "Haastattelu varastossa — Depoda mülakat",
    "kind": "Anlatı",
    "paragraphs": [
      {
        "fi": "Noora oli hakenut varastotyöntekijän paikkaa, koska hän halusi vakituisen työn. Hän oli työskennellyt kolme vuotta ravintolassa, mutta vuorotyö oli käynyt raskaaksi. Hakemuksessaan hän kertoi, että hänellä on hyvä kunto ja että hän oli hoitanut ravintolan tilauksia.",
        "tr": "Noora depo çalışanı pozisyonuna başvurmuştu çünkü kalıcı bir iş istiyordu. Üç yıl restoranda çalışmış ama vardiyalı iş onun için ağırlaşmıştı. Başvurusunda iyi kondisyonda olduğunu ve restoranın siparişlerini yönettiğini anlattı."
      },
      {
        "fi": "Haastattelussa esimies kysyi ensin, miksi Noora haluaa vaihtaa alaa. Noora vastasi rehellisesti: Minä pidän fyysisestä työstä ja haluan tehdä työtä, jossa näen tuloksen heti. En halua enää olla asiakkaiden kanssa koko päivää. Esimies nyökkäsi ja kirjoitti muistiinpanon.",
        "tr": "Mülakatta yönetici önce Noora nın neden sektör değiştirmek istediğini sordu. Noora dürüstçe yanıtladı: Fiziksel işi seviyorum ve sonucunu hemen gördüğüm bir iş yapmak istiyorum. Artık bütün gün müşterilerle olmak istemiyorum. Yönetici başını salladı ve bir not aldı."
      },
      {
        "fi": "Seuraavaksi kysyttiin turvallisuudesta. Noora myönsi, ettei hän tuntenut trukin käyttöä. Hän sanoi kuitenkin olevansa valmis koulutukseen ja kysyi, järjestääkö yritys kurssin. Esimies arvosti sitä, että hakija ei teeskennellyt osaavansa kaikkea.",
        "tr": "Sonra güvenlik soruldu. Noora forklift kullanmayı bilmediğini kabul etti. Yine de eğitime açık olduğunu söyledi ve şirketin kurs düzenleyip düzenlemediğini sordu. Yönetici, adayın her şeyi biliyormuş gibi yapmamasını değerli buldu."
      },
      {
        "fi": "Viikon päästä Noora sai puhelun. Hän aloittaisi kahden viikon kuluttua. Hänen piti käydä ensin perehdytys, jossa käytiin läpi työturvallisuusohjeet, työajat ja palkanmaksu. Noora tunsi helpotusta: vihdoin työ, jossa aikataulu oli ennustettavissa.",
        "tr": "Bir hafta sonra Noora ya telefon geldi. İki hafta sonra başlayacaktı. Önce iş güvenliği talimatları, çalışma saatleri ve maaş ödemesinin ele alındığı bir oryantasyona katılması gerekiyordu. Noora rahatlamıştı: sonunda takvimi öngörülebilir bir iş."
      }
    ],
    "glossary": [
      {
        "fi": "varastotyöntekijä",
        "tr": "depo çalışanı"
      },
      {
        "fi": "vakituinen",
        "tr": "kalıcı (iş)"
      },
      {
        "fi": "vuorotyö",
        "tr": "vardiyalı iş"
      },
      {
        "fi": "kunto",
        "tr": "kondisyon"
      },
      {
        "fi": "esimies",
        "tr": "yönetici, amir"
      },
      {
        "fi": "ala",
        "tr": "sektör, alan"
      },
      {
        "fi": "rehellisesti",
        "tr": "dürüstçe"
      },
      {
        "fi": "trukki",
        "tr": "forklift"
      },
      {
        "fi": "teeskennellä",
        "tr": "yapar gibi davranmak"
      },
      {
        "fi": "perehdytys",
        "tr": "oryantasyon"
      },
      {
        "fi": "ennustettavissa",
        "tr": "öngörülebilir"
      }
    ],
    "questions": [
      {
        "id": "re-b1-5-q1",
        "type": "multiple-choice",
        "prompt": "Noora neden sektör değiştirmek istedi?",
        "options": [
          "Vardiyalı iş ağırlaştığı için",
          "Maaşı düşük olduğu için",
          "Müşterileri sevmediği için",
          "Restoran kapandığı için"
        ],
        "answer": "Vardiyalı iş ağırlaştığı için",
        "explanation": "\"Vuorotyö oli käynyt raskaaksi\" = vardiyalı iş ağırlaşmıştı."
      },
      {
        "id": "re-b1-5-q2",
        "type": "multiple-choice",
        "prompt": "Noora hangi konuda bilgisiz olduğunu kabul etti?",
        "options": [
          "Forklift kullanımı",
          "Sipariş yönetimi",
          "Müşteri hizmetleri",
          "Depo düzeni"
        ],
        "answer": "Forklift kullanımı",
        "explanation": "\"Noora myönsi, ettei hän tuntenut trukin käyttöä.\""
      },
      {
        "id": "re-b1-5-q3",
        "type": "true-false",
        "prompt": "Yönetici, her şeyi bildiğini söylemesini olumlu buldu.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "Yönetici, adayın her şeyi biliyormuş gibi yapmamasını değerli buldu."
      },
      {
        "id": "re-b1-5-q4",
        "type": "fill-blank",
        "prompt": "Noora ne zaman başlayacak?",
        "finnish": "Hän aloittaisi ___ viikon kuluttua.",
        "answer": "kahden",
        "explanation": "\"Kahden viikon kuluttua\" = iki hafta sonra. kahden = genetiivi."
      },
      {
        "id": "re-b1-5-q5",
        "type": "multiple-choice",
        "prompt": "Oryantasyonda ne ele alınmadı?",
        "options": [
          "Müşteri şikâyetleri",
          "İş güvenliği",
          "Çalışma saatleri",
          "Maaş ödemesi"
        ],
        "answer": "Müşteri şikâyetleri",
        "explanation": "Metin güvenlik, saatler ve maaşı sayar; müşteri şikâyetleri geçmez."
      }
    ]
  },
  {
    "id": "re-b2-1",
    "level": "B2",
    "title": "Pääkirjoitus: Työperäinen maahanmuutto ja vastuu",
    "kind": "Başyazı",
    "paragraphs": [
      {
        "fi": "Suomi on ikääntyvä yhteiskunta. Väestötilastot osoittavat, että huoltosuhde heikkenee tasaisesti: yhä harvempi työssäkäyvä vastaa yhä useamman palveluista. Tässä tilanteessa työperäinen maahanmuutto nähdään usein ratkaisuna, mutta keskustelu jää helposti numeroiden tasolle.",
        "tr": "Finlandiya yaşlanan bir toplum. Nüfus istatistikleri bakım oranının istikrarlı biçimde kötüleştiğini gösteriyor: giderek daha az çalışan, giderek daha çok kişinin hizmetinden sorumlu. Bu durumda iş amaçlı göç sık sık çözüm olarak görülüyor ama tartışma kolayca rakam düzeyinde kalıyor."
      },
      {
        "fi": "Maahanmuuttaja ei ole pelkkä työvoimaresurssi. Hän on ihminen, jolla on perhe, kieli ja odotukset. Jos yhteiskunta haluaa pitää hänet, pelkkä työpaikka ei riitä. Tarvitaan kielikoulutusta, joka on riittävän pitkä, ja palveluita, jotka ovat saavutettavissa ilman byrokraattista kiertotietä.",
        "tr": "Göçmen sadece bir iş gücü kaynağı değildir. Ailesi, dili ve beklentileri olan bir insandır. Toplum onu tutmak istiyorsa tek başına bir iş yeterli değildir. Yeterince uzun dil eğitimi ve bürokratik dolambaçlı yollara girmeden erişilebilen hizmetler gerekir."
      },
      {
        "fi": "Kielitaidon merkitystä ei voi liioitella. Ilman toimivaa suomea työntekijä jää helposti tehtäviin, joissa hänen osaamistaan ei hyödynnetä. Tämä on sekä yksilön että kansantalouden kannalta hukattua potentiaalia. Siksi kielikoulutus ei ole kuluerä vaan investointi.",
        "tr": "Dil becerisinin önemini abartmak mümkün değil. İşleyen bir Fince olmadan çalışan kolayca becerilerinin kullanılmadığı görevlerde kalıyor. Bu hem birey hem de ulusal ekonomi açısından boşa harcanmış potansiyeldir. Bu nedenle dil eğitimi bir gider kalemi değil, bir yatırımdır."
      },
      {
        "fi": "Toinen kysymys on asenneilmapiiri. Kyselyt osoittavat, että suurin osa suomalaisista suhtautuu maahanmuuttoon myönteisesti, mutta arjessa koettu syrjintä on edelleen yleistä. Työpaikoilla tapahtuva hiljainen syrjäyttäminen on vaikeasti mitattavaa mutta sitäkin vahingollisempaa.",
        "tr": "İkinci soru tutum iklimi. Anketler Finlerin çoğunun göçe olumlu baktığını gösteriyor ama günlük hayatta yaşanan ayrımcılık hâlâ yaygın. İş yerlerinde yaşanan sessiz dışlama ölçülmesi zor ama o ölçüde zararlı bir olgudur."
      },
      {
        "fi": "Ratkaisu ei synny pelkistä kampanjoista. Tarvitaan konkreettisia toimia: kielikoulutusta työajalla, mentorointia ja selkeät säännöt sille, miten rekrytoinnissa arvioidaan osaamista. Vain siten maahanmuutosta tulee molemminpuolinen hyöty eikä yksipuolinen odotus.",
        "tr": "Çözüm sadece kampanyalardan doğmaz. Somut adımlar gerekir: çalışma saatleri içinde dil eğitimi, mentorluk ve işe alımda becerinin nasıl değerlendirileceğine dair açık kurallar. Ancak böylece göç tek taraflı bir beklenti değil, karşılıklı bir yarar olur."
      }
    ],
    "glossary": [
      {
        "fi": "pääkirjoitus",
        "tr": "başyazı"
      },
      {
        "fi": "ikääntyvä",
        "tr": "yaşlanan"
      },
      {
        "fi": "huoltosuhde",
        "tr": "bakım oranı"
      },
      {
        "fi": "työperäinen maahanmuutto",
        "tr": "iş amaçlı göç"
      },
      {
        "fi": "työvoimaresurssi",
        "tr": "iş gücü kaynağı"
      },
      {
        "fi": "saavutettavissa",
        "tr": "erişilebilir"
      },
      {
        "fi": "byrokraattinen",
        "tr": "bürokratik"
      },
      {
        "fi": "liioitella",
        "tr": "abartmak"
      },
      {
        "fi": "kuluerä",
        "tr": "gider kalemi"
      },
      {
        "fi": "syrjäyttäminen",
        "tr": "dışlama"
      },
      {
        "fi": "kannalta",
        "tr": "açısından",
        "note": "yksilön kannalta = birey açısından."
      }
    ],
    "questions": [
      {
        "id": "re-b2-1-q1",
        "type": "multiple-choice",
        "prompt": "Yazara göre göç tartışmasının zayıf noktası ne?",
        "options": [
          "Rakam düzeyinde kalması",
          "Çok uzun sürmesi",
          "Siyasetçilerin katılmaması",
          "Veri olmaması"
        ],
        "answer": "Rakam düzeyinde kalması",
        "explanation": "\"Keskustelu jää helposti numeroiden tasolle\" = tartışma kolayca rakam düzeyinde kalıyor."
      },
      {
        "id": "re-b2-1-q2",
        "type": "true-false",
        "prompt": "Yazar iş amaçlı göçü tek başına yeterli buluyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Pelkkä työpaikka ei riitä\" = tek başına iş yeterli değil; dil eğitimi ve hizmetler de gerekli."
      },
      {
        "id": "re-b2-1-q3",
        "type": "multiple-choice",
        "prompt": "Yazar dil eğitimini nasıl niteliyor?",
        "options": [
          "Bir yatırım",
          "Bir gider kalemi",
          "İsteğe bağlı bir hizmet",
          "Sadece bir formalite"
        ],
        "answer": "Bir yatırım",
        "explanation": "\"Kielikoulutus ei ole kuluerä vaan investointi\" = dil eğitimi gider değil yatırımdır."
      },
      {
        "id": "re-b2-1-q4",
        "type": "fill-blank",
        "prompt": "Metne göre hangi olgu ölçülmesi zor ama zararlı?",
        "finnish": "Työpaikoilla tapahtuva hiljainen ___ on vaikeasti mitattavaa.",
        "answer": "syrjäyttäminen",
        "explanation": "\"Hiljainen syrjäyttäminen\" = sessiz dışlama."
      },
      {
        "id": "re-b2-1-q5",
        "type": "multiple-choice",
        "prompt": "Hangi somut önlem metinde geçmez?",
        "options": [
          "Göçmen sayısının sınırlandırılması",
          "Çalışma saatinde dil eğitimi",
          "Mentorluk",
          "İşe alımda açık kurallar"
        ],
        "answer": "Göçmen sayısının sınırlandırılması",
        "explanation": "Metin dil eğitimi, mentorluk ve işe alım kurallarını sayar; sayı sınırlaması geçmez."
      }
    ]
  },
  {
    "id": "re-b2-2",
    "level": "B2",
    "title": "Raportti: Etätyön vaikutukset työyhteisöön",
    "kind": "Rapor",
    "paragraphs": [
      {
        "fi": "Tässä raportissa tarkastellaan etätyön vaikutuksia keskisuuren asiantuntijaorganisaation työyhteisöön. Aineisto kerättiin kyselyllä (n = 214) ja kuudella teemahaastattelulla. Raportti ei edusta kansallista otosta, joten tuloksia ei voi yleistää koko työelämään.",
        "tr": "Bu rapor orta büyüklükteki bir uzman kuruluşun çalışma topluluğunda uzaktan çalışmanın etkilerini inceliyor. Veri, bir anket (n = 214) ve altı tematik görüşmeyle toplandı. Rapor ulusal bir örneklemi temsil etmiyor, bu yüzden sonuçlar tüm çalışma hayatına genellenemez."
      },
      {
        "fi": "Tulosten mukaan työn tuottavuus ei oleellisesti muuttunut. Sen sijaan työn rajat ovat hämärtyneet. Yli puolet vastaajista kertoi lukevansa sähköposteja iltaisin, ja kolmannes koki, ettei pystynyt irrottautumaan työstä viikonloppuna. Erityisesti nuoret työntekijät raportoivat vaikeuksista keskittyä.",
        "tr": "Sonuçlara göre iş verimliliği esaslı biçimde değişmedi. Buna karşılık işin sınırları belirsizleşti. Katılımcıların yarısından fazlası akşamları e-posta okuduğunu, üçte biri hafta sonu işten kopamadığını söyledi. Özellikle genç çalışanlar odaklanma güçlüğü bildirdi."
      },
      {
        "fi": "Sosiaalinen ulottuvuus on kaksijakoinen. Toisaalta etätyö vähensi työmatkustamista ja lisäsi aikaa perheelle. Toisaalta se heikensi hiljaisen tiedon siirtymistä: uudet työntekijät oppivat hitaammin, koska he eivät kuule kollegoiden keskusteluja. Haastatteluissa korostui, että perehdytys vaatii läsnäoloa ainakin alussa.",
        "tr": "Sosyal boyut iki yönlü. Bir yandan uzaktan çalışma işe gidiş gelişi azalttı ve aileye zaman ekledi. Diğer yandan örtük bilginin aktarımını zayıflattı: yeni çalışanlar meslektaşların konuşmalarını duymadığı için daha yavaş öğrendi. Görüşmelerde oryantasyonun en azından başlangıçta yüz yüze olması gerektiği vurgulandı."
      },
      {
        "fi": "Johtopäätöksenä esitetään kolme toimenpidettä. Ensinnäkin työpaikalle tarvitaan yhteiset pelisäännöt viestinnälle: milloin vastausta odotetaan ja milloin ei. Toiseksi esimiesten on seurattava kuormitusta nykyistä järjestelmällisemmin. Kolmanneksi perehdytykseen on varattava riittävästi yhteistä aikaa kasvokkain.",
        "tr": "Sonuç olarak üç önlem öneriliyor. Birincisi, iş yerinde iletişim için ortak kurallar gerekir: ne zaman yanıt beklenecek, ne zaman beklenmeyecek. İkincisi, yöneticiler iş yükünü şimdikinden daha sistemli izlemeli. Üçüncüsü, oryantasyon için yeterince ortak yüz yüze zaman ayrılmalı."
      }
    ],
    "glossary": [
      {
        "fi": "tarkastella",
        "tr": "incelemek"
      },
      {
        "fi": "aineisto",
        "tr": "veri, materyal"
      },
      {
        "fi": "otanta",
        "tr": "örneklem"
      },
      {
        "fi": "yleistää",
        "tr": "genellemek"
      },
      {
        "fi": "tuottavuus",
        "tr": "verimlilik"
      },
      {
        "fi": "hämärtyä",
        "tr": "belirsizleşmek"
      },
      {
        "fi": "irrottautua",
        "tr": "kopmak, ayrılmak"
      },
      {
        "fi": "hiljainen tieto",
        "tr": "örtük bilgi"
      },
      {
        "fi": "perehdytys",
        "tr": "oryantasyon"
      },
      {
        "fi": "kuormitus",
        "tr": "iş yükü, yüklenme"
      },
      {
        "fi": "pelisäännöt",
        "tr": "ortak kurallar",
        "note": "peli + säännöt: oyun kuralları → ortak kurallar."
      }
    ],
    "questions": [
      {
        "id": "re-b2-2-q1",
        "type": "multiple-choice",
        "prompt": "Raporun verisi nasıl toplandı?",
        "options": [
          "Anket ve görüşmelerle",
          "Sadece anketle",
          "Sadece istatistiklerle",
          "Deneyle"
        ],
        "answer": "Anket ve görüşmelerle",
        "explanation": "\"Kyselyllä (n = 214) ja kuudella teemahaastattelulla\" = anket ve altı tematik görüşmeyle."
      },
      {
        "id": "re-b2-2-q2",
        "type": "true-false",
        "prompt": "Verimlilik belirgin biçimde arttı.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Työn tuottavuus ei oleellisesti muuttunut\" = verimlilik esaslı biçimde değişmedi."
      },
      {
        "id": "re-b2-2-q3",
        "type": "multiple-choice",
        "prompt": "Uzaktan çalışmanın olumsuz sosyal etkişi ne?",
        "options": [
          "Örtük bilgi aktarımının zayıflaması",
          "İşe gidişin artması",
          "Aileye zamanın azalması",
          "Toplantıların çoğalması"
        ],
        "answer": "Örtük bilgi aktarımının zayıflaması",
        "explanation": "\"Se heikensi hiljaisen tiedon siirtymistä\" = örtük bilgi aktarımını zayıflattı."
      },
      {
        "id": "re-b2-2-q4",
        "type": "fill-blank",
        "prompt": "Rapor neden genellenemez?",
        "finnish": "Raportti ei edusta kansallista ___.",
        "answer": "otosta",
        "explanation": "\"Ei edusta kansallista otosta\" = ulusal örneklemi temsil etmiyor."
      },
      {
        "id": "re-b2-2-q5",
        "type": "multiple-choice",
        "prompt": "Önerilen önlemlerden biri değil:",
        "options": [
          "Ofise tamamen dönmek",
          "İletişim için ortak kurallar",
          "İş yükünün sistemli izlenmesi",
          "Oryantasyonda yüz yüze zaman"
        ],
        "answer": "Ofise tamamen dönmek",
        "explanation": "Rapor tam dönüş önermiyor; kurallar, izleme ve yüz yüze oryantasyon öneriyor."
      }
    ]
  },
  {
    "id": "re-b2-3",
    "level": "B2",
    "title": "Työturvallisuusohje varastolle — Depo iş güvenliği talimatı",
    "kind": "Mesleki talimat",
    "paragraphs": [
      {
        "fi": "Tämä ohje koskee kaikkia varastossa työskenteleviä työntekijöitä ja vierailijoita. Ohje täydentää työnantajan lakisääteistä velvollisuutta huolehtia työympäristön turvallisuudesta. Jokainen työntekijä on velvollinen noudattamaan annettuja ohjeita ja ilmoittamaan havaitsemistaan vaaroista viipymättä esimiehelle.",
        "tr": "Bu talimat depoda çalışan tüm işçiler ve ziyaretçiler için geçerlidir. Talimat, işverenin çalışma ortamının güvenliğini sağlama yolundaki yasal yükümlülüğünü tamamlar. Her çalışan verilen talimatlara uymak ve fark ettiği tehlikeleri derhal yöneticiye bildirmekle yükümlüdür."
      },
      {
        "fi": "Henkilönsuojaimet ovat pakollisia koko varastoalueella. Turvakengät, huomioliivi ja tarvittaessa kuulosuojaimet kuuluvat perusvarustukseen. Kypärää käytetään alueilla, joissa liikkuu trukkeja tai joissa tehdään nostoja. Rikkoutuneet suojavarusteet on vaihdettava välittömästi.",
        "tr": "Kişisel koruyucu donanım tüm depo alanında zorunludur. Güvenlik ayakkabısı, uyarı yeleği ve gerektiğinde kulak koruyucu temel donanıma dahildir. Forkliftlerin hareket ettiği veya kaldırma yapılan alanlarda baret kullanılır. Kırık koruyucu ekipman derhal değiştirilmelidir."
      },
      {
        "fi": "Trukin käyttö edellyttää kirjallista lupaa ja suoritettua koulutusta. Trukilla saa ajaa enintään kahdeksan kilometriä tunnissa, ja kuorma on pidettävä mahdollisimman alhaalla. Jalankulkijoiden ja trukkien reitit on merkitty lattiaan. Risteyskohdissa on hidastettava aina, myös silloin kun reitti näyttää tyhjältä.",
        "tr": "Forklift kullanımı yazılı izin ve tamamlanmış eğitim gerektirir. Forkliftle saatte en fazla sekiz kilometre hızla gidilebilir ve yük mümkün olduğunca alçak tutulmalıdır. Yayaların ve forkliftlerin güzergâhları zemine işaretlenmiştir. Kavşaklarda, yol boş görünse bile her zaman yavaşlanmalıdır."
      },
      {
        "fi": "Läheltä piti -tilanteet ja tapaturmat on kirjattava sähköiseen järjestelmään 24 tunnin kuluessa. Ilmoitus ei ole syytteen pelkoa vaan työkalu, jolla vastaavat vaarat voidaan poistaa ennen kuin ne johtavat vammaan. Ensiapu­piste sijaitsee lastauslaiturin vieressä, ja ensiavun antajat on merkitty työvuorolistaan.",
        "tr": "Ramak kala durumları ve kazalar 24 saat içinde elektronik sistemine kaydedilmelidir. Bildirim suçlanma korkusu değil, benzer tehlikelerin yaralanmaya yol açmadan önce ortadan kaldırılmasını sağlayan bir araçtır. İlk yardım noktası yükleme rampasının yanındadır ve ilk yardım verenler vardiya listesinde işaretlenmiştir."
      }
    ],
    "glossary": [
      {
        "fi": "työturvallisuus",
        "tr": "iş güvenliği"
      },
      {
        "fi": "lakisääteinen",
        "tr": "yasal, kanunla öngörülmüş"
      },
      {
        "fi": "velvollisuus",
        "tr": "yükümlülük"
      },
      {
        "fi": "noudattaa",
        "tr": "uymak"
      },
      {
        "fi": "viipymättä",
        "tr": "derhal, gecikmeden"
      },
      {
        "fi": "henkilönsuojain",
        "tr": "kişisel koruyucu donanım"
      },
      {
        "fi": "huomioliivi",
        "tr": "uyarı yeleği"
      },
      {
        "fi": "kuorma",
        "tr": "yük"
      },
      {
        "fi": "läheltä piti -tilanne",
        "tr": "ramak kala"
      },
      {
        "fi": "tapaturma",
        "tr": "kaza, iş kazası"
      },
      {
        "fi": "lastauslaituri",
        "tr": "yükleme rampası"
      }
    ],
    "questions": [
      {
        "id": "re-b2-3-q1",
        "type": "multiple-choice",
        "prompt": "Baret nerede zorunlu?",
        "options": [
          "Forklift ve kaldırma alanlarında",
          "Sadece ofiste",
          "Her yerde",
          "Sadece girişte"
        ],
        "answer": "Forklift ve kaldırma alanlarında",
        "explanation": "\"Kypärää käytetään alueilla, joissa liikkuu trukkeja tai joissa tehdään nostoja.\""
      },
      {
        "id": "re-b2-3-q2",
        "type": "true-false",
        "prompt": "Forkliftle saatte en fazla 8 km hızla gidilebilir.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "\"Trukilla saa ajaa enintään kahdeksan kilometriä tunnissa.\""
      },
      {
        "id": "re-b2-3-q3",
        "type": "multiple-choice",
        "prompt": "Kaza ve ramak kala bildirimi neden istenir?",
        "options": [
          "Benzer tehlikeleri önlemek için",
          "Suçlu bulmak için",
          "Sigorta için",
          "Vardiya planı için"
        ],
        "answer": "Benzer tehlikeleri önlemek için",
        "explanation": "\"Ilmoitus ei ole syytteen pelkoa vaan työkalu...\" = bildirim suçlanma korkusu değil, tehlikeleri önleme aracıdır."
      },
      {
        "id": "re-b2-3-q4",
        "type": "fill-blank",
        "prompt": "Bildirim ne kadar sürede yapılmalı?",
        "finnish": "Tapaturmat on kirjattava ___ tunnin kuluessa.",
        "answer": "24",
        "explanation": "\"24 tunnin kuluessa\" = 24 saat içinde."
      },
      {
        "id": "re-b2-3-q5",
        "type": "multiple-choice",
        "prompt": "İlk yardım noktası nerede?",
        "options": [
          "Yükleme rampasının yanında",
          "Kafede",
          "Giriş kapısında",
          "İkinci katta"
        ],
        "answer": "Yükleme rampasının yanında",
        "explanation": "\"Ensiapupiste sijaitsee lastauslaiturin vieressä.\""
      }
    ]
  },
  {
    "id": "re-b2-4",
    "level": "B2",
    "title": "Suomen koulujärjestelmä lyhyesti — Fin eğitim sistemi kısaca",
    "kind": "Bilgilendirici makale",
    "paragraphs": [
      {
        "fi": "Suomalainen koulutusjärjestelmä rakentuu perusopetukselle, joka alkaa sinä vuonna, jona lapsi täyttää seitsemän vuotta. Perusopetus kestää yhdeksän vuotta, ja se on maksutonta: opetus, oppikirjat ja kouluruoka sisältyvät siihen. Ennen perusopetusta lapsi voi osallistua varhaiskasvatukseen tai esiopetukseen.",
        "tr": "Fin eğitim sistemi, çocuğun yedi yaşını döldürduğu yıl başlayan temel eğitime dayanır. Temel eğitim dokuz yıl sürer ve ücretsizdir: öğretim, ders kitapları ve okul yemeği buna dahildir. Temel eğitimden önce çocuk erken çocukluk eğitimine veya okul öncesi eğitime katılabilir."
      },
      {
        "fi": "Perusopetuksen jälkeen nuori voi valita lukiokoulutuksen tai ammatillisen koulutuksen. Lukio valmentaa jatko-opintoihin ja päättyy ylioppilastutkintoon. Ammatillinen koulutus antaa ammattipätevyyden ja sisältää työharjoittelua. Molemmat väylät antavat jatko-opintokelpoisuuden korkeakouluihin.",
        "tr": "Temel eğitimden sonra genç, lise eğitimini veya mesleki eğitimi seçebilir. Lise, yükseköğrenime hazırlar ve ylioppilastutkinto (lise bitirme sınavı) ile sona erer. Mesleki eğitim bir meslek yeterliliği verir ve staj içerir. Her iki yol da yükseköğretim kurumlarına devam hakkı verir."
      },
      {
        "fi": "Korkeakoulujärjestelmä jakautuu yliopistoihin ja ammattikorkeakouluihin. Yliopistot painottavat tieteellistä tutkimusta, ammattikorkeakoulut työelämälähtöistä osaamista. Opettajankoulutus on Suomessa pitkä: luokanopettajilta vaaditaan yleensä maisterin tutkinto, ja opettajankoulutukseen on vaikea päästä.",
        "tr": "Yükseköğretim sistemi üniversiteler ve meslek yüksekokulları olarak ikiye ayrılır. Üniversiteler bilimsel araştırmaya, meslek yüksekokulları iş hayatına dayalı beceriye ağırlık verir. Öğretmen eğitimi Finlandiya'da uzundur: sınıf öğretmenlerinden genellikle yüksek lisans derecesi istenir ve öğretmen eğitimine girmek zordur."
      },
      {
        "fi": "Järjestelmää on kritisoitu muun muassa siitä, että koulumenestys on yhteydessä perheen taustaan. Vaikka perusopetus on maksutonta, harrastukset ja yksityinen tuki voivat lisätä eroja. Viime vuosina onkin keskusteltu siitä, miten oppimisen tukea voitaisiin kohdentaa nykyistä varhaisemmin.",
        "tr": "Sistem, okul başarısının ailenin geçmişiyle bağlantılı olması gibi konularda eleştirilmiştir. Temel eğitim ücretsiz olsa da hobiler ve özel destek farkları artırabilir. Son yıllarda öğrenme desteğinin şimdikinden daha erken nasıl yönlendirilebileceği tartışılıyor."
      }
    ],
    "glossary": [
      {
        "fi": "perusopetus",
        "tr": "temel eğitim"
      },
      {
        "fi": "maksuton",
        "tr": "ücretsiz"
      },
      {
        "fi": "varhaiskasvatus",
        "tr": "erken çocukluk eğitimi"
      },
      {
        "fi": "esiopetus",
        "tr": "okul öncesi eğitim"
      },
      {
        "fi": "lukiokoulutus",
        "tr": "lise eğitimi"
      },
      {
        "fi": "ammatillinen koulutus",
        "tr": "mesleki eğitim"
      },
      {
        "fi": "ylioppilastutkinto",
        "tr": "lise bitirme sınavı"
      },
      {
        "fi": "korkeakoulu",
        "tr": "yükseköğretim kurumu"
      },
      {
        "fi": "painottaa",
        "tr": "ağırlık vermek"
      },
      {
        "fi": "kohdentaa",
        "tr": "yönlendirmek, hedeflemek"
      }
    ],
    "questions": [
      {
        "id": "re-b2-4-q1",
        "type": "multiple-choice",
        "prompt": "Temel eğitim kaç yıl?",
        "options": [
          "9",
          "7",
          "12",
          "6"
        ],
        "answer": "9",
        "explanation": "\"Perusopetus kestää yhdeksän vuotta\" = dokuz yıl sürer."
      },
      {
        "id": "re-b2-4-q2",
        "type": "true-false",
        "prompt": "Temel eğitimde ders kitapları ve okul yemeği ücretsizdir.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "\"Opetus, oppikirjat ja kouluruoka sisältyvät siihen\" = öğretim, kitaplar ve yemek dahildir."
      },
      {
        "id": "re-b2-4-q3",
        "type": "multiple-choice",
        "prompt": "Lise eğitimi neyle sona erer?",
        "options": [
          "Ylioppilastutkinto",
          "Mesleki yeterlilik",
          "Yüksek lisans",
          "Staj"
        ],
        "answer": "Ylioppilastutkinto",
        "explanation": "\"Lukio ... päättyy ylioppilastutkintoon.\""
      },
      {
        "id": "re-b2-4-q4",
        "type": "fill-blank",
        "prompt": "Sınıf öğretmenlerinden hangi derece istenir?",
        "finnish": "Luokanopettajilta vaaditaan yleensä ___ tutkinto.",
        "answer": "maisterin",
        "explanation": "\"Maisterin tutkinto\" = yüksek lisans derecesi."
      },
      {
        "id": "re-b2-4-q5",
        "type": "multiple-choice",
        "prompt": "Metinde hangi eleştiri geçiyor?",
        "options": [
          "Okul başarısının aile geçmişiyle bağlantısı",
          "Öğretmenlerin sayısının azlığı",
          "Sınavların çok kolay olması",
          "Okulların çok pahalı olması"
        ],
        "answer": "Okul başarısının aile geçmişiyle bağlantısı",
        "explanation": "\"Koulumenestys on yhteydessä perheen taustaan\" = okul başarısı aile geçmişiyle bağlantılı."
      }
    ]
  },
  {
    "id": "re-c1-1",
    "level": "C1",
    "title": "Ikä ja kielenoppiminen: kriittisen kauden myytti",
    "kind": "Akademik metin",
    "paragraphs": [
      {
        "fi": "Käsitys siitä, että kielenoppiminen on mahdollista vain lapsuudessa, on sitkeä. Se perustuu osittain kriittisen kauden hypoteesiin, jonka mukaan hermoston muovautuvuus vähenee iän myötä siinä määrin, että natiivin kaltaisen ääntämyksen omaksuminen vaikeutuu merkittävästi. Hypoteesia tukee havainto, jonka mukaan myöhemmin aloittaneet oppijat saavuttavat harvemmin natiivin tasoa erityisesti äänteellisissä piirteissä.",
        "tr": "Dilin yalnızca çocuklukta öğrenilebileceği görüşü inatçıdır. Bu görüş kısmen, sinir sisteminin esnekliğinin yaşla birlikte azaldığı ve ana dili konuşuru gibi telaffuz edinmenin belirgin biçimde zorlaştığı savına dayanan kritik dönem hipotezine dayanır. Hipotezi, daha geç başlayan öğrencilerin özellikle ses özelliklerinde ana dili düzeyine daha seyrek ulaştığı gözlemi destekler."
      },
      {
        "fi": "Hypoteesin yleistäminen koko kielenoppimiseen on kuitenkin ongelmallista. Ääntäminen ja syntaksi kehittyvät eri tavoin, eikä tutkimus tue väitettä, jonka mukaan aikuinen ei voisi saavuttaa korkeaa kielitaitoa. Päinvastoin: aikuisilla on usein etuja, kuten vakiintuneet opiskelustrategiat, metakielellinen tietoisuus ja kyky hyödyntää kirjallista aineistoa järjestelmällisesti.",
        "tr": "Ancak hipotezin tüm dil öğrenimine genellenmesi sorunludur. Telaffuz ve sözdizimi farklı biçimlerde gelişir ve araştırma, bir yetişkinin yüksek dil yeterliği kazanamayacağı savını desteklemez. Tersine, yetişkinlerin genellikle avantajları vardır: yerleşik öğrenme stratejileri, üst dilsel farkındalık ve yazılı materyalden sistemli biçimde yararlanma yeteneği."
      },
      {
        "fi": "Yksilöllinen vaihtelu on joka tapauksessa suurempaa kuin ikäryhmien välinen vaihtelu. Oppimistuloksiin vaikuttavat altistuksen määrä ja laatu, motivaatio, koulutustausta sekä mahdollisuus käyttää kieltä merkityksellisissä tilanteissa. Maahanmuuttajien kohdalla ratkaisevaa ei ole pelkästään aloitusikä vaan se, kuinka pian ja kuinka paljon he pääsevät osallistumaan yhteisön toimintaan.",
        "tr": "Her durumda bireysel farklılık yaş grupları arasındaki farklılıktan büyüktür. Öğrenme sonuçlarını maruz kalmanın miktarı ve niteliği, motivasyon, eğitim geçmişi ve dili anlamlı durumlarda kullanma fırsatı etkiler. Göçmenler açısından belirleyici olan yalnızca başlama yaşı değil, topluluğun faaliyetlerine ne kadar hızlı ve ne kadar çok katılabildikleridir."
      },
      {
        "fi": "Pedagogisesti tästä seuraa, ettei aikuisille suunnattua kielikoulutusta ole mielekästä rakentaa puutteiden korjaamisen varaan. Tehokkaampaa on hyödyntää sitä, mitä aikuinen jo osaa: hän pystyy analysoimaan kielioppia, vertaamaan rakenteita äidinkieleensä ja ottamaan vastuun omasta edistymisestään. Kriittisen kauden sijaan huomio kannattaisi kohdistaa siihen, miten oppimiselle luodaan jatkuvuutta arjessa.",
        "tr": "Pedagojik olarak bundan şu sonuç çıkar: yetişkinlere yönelik dil eğitimini eksıklıkleri giderme üzerine kurmak anlamlı değildir. Daha etkili olan, yetişkinin zaten bildiklerinden yararlanmaktır: dil bilgisini çözümleyebilir, yapıları ana diliyle karşılaştırabilir ve kendi ilerlemesinin sorumluluğunu alabilir. Kritik dönem yerine dikkat, öğrenmenin günlük hayatta nasıl süreklilik kazanacağına çevrilmelidir."
      }
    ],
    "glossary": [
      {
        "fi": "sitkeä",
        "tr": "inatçı, dirençli"
      },
      {
        "fi": "muovautuvuus",
        "tr": "esneklik, şekillenebilirlik"
      },
      {
        "fi": "omaksuminen",
        "tr": "edinim"
      },
      {
        "fi": "äänteellinen",
        "tr": "sesle ilgili"
      },
      {
        "fi": "yleistäminen",
        "tr": "genelleme"
      },
      {
        "fi": "metakielellinen tietoisuus",
        "tr": "üst dilsel farkındalık"
      },
      {
        "fi": "altistus",
        "tr": "maruz kalma"
      },
      {
        "fi": "vaihtelu",
        "tr": "değişkenlik, farklılık"
      },
      {
        "fi": "pedagogisesti",
        "tr": "pedagojik olarak"
      },
      {
        "fi": "mielekäs",
        "tr": "anlamlı, mantıklı"
      },
      {
        "fi": "jatkuvuus",
        "tr": "süreklilik"
      }
    ],
    "questions": [
      {
        "id": "re-c1-1-q1",
        "type": "multiple-choice",
        "prompt": "Kritik dönem hipotezini destekleyen gözlem ne?",
        "options": [
          "Geç başlayanların ana dili telaffuzuna daha seyrek ulaşması",
          "Yetişkinlerin daha hızlı öğrenmesi",
          "Çocukların dil bilgisi çalışmaması",
          "Yetişkinlerin daha çok kitap okuması"
        ],
        "answer": "Geç başlayanların ana dili telaffuzuna daha seyrek ulaşması",
        "explanation": "Metin, geç başlayanların özellikle ses özelliklerinde ana dili düzeyine daha seyrek ulaştığını söyler."
      },
      {
        "id": "re-c1-1-q2",
        "type": "true-false",
        "prompt": "Yazar, yetişkinlerin yüksek dil yeterliği kazanamayacağını savunuyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "Yazar bunun tersini savunuyor: araştırma bu iddiayı desteklemiyor."
      },
      {
        "id": "re-c1-1-q3",
        "type": "multiple-choice",
        "prompt": "Metne göre yetişkinlerin avantajı ne?",
        "options": [
          "Üst dilsel farkındalık ve stratejiler",
          "Daha esnek sinir sistemi",
          "Daha çok boş zaman",
          "Daha iyi telaffuz"
        ],
        "answer": "Üst dilsel farkındalık ve stratejiler",
        "explanation": "\"Aikuisilla on usein etuja, kuten ... metakielellinen tietoisuus.\""
      },
      {
        "id": "re-c1-1-q4",
        "type": "fill-blank",
        "prompt": "Metne göre hangi fark daha büyük?",
        "finnish": "Yksilöllinen ___ on suurempaa kuin ikäryhmien välinen vaihtelu.",
        "answer": "vaihtelu",
        "explanation": "\"Yksilöllinen vaihtelu on ... suurempaa\" = bireysel farklılık daha büyüktür."
      },
      {
        "id": "re-c1-1-q5",
        "type": "multiple-choice",
        "prompt": "Yazarın pedagojik önerisi ne?",
        "options": [
          "Yetişkinin bildiklerinden yararlanmak",
          "Sadece telaffuza odaklanmak",
          "Çocuklar gibi öğretmek",
          "Dil bilgisini bırakmak"
        ],
        "answer": "Yetişkinin bildiklerinden yararlanmak",
        "explanation": "\"Tehokkaampaa on hyödyntää sitä, mitä aikuinen jo osaa.\""
      }
    ]
  },
  {
    "id": "re-c1-2",
    "level": "C1",
    "title": "Lausunto asemakaavan muutoksesta — İmar planı değişikliği görüşü",
    "kind": "Resmî görüş bildirisi",
    "paragraphs": [
      {
        "fi": "Kaupunkiympäristölautakunnalle: Kiitämme mahdollisuudesta lausua asemakaavan muutosehdotuksesta. Lausunnossamme keskitymme erityisesti korttelin 4312 suunnitteluratkaisuihin sekä niiden vaikutuksiin alueen virkistyskäytölle ja liikkumiselle.",
        "tr": "Şehir çevresi kuruluna: İmar planı değişiklik önerisi hakkında görüş bildirme fırsatı için teşekkür ederiz. Görüşümüzde özellikle 4312 numaralı adanın planlama çözümlerine ve bunların bölgenin rekreasyon kullanımı ile ulaşımına etkilerine odaklanıyoruz."
      },
      {
        "fi": "Ehdotuksessa esitetty rakennusoikeuden lisäys on perusteltu, mikäli samanaikaisesti varmistetaan riittävä määrä kohtuuhintaisia vuokra-asuntoja. Pelkkä kerrosalan kasvattaminen ei ratkaise asuntopulaa, jos toteutus painottuu omistusasuntoihin. Edellytämme, että jatkosuunnittelussa esitetään konkreettiset asuntotyyppijakaumaa koskevat tavoitteet.",
        "tr": "Önerideki inşaat hakkı artışı, aynı zamanda yeterli sayıda uygun fiyatlı kiralık konut sağlanması koşuluyla gerekçelendirilebilir. Uygulama sahiplik konutlarına ağırlık verirse, yalnızca kat alanını artırmak konut sıkıntısını çözmez. Sonraki planlamada konut tipi dağılımına ilişkin somut hedefler sunulmasını talep ediyoruz."
      },
      {
        "fi": "Liikennejärjestelyjen osalta pidämme valitettavana, että pyöräväylän linjausta on siirretty puistoalueen halki. Ratkaisu heikentää virkistysalueen yhtenäisyyttä eikä ole linjassa kaupungin oman liikennesuunnitelman kanssa. Esitämme, että vaihtoehtoista linjausta selvitetään vielä ennen kaavan hyväksymistä, ja että vaikutukset arvioidaan erikseen.",
        "tr": "Ulaşım düzenlemeleri açısından bisiklet yolunun park alanının ortasından geçirilmesini üzüntüyle karşılıyoruz. Bu çözüm rekreasyon alanının bütünlüğünü zayıflatıyor ve şehrin kendi ulaşım planıyla uyumlu değil. Planın kabulünden önce alternatif güzergâhın araştırılmasını ve etkilerin ayrıca değerlendirilmesini öneriyoruz."
      },
      {
        "fi": "Kannatamme esitystä siltä osin, että alueen päiväkodille varataan tontti. Pidämme kuitenkin välttämättömänä, että varaus kirjataan kaavamääräykseen eikä jää ainoastaan selostuksen tasolle. Lisäksi toivomme, että asukkaiden kuuleminen järjestetään uudelleen ennen ehdotuksen viemistä lautakunnan päätettäväksi.",
        "tr": "Bölgen kreşine arsa ayrılması yönüyle öneriyi destekliyoruz. Ancak ayrılan yerin yalnızca açıklama düzeyinde kalmayıp plan hükmüne yazılmasını zorunlu görüyoruz. Ayrıca öneri kurula sunulmadan önce sakinlerin yeniden dinlenmesini rica ediyoruz."
      }
    ],
    "glossary": [
      {
        "fi": "lausunto",
        "tr": "görüş bildirisi, resmî görüş"
      },
      {
        "fi": "lautakunta",
        "tr": "kurul, belediye komisyonu"
      },
      {
        "fi": "asemakaava",
        "tr": "imar planı"
      },
      {
        "fi": "kortteli",
        "tr": "ada (şehir bloğu)"
      },
      {
        "fi": "virkistyskäyttö",
        "tr": "rekreasyon kullanımı"
      },
      {
        "fi": "rakennusoikeus",
        "tr": "inşaat hakkı"
      },
      {
        "fi": "perusteltu",
        "tr": "gerekçelendirilmiş, yerinde"
      },
      {
        "fi": "edellyttää",
        "tr": "gerektirmek, talep etmek"
      },
      {
        "fi": "valitettava",
        "tr": "üzücü, esef verici"
      },
      {
        "fi": "kaavamääräys",
        "tr": "plan hükmü"
      },
      {
        "fi": "kuuleminen",
        "tr": "dinleme, istişare"
      }
    ],
    "questions": [
      {
        "id": "re-c1-2-q1",
        "type": "multiple-choice",
        "prompt": "İnşaat hakkı artışı hangi koşulla destekleniyor?",
        "options": [
          "Uygun fiyatlı kiralık konut sağlanırsa",
          "Bina daha yüksek olursa",
          "Park kaldırılırsa",
          "Otopark artırılırsa"
        ],
        "answer": "Uygun fiyatlı kiralık konut sağlanırsa",
        "explanation": "\"Mikäli samanaikaisesti varmistetaan riittävä määrä kohtuuhintaisia vuokra-asuntoja.\""
      },
      {
        "id": "re-c1-2-q2",
        "type": "true-false",
        "prompt": "Görüş, bisiklet yolunun parktan geçmesini onaylıyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Pidämme valitettavana, että pyöräväylän linjausta on siirretty puistoalueen halki\" = bunu üzüntüyle karşılıyoruz."
      },
      {
        "id": "re-c1-2-q3",
        "type": "multiple-choice",
        "prompt": "Kreş arsası için temel talep ne?",
        "options": [
          "Plan hükmüne yazılması",
          "Daha büyük olması",
          "Özel şirkete verilmesi",
          "Kaldırılması"
        ],
        "answer": "Plan hükmüne yazılması",
        "explanation": "\"Varaus kirjataan kaavamääräykseen eikä jää ainoastaan selostuksen tasolle.\""
      },
      {
        "id": "re-c1-2-q4",
        "type": "fill-blank",
        "prompt": "Görüş sonunda ne isteniyor?",
        "finnish": "Toivomme, että asukkaiden ___ järjestetään uudelleen.",
        "answer": "kuuleminen",
        "explanation": "\"Asukkaiden kuuleminen järjestetään uudelleen\" = sakinlerin yeniden dinlenmesi."
      },
      {
        "id": "re-c1-2-q5",
        "type": "multiple-choice",
        "prompt": "Metnin tonu nedir?",
        "options": [
          "Saygılı ama eleştirel",
          "Tamamen reddeden",
          "Kayıtsız",
          "Şakacı"
        ],
        "answer": "Saygılı ama eleştirel",
        "explanation": "Metin teşekkür eder, bazı noktaları destekler, bazılarını gerekçeyle eleştirir."
      }
    ]
  },
  {
    "id": "re-c2-1",
    "level": "C2",
    "title": "Järven muisto — Gölün hatırası",
    "kind": "Edebi metin",
    "paragraphs": [
      {
        "fi": "Se kesä jäi mieleeni enemmän hiljaisuutena kuin tapahtumina. Järvi oli aamuisin kuin peili, jota joku oli juuri hengittänyt: pinnalla lepäsi ohut utu, ja vastarannan kuuset seisoivat vedessä väärinpäin. Muistan, miten isä seisoi laiturilla selkä minuun päin eikä sanonut mitään. Silloin en vielä ymmärtänyt, että hiljaisuuskin voi olla tapa puhua.",
        "tr": "O yaz bende olaylardan çok sessizlik olarak kaldı. Göl sabahları sanki biri az önce üflemiş gibi aynaydı: yüzeyde ince bir sis yatıyordu ve karşı kıyıdaki ladinler suda ters duruyordu. Babamın iskelede bana sırtı dönük durduğunu ve hiçbir şey söylemediğini hatırlıyorum. O zaman sessizliğin de bir konuşma biçimi olabileceğini henüz anlamamıştım."
      },
      {
        "fi": "Myöhemmin, kun muutin etelään, järven muisto alkoi muuttua kuviksi, joita katselin kuin vierasta valokuvaa. Kaipasin pintaa, jonka saattoi rikkoa kädellä. Kaipasin tuoksua, jossa oli sammalta, kalaa ja kylmää savea. En kaivannut itse maisemaa vaan sitä tapaa, jolla maisema katsoi minua: vaativasti ja armollisesti yhtä aikaa, ikään kuin olisin kuulunut siihen ilman mitään ansioita.",
        "tr": "Daha sonra güneye taşındığımda gölün hatırası, yabancı bir fotoğraf gibi baktığım görüntülere dönüşmeye başladı. Elimle bozabileceğim bir yüzeyi özlüyordum. Yosun, balık ve soğuk kil kokusunu özlüyordum. Manzaranın kendisini değil, manzaranın bana bakış biçimini özlüyordum: aynı anda hem talepkâr hem bağışlayıcı, sanki hiçbir liyakatim olmadan oraya aitmişim gibi."
      },
      {
        "fi": "Vuosia myöhemmin palasin. Ranta oli rakennettu täyteen: laituri oli korvattu betoniportailla, ja entisen nuotion paikalla seisoi kyltti, joka kielsi tulentekemisen. Tunsin ensin pettymystä, sitten häpeää pettymyksestäni. Kuka minä olin vaatimaan, että maisema pysyisi muuttumattomana, kun minä itse olin muuttunut enemmän kuin olisin halunnut myöntää?",
        "tr": "Yıllar sonra döndüm. Kıyı baştan sona yapılaşmıştı: iskele beton merdivenlerle değiştirilmiş, eski ateş yerinde ateş yakmayı yasaklayan bir tabela duruyordu. Önce hayal kırıklığı, sonra bu hayal kırıklığından utanç duydum. Ben kendim, kabul etmek istediğimden çok daha fazla değişmişken, manzaranın değişmemesini istemeye kimdim?"
      },
      {
        "fi": "Illalla istuin uusilla portailla ja kuuntelin, miten vesi löi rantaan samassa tahdissa kuin lapsuudessa. Ääni ei ollut muuttunut lainkaan. Se ei lohduttanut eikä syyttänyt. Se vain jatkoi, välinpitämättömänä kaikesta siitä merkityksestä, jota me siihen olimme vuosien varrella kaataneet.",
        "tr": "Akşam yeni merdivenlerde oturdum ve suyun kıyıya çocukluktaki aynı ritimle vurduğunu dinledim. Ses hiç değişmemişti. Beni ne teselli etti ne suçladı. Yalnızca devam etti; yıllar boyunca ona yüklediğimiz bütün anlamlara kayıtsız kalarak."
      }
    ],
    "glossary": [
      {
        "fi": "utu",
        "tr": "sis, pus"
      },
      {
        "fi": "kuusi",
        "tr": "ladin",
        "note": "kuusi ayrıca \"altı\" demektir; bağlam ayırır."
      },
      {
        "fi": "laituri",
        "tr": "iskele"
      },
      {
        "fi": "armollisesti",
        "tr": "bağışlayıcı biçimde"
      },
      {
        "fi": "ansio",
        "tr": "liyakat, hak ediş"
      },
      {
        "fi": "nuotio",
        "tr": "ateş, kamp ateşi"
      },
      {
        "fi": "häpeä",
        "tr": "utanç"
      },
      {
        "fi": "myöntää",
        "tr": "kabul etmek"
      },
      {
        "fi": "lohduttaa",
        "tr": "teselli etmek"
      },
      {
        "fi": "välinpitämätön",
        "tr": "kayıtsız"
      },
      {
        "fi": "kaataa",
        "tr": "dökmek, yıkmak",
        "note": "kaataa merkitystä = anlam yüklemek (mecaz)."
      }
    ],
    "questions": [
      {
        "id": "re-c2-1-q1",
        "type": "multiple-choice",
        "prompt": "Anlatıcı o yazı neden sessizlik olarak hatırlıyor?",
        "options": [
          "Babasıyla sessizlik içinde iletişim kurduğu için",
          "Göl çok gürültülü olduğu için",
          "Hiçbir şey yaşanmadığı için",
          "O yaz hastalandığı için"
        ],
        "answer": "Babasıyla sessizlik içinde iletişim kurduğu için",
        "explanation": "Metin, babasının hiçbir şey söylemediğini ve sessizliğin de bir konuşma biçimi olabileceğini anlatır."
      },
      {
        "id": "re-c2-1-q2",
        "type": "true-false",
        "prompt": "Anlatıcı güneye taşındıktan sonra manzarayı değil, manzaranın ona bakışını özledi.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Doğru",
        "explanation": "\"En kaivannut itse maisemaa vaan sitä tapaa, jolla maisema katsoi minua.\""
      },
      {
        "id": "re-c2-1-q3",
        "type": "multiple-choice",
        "prompt": "Yıllar sonra döndüğünde ne buldu?",
        "options": [
          "Yapılaşmış bir kıyı",
          "Hiç değişmemiş bir kıyı",
          "Kurumuş bir göl",
          "Yeni bir ev"
        ],
        "answer": "Yapılaşmış bir kıyı",
        "explanation": "\"Ranta oli rakennettu täyteen\" = kıyı baştan sona yapılaşmıştı."
      },
      {
        "id": "re-c2-1-q4",
        "type": "fill-blank",
        "prompt": "Metnin sonunda ses nasıl niteleniyor?",
        "finnish": "Se vain jatkoi, ___ kaikesta siitä merkityksestä.",
        "answer": "välinpitämättömänä",
        "explanation": "\"Välinpitämättömänä kaikesta merkityksestä\" = bütün anlama kayıtsız kalarak."
      },
      {
        "id": "re-c2-1-q5",
        "type": "multiple-choice",
        "prompt": "Metnin ana teması hangisi?",
        "options": [
          "Değişim, hafıza ve sahiplenme",
          "Balıkçılık ekonomisi",
          "Kentsel planlama",
          "Aile içi çatışma"
        ],
        "answer": "Değişim, hafıza ve sahiplenme",
        "explanation": "Anlatı, değişen manzara karşısında hafıza ve sahiplenme duygusunu sorgular."
      }
    ]
  },
  {
    "id": "re-c2-2",
    "level": "C2",
    "title": "Yksityisyys ei ole etuoikeus vaan edellytys",
    "kind": "Tartışmacı deneme",
    "paragraphs": [
      {
        "fi": "Väite, jonka mukaan yksityisyydestä huolehtiminen on merkki siitä, ettei henkilöllä ole mitään salattavaa, on retorisesti tehokas mutta loogisesti kömpelö. Se siirtää todistustaakan väärälle osapuolelle: ikään kuin oikeus yksityisyyteen olisi ansaittava osoittamalla nuhteettomuutensa. Yksityisyys ei kuitenkaan ole palkinto hyvästä käytöksestä vaan edellytys sille, että ihminen voi ylipäätään muodostaa mielipiteitä vapaasti.",
        "tr": "Mahremiyyteen özen göstermenin, kişinin saklayacak bir şeyi olmadığının işareti olduğu savı retorik olarak etkili ama mantıksal olarak sakattır. İspat yükünü yanlış tarafa kaydırır: sanki mahremiyet hakkı, kusursuzluğunu kanıtlayarak hak edilmesi gereken bir şeymiş gibi. Oysa mahremiyet iyi davranışın ödülü değil, insanın görüşlerini özgürce oluşturabilmesinin ön koşuludur."
      },
      {
        "fi": "Digitaalinen valvonta ei toimi kuten valvontakamera kaupassa. Se ei tallenna vain sitä, mitä teemme, vaan myös sen, keitä olemme ja keitä saatamme tulevaisuudessa olla. Kun käyttäytymisdataa yhdistellään yli palvelurajojen, syntyy profiileja, joita yksittäinen ihminen ei voi tarkistaa saati oikaista. Tässä mielessä valvonnan ongelma ei ole salailu vaan epäsymmetria: tiedon kerääjä tuntee kohteen, mutta kohde ei tunne kerääjää.",
        "tr": "Dijital gözetim marketteiğindeki güvenlik kamerası gibi çalışmaz. Yalnızca ne yaptığımızı değil, kim olduğumuzu ve gelecekte kim olabileceğimizi de kaydeder. Davranış verisi hizmet sınırları arasında birleştirildiğinde, tek bir insanın denetleyemeyeceği, düzeltmesi bir yana, profiller oluşur. Bu anlamda gözetimin sorunu saklama değil asimetridir: veriyi toplayan özneyi tanır ama özne toplayanı tanımaz."
      },
      {
        "fi": "On totta, että yhteiskunta tarvitsee tietoa. Verotusta, terveydenhuoltoa ja rikostorjuntaa ei voi hoitaa sokkona. Vastakkainasettelu yksityisyyden ja turvallisuuden välillä on kuitenkin usein keinotekoinen: kysymys ei ole siitä, saako tietoa kerätä, vaan siitä, kuka sitä saa käyttää, mihin tarkoitukseen ja millä valvonnalla. Laadukas lainsäädäntö ei valitse näiden välillä vaan asettaa molemmille rajat.",
        "tr": "Toplumun bilgiye ihtiyaç duyduğu doğrudur. Vergilendirme, sağlık hizmeti ve suçla mücadele gözü kapalı yürütülemez. Ancak mahremiyet ile güvenlik arasındaki karşıtlık çoğu zaman yapaydır: soru, bilginin toplanıp toplanamayacağı değil, kimin hangi amaçla ve hangi denetimle kullanabileceğidir. Nitelikli mevzuat bu ikişi arasında seçim yapmaz, her ikişine de sınır koyar."
      },
      {
        "fi": "Siksi keskustelu olisi siirrettävä periaatteista käytäntöön. Tarvitaan ymmärrettäviä ilmoituksia siitä, mitä tietoja kerätään, todellisia vaihtoehtoja suostumukselle ja riippumatonta valvontaa, jolla on resurssit puuttua väärinkäytöksiin. Muuten yksityisyydensuoja jää julistukseksi, joka kaunistaa paperia mutta ei suojaa ketään. Ja se, joka uskoo, ettei hänellä ole mitään salattavaa, unohtaa, että hänen tulevaisuutensa ei ole vielä hänen tiedossaan.",
        "tr": "Bu yüzden tartışma ilkelerden uygulamaya taşınmalıdır. Hangi verilerin toplandığına dair anlaşılır bildirimler, rıza için gerçek alternatifler ve kötüye kullanıma müdahale edecek kaynaklara sahip bağımsız denetim gerekir. Aksi halde mahremiyet koruması, kâğıdı güzelleştiren ama kimseyi korumayan bir bildiri olarak kalır. Saklayacak bir şeyi olmadığına inanan kişi ise geleceğinin henüz kendi bilgisinde olmadığını unutur."
      }
    ],
    "glossary": [
      {
        "fi": "väite",
        "tr": "sav, iddia"
      },
      {
        "fi": "kömpelö",
        "tr": "sakar, beceriksiz"
      },
      {
        "fi": "todistustaakka",
        "tr": "ispat yükü"
      },
      {
        "fi": "nuhteettomuus",
        "tr": "kusursuzluk, lekesizlik"
      },
      {
        "fi": "valvonta",
        "tr": "gözetim, denetim"
      },
      {
        "fi": "yhdistellä",
        "tr": "birleştirmek"
      },
      {
        "fi": "saati",
        "tr": "bir yana, hele"
      },
      {
        "fi": "epäsymmetria",
        "tr": "asimetri"
      },
      {
        "fi": "vastakkainasettelu",
        "tr": "karşıtlık, kutuplaştırma"
      },
      {
        "fi": "keinotekoinen",
        "tr": "yapay"
      },
      {
        "fi": "riippumaton",
        "tr": "bağımsız"
      },
      {
        "fi": "julistus",
        "tr": "bildiri, deklarasyon"
      }
    ],
    "questions": [
      {
        "id": "re-c2-2-q1",
        "type": "multiple-choice",
        "prompt": "Yazar \"saklayacak bir şeyi yok\" savını neden zayıf buluyor?",
        "options": [
          "İspat yükünü yanlış tarafa kaydırdığı için",
          "Çok kısa olduğu için",
          "Bilimsel olmadığı için",
          "Kimse kullanmadığı için"
        ],
        "answer": "İspat yükünü yanlış tarafa kaydırdığı için",
        "explanation": "\"Se siirtää todistustaakan väärälle osapuolelle.\""
      },
      {
        "id": "re-c2-2-q2",
        "type": "true-false",
        "prompt": "Yazar, mahremiyet ile güvenliğin her zaman gerçek bir çatışma olduğunu düşünüyor.",
        "options": [
          "Doğru",
          "Yanlış"
        ],
        "answer": "Yanlış",
        "explanation": "\"Vastakkainasettelu ... on kuitenkin usein keinotekoinen\" = karşıtlık çoğu zaman yapaydır."
      },
      {
        "id": "re-c2-2-q3",
        "type": "multiple-choice",
        "prompt": "Yazara göre gözetimin temel sorunu ne?",
        "options": [
          "Asimetri",
          "Teknoloji maliyeti",
          "Veri miktarı",
          "Yavaşlık"
        ],
        "answer": "Asimetri",
        "explanation": "\"Valvonnan ongelma ei ole salailu vaan epäsymmetria.\""
      },
      {
        "id": "re-c2-2-q4",
        "type": "fill-blank",
        "prompt": "Metne göre mevzuat ne yapmalı?",
        "finnish": "Laadukas lainsäädäntö asettaa molemmille ___.",
        "answer": "rajat",
        "explanation": "\"Asettaa molemmille rajat\" = her ikişine de sınır koyar."
      },
      {
        "id": "re-c2-2-q5",
        "type": "multiple-choice",
        "prompt": "Son paragrafta hangi somut önlem istenmiyor?",
        "options": [
          "Veri toplamanın tamamen yasaklanması",
          "Anlaşılır bildirimler",
          "Rıza için gerçek alternatifler",
          "Bağımsız denetim"
        ],
        "answer": "Veri toplamanın tamamen yasaklanması",
        "explanation": "Yazar tam yasak istemiyor; bildirim, rıza alternatifleri ve denetim istiyor."
      }
    ]
  }
]

// B1-B2 okuma metinleri sona eklenir.
readingTexts.push(...readingB1B2Texts)
