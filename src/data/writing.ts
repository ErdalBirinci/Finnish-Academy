import type { WritingTask } from '../types'

export const writingTasks: WritingTask[] = [
  {
    "id": "wr-a1-1",
    "level": "A1",
    "title": "Kendin hakkında beş cümle",
    "kind": "Kelime ve cümle kurma",
    "brief": "Aşağıdaki kelimeleri kullanarak kendin hakkında beş kısa cümle yaz: minä, asua, opiskella, pitää, perhe. Her cümlede en az bir fiil olsun. Nokta ve büyük harf kullan.",
    "minWords": 30,
    "maxWords": 50,
    "checklist": [
      "Beş ayrı cümle yazdım.",
      "Her cümlede özne ve fiil var.",
      "Cümlelerin ilk harfi büyük, sonunda nokta var.",
      "Verilen kelimelerin en az dördünü kullandım."
    ],
    "modelAnswerFi": "Minä asun Helsingissä. Minä opiskelen suomea joka päivä. Minulla on pieni perhe. Minä pidän kahvista ja pullasta. Minun kotini on pieni mutta valoisa. Minä työskentelen kaupassa. Minä olen iloinen, kun aurinko paistaa.",
    "modelAnswerTr": "Helsinki’de yaşıyorum. Her gün Fince çalışıyorum. Küçük bir ailem var. Kahveyi ve çöreği seviyorum. Evim küçük ama aydınlık. Bir mağazada çalışıyorum. Güneş parladığında mutlu oluyorum.",
    "usefulPhrases": [
      {
        "fi": "Minä asun ...",
        "tr": "... yaşıyorum."
      },
      {
        "fi": "Minä opiskelen ...",
        "tr": "... okuyorum/çalışıyorum."
      },
      {
        "fi": "Minulla on ...",
        "tr": "... var."
      },
      {
        "fi": "Minä pidän ...sta",
        "tr": "... hoşuma gidiyor."
      },
      {
        "fi": "Minun ... on ...",
        "tr": "Benim ... ...dır."
      }
    ]
  },
  {
    "id": "wr-a1-2",
    "level": "A1",
    "title": "Kendini tanıtma metni",
    "kind": "Kişisel tanıtım",
    "brief": "Yeni bir Fince kursuna başladın. Kurs arkadaşlarına kendini tanıtan kısa bir metin yaz: adın, yaşadığın şehir, memleketin, işin ve neden Fince öğrendiğin.",
    "minWords": 30,
    "maxWords": 50,
    "checklist": [
      "Adımı ve memleketimi yazdım.",
      "Nerede yaşadığımı ve ne iş yaptığımı yazdım.",
      "Fince öğrenme nedenimi yazdım.",
      "Kısa ve anlaşılır cümleler kullandım."
    ],
    "modelAnswerFi": "Hei! Minä olen Emre. Minä olen kotoisin Turkista. Minä asun nyt Espoossa. Minä olen bussikuski ja minä pidän työstäni. Minä opiskelen suomea, koska haluan puhua asiakkaiden kanssa. Minä pidän Suomesta, koska luonto on kaunis ja rauhallinen.",
    "modelAnswerTr": "Merhaba! Ben Emre. Türkiye’den geliyorum. Şimdi Espoo’da yaşıyorum. Otobüs şoförüyüm ve işimi seviyorum. Fince öğreniyorum çünkü müşterilerle konuşmak istiyorum. Finlandiya’yı seviyorum çünkü doğası güzel ve sakin.",
    "usefulPhrases": [
      {
        "fi": "Minä olen kotoisin Turkista.",
        "tr": "Türkiye’den geliyorum."
      },
      {
        "fi": "Minä asun nyt Espoossa.",
        "tr": "Şimdi Espoo’da yaşıyorum."
      },
      {
        "fi": "Minä olen ...",
        "tr": "Ben ..."
      },
      {
        "fi": "Minä opiskelen suomea, koska ...",
        "tr": "Fince öğreniyorum çünkü ..."
      },
      {
        "fi": "Haluan puhua ... kanssa.",
        "tr": "... ile konuşmak istiyorum."
      }
    ]
  },
  {
    "id": "wr-a1-3",
    "level": "A1",
    "title": "Arkadaşa kısa mesaj",
    "kind": "Informel mesaj",
    "brief": "Arkadaşınla saat 18.00’de kafede buluşacaktın ama işin uzadı. Ona 20 dakika geç kalacağını, nedenini ve nerede bekleyebileceğini anlatan kısa bir mesaj yaz.",
    "minWords": 30,
    "maxWords": 50,
    "checklist": [
      "Selamlaşma ile başladım.",
      "Geç kalacağımı ve nedenini yazdım.",
      "Yeni saat önerdim.",
      "Özür dileyip vedalaştım."
    ],
    "modelAnswerFi": "Moi! Anteeksi, minä olen myöhässä. Minun bussi on myöhässä 20 minuuttia. Minä tulen kello 18.20. Odota minua kahvilassa, ole hyvä. Minä olen bussissa nyt. Soita minulle, kun sinä olet kahvilassa. Nähdään pian!",
    "modelAnswerTr": "Selam! Kusura bakma, geç kaldım. Otobüsüm 20 dakika geçıktı. 18.20’de geliyorum. Lütfen kafede beni bekle. Şu an otobüsteyim. Kafede olduğunda beni ara. Yakında görüşürüz!",
    "usefulPhrases": [
      {
        "fi": "Anteeksi, minä olen myöhässä.",
        "tr": "Kusura bakma, geçıktım."
      },
      {
        "fi": "Minun bussi on myöhässä.",
        "tr": "Otobüsüm geçıktı."
      },
      {
        "fi": "Minä tulen kello ...",
        "tr": "Saat ... geleceğim."
      },
      {
        "fi": "Odota minua, ole hyvä.",
        "tr": "Lütfen beni bekle."
      },
      {
        "fi": "Nähdään pian!",
        "tr": "Yakında görüşürüz!"
      }
    ]
  },
  {
    "id": "wr-a1-4",
    "level": "A1",
    "title": "Öğretmene kısa e-posta",
    "kind": "E-posta",
    "brief": "Fince kursunun öğretmenine e-posta yaz. Dün derste yoktun çünkü hastaydın. Ödevi sor ve gelecek hafta derse geleceğini söyle.",
    "minWords": 30,
    "maxWords": 50,
    "checklist": [
      "Uygun bir selamlama kullandım (Hei / Hyvä ...).",
      "Neden gelmediğimi yazdım.",
      "Ödevi sordum.",
      "Kibar bir kapanış yaptım."
    ],
    "modelAnswerFi": "Hei opettaja! Minä en ollut kurssilla eilen, koska minä olin kipeä. Anteeksi! Mikä on kotitehtävä? Minä tulen kurssille ensi viikolla. Meillä on kurssi tiistaisin ja torstaisin. Minä haluan oppia nopeasti. Terveisin Emre",
    "modelAnswerTr": "Merhaba öğretmenim! Dün kursta yoktum çünkü hastaydım. Kusura bakmayın! Ev ödevi ne? Gelecek hafta kursa geleceğim. Kurs salı ve perşembe günleri. Hızlı öğrenmek istiyorum. Saygılarımla Emre",
    "usefulPhrases": [
      {
        "fi": "Hei opettaja!",
        "tr": "Merhaba öğretmenim!"
      },
      {
        "fi": "Minä en ollut kurssilla, koska ...",
        "tr": "Kursta yoktum çünkü ..."
      },
      {
        "fi": "Olin kipeä.",
        "tr": "Hastaydım."
      },
      {
        "fi": "Mikä on kotitehtävä?",
        "tr": "Ev ödevi ne?"
      },
      {
        "fi": "Terveisin ...",
        "tr": "Saygılarımla ..."
      }
    ]
  },
  {
    "id": "wr-a2-1",
    "level": "A2",
    "title": "Hafta sonu daveti",
    "kind": "Informel mesaj",
    "brief": "Arkadaşına cumartesi akşamı için davet mesajı yaz. Saat ve yeri söyle, ne yapacağınızı anlat ve gelemeyecekse haber vermesini iste.",
    "minWords": 50,
    "maxWords": 80,
    "checklist": [
      "Selamlaşma ve hâl hatır sordum.",
      "Gün, saat ve yeri net yazdım.",
      "Planı kısaca açıkladım.",
      "Cevap istedim ve vedalaştım."
    ],
    "modelAnswerFi": "Moi Matti! Mitä sinulle kuuluu? Minulla on vapaata viikonloppuna. Haluaisitko sinä tulla meille lauantaina kello 17? Me voimme laittaa ruokaa yhdessä ja katsoa jääkiekkoa. Minä ostan myös kahvia ja pullaa. Kerrothan perjantaihin mennessä, jos sinulle sopii. Minun siskoni tulee myös mukaan. Hän puhuu suomea hyvin. Meillä on sauna lämmin. Jos sinä tulet, ota uimapuku mukaan. Terveisin Emre",
    "modelAnswerTr": "Selam Matti! Nasılsın? Hafta sonu boşum. Cumartesi saat 17’de bize gelmek ister misin? Birlikte yemek yapıp buz hokeyi izleyebiliriz. Kahve ve çörek de alacağım. Uygunsa cuma gününe kadar haber ver. Kız kardeşim de geliyor. Finceyi iyi konuşuyor. Saunamız sıcak. Gelirsen mayo getir. Selamlar Emre",
    "usefulPhrases": [
      {
        "fi": "Mitä sinulle kuuluu?",
        "tr": "Nasılsın?"
      },
      {
        "fi": "Haluaisitko sinä tulla meille?",
        "tr": "Bize gelmek ister misin?"
      },
      {
        "fi": "Me voimme ... yhdessä.",
        "tr": "Birlikte ... yapabiliriz."
      },
      {
        "fi": "Kerrothan, jos sinulle sopii.",
        "tr": "Uygunsa haber verir misin?"
      },
      {
        "fi": "Nähdään lauantaina!",
        "tr": "Cumartesi görüşürüz!"
      }
    ]
  },
  {
    "id": "wr-a2-2",
    "level": "A2",
    "title": "Randevu erteleme e-postası",
    "kind": "E-posta",
    "brief": "Sağlık merkezinde perşembe saat 9.00’da randevun var ama iş seyahati çıktı. Randevuyu ertelemek için resmi ama sade bir e-posta yaz; yeni uygun günleri öner.",
    "minWords": 50,
    "maxWords": 80,
    "checklist": [
      "Konuyu ilk cümlede yazdım.",
      "Randevu tarih ve saatini belirttim.",
      "Erteleme nedenini yazdım.",
      "Yeni gün önerdim ve iletişim bilgisi verdim."
    ],
    "modelAnswerFi": "Hei! Minulla on aika terveyskeskuksessa torstaina 12.5. kello 9. Minun pitää matkustaa työn takia, joten minä en voi tulla. Voinko minä siirtää ajan seuraavalle viikolle? Minulle sopii maanantai tai keskiviikko iltapäivällä. Kiitos avusta! Minun työni on tärkeä, enkä voi peruuttaa matkaa. Kiitos ymmärryksestä. Olen tavoitettavissa myös puhelimella. Terveisin Emre Yılmaz, puh. 040 123 4567",
    "modelAnswerTr": "Merhaba! 12.5 perşembe saat 9.00’da sağlık merkezinde randevum var. İş için seyahat etmem gerekiyor, bu yüzden gelemeyeceğim. Randevuyu gelecek haftaya alabilir miyim? Pazartesi veya çarşamba öğleden sonra bana uygun. Yardımınız için teşekkürler! İşim önemli ve seyahati iptal edemiyorum. Anlayışınız için teşekkürler. Telefonla da ulaşılabilirim. Saygılarımla Emre Yılmaz, tel. 040 123 4567",
    "usefulPhrases": [
      {
        "fi": "Minulla on aika ...",
        "tr": "... randevum var."
      },
      {
        "fi": "Minä en voi tulla.",
        "tr": "Gelemeyeceğim."
      },
      {
        "fi": "Voinko minä siirtää ajan?",
        "tr": "Randevuyu erteleyebilir miyim?"
      },
      {
        "fi": "Minulle sopii ...",
        "tr": "Bana ... uygun."
      },
      {
        "fi": "Kiitos avusta!",
        "tr": "Yardımınız için teşekkürler!"
      }
    ]
  },
  {
    "id": "wr-a2-3",
    "level": "A2",
    "title": "Günlük rutinim",
    "kind": "Kısa metin",
    "brief": "Bir Fince ders kitabı için günlük rutinini anlatan kısa bir paragraf yaz: sabah, iş, akşam ve Fince çalışma zamanı. Zaman ifadeleri kullan.",
    "minWords": 50,
    "maxWords": 80,
    "checklist": [
      "Günün akışını sırayla anlattım.",
      "En az dört zaman ifadesi kullandım.",
      "Fiilleri doğru çekimledim (minä -n).",
      "Paragraf bütünlüğü var."
    ],
    "modelAnswerFi": "Minä herään joka aamu kello kuusi. Ensin minä juon kahvia ja luen uutiset puhelimesta. Sitten minä menen töihin bussilla. Työ alkaa kello kahdeksan. Iltapäivällä minä käyn kaupassa ja laitan ruokaa. Illalla minä opiskelen suomea puoli tuntia. Viikonloppuna minä siivoan ja käyn lenkillä. Minä käyn myös kirjastossa. Minä menen nukkumaan kello 22.",
    "modelAnswerTr": "Her sabah saat altıda uyanıyorum. Önce kahve içip telefondan haberleri okuyorum. Sonra otobüsle işe gidiyorum. İş saat sekizde başlıyor. Öğleden sonra markete gidip yemek yapıyorum. Akşam yarım saat Fince çalışıyorum. Hafta sonu temizlik yapıp yürüyüşe çıkıyorum. Kütüphaneye de gidiyorum. Saat 22’de yatıyorum.",
    "usefulPhrases": [
      {
        "fi": "Minä herään kello ...",
        "tr": "Saat ... uyanıyorum."
      },
      {
        "fi": "Ensin minä ...",
        "tr": "Önce ben ..."
      },
      {
        "fi": "Sitten minä ...",
        "tr": "Sonra ben ..."
      },
      {
        "fi": "Illalla minä ...",
        "tr": "Akşam ben ..."
      },
      {
        "fi": "Minä menen nukkumaan.",
        "tr": "Yatmaya gidiyorum."
      }
    ]
  },
  {
    "id": "wr-a2-4",
    "level": "A2",
    "title": "Kela’ya belge sorusu",
    "kind": "Resmi e-posta",
    "brief": "Kela’ya e-posta yaz: yeni eve taşındın, konut desteği başvurusu yapmak istiyorsun. Hangi belgelerin gerektiğini sor ve çevrim içi başvuru için yardım iste.",
    "minWords": 50,
    "maxWords": 80,
    "checklist": [
      "Resmi bir selamlama kullandım.",
      "Durumumu (taşınma, çalışma) yazdım.",
      "Somut sorular sordum.",
      "Ad ve iletişim bilgisi ekledim."
    ],
    "modelAnswerFi": "Hei! Minä muutin uuteen asuntoon 1.5. ja haluaisin hakea asumistukea. Minulla on työsopimus ja palkkatodistus. Tarvitsenko minä myös vuokrasopimuksen kopion? Voinko minä lähettää hakemuksen verkossa? Minä tarvitsen apua, koska minun suomen kieli on vielä heikko. Kiitos vastauksesta! Minulla on myös kysymys maksupäivistä: milloin tuki maksetaan ensimmäisen kerran? Terveisin Emre Yılmaz",
    "modelAnswerTr": "Merhaba! 1.5’te yeni eve taşındım ve konut desteği başvurusu yapmak istiyorum. İş sözleşmem ve maaş belgem var. Kira sözleşmesinin kopyası da gerekli mi? Başvuruyu çevrim içi gönderebilir miyim? Fincam hâlâ zayıf olduğu için yardıma ihtiyacım var. Yanıtınız için teşekkürler! Ödeme günleri hakkında da sorum var: destek ilk kez ne zaman ödenir? Saygılarımla Emre Yılmaz",
    "usefulPhrases": [
      {
        "fi": "Haluaisin hakea asumistukea.",
        "tr": "Konut desteği başvurusu yapmak istiyorum."
      },
      {
        "fi": "Tarvitsenko minä ...?",
        "tr": "... gerekli mi?"
      },
      {
        "fi": "Voinko minä lähettää hakemuksen verkossa?",
        "tr": "Başvuruyu çevrim içi gönderebilir miyim?"
      },
      {
        "fi": "Minä tarvitsen apua.",
        "tr": "Yardıma ihtiyacım var."
      },
      {
        "fi": "Kiitos vastauksesta!",
        "tr": "Yanıtınız için teşekkürler!"
      }
    ]
  },
  {
    "id": "wr-b1-1",
    "level": "B1",
    "title": "Depo işçiliği başvurusu",
    "kind": "İş başvurusu",
    "brief": "Logistiikka Nokia şirketinin 3.5 tarihli ilanına depo çalışanı olarak başvur. Deneyimini somut örnekle, dil durumunu ve başlangıç tarihini yaz. Resmî ton kullan.",
    "minWords": 80,
    "maxWords": 140,
    "checklist": [
      "Hangi ilana ve hangi tarihli ilana başvurduğumu yazdım.",
      "Deneyimimi somut bir örnekle destekledim.",
      "Fince seviyemi gerçekçi anlattım.",
      "Başlangıç tarihini ve mülakat uygunluğumu belirttim.",
      "Resmî selamlama ve kapanış kullandım."
    ],
    "modelAnswerFi": "Hyvä vastaanottaja,\n\nHaen varastotyöntekijän paikkaa, jonka ilmoititte 3.5. Ilmoituksessa mainittiin, että arvostatte tarkkuutta ja kykyä työskennellä tiimissä. Minulla on kolmen vuoden kokemus varastotyöstä: vastasin vastaanotosta, hyllytyksestä ja lähetysten tarkistuksesta.\n\nEdellisessä työssäni huomasin toimitusvirheen ja sain sen korjattua ennen lähtöä, joten asiakas sai tilauksensa ajallaan. Pystyn työskentelemään suomeksi ja käyn suomen kurssilla kahdesti viikossa. Minulla on trukkikortti ja C-ehliet.\n\nVoin aloittaa kahden viikon kuluttua, ja minulle sopii haastattelu milloin tahansa. Olen kiinnostunut myös vuorotyöstä. Minulla on suomalainen henkilötunnus ja verokortti valmiina.\n\nYstävällisin terveisin\nEmre Yılmaz\n040 123 4567",
    "modelAnswerTr": "Sayın yetkili,\n\n3.5 tarihli ilanınızdaki depo çalışanı pozisyonuna başvuruyorum. İlanda titizliğe ve ekip içinde çalışma becerisine değer verdiğiniz belirtilmişti. Üç yıllık depo deneyimim var: mal kabul, raf yerleştirme ve sevkiyat kontrolünden sorumluydum.\n\nÖnceki işimde bir sevkiyat hatası fark ettim ve çıkmadan önce düzelttim; böylece müşteri siparişini zamanında aldı. Fince çalışabilirim ve haftada iki kez Fince kursuna gidiyorum. Forklift sertifikam ve C ehliyetim var.\n\nİki hafta sonra başlayabilirim ve mülakat için her zaman uygunum. Vardiyalı çalışmaya da açığım. Fin kimlik numaram ve vergi kartım hazır.\n\nSaygılarımla\nEmre Yılmaz\n040 123 4567",
    "usefulPhrases": [
      {
        "fi": "Haen ... paikkaa.",
        "tr": "... pozisyonuna başvuruyorum."
      },
      {
        "fi": "Minulla on ... kokemusta.",
        "tr": "... deneyimim var."
      },
      {
        "fi": "Vastasin ...sta.",
        "tr": "... sorumlusuydum."
      },
      {
        "fi": "Voin aloittaa ... kuluttua.",
        "tr": "... sonra başlayabilirim."
      },
      {
        "fi": "Ystävällisin terveisin",
        "tr": "Saygılarımla"
      }
    ]
  },
  {
    "id": "wr-b1-2",
    "level": "B1",
    "title": "Yöneticiye hastalık bildirimi",
    "kind": "Profesyonel e-posta",
    "brief": "Üç günlük rapor aldın. Yöneticine e-posta yaz: durumu bildir, acil iş için devir planını anlat ve dönüş tarihini söyle.",
    "minWords": 80,
    "maxWords": 140,
    "checklist": [
      "Hastalık süresini ve günlerini net yazdım.",
      "Raporu eklediğimi belirttim.",
      "Acil işi kime devrettiğimi yazdım.",
      "Dönüş planımı belirttim.",
      "Kibar ve kısa bir ton kullandım."
    ],
    "modelAnswerFi": "Hei Riikka,\n\nIlmoitan, että olen sairaana ja poissa töistä kolme päivää (ke–pe). Kävin lääkärissä tänään, ja lääkäri kirjoitti sairauslomatodistuksen, jonka liitän tähän viestiin.\n\nTämän viikon kiireellisin asia on asiakkaan tilaus numero 238. Olen tehnyt siitä muistion ja siirtänyt tarkistuksen Mikolle. Jos jotain kysytään, Mikko voi vastata puolestani.\n\nOtan sähköpostia vastaan vain kiireellisissä asioissa. Palaan töihin maanantaina ja käyn keskeneräiset työt läpi heti aamulla. Olen sopinut Mikon kanssa, että hän hoitaa asiakasviestinnän toistaiseksi. Jos tilanne pitkittyy, ilmoitan siitä erikseen. Kiitos ymmärryksestä.\n\nYstävällisin terveisin\nEmre",
    "modelAnswerTr": "Merhaba Riikka,\n\nÜç gün (çar–cum) hasta olduğumu ve işe gelemeyeceğimi bildiriyorum. Bugün doktora gittim ve doktor iş göremezlik raporu yazdı; raporu bu iletiye ekliyorum.\n\nBu haftanın en acil işi 238 numaralı müşteri siparişi. Bunun için bir not hazırladım ve kontrolü Mikko’ya devrettim. Bir şey sorulursa benim adıma Mikko yanıt verebilir.\n\nE-postalara yalnızca acil durumlarda bakacağım. Pazartesi işe dönüp yarım kalan işleri sabah hemen gözden geçireceğim. Mikko ile müşteri iletişimini şimdilik onun yürütmesini kararlaştırdık. Durum uzarsa ayrıca bildiririm. Anlayışınız için teşekkürler.\n\nSaygılarımla\nEmre",
    "usefulPhrases": [
      {
        "fi": "Ilmoitan, että olen sairaana.",
        "tr": "Hasta olduğumu bildiriyorum."
      },
      {
        "fi": "Olen poissa töistä ... päivää.",
        "tr": "... gün işe gelemeyeceğim."
      },
      {
        "fi": "Liitän todistuksen tähän viestiin.",
        "tr": "Raporu bu iletiye ekliyorum."
      },
      {
        "fi": "Olen siirtänyt tehtävän ...lle.",
        "tr": "Görevi ... devrettim."
      },
      {
        "fi": "Palaan töihin maanantaina.",
        "tr": "Pazartesi işe dönüyorum."
      }
    ]
  },
  {
    "id": "wr-b1-3",
    "level": "B1",
    "title": "Ev sahibine onarım mektubu",
    "kind": "Resmî mektup",
    "brief": "Banyodaki musluk bir haftadır şu sızdırıyor ve zemine zarar veriyor. Ev sahibine resmî mektup yaz: durumu, bildirim tarihini ve talebini yaz.",
    "minWords": 80,
    "maxWords": 140,
    "checklist": [
      "Adres ve daire bilgisini yazdım.",
      "Sorunu ve süresini anlattım.",
      "Daha önce kime bildirdiğimi yazdım.",
      "Somut bir talep ve süre belirttim.",
      "Resmî mektup yapısı kullandım."
    ],
    "modelAnswerFi": "Hyvä rouva Korhonen,\n\nAsun osoitteessa Kukkatie 5 A 12. Kylpyhuoneen hanasta on vuotanut vettä jo viikon ajan, ja vesi on vaurioittanut lattian reunan. Ilmoitin asiasta huoltoyhtiölle 4.5., mutta korjausta ei ole vielä tehty.\n\nPyydän, että korjaus tehdään mahdollisimman pian, jotta vahinko ei laajene. Olen kotona arkisin kello 16 jälkeen ja voin päästää huoltomiehen sisään.\n\nJos korjausta ei voida tehdä tällä viikolla, toivon kirjallista arviota aikataulusta. Minulla on kuvat vauriosta. Olen pitänyt ovea lukittuna, jotta kosteus ei leviä. Toivon, että asia ratkaistaan ennen kesäkuuta.\n\nYstävällisin terveisin\nEmre Yılmaz\n040 123 4567",
    "modelAnswerTr": "Sayın Bayan Korhonen,\n\nKukkatie 5 A 12 adresinde oturuyorum. Banyo musluğu bir haftadır şu sızdırıyor ve şu zemindeki kenar kısmına zarar verdi. Durumu 4.5’te bakım şirketine bildirdim ama onarım henüz yapılmadı.\n\nHasarın büyümemesi için onarımın en kısa sürede yapılmasını rica ediyorum. Hafta içi saat 16’dan sonra evdeyim ve teknisyeni içeri alabilirim.\n\nOnarım bu hafta yapılamayacaksa takvim hakkında yazılı bir tahmin istiyorum. Hasara ait fotoğraflar bende var. Nem yayılmasın diye kapıyı kapalı tutuyorum. Konunun hazirandan önce çözülmesini umuyorum.\n\nSaygılarımla\nEmre Yılmaz\n040 123 4567",
    "usefulPhrases": [
      {
        "fi": "Asun osoitteessa ...",
        "tr": "... adresinde oturuyorum."
      },
      {
        "fi": "Olen ilmoittanut asiasta ...",
        "tr": "Durumu ... bildirdim."
      },
      {
        "fi": "Pyydän, että korjaus tehdään pian.",
        "tr": "Onarımın yakında yapılmasını rica ediyorum."
      },
      {
        "fi": "Vahinko voi laajeta.",
        "tr": "Hasar büyüyebilir."
      },
      {
        "fi": "Toivon kirjallista arviota aikataulusta.",
        "tr": "Takvim hakkında yazılı tahmin istiyorum."
      }
    ]
  },
  {
    "id": "wr-b1-4",
    "level": "B1",
    "title": "Uzaktan çalışma üzerine görüş yazısı",
    "kind": "Görüş yazısı",
    "brief": "Bir iş yeri bülteni için uzaktan çalışma hakkında görüş yazısı yaz. İki avantaj, bir dezavantaj yaz ve kendi önerini belirt.",
    "minWords": 80,
    "maxWords": 140,
    "checklist": [
      "Giriş, gelişme ve sonuç paragrafları yazdım.",
      "En az iki avantaj belirttim.",
      "Bir dezavantaj belirttim.",
      "Kendi görüşümü gerekçelendirdim."
    ],
    "modelAnswerFi": "Nykyään yhä useampi tekee töitä etänä. Mielestäni etätyö sopii hyvin osaan tehtävistä, mutta se ei sovi kaikille.\n\nEtätyön suurin etu on ajan säästäminen. Kun työmatkaa ei ole, päivään jää enemmän aikaa ja keskittyminen on helpompaa. Lisäksi etätyö auttaa ihmisiä, joilla on pitkä matka työpaikalle.\n\nToisaalta etätyö voi tehdä työstä yksinäistä. Uudet työntekijät tarvitsevat tukea ja oppivat parhaiten, kun he voivat kysyä neuvoa nopeasti.\n\nSiksi suosittelen hybridimallia: kaksi tai kolme päivää toimistolla ja loput kotona. Yhteiset pelisäännöt ovat tärkeämpiä kuin se, missä työ tehdään.",
    "modelAnswerTr": "Günümüzde giderek daha çok kişi uzaktan çalışıyor. Bence uzaktan çalışma bazı işlere çok uygun, ama herkese uygun değil.\n\nUzaktan çalışmanın en büyük avantajı zaman kazandırması. Yol olmayınca güne daha çok zaman kalıyor ve odaklanmak kolaylaşıyor. Ayrıca iş yerine uzun yolu olanlara yardımcı oluyor.\n\nÖte yandan uzaktan çalışma işi yalnızlaştırabilir. Yeni çalışanlar desteğe ihtiyaç duyar ve en iyi, hızlıca soru sorabildiklerinde öğrenir.\n\nBu yüzden hibrit model öneriyorum: iki üç gün ofiste, geri kalanı evde. Ortak kurallar, işin nerede yapıldığından daha önemli.",
    "usefulPhrases": [
      {
        "fi": "Mielestäni ...",
        "tr": "Bence ..."
      },
      {
        "fi": "Suurin etu on ...",
        "tr": "En büyük avantaj ..."
      },
      {
        "fi": "Toisaalta ...",
        "tr": "Öte yandan ..."
      },
      {
        "fi": "Siksi suosittelen ...",
        "tr": "Bu yüzden ... öneriyorum."
      },
      {
        "fi": "Yhteiset pelisäännöt ovat tärkeitä.",
        "tr": "Ortak kurallar önemlidir."
      }
    ]
  },
  {
    "id": "wr-b1-5",
    "level": "B1",
    "title": "Arızalı ürün şikâyet mektubu",
    "kind": "Şikâyet mektubu",
    "brief": "Mağazadan aldığın çamaşır makinesi ikinci kullanımda şu sızdırdı. Mağazanın müşteri hizmetlerine şikâyet mektubu yaz: ürün bilgisi, olaylar ve talebin.",
    "minWords": 80,
    "maxWords": 140,
    "checklist": [
      "Ürün, satın alma tarihi ve fiş numarasını yazdım.",
      "Olayları kronolojik anlattım.",
      "Yaptığım bildirimi belirttim.",
      "Net bir talep ve süre koydum."
    ],
    "modelAnswerFi": "Hyvä asiakaspalvelu,\n\nOstin 12.4. myymälästänne pyykinpesukoneen (malli Aqua 600, kuitti nro 4471). Kone alkoi vuotaa vettä jo toisella käyttökerralla, ja se vaurioitti kylpyhuoneen lattiaa.\n\nIlmoitin viasta teille 15.4. ja lähetin kuvat sähköpostilla, mutta en ole saanut korjausaikaa. Kuluttajansuojalain mukaan myyjällä on virhevastuu tuotteesta.\n\nPyydän, että korjaatte tilanteen kahden viikon kuluessa. Toivon ensisijaisesti korjausta tai uutta konetta. Jos se ei ole mahdollista, harkitsen kaupan purkamista. Olen säilyttänyt kuitin ja valokuvat vauriosta. Toivon kirjallista vastausta sähköpostiini. Asia on minulle kiireellinen, koska pesen pyykkiä käsin.\n\nYstävällisin terveisin\nEmre Yılmaz\n040 123 4567",
    "modelAnswerTr": "Sayın müşteri hizmetleri,\n\n12.4’te mağazanızdan bir çamaşır makinesi aldım (model Aqua 600, fiş no 4471). Makine ikinci kullanımda şu sızdırmaya başladı ve banyo zeminine zarar verdi.\n\nArızayı 15.4’te size bildirdim ve fotoğrafları e-postayla gönderdim ama onarım randevusu alamadım. Tüketicinin korunması yasasına göre satıcının üründe ayıp sorumluluğu vardır.\n\nDurumu iki hafta içinde düzeltmenizi rica ediyorum. Öncelikle onarım veya yeni makine istiyorum. Bu mümkün değilse satışın iptalini değerlendireceğim. Fişi ve hasar fotoğraflarını saklıyorum. E-postama yazılı yanıt bekliyorum. Çamaşırı elle yıkadığım için konu benim için acil.\n\nSaygılarımla\nEmre Yılmaz\n040 123 4567",
    "usefulPhrases": [
      {
        "fi": "Ostin ... myymälästänne.",
        "tr": "Mağazanızdan ... aldım."
      },
      {
        "fi": "Tuote alkoi vuotaa.",
        "tr": "Ürün şu sızdırmaya başladı."
      },
      {
        "fi": "Ilmoitin viasta ...",
        "tr": "Arızayı ... bildirdim."
      },
      {
        "fi": "Myyjällä on virhevastuu.",
        "tr": "Satıcının ayıp sorumluluğu var."
      },
      {
        "fi": "Toivon ensisijaisesti korjausta.",
        "tr": "Öncelikle onarım istiyorum."
      }
    ]
  },
  {
    "id": "wr-b2-1",
    "level": "B2",
    "title": "Anaokulu yeri başvurusu",
    "kind": "Resmî başvuru",
    "brief": "Belediyeye çocuğun için anaokulu yeri başvurusu yaz. Çocuğun bilgileri, ailenin çalışma durumu, dil desteği ihtiyacı ve ekleri belirt. Resmî başvuru yapısı kullan.",
    "minWords": 140,
    "maxWords": 200,
    "checklist": [
      "Başvurunun konusunu ve başlangıç tarihini yazdım.",
      "Çocuğun ve ailenin durumunu anlattım.",
      "Dil desteği ihtiyacını açıkça belirttim.",
      "Ekleri listeledim.",
      "Resmî ama sade bir dil kullandım."
    ],
    "modelAnswerFi": "Hakemus: päiväkotipaikka\n\nHaen lapselleni Aylin Yılmazille (synt. 12.3.2021) kokopäiväistä päiväkotipaikkaa Pihlajan päiväkodista 1.8. alkaen. Perheemme muutti Espooseen tammikuussa, ja molemmat vanhemmat käyvät kokopäivätyössä. Tarvitsemme siksi hoitopaikkaa arkisin kello 7.30–16.30.\n\nLapsi puhuu kotona turkkia ja ymmärtää suomea vähän. Toivomme, että hänet sijoitetaan ryhmään, jossa kielen oppimista tuetaan leikkien, kuvien ja laulujen avulla. Lapsella on aiempaa kokemusta pienryhmästä Turkissa. Hän on sosiaalinen ja pitää piirtämisestä ja musiikista.\n\nOhessa ovat tuloselvitys, molempien työsopimukset ja lapsen henkilötiedot. Pyydämme päätöksen sähköpostiini. Olemme käytettävissä lisätietoja varten numerossa 040 123 4567. Kotona käytämme suomea iltaisin ja luemme yhdessä kuvakirjoja. Toivomme, että päiväkoti tukee tätä kehitystä. Olen valmis tulemaan tutustumiskäynnille ennen elokuuta. Lapsella ei ole allergioita. Aylin osaa jo sanoa moi ja kiitos. Haluamme myös tietää, miten ruokailut ja päiväunet järjestetään. Kysymme lisäksi, voiko lapsi osallistua kerhoon heti ensimmäisellä viikolla. Kiitos etukäteen.\n\nYstävällisin terveisin\nEmre ja Selin Yılmaz",
    "modelAnswerTr": "Başvuru: anaokulu yeri\n\nKızım Aylin Yılmaz (doğum 12.3.2021) için 1.8’den itibaren Pihlaja anaokulunda tam gün yer başvurusu yapıyorum. Ailemiz ocakta Espoo’ya taşındı ve iki ebeveyn de tam gün çalışıyor. Bu yüzden hafta içi 7.30–16.30 arası bakıma ihtiyacımız var.\n\nÇocuk evde Türkçe konuşuyor ve biraz Fince anlıyor. Dil öğreniminin oyun, resim ve şarkılarla desteklendiği bir gruba yerleştirilmesini rica ediyoruz. Çocuğun Türkiye’de küçük grup deneyimi var. Sosyal bir çocuk; resim yapmayı ve müziği seviyor.\n\nEkler: gelir belgesi, iki ebeveynin iş sözleşmeleri ve çocuğun kimlik bilgileri. Kararın e-postama gönderilmesini rica ediyorum. Ek bilgi için 040 123 4567 numarasından ulaşabilirsiniz. Evde akşamları Fince kullanıyor ve birlikte resimli kitap okuyoruz. Anaokulunun bu gelişimi desteklemesini umuyoruz. Ağustostan önce tanışma ziyaretine gelebilirim. Çocuğun alerjisi yok. Aylin artık «moi» ve «kiitos» diyebiliyor. Yemek ve öğle uykusunun nasıl düzenlendiğini de öğrenmek istiyoruz. Ayrıca çocuğun kulübe hemen katılıp katılamayacağını soruyoruz. Şimdiden teşekkürler.\n\nSaygılarımla\nEmre ve Selin Yılmaz",
    "usefulPhrases": [
      {
        "fi": "Haen lapselleni päiväkotipaikkaa.",
        "tr": "Çocuğum için anaokulu yeri başvurusu yapıyorum."
      },
      {
        "fi": "Molemmat vanhemmat käyvät töissä.",
        "tr": "İki ebeveyn de çalışıyor."
      },
      {
        "fi": "Toivomme, että ...",
        "tr": "... olmasını rica ediyoruz."
      },
      {
        "fi": "Ohessa ovat ...",
        "tr": "Ekler: ..."
      },
      {
        "fi": "Pyydämme päätöksen sähköpostiin.",
        "tr": "Kararın e-postaya gönderilmesini rica ediyoruz."
      }
    ]
  },
  {
    "id": "wr-b2-2",
    "level": "B2",
    "title": "Teknoloji ve öğrenme üzerine deneme",
    "kind": "Deneme",
    "brief": "Teknoloji öğrenmeyi nasıl değiştirdi? Artıları ve eksileriyle tartış ve teknolojinin öğretmenin yerini alıp alamayacağı sorusuna cevap ver. Giriş, iki gelişme ve sonuç paragrafı kullan.",
    "minWords": 140,
    "maxWords": 200,
    "checklist": [
      "Girişte konuyu ve tezimi belirttim.",
      "En az iki somut avantaj yazdım.",
      "Bir sınırlılık belirttim.",
      "Sonuçta kendi görüşümü topladım.",
      "Bağlaçlar kullandım (lisäksi, toisaalta, siksi)."
    ],
    "modelAnswerFi": "Teknologia on muuttanut oppimista nopeasti kymmenen viime vuoden aikana. Nykyään opiskelija voi katsoa luennon puhelimesta ja harjoitella kieltä sovelluksella bussissa. Tämä on lisännyt joustavuutta, mutta samalla herättänyt kysymyksen siitä, korvaako teknologia opettajan.\n\nTeknologian etu on saavutettavuus. Materiaalit ovat saatavilla ajasta ja paikasta riippumatta, ja harjoituksia voi toistaa niin monta kertaa kuin tarvitsee. Kielten oppimisessa toisto ja välitön palaute ovat hyödyllisiä, ja sovellus voi antaa ne heti.\n\nToisaalta teknologia ei korvaa vuorovaikutusta. Oppiminen on sosiaalinen prosessi: kysymykset, keskustelut ja opettajan tuki auttavat ymmärtämään vaikeita asioita. Pelkkä sovellus ei myöskään tunnista, milloin opiskelija on ymmärtänyt väärin.\n\nMielestäni paras ratkaisu on yhdistelmä: teknologia hoitaa harjoittelun ja toiston, opettaja ohjaa ajattelua ja antaa palautetta. Näin teknologia tukee oppimista eikä korvaa sitä. Toinen riski on se, että digitaaliset ympäristöt keräävät tietoa oppijoista, eikä tietosuojasta aina kerrota selkeästi. Tämä on erityisen tärkeää, kun käyttäjinä ovat lapset. Hyvä käytäntö on kertoa avoimesti, mitä tietoja kerätään ja miksi.",
    "modelAnswerTr": "Teknoloji son on yılda öğrenmeyi hızla değiştirdi. Bugün öğrenci dersi telefondan izleyebiliyor ve otobüste bir uygulamayla dil çalışabiliyor. Bu esneklik sağladı ama aynı zamanda teknolojinin öğretmenin yerini alıp almayacağı sorusunu doğurdu.\n\nTeknolojinin avantajı erişilebilirlik. Materyaller zamandan ve yerden bağımsız ulaşılabilir; alıştırmalar gerektiği kadar tekrarlanabilir. Dil öğreniminde tekrar ve anında geri bildirim yararlıdır ve uygulama bunu hemen verebilir.\n\nÖte yandan teknoloji etkileşimin yerini almaz. Öğrenme sosyal bir süreçtir: sorular, tartışmalar ve öğretmen desteği zor konuları anlamaya yardım eder. Tek başına uygulama, öğrencinin ne zaman yanlış anladığını da fark etmez.\n\nBence en iyi çözüm birleşimdir: teknoloji alıştırma ve tekrarı üstlenir, öğretmen düşünmeyi yönlendirir ve geri bildirim verir. Böylece teknoloji öğrenmeyi destekler, yerini almaz. Bir başka risk, dijital ortamların öğrenciler hakkında veri toplaması ve veri korumasının her zaman açık anlatılmaması. Bu, kullanıcılar çocuk olduğunda özellikle önemli. İyi uygulama, hangi verilerin neden toplandığını açıkça söylemektir.",
    "usefulPhrases": [
      {
        "fi": "Tämä on lisännyt joustavuutta.",
        "tr": "Bu esneklik sağladı."
      },
      {
        "fi": "Toisaalta ...",
        "tr": "Öte yandan ..."
      },
      {
        "fi": "Oppiminen on sosiaalinen prosessi.",
        "tr": "Öğrenme sosyal bir süreçtir."
      },
      {
        "fi": "Mielestäni paras ratkaisu on ...",
        "tr": "Bence en iyi çözüm ..."
      },
      {
        "fi": "Näin teknologia tukee oppimista.",
        "tr": "Böylece teknoloji öğrenmeyi destekler."
      }
    ]
  },
  {
    "id": "wr-b2-3",
    "level": "B2",
    "title": "Metin özeti: kütüphaneler",
    "kind": "Özet",
    "brief": "Aşağıdaki Fince metni kendi kelimelerinle özetle. Ana fikri, üç önemli gelişmeyi ve metnin sonundaki soruyu yaz. Doğrudan kopyalama; kendi cümlelerini kur.\n\nMETİN: Suomen kirjastot ovat muuttuneet paljon viimeisen kahdenkymmenen vuöden aikana. Ennen kirjasto oli paikka, josta lainattiin kirjoja. Nykyään se on yhä useammalle asukkaalle olohuone, työpiste ja oppimiskeskus. Helsingin keskustakirjasto Oodi avattiin vuonna 2018. Siellä on lainaamisen lisäksi studio, ompelimo, pelihuone ja kokoustiloja. Kävijämäärä on kasvanut, ja monet tulevat paikalle tekemään töitä tai tapaamaan ystäviä. Kirjastot tarjoavat myös tukea digitaalisiin palveluihin: ikääntyneet saavat apua verkkopankin käyttöön, ja maahanmuuttajille järjestetään kielikahviloita. Rahoitus tulee pääosin kunnilta, ja säästöjen takia osa sivukirjastoista on suljettu. Samalla palveluita on kehitetty verkkoon. Keskeinen kysymys on, miten turvataan maksuttomat ja kaikille avoimet palvelut, kun kuntien talous on tiukka.",
    "minWords": 140,
    "maxWords": 200,
    "checklist": [
      "Ana fikri tek cümleyle yazdım.",
      "Üç önemli gelişmeyi kendi cümlelerimle anlattım.",
      "Metnin sonundaki soruyu belirttim.",
      "Metinden uzun alıntı yapmadım."
    ],
    "modelAnswerFi": "Teksti kertoo, että suomalaiset kirjastot ovat muuttuneet kirjojen lainauspaikoista monikäyttöisiksi oppimisen ja kohtaamisen tiloiksi.\n\nEnsimmäinen tärkeä muutos on palvelujen laajeneminen. Esimerkiksi keskustakirjasto Oodissa voi lainaamisen lisäksi käyttää studiota, ompelimoa ja kokoustiloja, ja kävijämäärät ovat kasvaneet.\n\nToinen muutos on digitaalisen osallisuuden tukeminen. Kirjasto auttaa ikääntyneitä verkkopalveluissa ja järjestää maahanmuuttajille kielikahviloita, joissa harjoitellaan arkista suomea.\n\nKolmas kehitys liittyy talouteen. Rahoitus tulee pääosin kunnilta, ja säästöt ovat sulkeneet sivukirjastoja, vaikka palveluita on samalla siirretty verkkoon.\n\nLopuksi teksti nostaa esiin kysymyksen siitä, miten maksuttomat ja kaikille avoimet palvelut voidaan turvata kuntien tiukassa taloudessa. Lisäksi kirjastot järjestävät tapahtumia ja antavat tiloja eri ryhmille. Teksti ei kuitenkaan kerro, kuinka paljon rahaa verkkopalveluihin on käytetty. Arvioni mukaan tärkein johtopäätös on, että kirjaston tehtävä on laajentunut nopeammin kuin sen rahoitus. Tämä jännite näkyy erityisesti pienissä kunnissa. Siksi aihetta olisi syytä seurata myös jatkossa. Kirjasto on siis esimerkki siitä, miten julkinen palvelu voi muuttua ajassa ja säilyttää silti perustehtävänsä.",
    "modelAnswerTr": "Metin, Fin kütüphanelerinin kitap ödünç alma yerlerinden çok amaçlı öğrenme ve buluşma mekânlarına dönüştüğünü anlatıyor.\n\nİlk önemli değişim hizmetlerin genişlemesi. Örneğin Oodi şehir kütüphanesinde ödünç almanın yanında stüdyo, dikiş atölyesi ve toplantı odaları kullanılabiliyor; ziyaretçi sayısı arttı.\n\nİkinci değişim dijital katılımın desteklenmesi. Kütüphane yaşlılara çevrim içi hizmetlerde yardım ediyor ve göçmenler için günlük Fince pratiği yapılan dil kafeleri düzenliyor.\n\nÜçüncü gelişme ekonomiyle ilgili. Finansman büyük ölçüde belediyelerden geliyor; tasarruflar şube kütüphanelerini kapattı, oysa hizmetler aynı zamanda çevrim içi ortama taşındı.\n\nSon olarak metin, belediyelerin dar bütçesinde ücretsiz ve herkese açık hizmetlerin nasıl korunacağı sorusunu öne çıkarıyor. Ayrıca kütüphaneler etkinlik düzenliyor ve farklı gruplara mekân sağlıyor. Metin, çevrim içi hizmetlere ne kadar para harcandığını ise söylemiyor. Bence en önemli sonuç, kütüphanenin görevinin finansmanından hızlı büyümesi. Bu gerilim özellikle küçük belediyelerde görülüyor. Bu yüzden konu gelecekte de izlenmeli. Kütüphane, bir kamu hizmetinin zamanla nasıl değişip yine de temel görevini koruyabileceğine örnektir.",
    "usefulPhrases": [
      {
        "fi": "Teksti kertoo, että ...",
        "tr": "Metin ... anlatıyor."
      },
      {
        "fi": "Ensimmäinen tärkeä muutos on ...",
        "tr": "İlk önemli değişim ..."
      },
      {
        "fi": "Kolmas kehitys liittyy ...",
        "tr": "Üçüncü gelişme ... ile ilgili."
      },
      {
        "fi": "Lopuksi teksti nostaa esiin kysymyksen ...",
        "tr": "Son olarak metin ... sorusunu öne çıkarıyor."
      },
      {
        "fi": "Omin sanoin",
        "tr": "Kendi kelimeleriyle"
      }
    ]
  },
  {
    "id": "wr-b2-4",
    "level": "B2",
    "title": "İş yeri refah anketi raporu",
    "kind": "Rapor",
    "brief": "Depo ekibinde yaptığın iş yeri refah anketinin sonuçlarını rapora dönüştür. Örneklem, ana bulgular, sonuçlar ve en az üç öneri yaz. Başlıklar kullan.",
    "minWords": 140,
    "maxWords": 200,
    "checklist": [
      "Rapora başlık ve dönem yazdım.",
      "Katılım oranını belirttim.",
      "Bulguları sayıyla destekledim.",
      "Sonuçları yorumladım.",
      "En az üç somut öneri yazdım."
    ],
    "modelAnswerFi": "Raportti: työhyvinvointikyselyn tulokset\n\nTein kyselyn varastotiimin työhyvinvoinnista 2.–13.5. Kyselyyn vastasi 18 työntekijää 24:stä, joten vastausprosentti oli 75. Vastaajista 14 oli vakituisia ja 4 määräaikaisia.\n\nTulokset\n\n61 prosenttia vastaajista koki työmäärän liian suureksi kiireisinä ajanjaksoina. Suurin osa (83 %) piti työilmapiiriä hyvänä ja koki voivansa kysyä apua kollegoilta. Kehityskohteiksi nousivat perehdytys, jota vain 45 prosenttia piti riittävänä, ja taukojen pitäminen kiireessä. Avoimissa vastauksissa toistui toive selkeämmistä vastuista.\n\nJohtopäätökset\n\nTyömäärä ei ole tasaisesti liian suuri, vaan ongelma keskittyy sesonkeihin. Perehdytyksen puutteet lisäävät virheitä ja kuormittavat kokeneita työntekijöitä.\n\nSuositukset\n\n1) Laaditaan sesonkiaikataulu hyvissä ajoin. 2) Nimetään jokaiselle uudelle työntekijälle kummi. 3) Muistutetaan tauoista viikkopalavereissa. Ehdotan, että tuloksia seurataan uudella kyselyllä syyskuussa. Kysely toteutettiin anonyymisti, ja vastaaminen vei noin kymmenen minuuttia. Tuloksia käsitellään vain tiimin kehittämiseen, ei yksittäisten henkilöiden arviointiin. Avointen vastausten mukaan suurin syy kiireeseen on ennakoimaton tilausmäärä. Seuraavassa kyselyssä kannattaa kysyä myös perehdytyksen vaikutusta virheisiin.",
    "modelAnswerTr": "Rapor: iş yeri refah anketinin sonuçları\n\n2–13.5 tarihlerinde depo ekibinin iş yeri refahı hakkında anket yaptım. 24 çalışandan 18’i yanıtladı; katılım oranı yüzde 75. Katılımcıların 14’ü kadrolu, 4’ü geçici sözleşmeliydi.\n\nBulgular\n\nKatılımcıların yüzde 61’i yoğun dönemlerde iş yükünü çok fazla buldu. Büyük çoğunluk (yüzde 83) çalışma ortamını iyi buldu ve iş arkadaşlarından yardım isteyebildiğini söyledi. Geliştirilmesi gereken alanlar: oryantasyon (yalnızca yüzde 45 yeterli buldu) ve yoğunlukta mola verme. Açık yanıtlarda daha net görev tanımları isteği tekrarlandı.\n\nSonuçlar\n\nİş yükü sürekli değil, sorun sezon dönemlerinde yoğunlaşıyor. Oryantasyon eksikliği hataları artırıyor ve deneyimli çalışanları yoruyor.\n\nÖneriler\n\n1) Sezon takvimi önceden hazırlansın. 2) Her yeni çalışana bir rehber atansın. 3) Haftalık toplantılarda molalar hatırlatılsın. Sonuçların eylülde yeni bir anketle izlenmesini öneriyorum. Anket anonim yapıldı ve yanıtlamak yaklaşık on dakika sürdü. Sonuçlar yalnızca ekibi geliştirmek için kullanılacak, bireysel değerlendirme için değil. Açık yanıtlara göre yoğunluğun ana nedeni öngörülemeyen sipariş miktarı. Sonraki ankette oryantasyonun hatalara etkişi de sorulmalı.",
    "usefulPhrases": [
      {
        "fi": "Tein kyselyn ...",
        "tr": "... anket yaptım."
      },
      {
        "fi": "Vastausprosentti oli ...",
        "tr": "Katılım oranı ... oldu."
      },
      {
        "fi": "Tulokset osoittavat, että ...",
        "tr": "Sonuçlar ... gösteriyor."
      },
      {
        "fi": "Johtopäätökset",
        "tr": "Sonuçlar"
      },
      {
        "fi": "Ehdotan, että ...",
        "tr": "... öneriyorum."
      }
    ]
  },
  {
    "id": "wr-c1-1",
    "level": "C1",
    "title": "Dil yeterli mi? Tartışmacı deneme",
    "kind": "Tartışmacı deneme",
    "brief": "«Kielitaito riittää kotoutumiseen» görüşünü tartış. Karşı görüşü de ele al, kanıt ve örnek kullan, net bir tezle bitir. Akademik ama okunabilir bir ton kullan.",
    "minWords": 200,
    "maxWords": 280,
    "checklist": [
      "Tezimi girişte açıkça belirttim.",
      "Karşı görüşü adil biçimde ele aldım.",
      "En az iki somut örnek kullandım.",
      "Paragraflar arasında mantıklı geçiş yaptım.",
      "Sonuçta çözüm önerisi verdim."
    ],
    "modelAnswerFi": "Kielitaidon merkitys kotoutumisessa\n\nMaahanmuuttajan kotoutuminen ei tapahdu yhdessä yössä. Julkisessa keskustelussa ratkaisuksi tarjotaan usein kielikoulutusta: kun ihminen oppii suomea, hän työllistyy ja löytää paikkansa yhteiskunnassa. Väite on osittain oikea, mutta liian kapea.\n\nOn selvää, että kielitaito on välttämätön edellytys. Ilman riittävää suomea ihminen jää ulkopuoliseksi työmarkkinoilla, viranomaisten kanssa asioidessa ja arjen sosiaalisissa tilanteissa. Kielitaito antaa toimintakykyä ja vähentää riippuvuutta tulkeista. Siksi kielikoulutukseen panostaminen on perusteltua.\n\nKieli ei kuitenkaan yksin riitä. Kotoutuminen edellyttää myös verkostoja, työkokemusta ja luottamusta. Jos maahanmuuttaja opiskelee suomea vuoden mutta ei saa yhtään kontaktia paikallisiin, kieli jää irralliseksi taidoksi. Vasta käytössä kieli muuttuu omaksi.\n\nOngelma on myös rakenteellinen. Kielikurssit päättyvät usein tasolle, joka ei riitä vaativiin työtehtäviin, ja työnantajat vaativat täydellistä kielitaitoa tehtävissä, joissa sitä ei todellisuudessa tarvita. Tämä sulkee ovia, vaikka osaaminen riittäisi.\n\nRatkaisu ei ole valita kielen ja muun kotoutumisen välillä. Tarvitaan kielikoulutusta, joka yhdistyy työharjoitteluun, matalan kynnyksen kohtaamispaikkoja ja työnantajille selkeitä ohjeita siitä, mitä kielitaitoa tehtävässä tarvitaan. Kokemukset monikielisistä kaupungeista osoittavat, että oppilaat menestyvät, kun koulu odottaa heiltä korkeaa osaamista eikä selitä kielellä kaikkia vaikeuksia. Odotusten laskeminen on vaarallisempaa kuin kielelliset puutteet.\n\nRatkaisut ovat rakenteellisia. Kielitietoinen opetus vaatii pienempiä ryhmiä, aikaa suunnitteluun ja opettajien koulutusta. Ilman niitä hyvät ajatukset jäävät suunnitelmien tasolle. Kotoutuminen on yhteinen prosessi, ei yksilön suoritus.",
    "modelAnswerTr": "Dilin kotoutumadaki önemi\n\nBir göçmenin topluma uyumu bir gecede olmaz. Kamuoyu tartışmasında çözüm sıklıkla dil eğitimi olarak sunulur: kişi Fince öğrenince iş bulur ve toplumdaki yerini alır. Bu görüş kısmen doğru ama fazla dar.\n\nDil becerisinin zorunlu bir koşul olduğu açık. Yeterli Fince olmadan kişi iş piyasasında, resmî kurumlarla işlerinde ve günlük sosyal durumlarda dışarıda kalır. Dil, hareket yeteneği verir ve tercümana bağımlılığı azaltır. Bu yüzden dil eğitimine yatırım haklıdır.\n\nAncak dil tek başına yetmez. Uyum aynı zamanda ağlar, iş deneyimi ve güven gerektirir. Bir göçmen bir yıl Fince öğrenip yerel halkla hiç temas kurmazsa, dil kopuk bir beceri olarak kalır. Dil ancak kullanıldığında kişinin olur.\n\nSorun aynı zamanda yapısaldır. Dil kursları genellikle zorlu işler için yeterli olmayan bir düzeyde biter; işverenler ise gerçekte gerekmediği işlerde tam dil becerisi ister. Bu, yeterlilik olsa bile kapıları kapatır.\n\nÇözüm, dili diğer uyum çalışmalarıyla karşı karşıya koymak değil. İş stajıyla birleşen dil eğitimi, kolay erişilebilir buluşma yerleri ve işverenlere işin gerçekte hangi dil düzeyini gerektirdiğine dair açık yönergeler gerekir. Çok dilli şehirlerin deneyimi, okul öğrenciden yüksek yeterlilik beklediğinde ve tüm güçlükleri dille açıklamadığında öğrencilerin başarılı olduğunu gösteriyor. Beklentiyi düşürmek, dil eksiklerinden daha tehlikeli.\n\nÇözümler yapısal. Dil bilinçli öğretim daha küçük gruplar, planlama zamanı ve öğretmen eğitimi gerektirir. Bunlar olmadan iyi fikirler plan düzeyinde kalır. Uyum ortak bir süreçtir, bireyin tek başına başarısı değil.",
    "usefulPhrases": [
      {
        "fi": "Väite on osittain oikea, mutta ...",
        "tr": "Görüş kısmen doğru ama ..."
      },
      {
        "fi": "On selvää, että ...",
        "tr": "... olduğu açık."
      },
      {
        "fi": "Kieli ei kuitenkaan yksin riitä.",
        "tr": "Ancak dil tek başına yetmez."
      },
      {
        "fi": "Ongelma on myös rakenteellinen.",
        "tr": "Sorun aynı zamanda yapısaldır."
      },
      {
        "fi": "Ratkaisu ei ole valita ... välillä.",
        "tr": "Çözüm ... arasında seçim yapmak değil."
      }
    ]
  },
  {
    "id": "wr-c1-2",
    "level": "C1",
    "title": "Kela kararına itiraz dilekçesi",
    "kind": "Resmî itiraz mektubu",
    "brief": "Kela konut desteği başvurunu «gelirler yeterince açıklanmadı» gerekçesiyle reddetti. Oikaisuvaatimus (itiraz) yaz: karar bilgileri, gerekçeler, kanıtlar ve talebin. Resmî dilekçe yapısı kullan.",
    "minWords": 200,
    "maxWords": 280,
    "checklist": [
      "Gönderen, alıcı, asya numarası ve karar tarihini yazdım.",
      "Reddin gerekçesini doğru aktardım.",
      "En az üç somut itiraz gerekçesi yazdım.",
      "Ekleri listeledim.",
      "Talebi ve tarihi/imzayı ekledim."
    ],
    "modelAnswerFi": "Emre Yılmaz\nKukkatie 5 A 12\n02770 Espoo\n040 123 4567\n\nKela\nOikaisuvaatimus\nAsianumero: 123456789\nPäätöspäivä: 12.5.2026\n\nOikaisuvaatimus yleistä asumistukea koskevasta päätöksestä\n\nOlen saanut 12.5.2026 päätöksen, jolla hakemukseni yleisestä asumistuesta hylättiin. Päätöksen perusteluna on, että tuloja ei ole selvitetty riittävästi. Pyydän päätöksen oikaisua seuraavin perustein.\n\nEnsinnäkin toimitin hakemuksen yhteydessä työsopimuksen ja kahden kuukauden palkkatodistukset. Lisäksi lähetin 30.4. Kelan pyytämän lisäselvityksen, jossa on työnantajan vahvistus tuloista. Päätöksessä ei mainita, että nämä asiakirjat olisi otettu huomioon.\n\nToiseksi tuloni ovat vaihdelleet, koska työsuhteeni alkoi kesken kuukautta. Tämän vuoksi vuosituloja ei voi laskea suoraan yhdestä palkkakuitista. Liitän mukaan yhteenvedon kuukausittaisista tuloista ajalta tammikuu–huhtikuu.\n\nKolmanneksi asumiskustannukseni ovat todelliset ja jatkuvat. Vuokrasopimus ja vuokrakuitit osoittavat, että maksan vuokraa 950 euroa kuukaudessa.\n\nOlen myös ollut yhteydessä Kelan asiakaspalveluun puhelimitse 5.5., ja puhelussa neuvottiin toimittamaan juuri edellä mainitut asiakirjat. Lähetin ne samana päivänä sähköisessä asiointipalvelussa, ja lähetys on tallennettu palveluun. Tästä huolimatta päätöksessä todetaan, ettei selvitystä ole toimitettu.\n\nPyydän, että Kela tutkii asian uudelleen ja ottaa huomioon toimitetut selvitykset. Pyydän myös tarkistamaan sähköisen kirjaamismerkinnän. Liitän mukaan puhelun päivämäärän ja asiakasnumeroni. Toivon ratkaisua mahdollisimman pian, jotta voin maksaa vuokrani ajallaan. Kiitos etukäteen käsittelystä. Jos päätös pysyy ennallaan, pyydän kirjalliset perustelut siltä osin, mitä selvitystä pidettiin puutteellisena.\n\nEspoossa 20.5.2026\nEmre Yılmaz",
    "modelAnswerTr": "Emre Yılmaz\nKukkatie 5 A 12\n02770 Espoo\n040 123 4567\n\nKela\nİtiraz (oikaisuvaatimus)\nDosya numarası: 123456789\nKarar tarihi: 12.5.2026\n\nGenel konut desteği kararına itiraz\n\n12.5.2026 tarihinde konut desteği başvurumun reddedildiği kararı aldım. Kararın gerekçesi «gelirlerin yeterince açıklanmadığı». Aşağıdaki gerekçelerle kararın düzeltilmesini istiyorum.\n\nBirincisi, başvuruyla birlikte iş sözleşmemi ve iki aylık maaş belgelerimi ilettim. Ayrıca 30.4’te Kela’nın istediği ek açıklamayı gönderdim; işverenin gelir onayı da buradaydı. Kararda bu belgelerin dikkate alındığına dair bir ifade yok.\n\nİkincisi, iş ilişkim ay ortasında başladığı için gelirim değişken. Bu yüzden yıllık gelir tek bir maaş bordrosundan hesaplanamaz. Ocak–nisan dönemine ait aylık gelir özetini ekliyorum.\n\nÜçüncüsü, konut masrafım gerçek ve süreklidir. Kira sözleşmesi ve kira makbuzları ayda 950 euro kira ödediğimi gösteriyor.\n\n5.5’te Kela’nın müşteri hizmetlerini de telefonla aradım; görüşmede tam olarak yukarıda saydığım belgelerin iletilmesi önerildi. Aynı gün belgeleri çevrim içi hizmette gönderdim ve gönderi sistemde kayıtlı. Buna rağmen kararda açıklamanın iletilmediği belirtiliyor.\n\nKela’dan dosyayı yeniden incelemesini ve ilettiğim belgeleri dikkate almasını rica ediyorum. Elektronik kayıt girdisinin kontrol edilmesini de istiyorum. Görüşmenin tarihini ve müşteri numaramı ekliyorum. Kiramı zamanında ödeyebilmek için kararın en kısa sürede verilmesini umuyorum. Şimdiden teşekkürler. Karar aynı kalırsa, hangi belgenin yetersiz bulunduğuna dair yazılı gerekçe istiyorum.\n\nEspoo, 20.5.2026\nEmre Yılmaz",
    "usefulPhrases": [
      {
        "fi": "Pyydän päätöksen oikaisua.",
        "tr": "Kararın düzeltilmesini istiyorum."
      },
      {
        "fi": "Päätöksen perusteluna on ...",
        "tr": "Kararın gerekçesi ..."
      },
      {
        "fi": "Ensinnäkin ... Toiseksi ... Kolmanneksi ...",
        "tr": "Birincisi ... İkincisi ... Üçüncüsü ..."
      },
      {
        "fi": "Liitän mukaan ...",
        "tr": "... ekliyorum."
      },
      {
        "fi": "Pyydän kirjalliset perustelut.",
        "tr": "Yazılı gerekçe istiyorum."
      }
    ]
  },
  {
    "id": "wr-c1-3",
    "level": "C1",
    "title": "Belediye hizmet analizi raporu",
    "kind": "Analiz raporu",
    "brief": "Belediyenin göçmenlere yönelik hizmetlerini değerlendiren bir rapor yaz. Kısa bir anket verisi kullan (katılım, memnuniyet, en büyük engel), nedenleri yorumla ve uygulanabilir öneriler sun.",
    "minWords": 200,
    "maxWords": 280,
    "checklist": [
      "Rapor başlığı, amaç ve yöntem yazdım.",
      "En az üç bulgu sayıyla destekledim.",
      "Bulguları nedenleriyle yorumladım.",
      "Önceliklendirilmiş öneriler verdim.",
      "Sınırlılıkları belirttim."
    ],
    "modelAnswerFi": "Selvitys: maahanmuuttajien palvelut Espoossa\n\nTarkoitus ja menetelmä\n\nSelvityksen tavoitteena oli arvioida, miten hyvin kunnan palvelut tavoittavat maahanmuuttajataustaiset asukkaat. Aineisto kerättiin verkkokyselyllä ja kahdella ryhmäkeskustelulla syyskuussa. Kyselyyn vastasi 64 henkilöä, ja ryhmäkeskusteluihin osallistui 11 henkilöä. Otos ei ole edustava, joten tulokset kuvaavat suuntaa, eivät koko väestöä.\n\nKeskeiset havainnot\n\nEnsimmäinen havainto on tiedon puute. Vastaajista 58 prosenttia kertoi, ettei tiedä, mistä hakea tietoa asumisesta ja työstä. Toinen havainto liittyy kieleen: 71 prosenttia piti suomenkielistä viranomaisviestintää vaikeana, vaikka tarjolla on tulkkipalveluja. Kolmas havainto on myönteinen: neuvonnan henkilökohtaista palvelua pidettiin hyödyllisenä (arvosana 4,2 asteikolla 1–5).\n\nTulkinta\n\nTulokset viittaavat siihen, että ongelma ei ole palvelujen puute vaan niiden löydettävyys ja kieli. Verkkosivut on suunnattu ihmisille, jotka jo tuntevat järjestelmän sanaston. Tulkkipalveluista ei myöskään kerrota riittävästi etukäteen, joten kynnys pyytää tulkkausta jää korkeaksi.\n\nSuositukset\n\n1) Kootaan yksi selkokielinen sivu, jossa on tärkeimmät palvelut ja yhteystiedot. 2) Lisätään tulkkipalvelun maininta kaikkiin ajanvarauskanaviin. 3) Koulutetaan neuvonnan henkilökuntaa ohjaamaan asiakas oikeaan palveluun. 4) Suurin osa vastaajista oli asunut Suomessa alle viisi vuotta, ja noin kolmannes oli työssä. Tulos on linjassa aiempien selvitysten kanssa: tiedon löydettävyys on suurin este. Yksityiskohtana mainittakoon, että vain neljännes tunsi Kela-kortin käytön perusteet. Tämä viittaa siihen, että perehdytystä tarvitaan heti muuton jälkeen.\n\nSeurataan vaikutuksia puolen vuoden kuluttua samalla kyselyllä.",
    "modelAnswerTr": "İnceleme: Espoo’da göçmen hizmetleri\n\nAmaç ve yöntem\n\nİncelemenin amacı, belediye hizmetlerinin göçmen kökenli sakinlere ne kadar ulaştığını değerlendirmekti. Veriler eylülde bir çevrim içi anket ve iki grup görüşmesiyle toplandı. Ankete 64 kişi, grup görüşmelerine 11 kişi katıldı. Örneklem temsili değil; bu yüzden sonuçlar eğilimi gösterir, tüm nüfusu değil.\n\nAna bulgular\n\nİlk bulgu bilgi eksikliği. Katılımcıların yüzde 58’i konut ve iş konusunda nereden bilgi alacağını bilmediğini söyledi. İkinci bulgu dille ilgili: yüzde 71 resmî Fince iletişimi zor buldu, oysa tercüman hizmeti var. Üçüncü bulgu olumlu: kişisel danışmanlık yararlı bulundu (1–5 arasında 4,2 puan).\n\nYorum\n\nSonuçlar, sorunun hizmet eksikliği değil, hizmetlerin bulunabilirliği ve dili olduğunu gösteriyor. Web sayfaları, sistemi zaten bilenlere göre hazırlanmış. Tercüman hizmeti de önceden yeterince duyurulmuyor; bu yüzden tercüman isteme eşiği yüksek kalıyor.\n\nÖneriler\n\n1) En önemli hizmetleri ve iletişim bilgilerini içeren tek bir sade dilli sayfa hazırlansın. 2) Tüm randevu kanallarına tercüman hizmeti notu eklensin. 3) Danışma personeli, müşteriyi doğru hizmete yönlendirme konusunda eğitilsin. 4) Katılımcıların çoğu Finlandiya’da beş yıldan az yaşamıştı ve yaklaşık üçte biri çalışıyordu. Sonuç önceki incelemelerle uyumlu: en büyük engel bilgiye ulaşmak. Ayrıntı olarak, yalnızca dörtte biri Kela kartının kullanımını biliyordu. Bu, taşınmadan hemen sonra oryantasyon gerektiğini gösteriyor.\n\nEtkiler altı ay sonra aynı anketle izlensin.",
    "usefulPhrases": [
      {
        "fi": "Selvityksen tavoitteena oli ...",
        "tr": "İncelemenin amacı ..."
      },
      {
        "fi": "Aineisto kerättiin ...",
        "tr": "Veriler ... toplandı."
      },
      {
        "fi": "Tulokset viittaavat siihen, että ...",
        "tr": "Sonuçlar ... gösteriyor."
      },
      {
        "fi": "Otos ei ole edustava.",
        "tr": "Örneklem temsili değil."
      },
      {
        "fi": "Seurataan vaikutuksia ...",
        "tr": "Etkiler ... izlenecek."
      }
    ]
  },
  {
    "id": "wr-c2-1",
    "level": "C2",
    "title": "Eğitimde çok dillilik: kaynak mı risk mi?",
    "kind": "Akademik deneme",
    "brief": "Eğitimde çok dillilik tartışmasını akademik düzeyde ele al: tez, karşı argüman, araştırma temelli gerekçe, yapısal etkenler ve politika önerisi. Kişisel görüşü kanıta bağla, kesin ama ölçülü bir dil kullan.",
    "minWords": 280,
    "maxWords": 350,
    "checklist": [
      "Akademik bir başlık ve net tez yazdım.",
      "Karşı görüşü çürüttüm, yok saymadım.",
      "Gerekçeleri araştırma mantığıyla kurdum.",
      "Yapısal/pedagojik etkenleri ayırdım.",
      "Ölçülü bir sonuç ve politika önerisi yazdım."
    ],
    "modelAnswerFi": "Monikielisyys koulutuksessa: resurssi vai riski?\n\nKeskustelu maahanmuuttajataustaisten oppilaiden koulumenestyksestä palaa usein kysymykseen kielestä. Julkisessa debatissa äidinkielen säilyttäminen esitetään toisinaan esteenä suomen oppimiselle, toisinaan taas itsestään selvänä rikkautena. Kumpikin kanta yksinkertaistaa ilmiötä, jonka tutkimuskirjallisuus tunnistaa moniulotteiseksi.\n\nKielitieteellinen tutkimus on pitkään osoittanut, että vahva ensikieli tukee toisen kielen oppimista. Kun lapsi osaa käsitteellistää maailmaa omalla kielellään, hän pystyy siirtämään osaamista uuteen kieleen. Tässä mielessä äidinkielen tukeminen ei ole pois suomesta vaan pikemmin sen edellytys. Väite, jonka mukaan vähemmistökieli heikentää enemmistökielen oppimista, saa harvoin tukea kontrolloiduista tutkimuksista.\n\nToisaalta monikielisyyden hyöty ei ole automaattinen. Se riippuu siitä, millaisia mahdollisuuksia koulu tarjoaa kielten käyttöön. Jos oppilaan kieli jää näkymättömäksi luokkahuoneessa, se voi muuttua yksityiseksi ja vähäarvoiseksi. Pelkkä kielen olemassaolo ei siis riitä; ratkaisevaa on pedagogiikka, joka hyödyntää sitä.\n\nKolmas näkökulma on rakenteellinen. Koulujärjestelmä mittaa osaamista pääosin enemmistökielellä, ja arviointi voi sekoittaa kielitaidon ja tietämyksen. Oppilas, joka hallitsee sisällön mutta ei vielä koulun kielellisiä konventioita, näyttäytyy heikompana kuin onkaan. Tämä ei ole yksittäisen opettajan virhe vaan arviointijärjestelmän ominaisuus.\n\nJohtopäätös on, ettei kysymys ole valinnasta monikielisyyden ja suomen kielen välillä. Tarvitaan kielitietoista opetusta, jossa ensikieli nähdään oppimisen resurssina ja suomi yhteisenä päämääränä. Politiikan tasolla tämä tarkoittaa riittäviä resursseja kielen tukemiseen, opettajien täydennyskoulutusta ja arviointikäytäntöjen kehittämistä. Kriittinen lukutaito ja akateeminen kieli eivät synny itsestään, vaan ne opitaan ohjatusti. Siksi kielitietoisuus ei ole erillinen menetelmä vaan osa kaikkea opetusta.\n\nTutkimuksen rajoituksena on, että pitkittäisasetelmia on vähän ja ne keskittyvät suurimpiin kaupunkeihin. Tämä tarkoittaa, että johtopäätöksiä on tehtävä varoen myös muiden alueiden osalta. Myös opettajien kokemuksia olisi kuultava nykyistä järjestelmällisemmin.\n\nLopuksi on muistettava, että kieli on väline, ei itsetarkoitus: tavoitteena on, että oppilas voi osallistua, ymmärtää ja tulla ymmärretyksi. Ilman näitä monikielisyys jää julistukseksi, jonka arki ohittaa. Tämä ei ole utopiaa, vaan realistinen tavoite.",
    "modelAnswerTr": "Eğitimde çok dillilik: kaynak mı risk mi?\n\nGöçmen kökenli öğrencilerin okul başarısı tartışması sık sık dil sorusuna döner. Kamuoyu tartışmasında anadilin korunması bazen Fince öğrenmenin engeli, bazen de apaçık bir zenginlik olarak sunulur. İki görüş de araştırma yazınının çok boyutlu bulduğu olguyu basitleştirir.\n\nDilbilim araştırmaları uzun zamandır güçlü anadilin ikinci dil öğrenimini desteklediğini gösteriyor. Çocuk dünyayı kendi diliyle kavramsallaştırabildiğinde, bilgisini yeni dile aktarabilir. Bu anlamda anadili desteklemek Fince’den çalmak değil, onun koşuludur. Azınlık dilinin çoğunluk dilini zayıflattığı görüşü kontrollü araştırmalarda nadiren destek bulur.\n\nÖte yandan çok dilliliğin yararı otomatik değil. Okulun dillerin kullanımına hangi imkânları sunduğuna bağlı. Öğrencinin dili sınıfta görünmez kalırsa özel ve değersiz hale gelebilir. Yani dilin var olması yetmez; onu kullanan pedagoji belirleyicidir.\n\nÜçüncü bakış yapısaldır. Eğitim sistemi yeterliliği ağırlıklı olarak çoğunluk dilinde ölçer ve değerlendirme dil becerisiyle bilgiyi karıştırabilir. İçeriğe hâkim ama okulun dilsel kalıplarını henüz bilmeyen öğrenci olduğundan zayıf görünür. Bu tek öğretmenin hatası değil, değerlendirme sisteminin özelliğidir.\n\nSonuç, sorunun çok dillilik ile Fince arasında seçim olmadığıdır. Anadilin öğrenme kaynağı, Fincenin ortak hedef sayıldığı dil bilinçli bir öğretim gerekir. Politika düzeyinde bu, dil desteğine yeterli kaynak, öğretmenlerin hizmet içi eğitimi ve değerlendirme uygulamalarının geliştirilmesi demektir. Eleştirel okuma ve akademik dil kendiliğinden oluşmaz; rehberlikle öğrenilir. Bu yüzden dil bilinci ayrı bir yöntem değil, tüm öğretimin parçası.\n\nAraştırmanın sınırlılığı, boylamsal çalışmaların az olması ve büyük şehirlerde yoğunlaşması. Bu, diğer bölgeler için de sonuç çıkarırken dikkatli olunması gerektiği anlamına geliyor. Öğretmenlerin deneyimleri de daha sistemli biçimde dinlenmeli.\n\nSon olarak dilin araç olduğu, amaç olmadığı unutulmamalı: hedef, öğrencinin katılabilmesi, anlayabilmesi ve anlaşılabilmesi. Bunlar olmadan çok dillilik, gündelik hayatın yok saydığı bir bildiri olarak kalır. Bu bir ütopya değil, gerçekçi bir hedef.",
    "usefulPhrases": [
      {
        "fi": "Kumpikin kanta yksinkertaistaa ilmiötä.",
        "tr": "İki görüş de olguyu basitleştiriyor."
      },
      {
        "fi": "Tutkimus on osoittanut, että ...",
        "tr": "Araştırmalar ... gösterdi."
      },
      {
        "fi": "Toisaalta ... ei ole automaattinen.",
        "tr": "Öte yandan ... otomatik değil."
      },
      {
        "fi": "Johtopäätös on, ettei kysymys ole ...",
        "tr": "Sonuç, sorunun ... olmadığıdır."
      },
      {
        "fi": "Politiikan tasolla tämä tarkoittaa ...",
        "tr": "Politika düzeyinde bu ... demektir."
      }
    ]
  },
  {
    "id": "wr-c2-2",
    "level": "C2",
    "title": "Yapay zekâ ve işin geleceği (editoryal)",
    "kind": "Editoryal / görüş yazısı",
    "brief": "Bir gazetenin görüş sayfası için yapay zekânın iş hayatına etkişini ele alan editoryal yaz. Abartıdan kaçın, belirsizlikleri kabul et, somut politika önerileriyle bitir. Etkili bir başlık ve keskin bir giriş cümlesi kullan.",
    "minWords": 280,
    "maxWords": 350,
    "checklist": [
      "Dikkat çekici bir başlık ve giriş yazdım.",
      "Abartılı iddialardan kaçındım.",
      "Belirsizliği ve veri sınırlarını kabul ettim.",
      "Karşıt görüşe yer verdim.",
      "Somut politika önerileriyle bitirdim."
    ],
    "modelAnswerFi": "Kone ei vie työtä – mutta se muuttaa sitä\n\nJoka kerta, kun uusi teknologia saapuu työelämään, keskustelu jakautuu kahteen leiriin: toiset ennustavat massatyöttömyyttä, toiset loputonta tuottavuuden kasvua. Kumpikin leiri puhuu varmuudella asiasta, jota kukaan ei voi vielä tietää. Tekoälyn kohdalla olisi hyvä hetki vaihtaa ennusteet kysymyksiin.\n\nHistoria ei tue yksinkertaista tarinaa. Automaatio on hävittänyt tehtäviä mutta luonut toisia, ja siirtymä on ollut hitaampi kuin pelot ovat antaneet ymmärtää. Sama koskee tekoälyä: se korvaa helpoimmin tehtäviä, jotka ovat rutiininomaisia ja hyvin määriteltyjä. Sen sijaan työt, joissa yhdistyvät tulkinta, vastuu ja ihmissuhde, muuttuvat mutta eivät katoa.\n\nOngelmana on, ettei muutos kohtele ihmisiä tasapuolisesti. Ne, joilla on vähiten koulutusta ja ohuimmat verkostot, kantavat suurimman riskin. Jos keskustelu keskittyy siihen, korvaako kone ihmisen, huomio siirtyy pois olennaisesta: kuka maksaa siirtymän ja kuka saa sen hyödyt?\n\nOn myös syytä suhtautua varauksella yritysten lupauksiin. Tuottavuusluvut ovat usein peräisin myyjiltä, eivät riippumattomilta arvioijilta. Julkisen keskustelun pitäisi vaatia näyttöä eikä tyytyä demonstraatioihin.\n\nPolitiikalle tämä asettaa kolme tehtävää. Ensinnäkin koulutusta on suunnattava uudelleen: pelkkä tekninen osaaminen vanhenee nopeasti, joten kyky oppia ja arvioida tietoa on tärkeämpää. Toiseksi työelämän pelisäännöt on päivitettävä, jotta vastuu tekoälyn tuotoksista on ihmisellä ja työntekijöillä on oikeus tietää, miten heitä arvioidaan. Kolmanneksi siirtymää on tuettava, eikä sitä voi jättää yksin niiden harteille, jotka sattuvat olemaan väärässä tehtävässä väärään aikaan.\n\nTekoäly ei tee työstä tarpeetonta. Samalla on rehellistä myöntää, että tutkimustieto vaikutuksista on vielä ohutta ja osin ristiriitaista. Se ei kuitenkaan oikeuta olemaan tekemättä mitään, sillä päätökset tehdään joka tapauksessa. Tärkeintä on, että päätökset perustuvat avoimeen arviointiin eikä markkinointiin. Työntekijöiden osallistuminen suunnitteluun parantaa sekä laatua että luottamusta. Näin siirtymä olisi hallittu eikä hallitsematon. Tekoäly pakottaa meidät määrittelemään uudelleen, mikä työssä on inhimillistä – ja maksamaan siitä. Se on poliittinen valinta, ei teknologinen väistämättömyys.",
    "modelAnswerTr": "Makine işi almıyor — ama değiştiriyor\n\nYeni bir teknoloji iş hayatına her girdiğinde tartışma iki kampa bölünür: kimi kitlesel işsizlik öngörür, kimi sonsuz verimlilik artışı. İki kamp da kimsenin henüz bilemeyeceği bir konuda kesin konuşur. Yapay zekâda tahminleri sorularla değiştirmek için iyi bir an olabilir.\n\nTarih basit bir öyküyü desteklemiyor. Otomasyon görevleri yok etti ama başkalarını yarattı; geçiş, korkuların ima ettiğinden daha yavaş oldu. Aynısı yapay zekâ için geçerli: en kolay, rutin ve iyi tanımlanmış görevlerin yerini alır. Yorum, sorumluluk ve insan ilişkişi içeren işler ise değişir ama yok olmaz.\n\nSorun, değişimin insanlara eşit davranmaması. Eğitimi en az ve ağı en zayıf olanlar en büyük riski taşır. Tartışma «makine insanın yerini alır mı» sorusuna odaklanırsa, asıl konu gözden kaçar: geçişin bedelini kim ödüyor, yararını kim alıyor?\n\nŞirket vaatlerine de temkinli yaklaşmak gerekir. Verimlilik rakamları çoğu zaman satıcıdan gelir, bağımsız değerlendiriciden değil. Kamuoyu tartışması gösteri değil kanıt istemeli.\n\nBu, siyasetin önüne üç görev koyuyor. Birincisi, eğitim yeniden yönlendirilmeli: yalnızca teknik beceri hızla eskir; öğrenme ve bilgiyi değerlendirme yetisi daha önemli. İkincisi, iş hayatının kuralları güncellenmeli; yapay zekâ çıktısının sorumluluğu insanda olmalı ve çalışanlar nasıl değerlendirildiklerini bilme hakkına sahip olmalı. Üçüncüsü, geçiş desteklenmeli; yanlış zamanda yanlış görevde olanların omzuna bırakılmamalı.\n\nYapay zekâ işi gereksiz kılmıyor. Aynı zamanda etkiler üzerine araştırma bilgisinin henüz zayıf ve kısmen çelişkili olduğunu dürüstçe kabul etmek gerekir. Ancak bu hiçbir şey yapmamayı haklı çıkarmaz; kararlar zaten alınıyor. Önemli olan, kararların pazarlamaya değil açık değerlendirmeye dayanması. Çalışanların tasarıma katılması hem kaliteyi hem güveni artırır. Böylece geçiş kontrolsüz değil yönetilmiş olur. Yapay zekâ bizi işte insani olanın ne olduğunu yeniden tanımlamaya ve bunun bedelini ödemeye zorluyor. Bu teknolojik bir kaçınılmazlık değil, politik bir seçim.",
    "usefulPhrases": [
      {
        "fi": "Kumpikin leiri puhuu varmuudella asiasta, jota ei voi tietää.",
        "tr": "İki kamp da bilinemeyecek bir konuda kesin konuşuyor."
      },
      {
        "fi": "Historia ei tue yksinkertaista tarinaa.",
        "tr": "Tarih basit bir öyküyü desteklemiyor."
      },
      {
        "fi": "On syytä suhtautua varauksella ...",
        "tr": "... temkinli yaklaşmak gerekir."
      },
      {
        "fi": "Politiikalle tämä asettaa kolme tehtävää.",
        "tr": "Bu, siyasetin önüne üç görev koyuyor."
      },
      {
        "fi": "Se pakottaa meidät määrittelemään uudelleen ...",
        "tr": "Bu bizi ... yeniden tanımlamaya zorluyor."
      }
    ]
  }
]
