import type { SpeakingScenario } from '../types'

export const speakingScenarios: SpeakingScenario[] = [
  {
    "id": "sp-a1-1",
    "level": "A1",
    "title": "Kendini tanıtma",
    "setting": "Yeni bir kursta tanıştığın Liisa ile ilk kez konuşuyorsun. Kısa cümlelerle kendini tanıtacaksın.",
    "goal": "Adını, memleketini, ne kadar süredir Finlandiya’da yaşadığını ve mesleğini söylemek.",
    "steps": [
      {
        "ai": "Hei! Minä olen Liisa. Mikä sinun nimesi on?",
        "hintTr": "Adını söyle: «Minä olen ...» veya «Minun nimeni on ...».",
        "sampleAnswerFi": "Hei Liisa! Minä olen Emre. Hauska tutustua.",
        "sampleAnswerTr": "Merhaba Liisa! Ben Emre. Tanıştığımıza memnun oldum."
      },
      {
        "ai": "Hauska tutustua, Emre! Mistä sinä olet kotoisin?",
        "hintTr": "Ülkeni ve şehrini söyle: «Minä olen kotoisin ...».",
        "sampleAnswerFi": "Minä olen kotoisin Turkista, Istanbulista.",
        "sampleAnswerTr": "Türkiye’den, İstanbul’dan geliyorum."
      },
      {
        "ai": "Kuinka kauan sinä olet asunut Suomessa?",
        "hintTr": "Süreyi söyle: «Olen asunut Suomessa ... vuotta».",
        "sampleAnswerFi": "Minä olen asunut Suomessa kaksi vuotta.",
        "sampleAnswerTr": "Finlandiya’da iki yıldır yaşıyorum."
      },
      {
        "ai": "Mitä sinä teet työksesi?",
        "hintTr": "Mesleğini söyle: «Minä olen ...» veya «Minä työskentelen ...».",
        "sampleAnswerFi": "Minä olen insinööri. Minä työskentelen eräässä yrityksessä Helsingissä.",
        "sampleAnswerTr": "Ben mühendisim. Helsinki’de bir şirkette çalışıyorum."
      },
      {
        "ai": "Mitä kieliä sinä puhut?",
        "hintTr": "Dillerini ve Fince seviyeni söyle: «Minä puhun vähän suomea».",
        "sampleAnswerFi": "Minä puhun turkkia, englantia ja vähän suomea. Minä opiskelen suomea joka päivä.",
        "sampleAnswerTr": "Türkçe, İngilizce ve biraz Fince konuşuyorum. Her gün Fince çalışıyorum."
      },
      {
        "ai": "Hienoa! Tervetuloa kurssille. Nähdään myöhemmin!",
        "hintTr": "Teşekkür et ve vedalaş.",
        "sampleAnswerFi": "Kiitos paljon! Nähdään!",
        "sampleAnswerTr": "Çok teşekkürler! Görüşürüz!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minä olen ...",
        "tr": "Ben ..."
      },
      {
        "fi": "Hauska tutustua.",
        "tr": "Tanıştığımıza memnun oldum."
      },
      {
        "fi": "Mistä sinä olet kotoisin?",
        "tr": "Nerelisin?"
      },
      {
        "fi": "Minä asun Helsingissä.",
        "tr": "Helsinki’de yaşıyorum."
      },
      {
        "fi": "Kiitos, nähdään!",
        "tr": "Teşekkürler, görüşürüz!"
      }
    ]
  },
  {
    "id": "sp-a1-2",
    "level": "A1",
    "title": "Komşuyla tanışma",
    "setting": "Yeni taşındığın binada komşun Matti kapını çalıyor. Ona kendini tanıtacak ve yardım teklifini değerlendireceksin.",
    "goal": "Taşındığını söylemek, yardım kabul etmek ve saat/kat bilgisi vermek.",
    "steps": [
      {
        "ai": "Hei! Sinä muutit varmaan viime viikolla? Minä olen naapurisi Matti.",
        "hintTr": "Selamla, taşındığını doğrula ve adını söyle.",
        "sampleAnswerFi": "Hei Matti! Kyllä, minä muutin viime viikolla. Minä olen Emre.",
        "sampleAnswerTr": "Merhaba Matti! Evet, geçen hafta taşındım. Ben Emre."
      },
      {
        "ai": "Tervetuloa taloon! Miten muutto sujui?",
        "hintTr": "Kısaca anlat: «Muutto sujui hyvin, mutta ...».",
        "sampleAnswerFi": "Kiitos! Muutto sujui hyvin, mutta minulla on vielä paljon laatikoita.",
        "sampleAnswerTr": "Teşekkürler! Taşınma iyi geçti ama hâlâ çok kutum var."
      },
      {
        "ai": "Tarvitsetko sinä apua? Minä voin auttaa.",
        "hintTr": "Yardımı kabul et: «Kyllä, kiitos. Voisitko sinä auttaa minua?».",
        "sampleAnswerFi": "Kyllä, kiitos! Voisitko sinä auttaa minua? Minulla on raskas sohva.",
        "sampleAnswerTr": "Evet, teşekkürler! Bana yardım edebilir misin? Ağır bir koltuk var."
      },
      {
        "ai": "Totta kai. Missä sinä asut?",
        "hintTr": "Kat ve daire numarası ver: «Minä asun toisessa kerroksessa, asunto numero ...».",
        "sampleAnswerFi": "Minä asun toisessa kerroksessa, asunto numero viisi.",
        "sampleAnswerTr": "İkinci katta, beş numaralı dairede oturuyorum."
      },
      {
        "ai": "Selvä. Minä tulen kello viisi. Sopiiko sinulle kello viisi?",
        "hintTr": "Saati onayla: «Kello viisi sopii hyvin».",
        "sampleAnswerFi": "Kello viisi sopii hyvin. Nähdään silloin!",
        "sampleAnswerTr": "Saat beş uygun. O zaman görüşürüz!"
      },
      {
        "ai": "Hienoa! Jos sinulla on kysymyksiä talosta, koputa minun oveeni.",
        "hintTr": "Teşekkür et ve nezaket göster.",
        "sampleAnswerFi": "Kiitos, se on ystävällistä. Nähdään kello viisi!",
        "sampleAnswerTr": "Teşekkürler, çok naziksiniz. Saat beşte görüşürüz!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minä muutin viime viikolla.",
        "tr": "Geçen hafta taşındım."
      },
      {
        "fi": "Tarvitsetko sinä apua?",
        "tr": "Yardıma ihtiyacın var mı?"
      },
      {
        "fi": "Voisitko sinä auttaa minua?",
        "tr": "Bana yardım edebilir misin?"
      },
      {
        "fi": "Minä asun toisessa kerroksessa.",
        "tr": "İkinci katta oturuyorum."
      },
      {
        "fi": "Sopiiko sinulle kello viisi?",
        "tr": "Saat beş uygun mu?"
      }
    ]
  },
  {
    "id": "sp-a1-3",
    "level": "A1",
    "title": "Süpermarkette alışveriş",
    "setting": "Market görevlisi yardım teklif ediyor. Reyonları soracak, alışverişini tamamlayacak ve ödeme yapacaksın.",
    "goal": "Ürünlerin yerini sormak, fiyat sormak ve kartla ödemek.",
    "steps": [
      {
        "ai": "Hei! Voinko minä auttaa sinua?",
        "hintTr": "Yardım iste ve ürün sor: «Missä ... on?».",
        "sampleAnswerFi": "Kyllä kiitos. Anteeksi, missä maito on?",
        "sampleAnswerTr": "Evet lütfen. Affedersiniz, süt nerede?"
      },
      {
        "ai": "Maito on tuolla, leipäosaston vieressä.",
        "hintTr": "Teşekkür et, sonra ekmeği sor.",
        "sampleAnswerFi": "Kiitos! Ja missä leipä on?",
        "sampleAnswerTr": "Teşekkürler! Peki ekmek nerede?"
      },
      {
        "ai": "Leipä on tuossa hyllyssä. Tarvitsetko sinä muuta?",
        "hintTr": "Başka ihtiyaçlarını söyle: «Minä tarvitsen myös ...».",
        "sampleAnswerFi": "Minä tarvitsen myös kahvia ja kaksi omenaa.",
        "sampleAnswerTr": "Ayrıca kahve ve iki elmaya ihtiyacım var."
      },
      {
        "ai": "Selvä. Kassa on edessä. Hyvää päivänjatkoa!",
        "hintTr": "Kassaya git ve fiyatı sor: «Paljonko se maksaa?».",
        "sampleAnswerFi": "Kiitos! Anteeksi, paljonko nämä omenat maksavat?",
        "sampleAnswerTr": "Teşekkürler! Affedersiniz, bu elmalar ne kadar?"
      },
      {
        "ai": "Omenat maksavat kaksi euroa. Maksatko sinä kortilla vai käteisellä?",
        "hintTr": "Ödeme yöntemini söyle: «Minä maksan kortilla».",
        "sampleAnswerFi": "Minä maksan kortilla. Tässä on korttini.",
        "sampleAnswerTr": "Kartla ödüyorum. Kartım burada."
      },
      {
        "ai": "Kiitos! Tässä on kuitti. Hyvää päivänjatkoa!",
        "hintTr": "Karşılık ver: «Kiitos samoin!».",
        "sampleAnswerFi": "Kiitos samoin! Näkemiin!",
        "sampleAnswerTr": "Size de teşekkürler! Hoşça kalın!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Missä maito on?",
        "tr": "Süt nerede?"
      },
      {
        "fi": "Paljonko se maksaa?",
        "tr": "Ne kadar?"
      },
      {
        "fi": "Minä tarvitsen myös ...",
        "tr": "Ayrıca ... ihtiyacım var."
      },
      {
        "fi": "Minä maksan kortilla.",
        "tr": "Kartla ödüyorum."
      },
      {
        "fi": "Kiitos samoin!",
        "tr": "Size de teşekkürler!"
      }
    ]
  },
  {
    "id": "sp-a1-4",
    "level": "A1",
    "title": "Kafede sipariş verme",
    "setting": "Şehir merkezindeki küçük bir kafedesin. Garson siparişini alıyor; içecek ve yiyecek seçeceksin.",
    "goal": "Kahve boyutu, yiyecek ve paket servis tercihini söylemek.",
    "steps": [
      {
        "ai": "Hei, tervetuloa! Mitä sinä haluaisit?",
        "hintTr": "Sipariş ver: «Minä haluaisin yhden kahvin».",
        "sampleAnswerFi": "Hei! Minä haluaisin yhden kahvin.",
        "sampleAnswerTr": "Merhaba! Bir kahve istiyorum."
      },
      {
        "ai": "Haluatko sinä pienen vai ison kahvin?",
        "hintTr": "Boy seç: «Pieni kahvi, kiitos» veya «Iso kahvi, kiitos».",
        "sampleAnswerFi": "Pieni kahvi, kiitos.",
        "sampleAnswerTr": "Küçük kahve, lütfen."
      },
      {
        "ai": "Haluatko sinä jotain syötävää? Meillä on pullaa ja voileipiä.",
        "hintTr": "Yiyecek iste: «Kyllä, minä ottaisin yhden ...».",
        "sampleAnswerFi": "Kyllä, minä ottaisin yhden pullan.",
        "sampleAnswerTr": "Evet, bir çörek alırdım."
      },
      {
        "ai": "Selvä. Yhteensä viisi euroa. Maksatko sinä kortilla?",
        "hintTr": "Onayla ve ödemeyi söyle.",
        "sampleAnswerFi": "Kyllä, minä maksan kortilla.",
        "sampleAnswerTr": "Evet, kartla ödüyorum."
      },
      {
        "ai": "Kiitos. Haluatko sinä juoda kahvin täällä vai otatko sinä sen mukaan?",
        "hintTr": "Paket mi, burada mı: «Minä otan sen mukaan».",
        "sampleAnswerFi": "Minä otan sen mukaan, kiitos.",
        "sampleAnswerTr": "Yanıma alacağım, teşekkürler."
      },
      {
        "ai": "Hetkinen, kahvi tulee kohta. Tässä on kuitti.",
        "hintTr": "Teşekkür et ve iyi günler dile.",
        "sampleAnswerFi": "Kiitos paljon! Hauskaa päivää!",
        "sampleAnswerTr": "Çok teşekkürler! İyi günler!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minä haluaisin ...",
        "tr": "... istiyorum (kibar)."
      },
      {
        "fi": "Pieni kahvi, kiitos.",
        "tr": "Küçük kahve, lütfen."
      },
      {
        "fi": "Minä ottaisin yhden pullan.",
        "tr": "Bir çörek alırdım."
      },
      {
        "fi": "Minä otan sen mukaan.",
        "tr": "Yanıma alacağım."
      },
      {
        "fi": "Hauskaa päivää!",
        "tr": "İyi günler!"
      }
    ]
  },
  {
    "id": "sp-a1-5",
    "level": "A1",
    "title": "Telefonla arama",
    "setting": "Bir şirketi arıyorsun. Sekreter, aradığın kişinin yerinde olmadığını söylüyor; mesaj bırakacaksın.",
    "goal": "Kendini tanıtmak, mesaj bırakmak ve telefon numarası vermek.",
    "steps": [
      {
        "ai": "Hyvää päivää, yritys Mustola. Kuinka voin auttaa?",
        "hintTr": "Kimi aradığını söyle: «Minä haluaisin puhua ... kanssa».",
        "sampleAnswerFi": "Hyvää päivää. Minä haluaisin puhua Marja Virtasen kanssa.",
        "sampleAnswerTr": "İyi günler. Marja Virtanen ile görüşmek istiyorum."
      },
      {
        "ai": "Marja ei ole nyt paikalla. Voinko minä ottaa viestin?",
        "hintTr": "Mesaj bırak: adını ve numaranı söyle.",
        "sampleAnswerFi": "Kyllä kiitos. Minä olen Emre Yılmaz ja puhelinnumeroni on nolla neljä nolla, yksi kaksi kolme, neljä viisi kuusi seitsemän.",
        "sampleAnswerTr": "Evet lütfen. Ben Emre Yılmaz, telefon numaram 040 123 4567."
      },
      {
        "ai": "Kiitos. Mistä asiasta sinä soitat?",
        "hintTr": "Konuyu kısaca söyle: «Minä soitan asunnosta».",
        "sampleAnswerFi": "Minä soitan asunnosta. Minulla on kysymys vuokrasta.",
        "sampleAnswerTr": "Daire için arıyorum. Kirayla ilgili bir sorum var."
      },
      {
        "ai": "Selvä. Marja soittaa sinulle huomenna. Onko sinulla aikaa huomenna?",
        "hintTr": "Uygun zamanı söyle: «Minulla on aikaa ...».",
        "sampleAnswerFi": "Kyllä, minulla on aikaa huomenna iltapäivällä.",
        "sampleAnswerTr": "Evet, yarın öğleden sonra vaktim var."
      },
      {
        "ai": "Hyvä. Kiitos soitosta ja hyvää päivänjatkoa!",
        "hintTr": "Teşekkür et ve kapat: «Kiitos, näkemiin!».",
        "sampleAnswerFi": "Kiitos! Näkemiin!",
        "sampleAnswerTr": "Teşekkürler! Hoşça kalın!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minä haluaisin puhua ... kanssa.",
        "tr": "... ile görüşmek istiyorum."
      },
      {
        "fi": "Voinko minä ottaa viestin?",
        "tr": "Mesaj alabilir miyim?"
      },
      {
        "fi": "Puhelinnumeroni on ...",
        "tr": "Telefon numaram ..."
      },
      {
        "fi": "Mistä asiasta sinä soitat?",
        "tr": "Hangi konu için arıyorsunuz?"
      },
      {
        "fi": "Kiitos, näkemiin!",
        "tr": "Teşekkürler, hoşça kalın!"
      }
    ]
  },
  {
    "id": "sp-a2-1",
    "level": "A2",
    "title": "Doktora gitme",
    "setting": "Üç gündür süren baş ağrısı için sağlık merkezindesin. Doktor belirtilerini soruyor.",
    "goal": "Şikâyetini, süresini, aldığın ilacı ve işten izin ihtiyacını anlatmak.",
    "steps": [
      {
        "ai": "Hei, miten voin auttaa? Mikä sinulla on?",
        "hintTr": "Şikâyetini süresiyle söyle: «Minulla on ollut ... kolme päivää».",
        "sampleAnswerFi": "Hei. Minulla on ollut kova päänsärky kolme päivää.",
        "sampleAnswerTr": "Merhaba. Üç gündür şiddetli baş ağrım var."
      },
      {
        "ai": "Onko sinulla kuumetta?",
        "hintTr": "Ateşini söyle: «Ei, minulla ei ole kuumetta, mutta ...».",
        "sampleAnswerFi": "Ei, minulla ei ole kuumetta, mutta minä olen hyvin väsynyt.",
        "sampleAnswerTr": "Hayır, ateşim yok ama çok yorgunum."
      },
      {
        "ai": "Oletko sinä ottanut mitään lääkettä?",
        "hintTr": "İlaç adı ve sonucu: «Minä otin ... mutta se ei auttanut».",
        "sampleAnswerFi": "Minä otin särkylääkettä eilen, mutta se ei auttanut.",
        "sampleAnswerTr": "Dün ağrı kesici aldım ama işe yaramadı."
      },
      {
        "ai": "Kiitos. Minä tutkin sinut. Istu tuolle sängylle, ole hyvä.",
        "hintTr": "Onayla ve ne yapman gerektiğini sor.",
        "sampleAnswerFi": "Selvä. Pitääkö minun ottaa paita pois?",
        "sampleAnswerTr": "Tamam. Gömleğimi çıkarmam gerekir mi?"
      },
      {
        "ai": "Ei tarvitse. Minä mittaan verenpaineen. Verenpaine on normaali.",
        "hintTr": "Sonucu sor ve tedaviyi öğren: «Mitä minun pitää tehdä?».",
        "sampleAnswerFi": "Selvä, kiitos. Mitä minun pitää tehdä, että pää kipu loppuu?",
        "sampleAnswerTr": "Tamam, teşekkürler. Baş ağrımın geçmesi için ne yapmalıyım?"
      },
      {
        "ai": "Sinun pitää levätä ja juoda vettä. Minä kirjoitan sinulle sairausloman kolmeksi päiväksi.",
        "hintTr": "Raporu ve işe dönüşü sor: «Kuinka monta päivää ...?».",
        "sampleAnswerFi": "Kiitos. Pitääkö minun ilmoittaa työnantajalle tästä heti?",
        "sampleAnswerTr": "Teşekkürler. Bunu işverene hemen bildirmem gerekir mi?"
      },
      {
        "ai": "Kyllä, ilmoita tänään. Tässä on resepti, hae lääke apteekista.",
        "hintTr": "Teşekkür et ve vedalaş.",
        "sampleAnswerFi": "Kiitos paljon, tohtori! Näkemiin.",
        "sampleAnswerTr": "Çok teşekkürler doktor! Hoşça kalın."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minulla on ollut päänsärkyä kolme päivää.",
        "tr": "Üç gündür baş ağrım var."
      },
      {
        "fi": "Minulla ei ole kuumetta.",
        "tr": "Ateşim yok."
      },
      {
        "fi": "Se ei auttanut.",
        "tr": "İşe yaramadı."
      },
      {
        "fi": "Pitääkö minun ...?",
        "tr": "... yapmam gerekir mi?"
      },
      {
        "fi": "Minä tarvitsen sairauslomaa.",
        "tr": "İş göremezlik raporuna ihtiyacım var."
      }
    ]
  },
  {
    "id": "sp-a2-2",
    "level": "A2",
    "title": "Hastaneyi arama",
    "setting": "Sağlık merkezini arayıp doktor randevusu alacaksın. Henkilötunnus (Fin kimlik numarası) henüz yok.",
    "goal": "Randevu istemek, kimlik bilgisi vermek ve uygun saati seçmek.",
    "steps": [
      {
        "ai": "Meilahden terveysasema, hyvää päivää.",
        "hintTr": "Randevu iste: «Minä haluaisin varata ajan lääkärille».",
        "sampleAnswerFi": "Hyvää päivää. Minä haluaisin varata ajan lääkärille.",
        "sampleAnswerTr": "İyi günler. Doktor randevusu almak istiyorum."
      },
      {
        "ai": "Onko sinulla ollut aika meillä aiemmin?",
        "hintTr": "Durumunu söyle: «Minä kävin viime kuussa».",
        "sampleAnswerFi": "Kyllä, minä kävin viime kuussa, mutta minulla ei ole uutta aikaa.",
        "sampleAnswerTr": "Evet, geçen ay geldim ama yeni randevum yok."
      },
      {
        "ai": "Mikä on henkilötunnuksesi?",
        "hintTr": "Numaran yoksa doğum tarihini söyle: «Minulla ei ole suomalaista henkilötunnusta».",
        "sampleAnswerFi": "Minulla ei ole vielä suomalaista henkilötunnusta. Minun syntymäaikani on ensimmäinen tammikuuta 1990.",
        "sampleAnswerTr": "Henüz Fin kimlik numaram yok. Doğum tarihim 1 Ocak 1990."
      },
      {
        "ai": "Selvä, minä etsin sinut järjestelmästä. Mikä on puhelinnumerosi?",
        "hintTr": "Numaranı yavaş ve net söyle.",
        "sampleAnswerFi": "Minun numeroni on nolla neljä nolla, yksi kaksi kolme, neljä viisi kuusi seitsemän.",
        "sampleAnswerTr": "Numaram 040 123 4567."
      },
      {
        "ai": "Kiitos. Vapaita aikoja on tiistaina kello 9 ja torstaina kello 14.",
        "hintTr": "Birini seç: «... sopii minulle hyvin».",
        "sampleAnswerFi": "Torstai kello 14 sopii minulle hyvin.",
        "sampleAnswerTr": "Perşembe saat 14 bana uygun."
      },
      {
        "ai": "Aika on varattu torstaina kello 14. Tule kymmenen minuuttia aikaisemmin.",
        "hintTr": "Ne getirmen gerektiğini sor: «Pitääkö minun ottaa mukaan ...?».",
        "sampleAnswerFi": "Selvä, kiitos. Pitääkö minun ottaa mukaan jotain?",
        "sampleAnswerTr": "Tamam, teşekkürler. Yanımda bir şey getirmem gerekir mi?"
      },
      {
        "ai": "Ota mukaan henkilöllisyystodistus ja Kela-kortti, jos sinulla on.",
        "hintTr": "Onayla ve kapat.",
        "sampleAnswerFi": "Selvä, minä otan ne mukaan. Kiitos avusta ja näkemiin!",
        "sampleAnswerTr": "Tamam, onları getireceğim. Yardımınız için teşekkürler, hoşça kalın!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minä haluaisin varata ajan.",
        "tr": "Randevu almak istiyorum."
      },
      {
        "fi": "Onko teillä vapaita aikoja?",
        "tr": "Boş randevunuz var mı?"
      },
      {
        "fi": "Sopiiko sinulle tiistai?",
        "tr": "Salı uygun mu?"
      },
      {
        "fi": "Minulla ei ole henkilötunnusta.",
        "tr": "Kimlik numaram yok."
      },
      {
        "fi": "Pitääkö minun ottaa mukaan jotain?",
        "tr": "Yanımda bir şey getirmem gerekir mi?"
      }
    ]
  },
  {
    "id": "sp-a2-3",
    "level": "A2",
    "title": "Öğretmenle konuşma",
    "setting": "Fince kursunda anlamadığın bir konu var. Dersten sonra öğretmenle konuşuyorsun.",
    "goal": "Anlamadığın noktayı sormak, örnek istemek ve ek alıştırma talep etmek.",
    "steps": [
      {
        "ai": "Hei Emre! Miten sinulla menee kurssilla?",
        "hintTr": "Durumunu söyle ve soru sor: «Minulla on kysymys».",
        "sampleAnswerFi": "Hei opettaja! Minulla menee ihan hyvin, mutta minulla on kysymys.",
        "sampleAnswerTr": "Merhaba öğretmenim! İyiyim ama bir sorum var."
      },
      {
        "ai": "Kerro rohkeasti, mikä mietityttää.",
        "hintTr": "Zorlandığın konuyu söyle: «Minun on vaikea ymmärtää ...».",
        "sampleAnswerFi": "Minun on vaikea ymmärtää partitiivia. Voitko sinä selittää sen uudelleen?",
        "sampleAnswerTr": "Partitiivi konusunu anlamakta zorlanıyorum. Tekrar açıklayabilir misiniz?"
      },
      {
        "ai": "Totta kai. Missä tehtävässä sinä et ymmärtänyt sitä?",
        "hintTr": "Somut örnek ver: «Kolmannessa tehtävässä. En ymmärrä, miksi ...».",
        "sampleAnswerFi": "Kolmannessa tehtävässä. En ymmärrä, miksi siinä sanotaan kahvia eikä kahvi.",
        "sampleAnswerTr": "Üçüncü alıştırmada. Neden kahvi değil de kahvia dendiğini anlamıyorum."
      },
      {
        "ai": "Hyvä kysymys! Se johtuu siitä, että määrä on epämääräinen.",
        "hintTr": "Kuralı kendi cümlelerinle doğrula: «Eli ... mutta ...?».",
        "sampleAnswerFi": "Ahaa, eli sanon yksi kahvi, mutta kaksi kahvia?",
        "sampleAnswerTr": "Anladım, yani bir kahve için kahvi, iki kahve için kahvia diyorum?"
      },
      {
        "ai": "Juuri niin! Sinä opit nopeasti. Haluatko sinä lisää harjoituksia?",
        "hintTr": "Kabul et ve ev ödevi iste.",
        "sampleAnswerFi": "Kyllä, mielelläni. Voitko sinä antaa minulle kotitehtävän?",
        "sampleAnswerTr": "Evet, memnuniyetle. Bana ev ödevi verebilir misiniz?"
      },
      {
        "ai": "Tietysti. Tee työkirjan sivu 12 ja palauta se perjantaina.",
        "hintTr": "Onayla ve teşekkür et.",
        "sampleAnswerFi": "Selvä, minä teen sen. Kiitos paljon avusta!",
        "sampleAnswerTr": "Tamam, yapacağım. Yardımınız için çok teşekkürler!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minulla on kysymys.",
        "tr": "Bir sorum var."
      },
      {
        "fi": "Minun on vaikea ymmärtää ...",
        "tr": "... anlamakta zorlanıyorum."
      },
      {
        "fi": "Voitko sinä selittää sen uudelleen?",
        "tr": "Tekrar açıklayabilir misiniz?"
      },
      {
        "fi": "En ymmärrä, miksi ...",
        "tr": "Neden ... anlamıyorum."
      },
      {
        "fi": "Voitko sinä antaa minulle kotitehtävän?",
        "tr": "Bana ev ödevi verebilir misiniz?"
      }
    ]
  },
  {
    "id": "sp-a2-4",
    "level": "A2",
    "title": "Randevu alma (kuaför)",
    "setting": "Kuaförü arıyorsun. Saç kesimi için randevu alacak ve isteğini anlatacaksın.",
    "goal": "Uygun gün ve saati seçmek, saç tercihini ve ödeme yöntemini söylemek.",
    "steps": [
      {
        "ai": "Hei, Parturi Kaisa. Kuinka voin auttaa?",
        "hintTr": "Randevu iste: «Minä haluaisin varata ajan hiustenleikkuuseen».",
        "sampleAnswerFi": "Hei! Minä haluaisin varata ajan hiustenleikkuuseen.",
        "sampleAnswerTr": "Merhaba! Saç kesimi için randevu almak istiyorum."
      },
      {
        "ai": "Milloin sinulle sopii?",
        "hintTr": "Gün öner: «Sopisiko sinulle ensi viikon keskiviikko?».",
        "sampleAnswerFi": "Sopisiko sinulle ensi viikon keskiviikko?",
        "sampleAnswerTr": "Önümüzdeki hafta çarşamba size uyar mı?"
      },
      {
        "ai": "Keskiviikko on täynnä. Käykö sinulle torstai kello 16?",
        "hintTr": "Onayla: «... sopii hyvin».",
        "sampleAnswerFi": "Torstai kello 16 sopii hyvin.",
        "sampleAnswerTr": "Perşembe 16 uygun."
      },
      {
        "ai": "Hyvä. Onko sinulla toiveita leikkauksen suhteen?",
        "hintTr": "İsteğini söyle: «Haluaisin lyhyemmät hiukset, mutta ...».",
        "sampleAnswerFi": "Minä haluaisin lyhyemmät hiukset, mutta en liian lyhyet.",
        "sampleAnswerTr": "Daha kısa saç istiyorum ama çok kısa değil."
      },
      {
        "ai": "Selvä. Leikkaus ja pesu maksaa 35 euroa. Onko se ok?",
        "hintTr": "Onayla ve ödeme yöntemini söyle.",
        "sampleAnswerFi": "Kyllä, se on ok. Minä maksan kortilla.",
        "sampleAnswerTr": "Evet, uygun. Kartla ödüyorum."
      },
      {
        "ai": "Hienoa, nähdään torstaina! Jos sinun pitää peruuttaa aika, soita meille.",
        "hintTr": "Teşekkür et ve iptal durumunda arayacağını söyle.",
        "sampleAnswerFi": "Kiitos! Minä soitan, jos minun pitää peruuttaa aika.",
        "sampleAnswerTr": "Teşekkürler! İptal etmem gerekirse ararım."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minä haluaisin varata ajan.",
        "tr": "Randevu almak istiyorum."
      },
      {
        "fi": "Sopiiko sinulle torstai?",
        "tr": "Perşembe uygun mu?"
      },
      {
        "fi": "Minä haluaisin lyhyemmät hiukset.",
        "tr": "Daha kısa saç istiyorum."
      },
      {
        "fi": "Minä maksan kortilla.",
        "tr": "Kartla ödüyorum."
      },
      {
        "fi": "Minun pitää peruuttaa aika.",
        "tr": "Randevumu iptal etmem gerekiyor."
      }
    ]
  },
  {
    "id": "sp-a2-5",
    "level": "A2",
    "title": "Eczanede",
    "setting": "Reçeteli ilacını almak için eczanedesin. Eczacı kullanım ve alerji soruları soruyor.",
    "goal": "Reçeteyi vermek, alerjiyi söylemek ve ilacın kullanımını sormak.",
    "steps": [
      {
        "ai": "Hyvää päivää, miten voin auttaa?",
        "hintTr": "Reçeten olduğunu söyle.",
        "sampleAnswerFi": "Hyvää päivää. Minulla on resepti ja tarvitsen lääkkeen.",
        "sampleAnswerTr": "İyi günler. Reçetem var ve ilaca ihtiyacım var."
      },
      {
        "ai": "Näytäthän reseptin. Onko sinulla Kela-kortti?",
        "hintTr": "Kartı ver: «Kyllä, tässä on ...».",
        "sampleAnswerFi": "Kyllä, tässä on Kela-korttini.",
        "sampleAnswerTr": "Evet, Kela kartım burada."
      },
      {
        "ai": "Kiitos. Tämä lääke otetaan kaksi kertaa päivässä ruoan kanssa.",
        "hintTr": "Dozu sor: «Kuinka monta tablettia yhdellä kertaa?».",
        "sampleAnswerFi": "Selvä. Kuinka monta tablettia minä otan yhdellä kertaa?",
        "sampleAnswerTr": "Tamam. Bir seferde kaç tablet alıyorum?"
      },
      {
        "ai": "Yksi tabletti aamulla ja yksi illalla. Onko sinulla allergioita?",
        "hintTr": "Alerjini söyle: «Minulla on allergia ...».",
        "sampleAnswerFi": "Kyllä, minulla on allergia penisilliinille.",
        "sampleAnswerTr": "Evet, penisiline alerjim var."
      },
      {
        "ai": "Hyvä, että kerroit. Tämä lääke ei sisällä penisilliiniä.",
        "hintTr": "Ek soru sor: «Voinko minä ottaa tätä ... kanssa?».",
        "sampleAnswerFi": "Kiitos. Voinko minä ottaa tätä lääkettä kahvin kanssa?",
        "sampleAnswerTr": "Teşekkürler. Bu ilacı kahveyle alabilir miyim?"
      },
      {
        "ai": "Kyllä, mutta ei alkoholin kanssa. Tarvitsetko sinä jotain muuta?",
        "hintTr": "Fiyatı sor ve bitir.",
        "sampleAnswerFi": "Ei, kiitos. Paljonko se maksaa?",
        "sampleAnswerTr": "Hayır, teşekkürler. Ne kadar?"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minulla on resepti.",
        "tr": "Reçetem var."
      },
      {
        "fi": "Kaksi kertaa päivässä.",
        "tr": "Günde iki kez."
      },
      {
        "fi": "Minulla on allergia ...",
        "tr": "... alerjim var."
      },
      {
        "fi": "Voinko minä ottaa tätä ruoan kanssa?",
        "tr": "Bunu yemekle alabilir miyim?"
      },
      {
        "fi": "Onko sinulla tätä halvempana?",
        "tr": "Bunun daha ucuzu var mı?"
      }
    ]
  },
  {
    "id": "sp-a2-6",
    "level": "A2",
    "title": "Kela’da",
    "setting": "Kela ofisinde oturma izni ve çalışma durumunu anlatıp asumistuki (konut desteği) başvurusu için yardım isteyeceksin.",
    "goal": "Başvuru hakkında bilgi almak, belgeleri sormak ve çevrim içi başvuru için yardım istemek.",
    "steps": [
      {
        "ai": "Hyvää päivää, Kela. Kuinka voin auttaa?",
        "hintTr": "Konuyu söyle: «Haluaisin kysyä ...».",
        "sampleAnswerFi": "Hyvää päivää. Minä haluaisin kysyä asumistuesta.",
        "sampleAnswerTr": "İyi günler. Konut desteği hakkında soru sormak istiyorum."
      },
      {
        "ai": "Onko sinulla voimassa oleva oleskelulupa?",
        "hintTr": "Durumunu söyle: «Kyllä, minulla on ... ja ...».",
        "sampleAnswerFi": "Kyllä, minulla on oleskelulupa ja minä olen töissä.",
        "sampleAnswerTr": "Evet, oturma iznim var ve çalışıyorum."
      },
      {
        "ai": "Selvä. Onko sinulla Kela-kortti?",
        "hintTr": "Kartın olduğunu ve başvuru yapmak istediğini söyle.",
        "sampleAnswerFi": "Kyllä, minulla on Kela-kortti. Minä haluaisin jättää hakemuksen.",
        "sampleAnswerTr": "Evet, Kela kartım var. Başvuru yapmak istiyorum."
      },
      {
        "ai": "Sinä voit tehdä hakemuksen verkossa osoitteessa kela.fi. Tarvitsetko sinä apua?",
        "hintTr": "Yardım iste ve nedenini söyle.",
        "sampleAnswerFi": "Kyllä, minä tarvitsen apua. Minun suomen kieli ei ole vielä kovin hyvä.",
        "sampleAnswerTr": "Evet, yardıma ihtiyacım var. Fincam henüz çok iyi değil."
      },
      {
        "ai": "Ei se mitään. Minä näytän sinulle, miten se tehdään. Onko sinulla aikaa nyt?",
        "hintTr": "Kabul et.",
        "sampleAnswerFi": "Kyllä, minulla on aikaa nyt. Kiitos avusta!",
        "sampleAnswerTr": "Evet, şimdi vaktim var. Yardımınız için teşekkürler!"
      },
      {
        "ai": "Hyvä. Tarvitset myös palkkatodistuksen työnantajalta.",
        "hintTr": "Onayla ve ne zaman getireceğini söyle.",
        "sampleAnswerFi": "Selvä. Minä pyydän sen tänään työnantajaltani ja tuon sen huomenna.",
        "sampleAnswerTr": "Tamam. Bugün işverenimden isteyeceğim ve yarın getireceğim."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minä haluaisin kysyä ...",
        "tr": "... hakkında soru sormak istiyorum."
      },
      {
        "fi": "Minulla on oleskelulupa.",
        "tr": "Oturma iznim var."
      },
      {
        "fi": "Minä haluaisin jättää hakemuksen.",
        "tr": "Başvuru yapmak istiyorum."
      },
      {
        "fi": "Tarvitsetko sinä apua?",
        "tr": "Yardıma ihtiyacın var mı?"
      },
      {
        "fi": "Tarvitsen palkkatodistuksen.",
        "tr": "Maaş belgesine ihtiyacım var."
      }
    ]
  },
  {
    "id": "sp-b1-1",
    "level": "B1",
    "title": "İş başvurusu (telefonla)",
    "setting": "Bir restoranın ilanına başvuracaksın. İlan hâlâ geçerli mi diye arıyorsun; mutfak sorumlusu sorular soruyor.",
    "goal": "İlanı sormak, deneyimini ve dil seviyeni açıklamak, başvuru sürecini öğrenmek.",
    "steps": [
      {
        "ai": "Hyvää päivää, tämä on Ravintola Savonia. Kuinka voin auttaa?",
        "hintTr": "İlanı sor: «Soitan työpaikkailmoituksen takia».",
        "sampleAnswerFi": "Hyvää päivää. Soitan työpaikkailmoituksen takia. Onko kokkipaikka edelleen auki?",
        "sampleAnswerTr": "İyi günler. İş ilanı için arıyorum. Aşçı pozisyonu hâlâ açık mı?"
      },
      {
        "ai": "Kyllä, se on auki ensi viikon perjantaihin asti. Onko sinulla kokemusta ravintola-alalta?",
        "hintTr": "Deneyimini somut anlat: kaç yıl, hangi işler.",
        "sampleAnswerFi": "Kyllä, olen työskennellyt keittiössä kolme vuotta ja vastannut salaateista ja jälkiruuista.",
        "sampleAnswerTr": "Evet, üç yıl mutfakta çalıştım ve salatalardan ve tatlılardan sorumluydum."
      },
      {
        "ai": "Entä kielitaito? Meillä on kiireisiä aamuja, ja keittiössä puhutaan suomea.",
        "hintTr": "Dil seviyeni ve öğrenme planını söyle.",
        "sampleAnswerFi": "Ymmärrän suomea hyvin ja pystyn työskentelemään suomeksi. Minä käyn suomen kurssilla kahdesti viikossa.",
        "sampleAnswerTr": "Finceyi iyi anlıyorum ve Fince çalışabilirim. Haftada iki kez Fince kursuna gidiyorum."
      },
      {
        "ai": "Hyvä. Milloin sinä voisit aloittaa?",
        "hintTr": "Başlangıç tarihini ve nedenini söyle.",
        "sampleAnswerFi": "Voisin aloittaa heti tai kahden viikon kuluttua, kun irtisanomisaikani päättyy.",
        "sampleAnswerTr": "Hemen ya da iki hafta sonra, ihbar süremin bittiğinde başlayabilirim."
      },
      {
        "ai": "Selvä. Lähetäthän hakemuksen ja CV:n sähköpostilla. Osoite on tyo@savonia.fi.",
        "hintTr": "Onayla ve mülakat tarihini sor.",
        "sampleAnswerFi": "Kiitos, minä lähetän ne tänään. Voisitko kertoa, koska haastattelut pidetään?",
        "sampleAnswerTr": "Teşekkürler, bugün göndereceğim. Mülakatların ne zaman yapılacağını söyleyebilir misiniz?"
      },
      {
        "ai": "Ensi maanantaina ja tiistaina. Minä otan sinuun yhteyttä perjantaihin mennessä.",
        "hintTr": "Teşekkür et ve kapanış yap.",
        "sampleAnswerFi": "Kiitos paljon. Odotan yhteydenottoanne. Hyvää päivänjatkoa!",
        "sampleAnswerTr": "Çok teşekkürler. İletinizi bekliyorum. İyi günler!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Onko paikka edelleen auki?",
        "tr": "Pozisyon hâlâ açık mı?"
      },
      {
        "fi": "Minulla on kolme vuotta kokemusta.",
        "tr": "Üç yıl deneyimim var."
      },
      {
        "fi": "Pystyn työskentelemään suomeksi.",
        "tr": "Fince çalışabilirim."
      },
      {
        "fi": "Voisin aloittaa heti.",
        "tr": "Hemen başlayabilirim."
      },
      {
        "fi": "Odotan yhteydenottoanne.",
        "tr": "İletinizi bekliyorum."
      }
    ]
  },
  {
    "id": "sp-b1-2",
    "level": "B1",
    "title": "İş görüşmesi",
    "setting": "Lojistik firmasında depo görevlisi pozisyonu için mülakattasın. İnsan kaynakları uzmanı sorular soruyor.",
    "goal": "Deneyimini örneklerle anlatmak, güçlü ve zayıf yönlerini açıklamak, maaş beklentisini söylemek.",
    "steps": [
      {
        "ai": "Tervetuloa haastatteluun, Emre. Kerrothan lyhyesti itsestäsi.",
        "hintTr": "Kısa özgeçmiş: süre, sektör, şu anki durum.",
        "sampleAnswerFi": "Kiitos kutsusta. Olen Emre Yılmaz, olen asunut Suomessa kolme vuotta ja työskennellyt logistiikka-alalla varastossa.",
        "sampleAnswerTr": "Davetiniz için teşekkürler. Ben Emre Yılmaz, üç yıldır Finlandiya’da yaşıyorum ve lojistik sektöründe depoda çalıştım."
      },
      {
        "ai": "Miksi haet juuri tätä työtä?",
        "hintTr": "Motivasyonu şirkete bağla.",
        "sampleAnswerFi": "Haluan kehittää osaamistani varastohallinnassa, ja teidän yrityksessänne on nykyaikaiset järjestelmät.",
        "sampleAnswerTr": "Depo yönetimi bilgimi geliştirmek istiyorum ve sizin şirketinizde modern sistemler var."
      },
      {
        "ai": "Mitä vahvuuksia sinulla on? Kerro esimerkki.",
        "hintTr": "Bir güçlü yön + somut örnek ver.",
        "sampleAnswerFi": "Olen tarkka ja rauhallinen kiireessä. Edellisessä työssä huomasin lähetyksen virheen ja sain sen korjattua ennen lähtöä.",
        "sampleAnswerTr": "Titizim ve acelede sakinim. Önceki işte bir sevkiyat hatası fark ettim ve çıkmadan önce düzelttim."
      },
      {
        "ai": "Entä heikkoudet?",
        "hintTr": "Gerçek ama geliştirilebilir bir zayıflık söyle.",
        "sampleAnswerFi": "Minun pitää parantaa nopeaa suomen puhekieltä, erityisesti murteita. Siksi kuuntelen suomea joka päivä.",
        "sampleAnswerTr": "Hızlı Fince konuşma dilinde, özellikle lehçelerde kendimi geliştirmeliyim. Bu yüzden her gün Fince dinliyorum."
      },
      {
        "ai": "Miten sinä toimit, jos työkaveri ei tee sovittuja tehtäviä?",
        "hintTr": "Önce doğrudan konuşma, sonra yönetici.",
        "sampleAnswerFi": "Puhuisin asiasta ensin suoraan ja ystävällisesti hänen kanssaan. Jos ongelma jatkuu, keskustelisin esimiehen kanssa.",
        "sampleAnswerTr": "Önce onunla doğrudan ve nazikçe konuşurdum. Sorun sürerse yöneticiyle görüşürdüm."
      },
      {
        "ai": "Mikä on palkkatoiveesi?",
        "hintTr": "Aralık ver ve pazarlığa açık olduğunu söyle.",
        "sampleAnswerFi": "Toivoisin 2 600–2 800 euroa kuukaudessa tehtävän vaativuuden mukaan. Olen valmis neuvottelemaan.",
        "sampleAnswerTr": "Görevin zorluğuna göre ayda 2.600–2 800 euro istiyorum. Pazarlığa açığım."
      },
      {
        "ai": "Kiitos. Onko sinulla kysymyksiä meille?",
        "hintTr": "İki anlamlı soru sor.",
        "sampleAnswerFi": "Kyllä: miten perehdytys järjestetään ja milloin tiedän päätöksestä?",
        "sampleAnswerTr": "Evet: işe alıştırma nasıl yapılıyor ve kararı ne zaman öğrenirim?"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Kerrothan lyhyesti itsestäsi.",
        "tr": "Kısaca kendinizden bahseder misiniz?"
      },
      {
        "fi": "Minulla on kokemusta ...",
        "tr": "... deneyimim var."
      },
      {
        "fi": "Olen tarkka ja rauhallinen.",
        "tr": "Titiz ve sakinim."
      },
      {
        "fi": "Minun pitää parantaa ...",
        "tr": "... geliştirmeliyim."
      },
      {
        "fi": "Olen valmis neuvottelemaan.",
        "tr": "Pazarlığa açığım."
      }
    ]
  },
  {
    "id": "sp-b1-3",
    "level": "B1",
    "title": "Bankada hesap açma",
    "setting": "Bir banka şubesinde hesap açmak ve güçlü kimlik doğrulama (verkkopankkitunnukset) almak istiyorsun.",
    "goal": "Hesap ve kart talebini anlatmak, belgeleri göstermek, ücretleri sormak.",
    "steps": [
      {
        "ai": "Hyvää päivää, kuinka voin auttaa?",
        "hintTr": "Talebini söyle: hesap + internet bankacılığı.",
        "sampleAnswerFi": "Minä haluaisin avata käyttötilin ja saada verkkopankkitunnukset.",
        "sampleAnswerTr": "Bir vadesiz hesap açmak ve internet bankacılığı bilgilerini almak istiyorum."
      },
      {
        "ai": "Onko sinulla suomalainen henkilötunnus ja voimassa oleva henkilöllisyystodistus?",
        "hintTr": "Kimlik numarası, pasaport ve oturma izni durumunu söyle.",
        "sampleAnswerFi": "Kyllä, minulla on suomalainen henkilötunnus ja passi. Myös oleskelulupa on voimassa.",
        "sampleAnswerTr": "Evet, Fin kimlik numaram ve pasaportum var. Oturma iznim de geçerli."
      },
      {
        "ai": "Selvä. Onko sinulla aiempia pankkisuhteita Suomessa?",
        "hintTr": "Yoksa nakit yatırmak istediğini söyle.",
        "sampleAnswerFi": "Ei ole. Minulla on käteistä, jonka haluaisin tallettaa tilille.",
        "sampleAnswerTr": "Yok. Hesaba yatırmak istediğim nakit param var."
      },
      {
        "ai": "Käteisen talletus onnistuu. Haluatko sinä myös verkkopankkitunnukset heti?",
        "hintTr": "Neden gerekli olduğunu söyle (Kela, Vero).",
        "sampleAnswerFi": "Kyllä, koska tarvitsen niitä vahvaan tunnistautumiseen esimerkiksi Kelaan ja verottajalle.",
        "sampleAnswerTr": "Evet, çünkü Kela ve vergi dairesi gibi yerlerde güçlü kimlik doğrulama için gerekiyor."
      },
      {
        "ai": "Hyvä. Tarvitsetko sinä maksukortin?",
        "hintTr": "Kart tipi ve ücretini sor.",
        "sampleAnswerFi": "Kyllä, haluaisin debit-kortin. Onko sen kuukausimaksu erikseen?",
        "sampleAnswerTr": "Evet, bir banka kartı istiyorum. Aylık ücreti ayrı mı?"
      },
      {
        "ai": "Kortti maksaa 3 euroa kuukaudessa. Minä tulostan sopimuksen, allekirjoitathan tähän.",
        "hintTr": "Önce okumak istediğini söyle.",
        "sampleAnswerFi": "Selvä. Minä haluaisin lukea sopimuksen ensin läpi, jos se sopii.",
        "sampleAnswerTr": "Tamam. Uygunsa sözleşmeyi önce baştan okumak isterim."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minä haluaisin avata käyttötilin.",
        "tr": "Vadesiz hesap açmak istiyorum."
      },
      {
        "fi": "Tarvitsen verkkopankkitunnukset.",
        "tr": "İnternet bankacılığı bilgilerine ihtiyacım var."
      },
      {
        "fi": "Onko kuukausimaksu erikseen?",
        "tr": "Aylık ücret ayrı mı?"
      },
      {
        "fi": "Haluaisin tallettaa käteistä.",
        "tr": "Nakit yatırmak istiyorum."
      },
      {
        "fi": "Minä haluaisin lukea sopimuksen.",
        "tr": "Sözleşmeyi okumak istiyorum."
      }
    ]
  },
  {
    "id": "sp-b1-4",
    "level": "B1",
    "title": "Migri’de oturma izni",
    "setting": "Çalışma temelli oturma izninin uzatılması için Migri’yi arıyorsun.",
    "goal": "Mevcut iznini, çalışma durumunu ve eksik belgeleri konuşmak.",
    "steps": [
      {
        "ai": "Hyvää päivää, Maahanmuuttovirasto. Kuinka voin auttaa?",
        "hintTr": "Konuyu ve süreyi söyle: «Minulla on kysymys jatko-oleskeluluvasta».",
        "sampleAnswerFi": "Hyvää päivää. Minulla on kysymys jatko-oleskeluluvasta. Minä olen ollut Suomessa kolme vuotta.",
        "sampleAnswerTr": "İyi günler. Uzatılmış oturma izni hakkında sorum var. Üç yıldır Finlandiya’dayım."
      },
      {
        "ai": "Millä perusteella sinulla on tämänhetkinen lupa?",
        "hintTr": "Gerekçe ve sözleşme süresini söyle.",
        "sampleAnswerFi": "Minulla on oleskelulupa työn perusteella. Työsopimukseni jatkuu vuoden loppuun.",
        "sampleAnswerTr": "Çalışma temelli oturma iznim var. İş sözleşmem yıl sonuna kadar sürüyor."
      },
      {
        "ai": "Oletko sinä hakenut jatkolupaa aikaisemmin?",
        "hintTr": "Önceki başvuru ve işlem süresini söyle.",
        "sampleAnswerFi": "Kyllä, kerran. Edellinen hakemus käsiteltiin noin neljässä kuukaudessa.",
        "sampleAnswerTr": "Evet, bir kez. Önceki başvuru yaklaşık dört ayda işleme alındı."
      },
      {
        "ai": "Nyt käsittelyaika voi olla pidempi. Onko sinulla kaikki liitteet valmiina?",
        "hintTr": "Belgelerini say ve eksik olup olmadığını sor.",
        "sampleAnswerFi": "Minulla on työsopimus, palkkatodistus ja passi. Puuttuuko jotain?",
        "sampleAnswerTr": "İş sözleşmem, maaş belgem ve pasaportum var. Eksik bir şey var mı?"
      },
      {
        "ai": "Tarvitset myös selvityksen työnteon ehdoista. Tarkista lista sivuiltamme.",
        "hintTr": "Çevrim içi başvuruyu sor: Enter Finland.",
        "sampleAnswerFi": "Kiitos. Voinko minä jättää hakemuksen sähköisesti Enter Finland -palvelussa?",
        "sampleAnswerTr": "Teşekkürler. Başvuruyu Enter Finland üzerinden elektronik olarak yapabilir miyim?"
      },
      {
        "ai": "Kyllä. Muista maksaa hakemusmaksu, muuten hakemusta ei käsitellä.",
        "hintTr": "Onayla ve karar bildirimini sor.",
        "sampleAnswerFi": "Selvä, minä maksan sen heti. Saanko minä päätöksestä sähköpostiviestin?",
        "sampleAnswerTr": "Tamam, hemen ödeyeceğim. Karar hakkında e-posta alacak mıyım?"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minulla on oleskelulupa työn perusteella.",
        "tr": "Çalışma temelli oturma iznim var."
      },
      {
        "fi": "Minä haen jatko-oleskelulupaa.",
        "tr": "Uzatılmış oturma izni için başvuruyorum."
      },
      {
        "fi": "Puuttuuko jotain?",
        "tr": "Eksik bir şey var mı?"
      },
      {
        "fi": "Liitteet ovat valmiina.",
        "tr": "Belgeler hazır."
      },
      {
        "fi": "Saanko päätöksen sähköpostilla?",
        "tr": "Kararı e-postayla alabilir miyim?"
      }
    ]
  },
  {
    "id": "sp-b1-5",
    "level": "B1",
    "title": "Kiralık ev görüşmesi",
    "setting": "45 m² bir daireyi görmeye gittin. Ev sahibi Pekka ile kira, faturalar ve sözleşme koşullarını konuşuyorsun.",
    "goal": "Kiraya dahil olanları sormak, sözleşme koşullarını öğrenmek, taşınma tarihini netleştirmek.",
    "steps": [
      {
        "ai": "Hei, tervetuloa katsomaan asuntoa. Minä olen vuokranantaja Pekka.",
        "hintTr": "Selamla ve izlenimini söyle.",
        "sampleAnswerFi": "Hei Pekka, kiitos. Minä olen Emre. Asunto vaikuttaa ilmoituksen perusteella sopivalta.",
        "sampleAnswerTr": "Merhaba Pekka, teşekkürler. Ben Emre. Daire ilana göre uygun görünüyor."
      },
      {
        "ai": "Asunto on 45 neliötä, ja vuokra on 950 euroa kuukaudessa.",
        "hintTr": "Kiraya nelerin dahil olduğunu sor.",
        "sampleAnswerFi": "Sisältyykö vuokraan vesi ja lämmitys vai maksanko minä ne erikseen?",
        "sampleAnswerTr": "Şu ve ısıtma kiraya dahil mi, yoksa ayrı mı ödüyorum?"
      },
      {
        "ai": "Vesi sisältyy, mutta sähkö maksaa noin 30 euroa kuukaudessa.",
        "hintTr": "Çamaşır makinesi durumunu sor.",
        "sampleAnswerFi": "Selvä. Onko asunnossa oma pesukone vai yhteinen pesutupa?",
        "sampleAnswerTr": "Anladım. Dairede kendi çamaşır makinesi mi var, yoksa ortak çamaşır odası mı?"
      },
      {
        "ai": "Yhteinen pesutupa on kellarissa. Haluatko sinä tehdä sopimuksen?",
        "hintTr": "Önce koşulları görmek istediğini söyle.",
        "sampleAnswerFi": "Kyllä, mutta haluaisin ensin nähdä sopimuksen ehdot, erityisesti irtisanomisajan.",
        "sampleAnswerTr": "Evet, ama önce sözleşme koşullarını, özellikle fesih süresini görmek isterim."
      },
      {
        "ai": "Irtisanomisaika on yksi kuukausi molemmille. Vakuus on yhden kuukauden vuokra.",
        "hintTr": "Taşınma tarihini sor.",
        "sampleAnswerFi": "Selvä. Milloin voisin muuttaa sisään, jos teen sopimuksen tänään?",
        "sampleAnswerTr": "Tamam. Bugün sözleşme yaparsam ne zaman taşınabilirim?"
      },
      {
        "ai": "Ensi kuun alusta. Tarvitsetko sinä vuokrasopimuksen kopion?",
        "hintTr": "Kopyayı e-postayla iste.",
        "sampleAnswerFi": "Kyllä, tarvitsen sen. Voitko sinä lähettää sen minulle sähköpostilla?",
        "sampleAnswerTr": "Evet, ona ihtiyacım var. Bana e-postayla gönderebilir misiniz?"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Sisältyykö vuokraan vesi?",
        "tr": "Şu kiraya dahil mi?"
      },
      {
        "fi": "Mikä on vakuus?",
        "tr": "Depozito ne kadar?"
      },
      {
        "fi": "Mikä on irtisanomisaika?",
        "tr": "Fesih süresi ne kadar?"
      },
      {
        "fi": "Milloin voin muuttaa sisään?",
        "tr": "Ne zaman taşınabilirim?"
      },
      {
        "fi": "Voitko lähettää sopimuksen sähköpostilla?",
        "tr": "Sözleşmeyi e-postayla gönderebilir misiniz?"
      }
    ]
  },
  {
    "id": "sp-b1-6",
    "level": "B1",
    "title": "Günlük sorun: gürültülü komşu",
    "setting": "Üst kattaki komşu her gece yüksek sesle müzik çalıyor. Bina yönetimini (huoltoyhtiö) arıyorsun.",
    "goal": "Sorunu tarih ve saatle anlatmak, yapılanları söylemek, resmi şikâyet yolunu öğrenmek.",
    "steps": [
      {
        "ai": "Huoltoyhtiö, hyvää päivää.",
        "hintTr": "Sorunu tek cümlede söyle.",
        "sampleAnswerFi": "Hyvää päivää. Minulla on ongelma naapurista. Hän pitää kovaa musiikkia joka yö.",
        "sampleAnswerTr": "İyi günler. Komşuyla ilgili bir sorunum var. Her gece yüksek sesle müzik çalıyor."
      },
      {
        "ai": "Milloin melu alkoi?",
        "hintTr": "Tarih ve saat aralığı ver.",
        "sampleAnswerFi": "Se alkoi noin kaksi viikkoa sitten. Yleensä se jatkuu puolille öin.",
        "sampleAnswerTr": "Yaklaşık iki hafta önce başladı. Genellikle gece yarısına kadar sürüyor."
      },
      {
        "ai": "Oletko sinä puhunut hänen kanssaan?",
        "hintTr": "Ne yaptığını ve sonucu söyle.",
        "sampleAnswerFi": "Kyllä, kerran. Hän pyysi anteeksi, mutta tilanne ei muuttunut.",
        "sampleAnswerTr": "Evet, bir kez. Özür diledi ama durum değişmedi."
      },
      {
        "ai": "Selvä. Me lähetämme hänelle kirjeen ja muistutamme talon järjestyssäännöistä.",
        "hintTr": "Yazılı bildirim yapmak istediğini söyle.",
        "sampleAnswerFi": "Kiitos. Voinko minä tehdä asiasta myös kirjallisen ilmoituksen?",
        "sampleAnswerTr": "Teşekkürler. Bu konuda yazılı bir bildirim de yapabilir miyim?"
      },
      {
        "ai": "Kyllä, lähetä sähköpostia ja liitä mukaan päivämäärät ja kellonajat.",
        "hintTr": "Kayıt tutacağını söyle ve sonraki adımı sor.",
        "sampleAnswerFi": "Selvä, minä kirjaan ne ylös. Entä jos melu jatkuu vielä ensi viikolla?",
        "sampleAnswerTr": "Tamam, not edeceğim. Peki gürültü gelecek hafta da sürerse?"
      },
      {
        "ai": "Silloin sinä voit ottaa yhteyttä isännöitsijään. Jos tilanne on vaarallinen, soita hätänumeroon 112.",
        "hintTr": "Anladığını söyle ve teşekkür et.",
        "sampleAnswerFi": "Ymmärrän. Kiitos, että selititte asian selvästi.",
        "sampleAnswerTr": "Anlıyorum. Konuyu açıkça anlattığınız için teşekkürler."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minulla on ongelma naapurista.",
        "tr": "Komşuyla ilgili bir sorunum var."
      },
      {
        "fi": "Melu jatkuu puolille öin.",
        "tr": "Gürültü gece yarısına kadar sürüyor."
      },
      {
        "fi": "Minä haluan tehdä kirjallisen ilmoituksen.",
        "tr": "Yazılı bildirim yapmak istiyorum."
      },
      {
        "fi": "Talon järjestyssäännöt",
        "tr": "Bina düzen kuralları"
      },
      {
        "fi": "Otan yhteyttä isännöitsijään.",
        "tr": "Bina yöneticisiyle iletişime geçeceğim."
      }
    ]
  },
  {
    "id": "sp-b2-1",
    "level": "B2",
    "title": "Yöneticiyle iş yükü görüşmesi",
    "setting": "Son aylarda sürekli fazla mesai yapıyorsun. Yöneticinle iş yükünü ve çözüm önerilerini konuşuyorsun.",
    "goal": "Sorunu veriyle anlatmak, somut öneri sunmak, sonuç için anlaşmak.",
    "steps": [
      {
        "ai": "Hei Emre, sinä halusit puhua työtehtävistä. Mistä on kyse?",
        "hintTr": "Sorunu veriyle açıkla.",
        "sampleAnswerFi": "Kiitos ajastanne. Haluaisin keskustella työmäärästäni. Viime kuussa tein usein ylitöitä, ja laatu alkoi kärsiä.",
        "sampleAnswerTr": "Zamanınız için teşekkürler. İş yükümü konuşmak istiyorum. Geçen ay sık sık fazla mesai yaptım ve kalite düşmeye başladı."
      },
      {
        "ai": "Ymmärrän. Mitkä tehtävät vievät eniten aikaa?",
        "hintTr": "En çok zaman alan işi örnekle.",
        "sampleAnswerFi": "Raportointi vie noin kolmasosan viikostani, vaikka osa raporteista voitaisiin automatisoida.",
        "sampleAnswerTr": "Raporlama haftamın yaklaşık üçte birini alıyor, oysa raporların bir kısmı otomatikleştirilebilir."
      },
      {
        "ai": "Mitä sinä ehdotat?",
        "hintTr": "Pilot önerisi ve ölçüt ver.",
        "sampleAnswerFi": "Ehdotan, että kokeilemme kuukauden ajan yksinkertaisempaa raporttipohjaa ja seuraamme, säästyykö aikaa.",
        "sampleAnswerTr": "Bir ay boyunca daha basit bir rapor şablonu denememizi ve zaman kazanılıp kazanılmadığını izlememizi öneriyorum."
      },
      {
        "ai": "Entä tiimin muut jäsenet? Heillä on sama tilanne.",
        "hintTr": "Meslektaşlarla konuştuğunu söyle.",
        "sampleAnswerFi": "Olen puhunut kahden kollegan kanssa, ja heillä on samanlainen kokemus. Voisimme testata muutosta koko tiimissä.",
        "sampleAnswerTr": "İki iş arkadaşımla konuştum ve onlar da benzer durumda. Değişikliği tüm ekipte test edebiliriz."
      },
      {
        "ai": "Kuulostaa järkevältä. Milloin sinä voisit esitellä ehdotuksen?",
        "hintTr": "Zaman ve içerik söyle.",
        "sampleAnswerFi": "Voisin esitellä sen ensi viikon tiimipalaverissa ja tuoda mukaan ehdotuksen aikataulusta.",
        "sampleAnswerTr": "Gelecek haftaki ekip toplantısında sunabilirim ve bir takvim önerisi getirebilirim."
      },
      {
        "ai": "Hyvä. Sovi asiasta ensin tiimin kanssa ja raportoi minulle tuloksista.",
        "hintTr": "Onayla ve özet göndereceğini söyle.",
        "sampleAnswerFi": "Selvä. Minä valmistelen esityksen ja lähetän teille tiivistelmän ennen palaveria.",
        "sampleAnswerTr": "Tamam. Sunumu hazırlayacağım ve toplantıdan önce size bir özet göndereceğim."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Haluaisin keskustella työmäärästäni.",
        "tr": "İş yükümü konuşmak istiyorum."
      },
      {
        "fi": "Laatu alkoi kärsiä.",
        "tr": "Kalite düşmeye başladı."
      },
      {
        "fi": "Ehdotan, että ...",
        "tr": "... öneriyorum."
      },
      {
        "fi": "Voisimme testata muutosta.",
        "tr": "Değişikliği test edebiliriz."
      },
      {
        "fi": "Lähetän teille tiivistelmän.",
        "tr": "Size bir özet göndereceğim."
      }
    ]
  },
  {
    "id": "sp-b2-2",
    "level": "B2",
    "title": "Resmi kurumda (DVV)",
    "setting": "Yeni adresini bildirdin ama onay gelmedi. DVV’yi arayıp kaydın durumunu soruyorsun.",
    "goal": "Başvurunun durumunu öğrenmek, etkilerini sormak, yazılı onay talep etmek.",
    "steps": [
      {
        "ai": "Digi- ja väestötietovirasto, hyvää päivää.",
        "hintTr": "Konuyu ve süreyi söyle.",
        "sampleAnswerFi": "Hyvää päivää. Minulla on kysymys osoitteen rekisteröinnistä. Muutin uuteen asuntoon kaksi viikkoa sitten.",
        "sampleAnswerTr": "İyi günler. Adres kaydı hakkında sorum var. İki hafta önce yeni eve taşındım."
      },
      {
        "ai": "Oletko sinä tehnyt muuttoilmoituksen?",
        "hintTr": "Yaptığını ama onay gelmediğini söyle.",
        "sampleAnswerFi": "Kyllä, tein sen verkossa, mutta en ole saanut vahvistusta. Haluaisin tarkistaa, onko ilmoitus rekisteröity.",
        "sampleAnswerTr": "Evet, çevrim içi yaptım ama onay almadım. Bildirimin kaydedilip kaydedilmediğini kontrol etmek istiyorum."
      },
      {
        "ai": "Mikä on nimesi ja henkilötunnuksesi?",
        "hintTr": "Adını söyle; kimlik numarasını telefonda vermek istemiyorsan bunu belirt.",
        "sampleAnswerFi": "Nimeni on Emre Yılmaz. Henkilötunnukseni on 010190-123A, jos tarvitsette sen.",
        "sampleAnswerTr": "Adım Emre Yılmaz. Gerekirse kimlik numaram 010190-123A."
      },
      {
        "ai": "Kiitos. Ilmoitus on tullut perille, mutta käsittely on kesken. Se kestää noin viikon.",
        "hintTr": "Bunun etkilerini sor.",
        "sampleAnswerFi": "Selvä. Vaikuttaako tämä esimerkiksi postin saamiseen tai Kelaan?",
        "sampleAnswerTr": "Anladım. Bu durum örneğin posta almayı veya Kela’yı etkiler mi?"
      },
      {
        "ai": "Posti ohjautuu uuteen osoitteeseen, kun ilmoitus on käsitelty. Viranomaiset saavat tiedon rekisteristä.",
        "hintTr": "Yazılı onay iste.",
        "sampleAnswerFi": "Kiitos. Voinko minä pyytää kirjallisen vahvistuksen sähköisesti?",
        "sampleAnswerTr": "Teşekkürler. Elektronik olarak yazılı onay isteyebilir miyim?"
      },
      {
        "ai": "Kyllä, voit tilata todistuksen Suomi.fi-palvelusta. Tarvitset vahvan tunnistautumisen.",
        "hintTr": "Onayla ve teşekkür et.",
        "sampleAnswerFi": "Kiitos avusta. Minä tilaan todistuksen heti, kun tunnistautuminen toimii.",
        "sampleAnswerTr": "Yardımınız için teşekkürler. Kimlik doğrulama çalışır çalışmaz belgeyi sipariş edeceğim."
      },
      {
        "ai": "Hyvä. Onko sinulla muita kysymyksiä?",
        "hintTr": "Sorun yok de ve kapat.",
        "sampleAnswerFi": "Ei muuta, kiitos. Hyvää päivänjatkoa!",
        "sampleAnswerTr": "Başka bir şey yok, teşekkürler. İyi günler!"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minulla on kysymys osoitteen rekisteröinnistä.",
        "tr": "Adres kaydı hakkında sorum var."
      },
      {
        "fi": "Olen tehnyt muuttoilmoituksen.",
        "tr": "Adres değişikliği bildirimi yaptım."
      },
      {
        "fi": "Onko ilmoitus rekisteröity?",
        "tr": "Bildirim kaydedildi mi?"
      },
      {
        "fi": "Haluaisin kirjallisen vahvistuksen.",
        "tr": "Yazılı onay istiyorum."
      },
      {
        "fi": "Tarvitsen vahvan tunnistautumisen.",
        "tr": "Güçlü kimlik doğrulamaya ihtiyacım var."
      }
    ]
  },
  {
    "id": "sp-b2-3",
    "level": "B2",
    "title": "TE-palvelut (iş ve kariyer)",
    "setting": "Bir aydır işsizsin. TE ofisini arayıp haklarını, kurs seçeneklerini ve ödenek konusunu soruyorsun.",
    "goal": "Durumunu anlatmak, iş arama planını söylemek, eğitim ve ödenek bilgisi almak.",
    "steps": [
      {
        "ai": "TE-palvelut, hyvää päivää. Kuinka voin auttaa?",
        "hintTr": "Durumunu ve talebini söyle.",
        "sampleAnswerFi": "Hyvää päivää. Olen ollut työttömänä kuukauden, ja haluaisin tietää, mitä palveluita minulle kuuluu.",
        "sampleAnswerTr": "İyi günler. Bir aydır işsizim ve bana hangi hizmetlerin sunulduğunu öğrenmek istiyorum."
      },
      {
        "ai": "Oletko sinä ilmoittautunut työnhakijaksi?",
        "hintTr": "Kayıt olduğunu ve deneyimini söyle.",
        "sampleAnswerFi": "Kyllä, ilmoittauduin verkossa ja sain vahvistuksen. Minulla on aiempaa kokemusta logistiikasta.",
        "sampleAnswerTr": "Evet, çevrim içi kaydoldum ve onay aldım. Lojistikte deneyimim var."
      },
      {
        "ai": "Minkälaista työtä sinä etsit?",
        "hintTr": "Pozisyon ve ehliyet gibi somut bilgi ver.",
        "sampleAnswerFi": "Etsin kokopäiväistä työtä varastossa tai kuljetuksessa. Minulla on voimassa oleva C-kortti.",
        "sampleAnswerTr": "Depoda veya taşımacılıkta tam zamanlı iş arıyorum. Geçerli C ehliyetim var."
      },
      {
        "ai": "Oletko sinä kiinnostunut koulutuksesta? Meillä on täydennyskoulutus logistiikkaan.",
        "hintTr": "İlgilen ve ücret durumunu sor.",
        "sampleAnswerFi": "Kyllä, erityisesti jos koulutus parantaa mahdollisuuksiani. Onko se palkallinen?",
        "sampleAnswerTr": "Evet, özellikle eğitim imkânlarımı artırıyorsa. Ücretli mi?"
      },
      {
        "ai": "Se voi olla työvoimakoulutusta, jolloin sinä saat ylläpitokorvausta. Tarkistan vaihtoehdot.",
        "hintTr": "Ödenek hesabını sor.",
        "sampleAnswerFi": "Kiitos. Haluaisin myös tietää, miten työttömyysetuus lasketaan tässä tilanteessa.",
        "sampleAnswerTr": "Teşekkürler. Bu durumda işsizlik ödeneğinin nasıl hesaplandığını da öğrenmek istiyorum."
      },
      {
        "ai": "Työttömyysetuudesta vastaa Kela tai kassasi. Minä lähetän sinulle linkin ja ohjeet.",
        "hintTr": "Takip görüşmesi öner.",
        "sampleAnswerFi": "Selvä. Voimmeko sopia seurantapuhelun ensi viikolle?",
        "sampleAnswerTr": "Tamam. Gelecek hafta için bir takip görüşmesi ayarlayabilir miyiz?"
      }
    ],
    "keyPhrases": [
      {
        "fi": "Olen ollut työttömänä kuukauden.",
        "tr": "Bir aydır işsizim."
      },
      {
        "fi": "Olen ilmoittautunut työnhakijaksi.",
        "tr": "İş arayan olarak kaydoldum."
      },
      {
        "fi": "Etsin kokopäiväistä työtä.",
        "tr": "Tam zamanlı iş arıyorum."
      },
      {
        "fi": "Onko koulutus palkallinen?",
        "tr": "Eğitim ücretli mi?"
      },
      {
        "fi": "Miten työttömyysetuus lasketaan?",
        "tr": "İşsizlik ödeneği nasıl hesaplanıyor?"
      }
    ]
  },
  {
    "id": "sp-b2-4",
    "level": "B2",
    "title": "Anaokulu görüşmesi",
    "setting": "Kızın yeni anaokuluna başlayacak. Öğretmenle alışma sürecini ve iletişimi konuşuyorsun.",
    "goal": "Çocuğun dil durumunu anlatmak, iletişim ve hastalık sürecini sormak, veli görüşmesi planlamak.",
    "steps": [
      {
        "ai": "Hei, tervetuloa päiväkoti Pihlajaan. Sinä halusit keskustella lapsenne aloituksesta.",
        "hintTr": "Süreci ve hazırlığı sor.",
        "sampleAnswerFi": "Kiitos. Kyllä, haluaisin tietää, miten aloitus etenee ja mitä meidän pitää varata mukaan.",
        "sampleAnswerTr": "Teşekkürler. Evet, başlangıcın nasıl ilerleyeceğini ve ne hazırlamamız gerektiğini öğrenmek istiyorum."
      },
      {
        "ai": "Lapsi aloittaa pienryhmässä. Ensimmäiset päivät ovat lyhyempiä.",
        "hintTr": "Kızın evde Türkçe konuştuğunu söyle.",
        "sampleAnswerFi": "Se kuulostaa hyvältä. Meidän tytär puhuu kotona turkkia eikä vielä juuri suomea.",
        "sampleAnswerTr": "Kulağa iyi geliyor. Kızımız evde Türkçe konuşuyor ve henüz neredeyse hiç Fince bilmiyor."
      },
      {
        "ai": "Se on täysin tavallista. Me tuemme kielen oppimista leikkien ja kuvien avulla.",
        "hintTr": "Yazılı günlük bilgi iste.",
        "sampleAnswerFi": "Hyvä. Voimmeko sopia, että henkilökunta kertoo meille päivän tapahtumista myös kirjallisesti?",
        "sampleAnswerTr": "Güzel. Personelin günün olaylarını bize yazılı olarak da anlatmasını kararlaştırabilir miyiz?"
      },
      {
        "ai": "Kyllä, me käytämme viestisovellusta. Sinä saat tunnukset ensimmäisellä viikolla.",
        "hintTr": "Hastalık durumunda ne yapılacağını sor.",
        "sampleAnswerFi": "Kiitos. Entä jos lapsi sairastuu? Mihin meidän pitää ilmoittaa?",
        "sampleAnswerTr": "Teşekkürler. Çocuk hastalanırsa ne olacak? Nereye bildirmeliyiz?"
      },
      {
        "ai": "Ilmoita ryhmän opettajalle aamulla viestillä tai soita päiväkodin numeroon.",
        "hintTr": "Veli görüşmesi iste.",
        "sampleAnswerFi": "Selvä. Onko meillä mahdollisuus keskusteluun kolmen kuukauden kuluttua?",
        "sampleAnswerTr": "Anladım. Üç ay sonra bir görüşme yapma imkânımız var mı?"
      },
      {
        "ai": "Kyllä, me järjestämme vanhempainkeskustelun. Sovitaan alustava aika syyskuulle.",
        "hintTr": "Onayla ve teşekkür et.",
        "sampleAnswerFi": "Sopii hyvin. Kiitos, että vastasitte kysymyksiin niin selkeästi.",
        "sampleAnswerTr": "Çok uygun. Soruları bu kadar açık yanıtladığınız için teşekkürler."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Lapsi aloittaa päiväkodissa.",
        "tr": "Çocuk anaokuluna başlıyor."
      },
      {
        "fi": "Me puhumme kotona turkkia.",
        "tr": "Evde Türkçe konuşuyoruz."
      },
      {
        "fi": "Mihin meidän pitää ilmoittaa?",
        "tr": "Nereye bildirmeliyiz?"
      },
      {
        "fi": "Vanhempainkeskustelu",
        "tr": "Veli görüşmesi"
      },
      {
        "fi": "Viestisovellus",
        "tr": "Mesaj uygulaması"
      }
    ]
  },
  {
    "id": "sp-c1-1",
    "level": "C1",
    "title": "İş yerinde toplantı",
    "setting": "Çeyrek toplantısında müşteri geri bildirimlerini sunuyorsun. Yönetici verilerin nedenini ve çözümü soruyor.",
    "goal": "Veriyi yorumlamak, nedenleri açıklamak, ölçülebilir öneri ve sorumluluk almak.",
    "steps": [
      {
        "ai": "Siirrytään seuraavaan kohtaan: asiakaspalautteiden käsittely. Emre, sinulla oli analyysi valmiina?",
        "hintTr": "Ana bulguyu sayıyla sun.",
        "sampleAnswerFi": "Kyllä. Kävin läpi kuluvan vuosineljänneksen palautteet. Käsittelyaika on pidentynyt 12 prosenttia, ja valitukset keskittyvät kahteen tuoteryhmään.",
        "sampleAnswerTr": "Evet. Bu çeyreğin geri bildirimlerini inceledim. İşlem süresi yüzde 12 uzadı ve şikâyetler iki ürün grubunda yoğunlaşıyor."
      },
      {
        "ai": "Mistä pidentyminen johtuu?",
        "hintTr": "Nedenleri ayır: destek ve talimatlar.",
        "sampleAnswerFi": "Analyysin perusteella syy on osittain ruuhkautunut tuki ja osittain puutteellinen ohjeistus, joka johtaa toistuviin yhteydenottoihin.",
        "sampleAnswerTr": "Analize göre neden kısmen tıkanan destek, kısmen de tekrarlayan başvurulara yol açan yetersiz yönergeler."
      },
      {
        "ai": "Mitä sinä suosittelet?",
        "hintTr": "İki önlem ve beklenen etki.",
        "sampleAnswerFi": "Suosittelen kahta toimenpidettä: ohjeiden päivittämistä ja tukipyyntöjen luokittelua kiireellisyyden mukaan. Se vähentäisi toistuvia yhteydenottoja.",
        "sampleAnswerTr": "İki önlem öneriyorum: yönergelerin güncellenmesi ve destek taleplerinin aciliyete göre sınıflandırılması. Bu, tekrarlayan başvuruları azaltır."
      },
      {
        "ai": "Kuinka nopeasti vaikutus näkyisi?",
        "hintTr": "Süre ve ölçüt ver.",
        "sampleAnswerFi": "Pilotissa vaikutus näkyisi arvioni mukaan neljän viikon kuluessa. Mittaisin käsittelyaikaa ja toistuvien yhteydenottojen määrää.",
        "sampleAnswerTr": "Tahminime göre pilotta etki dört hafta içinde görülür. İşlem süresini ve tekrarlayan başvuru sayısını ölçerdim."
      },
      {
        "ai": "Kuka ottaa vastuun toteutuksesta?",
        "hintTr": "Sorumluluk al ve kaynak iste.",
        "sampleAnswerFi": "Voin koordinoida ohjeiden päivityksen, jos asiakaspalvelun tiimi osallistuu sisällön tarkistamiseen. Tarvitsen siihen noin kaksi työpäivää.",
        "sampleAnswerTr": "Müşteri hizmetleri ekibi içeriği kontrol ederse yönergelerin güncellenmesini koordine edebilirim. Bunun için yaklaşık iki iş gününe ihtiyacım var."
      },
      {
        "ai": "Sovitaan niin. Palataan asiaan seuraavassa palaverissa tulosten kanssa.",
        "hintTr": "Muistio ve takvim sözü ver.",
        "sampleAnswerFi": "Selvä. Lähetän muistion ja aikataulun huomiseen mennessä, jotta kaikki voivat kommentoida sitä ennen seuraavaa kokousta.",
        "sampleAnswerTr": "Tamam. Herkes bir sonraki toplantıdan önce yorum yapabilsin diye notu ve takvimi yarına kadar göndereceğim."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Käsittelyaika on pidentynyt 12 prosenttia.",
        "tr": "İşlem süresi yüzde 12 uzadı."
      },
      {
        "fi": "Analyysin perusteella ...",
        "tr": "Analize göre ..."
      },
      {
        "fi": "Suosittelen kahta toimenpidettä.",
        "tr": "İki önlem öneriyorum."
      },
      {
        "fi": "Voin koordinoida ...",
        "tr": "... koordine edebilirim."
      },
      {
        "fi": "Lähetän muistion huomiseen mennessä.",
        "tr": "Notu yarına kadar göndereceğim."
      }
    ]
  },
  {
    "id": "sp-c1-2",
    "level": "C1",
    "title": "YKI konuşma sınavı provası",
    "setting": "YKI orta düzey konuşma bölümü provası. Sınav görevlisi hobi, değişim ve görüş soruları soruyor.",
    "goal": "Akıcı, gerekçeli ve örnekli yanıtlar vermek; görüş belirtip gerekçelendirmek.",
    "steps": [
      {
        "ai": "Aloitetaan. Kerro minulle harrastuksistasi ja siitä, miksi ne ovat sinulle tärkeitä.",
        "hintTr": "Hobi + neden önemli olduğu.",
        "sampleAnswerFi": "Minulle tärkein harrastus on valokuvaus. Se auttaa minua keskittymään ja huomaamaan ympäristön yksityiskohdat, ja samalla opin suomea kuvaamalla arkea täällä.",
        "sampleAnswerTr": "Benim için en önemli hobi fotoğrafçılık. Odaklanmama ve çevredeki ayrıntıları fark etmeme yardım ediyor; aynı zamanda buradaki günlük hayatı fotoğraflayarak Fince öğreniyorum."
      },
      {
        "ai": "Miten harrastuksesi on muuttunut muuton jälkeen?",
        "hintTr": "Değişimi karşılaştırarak anlat.",
        "sampleAnswerFi": "Suomessa kuvaan paljon enemmän luontoa, koska valo ja vuodenajat ovat niin erilaisia kuin kotimaassani. Se on opettanut minulle kärsivällisyyttä.",
        "sampleAnswerTr": "Finlandiya’da çok daha fazla doğa fotoğrafı çekiyorum, çünkü ışık ve mevsimler ülkemdekinden çok farklı. Bu bana sabrı öğretti."
      },
      {
        "ai": "Oletko sinä tutustunut uusiin ihmisiin harrastuksen kautta?",
        "hintTr": "Somut bir deneyim anlat.",
        "sampleAnswerFi": "Kyllä, liityin paikalliseen valokuvauskerhoon. Aluksi oli vaikea puhua, mutta yhteinen tekeminen helpotti, ja nykyään käymme joskus yhdessä kuvaamassa.",
        "sampleAnswerTr": "Evet, yerel fotoğraf kulübüne katıldım. Başta konuşmak zordu ama ortak bir uğraş kolaylaştırdı; artık bazen birlikte fotoğraf çekmeye gidiyoruz."
      },
      {
        "ai": "Mitä mieltä sinä olet siitä, että harrastukset maksavat yhä enemmän?",
        "hintTr": "Görüş + çözüm öner.",
        "sampleAnswerFi": "Ymmärrän huolen. Itse olen ratkaissut asian käyttämällä lainavälineitä ja ilmaisia reittejä, mutta pitkällä aikavälillä kaupungin pitäisi tukea edullisia harrastusmahdollisuuksia.",
        "sampleAnswerTr": "Endişeyi anlıyorum. Ben bunu ödünç ekipman ve ücretsiz güzergâhlar kullanarak çözdüm, ama uzun vadede şehrin uygun fiyatlı hobi imkânlarını desteklemesi gerekir."
      },
      {
        "ai": "Entä jos sinun pitäisi suositella harrastusta uudelle maahanmuuttajalle?",
        "hintTr": "Dil öğrenmeyle bağlantı kur.",
        "sampleAnswerFi": "Suosittelisin jotain, jossa kieli opitaan tekemisen kautta, esimerkiksi yhdistystoimintaa tai liikuntaryhmää. Siellä virheet ovat luonnollinen osa tilannetta.",
        "sampleAnswerTr": "Dilin yaparak öğrenildiği bir şey önerirdim; örneğin dernek faaliyeti veya spor grubu. Orada hatalar durumun doğal bir parçası."
      },
      {
        "ai": "Kiitos. Lopuksi: mitä sinä haluaisit kehittää suomen kielessäsi seuraavan vuoden aikana?",
        "hintTr": "Somut hedef ve yöntem söyle.",
        "sampleAnswerFi": "Haluaisin puhua sujuvammin nopeissa tilanteissa ja laajentaa sanastoa työelämän ulkopuolelle. Siksi aion lukea suomeksi joka päivä ja käydä keskustelukurssilla.",
        "sampleAnswerTr": "Hızlı durumlarda daha akıcı konuşmak ve kelime dağarcığımı iş hayatının dışına taşımak istiyorum. Bu yüzden her gün Fince okuyacağım ve konuşma kursuna gideceğim."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Minulle tärkein harrastus on ...",
        "tr": "Benim için en önemli hobi ..."
      },
      {
        "fi": "Se on opettanut minulle ...",
        "tr": "Bu bana ... öğretti."
      },
      {
        "fi": "Mitä mieltä sinä olet ...?",
        "tr": "... hakkında ne düşünüyorsun?"
      },
      {
        "fi": "Ymmärrän huolen, mutta ...",
        "tr": "Endişeyi anlıyorum ama ..."
      },
      {
        "fi": "Aion kehittää ...",
        "tr": "... geliştirmeyi planlıyorum."
      }
    ]
  },
  {
    "id": "sp-c2-1",
    "level": "C2",
    "title": "Depozito tartışması (ev sahibi)",
    "setting": "Taşındıktan sonra depozitodan 400 euro kesildi. Ev sahibiyle muayene sonuçlarını müzakere ediyorsun.",
    "goal": "Kanıtlarla itiraz etmek, kalemleri ayrıştırmak, yazılı anlaşma sağlamak.",
    "steps": [
      {
        "ai": "Muuttotarkastus on tehty, ja vähennämme vakuudestasi 400 euroa siivouskuluihin. Asunto ei ollut riittävän puhdas.",
        "hintTr": "Nazik itiraz et, gözlemini söyle.",
        "sampleAnswerFi": "Ymmärrän näkemyksenne, mutta haluaisin käydä perustelut läpi, sillä olin itse paikalla muuttosiivouksen jälkeen. Pölyä oli lähinnä parvekkeen kynnyksellä, ei koko asunnossa.",
        "sampleAnswerTr": "Görüşünüzü anlıyorum, ancak gerekçeleri gözden geçirmek istiyorum; taşınma temizliğinden sonra ben de oradaydım. Toz esas olarak balkon eşiğindeydi, tüm dairede değil."
      },
      {
        "ai": "Tarkastaja merkitsi, että keittiön kaapissa oli rasvaa ja kylpyhuoneen saumat olivat likaiset.",
        "hintTr": "Kanıt ve önceki bildirimini söyle.",
        "sampleAnswerFi": "Kylpyhuoneen saumat olivat huonossa kunnossa jo muuttaessani sisään, ja ilmoitin siitä sähköpostitse heti ensimmäisellä viikolla. Minulla on siitä kirjallinen todiste.",
        "sampleAnswerTr": "Banyo derzleri taşındığımda zaten kötü durumdaydı ve ilk hafta e-postayla bildirdim. Bunun yazılı kanıtı var."
      },
      {
        "ai": "Jos se oli jo silloin huono, miksi asiaa ei korjattu?",
        "hintTr": "Cevabı ve talebini kanıta bağla.",
        "sampleAnswerFi": "Pyysinkin korjausta, mutta vastausta ei tullut. Voitteko tarkistaa viestin, jonka lähetin asunnonvälittäjänne kautta?",
        "sampleAnswerTr": "Düzeltme de istedim ama yanıt gelmedi. Emlakçınız aracılığıyla gönderdiğim mesajı kontrol edebilir misiniz?"
      },
      {
        "ai": "Me tarkistamme asian. Silloinkaan siivouskuluja ei voi kokonaan poistaa.",
        "hintTr": "Tümünü değil, kalemlerin ayrılmasını iste.",
        "sampleAnswerFi": "En pyydä poistamaan kaikkia kuluja, vaan erittelemään ne. Jos saumat ovat aiempaa kulumaa, niiden puhdistus ei ole minun vastuullani, ja kuitista pitäisi ilmetä, mitä todella tehtiin.",
        "sampleAnswerTr": "Tüm masrafların silinmesini istemiyorum, kalemlere ayrılmasını istiyorum. Derzler önceki aşınmaysa temizliği benim sorumluluğum değil; fişten gerçekte ne yapıldığı görünmeli."
      },
      {
        "ai": "Entä keittiö? Meillä on valokuva, jossa näkyy rasvaa kaapin ovessa.",
        "hintTr": "Fotoğrafın koşulunu sorgula, karşı kanıt öner.",
        "sampleAnswerFi": "Kuva on otettu alakerrasta tulevan valon kulmasta, jossa pinta näyttää kostealta. Ehdotan, että katsomme omat muuttoa edeltävät ja sen jälkeiset kuvani rinnakkain.",
        "sampleAnswerTr": "Fotoğraf alttan gelen ışığın açısından çekilmiş; yüzey o açıdan nemli görünüyor. Taşınmadan önceki ve sonraki kendi fotoğraflarımı yan yana incelemeyi öneriyorum."
      },
      {
        "ai": "Jos kuvanne osoittavat, että ero on vähäinen, me voimme palauttaa 300 euroa. Sopiiko se?",
        "hintTr": "Kabul et ama yazılı onay ve geri ödeme şartı koy.",
        "sampleAnswerFi": "Sopii, sillä se vastaa vajaan tunnin siivousta. Voitteko kuitenkin vahvistaa sovinnon sähköpostitse ja palauttaa summan samalla tilille, jolta vakuus maksettiin?",
        "sampleAnswerTr": "Uygun, çünkü bir saatten az temizliğe denk geliyor. Ancak anlaşmayı e-postayla onaylayıp tutarı depozitonun ödendiği hesaba geri gönderebilir misiniz?"
      },
      {
        "ai": "Kyllä. Lähetämme vahvistuksen ja kuittikopion huomisen aikana.",
        "hintTr": "Kapanışı netleştir.",
        "sampleAnswerFi": "Kiitos. Haluan itsekin kirjata lopputuloksen, jotta voimme välttää vastaavat epäselvyydet tulevaisuudessa.",
        "sampleAnswerTr": "Teşekkürler. Gelecekte benzer belirsizlikleri önlemek için sonucu ben de kayda geçirmek istiyorum."
      }
    ],
    "keyPhrases": [
      {
        "fi": "Haluaisin käydä perustelut läpi.",
        "tr": "Gerekçeleri gözden geçirmek istiyorum."
      },
      {
        "fi": "Minulla on siitä kirjallinen todiste.",
        "tr": "Bunun yazılı kanıtı var."
      },
      {
        "fi": "En pyydä poistamaan kaikkia kuluja, vaan erittelemään ne.",
        "tr": "Tüm masrafların silinmesini değil, ayrıştırılmasını istiyorum."
      },
      {
        "fi": "Ehdotan, että katsomme kuvat rinnakkain.",
        "tr": "Fotoğrafları yan yana incelemeyi öneriyorum."
      },
      {
        "fi": "Voitteko vahvistaa sovinnon sähköpostitse?",
        "tr": "Anlaşmayı e-postayla onaylayabilir misiniz?"
      }
    ]
  }
]
