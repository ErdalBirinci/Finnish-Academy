import type { Exam, ExamSection } from '../types'

// FINNISH ACADEMY — YKI DENEME SINAVLARI
// Bu sorular Finnish Academy icin yazilmis ozgun alistirmalardir.
// Resmî YKI sinav materyali degildir ve resmî sonuc yerine gecmez.
// Biçim, resmî sinavin görev yapisina benzetilmistir.

const basicListening: ExamSection = {
  id: 'b-listen',
  skill: 'listening',
  title: 'Dinleme Anlama',
  instructions:
    '6 görev, yaklaşık 30 dakika. Her görevde bir Fince cümle dinleyeceksiniz. Cümleyi istediğiniz kadar tekrar dinleyebilirsiniz. Bu bölüm Finnish Academy deneme çalışmasıdır; resmî YKI sonucu değildir.',
  timeLimitSec: 1800,
  questions: [
    {
      id: 'yki-b-l1',
      type: 'multiple-choice',
      prompt: 'Dinlediğiniz cümlede ne söyleniyor?',
      finnish: 'Minä asun Helsingissä ja opiskelen suomea.',
      options: [
        'Helsinki’de yaşıyorum ve Fince öğreniyorum.',
        'Helsinki’ye taşınıyorum ve iş arıyorum.',
        'Helsinki’de Fince öğretiyorum.',
        'Helsinki’den İstanbul’a gidiyorum.',
      ],
      answer: 'Helsinki’de yaşıyorum ve Fince öğreniyorum.',
      explanation:
        'asua = yaşamak, opiskella = öğrenim görmek. Helsingissä = Helsinki’de (-ssä yer hâli). Şimdiki/geniş zaman: asun, opiskelen.',
    },
    {
      id: 'yki-b-l2',
      type: 'multiple-choice',
      prompt: 'Saat bilgisi nedir?',
      finnish: 'Bussi lähtee viisitoista yli kahdeksan.',
      options: [
        'Otobüs 08.15’te kalkıyor.',
        'Otobüs 08.45’te kalkıyor.',
        'Otobüs saat sekizde kalkıyor.',
        'Otobüs on beş dakika gecikiyor.',
      ],
      answer: 'Otobüs 08.15’te kalkıyor.',
      explanation:
        'viisitoista yli kahdeksan = sekizi çeyrek geçe (8.15). “yli” burada “geçe” anlamındadır; “vaille” ise “kala” demektir.',
    },
    {
      id: 'yki-b-l3',
      type: 'multiple-choice',
      prompt: 'Müşteri ne istiyor?',
      finnish: 'Haluaisin yhden kahvin ja kaksi korvapuustia.',
      options: [
        'Bir kahve ve iki tarçınlı çörek istiyorum.',
        'İki kahve ve bir çörek istiyorum.',
        'Sadece bir kahve istiyorum.',
        'Hesabı istiyorum.',
      ],
      answer: 'Bir kahve ve iki tarçınlı çörek istiyorum.',
      explanation:
        'yksi kahvi → yhden kahvin (nesne, tamlayan). kaksi korvapuustia = iki tarçınlı çörek (sayıdan sonra partitiivi). Haluaisin = kibar istek kipi.',
    },
    {
      id: 'yki-b-l4',
      type: 'multiple-choice',
      prompt: 'Müşteri nasıl ödeme yapacak?',
      finnish: 'Maksan kortilla, kiitos.',
      options: [
        'Kartla ödeyeceğim, teşekkürler.',
        'Nakit ödeyeceğim.',
        'Kartımı kaybettim.',
        'Ödeme yapmayacağım.',
      ],
      answer: 'Kartla ödeyeceğim, teşekkürler.',
      explanation:
        'maksaa = ödemek; kortilla = kartla (-lla araç hâli). “kiitos” burada nezaket sözcüğüdür.',
    },
    {
      id: 'yki-b-l5',
      type: 'multiple-choice',
      prompt: 'Kişi ne rica ediyor?',
      finnish: 'Voitko puhua hitaammin?',
      options: [
        'Daha yavaş konuşabilir misiniz?',
        'Daha yüksek sesle konuşabilir misiniz?',
        'Fince konuşabilir misiniz?',
        'Benimle tekrar konuşur musunuz?',
      ],
      answer: 'Daha yavaş konuşabilir misiniz?',
      explanation:
        'hitaasti = yavaş; hitaammin = daha yavaş (karşılaştırma zarfı). -ko/-kö ekli soru: Voitko...? = ...ebilir misin?',
    },
    {
      id: 'yki-b-l6',
      type: 'multiple-choice',
      prompt: 'Duyuruda marketin kapanışı hakkında ne deniyor?',
      finnish: 'Kauppa sulkeutuu sunnuntaina kello kuusi.',
      options: [
        'Market pazar günü saat altıda kapanıyor.',
        'Market pazar günleri kapalıdır.',
        'Market cumartesi saat altıda açılıyor.',
        'Market her gün saat altıda kapanıyor.',
      ],
      answer: 'Market pazar günü saat altıda kapanıyor.',
      explanation:
        'sunnuntaina = pazar günü (zaman hâli -na). sulkeutua = kapanmak. kello kuusi = saat altı.',
    },
  ],
}

const basicReading: ExamSection = {
  id: 'b-read',
  skill: 'reading',
  title: 'Okuma Anlama',
  instructions:
    '6 görev, yaklaşık 45 dakika. Kısa metinleri okuyup soruları yanıtlayın. Sözlük kullanmayın; tahmin etmeye çalışın. Bu bölüm deneme çalışmasıdır, resmî YKI sonucu değildir.',
  timeLimitSec: 2700,
  questions: [
    {
      id: 'yki-b-r1',
      type: 'multiple-choice',
      prompt: 'Aino hakkında hangisi doğrudur?',
      finnish:
        'Hei! Minä olen Aino. Asun Tampereella. Minulla on kissa ja koira. Tykkään lukemisesta ja juoksemisesta.',
      options: [
        'Tampere’de yaşıyor ve evcil hayvanları var.',
        'Helsinki’de yaşıyor ve sadece kedisi var.',
        'Tampere’de çalışıyor ama evcil hayvanı yok.',
        'Aino okumayı sevmiyor.',
      ],
      answer: 'Tampere’de yaşıyor ve evcil hayvanları var.',
      explanation:
        'Asun Tampereella = Tampere’de yaşıyorum (-lla). Minulla on = bende ... var. kissa ja koira = kedi ve köpek.',
    },
    {
      id: 'yki-b-r2',
      type: 'multiple-choice',
      prompt: 'Kurs hakkında hangisi doğrudur?',
      finnish:
        'Tervetuloa suomen kurssille! Kurssi alkaa maanantaina kello 9. Ota mukaan kynä ja vihko.',
      options: [
        'Pazartesi saat 9’da başlıyor ve kalem ile defter getirmelisin.',
        'Salı saat 9’da başlıyor, sadece kitap gerekli.',
        'Pazartesi saat 19’da başlıyor.',
        'Kurs yalnızca internet üzerinden yapılıyor.',
      ],
      answer: 'Pazartesi saat 9’da başlıyor ve kalem ile defter getirmelisin.',
      explanation:
        'alkaa maanantaina kello 9 = pazartesi saat 9’da başlar. Ota mukaan kynä ja vihko = kalem ve defter getir (ota = al, mukaan = yanına).',
    },
    {
      id: 'yki-b-r3',
      type: 'multiple-choice',
      prompt: 'Mikko neden partiye gelmiyor?',
      finnish:
        'Hei Liisa, en voi tulla juhliin, koska olen kipeä. Soitan huomenna. Terveisin, Mikko',
      options: [
        'Hasta olduğu için.',
        'İşi olduğu için.',
        'Liisa’yı tanımadığı için.',
        'Tatilde olduğu için.',
      ],
      answer: 'Hasta olduğu için.',
      explanation:
        'koska olen kipeä = çünkü hastayım. kipeä = hasta (kişi). en voi tulla = gelemem. Terveisin = saygılarımla.',
    },
    {
      id: 'yki-b-r4',
      type: 'multiple-choice',
      prompt: 'Kütüphane ne zaman kapalı?',
      finnish:
        'Kirjasto on kiinni torstaina. Palvelemme taas perjantaina kello 10–18.',
      options: [
        'Perşembe günü.',
        'Cuma günü.',
        'Pazartesi günü.',
        'Bütün hafta sonu.',
      ],
      answer: 'Perşembe günü.',
      explanation:
        'on kiinni torstaina = perşembe günü kapalı. Palvelemme taas perjantaina = cuma günü tekrar hizmet veriyoruz.',
    },
    {
      id: 'yki-b-r5',
      type: 'multiple-choice',
      prompt: 'Yazarın ailesi kaç kişidir?',
      finnish:
        'Minun perheessäni on neljä ihmistä: äiti, isä, minä ja pikkuveli. Asumme Keravalla.',
      options: ['Dört kişi.', 'Üç kişi.', 'Beş kişi.', 'İki kişi.'],
      answer: 'Dört kişi.',
      explanation:
        'neljä ihmistä = dört kişi (sayıdan sonra partitiivi: ihmistä). perheessäni = ailemde. pikkuveli = küçük erkek kardeş.',
    },
    {
      id: 'yki-b-r6',
      type: 'multiple-choice',
      prompt: 'Hangi ürün en ucuz?',
      finnish:
        'Ruokakaupan hinnat: omena 2 €/kg, maito 1,20 €, leipä 3 €.',
      options: ['Maito.', 'Elma.', 'Ekmek.', 'Hepsi aynı fiyatta.'],
      answer: 'Maito.',
      explanation:
        'maito = süt, 1,20 €; omena = elma, 2 €/kg; leipä = ekmek, 3 €. En düşük fiyat süttür.',
    },
  ],
}

const basicWriting: ExamSection = {
  id: 'b-write',
  skill: 'writing',
  title: 'Yazma',
  instructions:
    '6 görev, yaklaşık 55 dakika. Üslup, dilbilgisi ve kısa çeviri görevleri vardır. Çeviri görevinde Fince yazın; küçük yazım hataları için puan kırılmaz, anlam ve yapı değerlendirilir. Bu bölüm deneme çalışmasıdır.',
  timeLimitSec: 3300,
  questions: [
    {
      id: 'yki-b-w1',
      type: 'multiple-choice',
      prompt: 'Kela’ya gönderilecek resmî bir e-postaya hangi açılış uygundur?',
      options: [
        'Hyvä Kela, kirjoitan teille hakemuksestani.',
        'Moi! Mitä kuuluu?',
        'Terve kundi, vastaa heti.',
        'Hei kaveri, mulla on asiaa.',
      ],
      answer: 'Hyvä Kela, kirjoitan teille hakemuksestani.',
      explanation:
        'Resmî yazışma “Hyvä + kurum adı” ile açılır ve “te” hitabı kullanılır. “Moi”, “terve”, “kundi” ve “mulla” konuşma dilidir; resmî e-postaya uygun değildir.',
    },
    {
      id: 'yki-b-w2',
      type: 'multiple-choice',
      prompt: 'Hangisi A1 düzeyinde doğru bir öz tanıtım cümlesidir?',
      options: [
        'Minä olen Ayşe ja minä tulen Turkista.',
        'Minä olen Ayşe ja minä tulee Turkista.',
        'Minä olen Ayşe ja minä tulla Turkista.',
        'Minä Ayşe olen ja Turkista tulen minä.',
      ],
      answer: 'Minä olen Ayşe ja minä tulen Turkista.',
      explanation:
        'tulla fiilinin ben biçimi “tulen”dir. “tulee” o (3. tekil), “tulla” ise mastar biçimidir. Son seçenekte kelime sırası doğal değildir.',
    },
    {
      id: 'yki-b-w3',
      type: 'multiple-choice',
      prompt: 'Resmî bir mektubu hangi kapanışla bitirmek uygundur?',
      options: ['Ystävällisin terveisin', 'Moikka!', 'Nähdään pian!', 'Halit ja pusut'],
      answer: 'Ystävällisin terveisin',
      explanation:
        'Ystävällisin terveisin = saygılarımla; resmî mektup ve e-postada kullanılır. Diğerleri samimi/arkadaşça ifadelerdir.',
    },
    {
      id: 'yki-b-w4',
      type: 'fill-blank',
      prompt: 'Boşluğu doğru fiil biçimiyle doldurun: “Minä ____ Suomessa.”',
      options: ['asun', 'asuu', 'asumme', 'asut'],
      answer: 'asun',
      explanation:
        'asua fiilinin ben biçimi “asun”dur: minä asun. “asuu” o, “asumme” biz, “asut” sen biçimidir.',
    },
    {
      id: 'yki-b-w5',
      type: 'true-false',
      prompt:
        'Fince’de resmî e-postada karşı tarafa “te” diye hitap etmek saygılı bir üsluptur.',
      options: ['Doğru', 'Yanlış'],
      answer: 'Doğru',
      explanation:
        'Resmî kurumlara yazarken “te” (siz) ve çoğul fiil biçimi kullanılır: kirjoitatte, teidän. Bu, mesafe ve saygı gösterir.',
    },
    {
      id: 'yki-b-w6',
      type: 'translate',
      prompt: 'Türkçeden Finceye çevirin: “Ben Helsinki’de yaşıyorum.”',
      answer: 'Minä asun Helsingissä.',
      explanation:
        'asua fiili -ssä/-ssa yer hâliyle kullanılır. Helsinki’nin ünlüleri (e, i) ön ünlüdür, bu yüzden -ssä gelir: Helsingissä. “Minä” isteğe bağlıdır, fiil zaten kişiyi gösterir.',
    },
  ],
}

const basicSpeaking: ExamSection = {
  id: 'b-speak',
  skill: 'speaking',
  title: 'Konuşma',
  instructions:
    '6 görev, yaklaşık 20 dakika. Her görevde bir durum verilir; o durumda söylenecek en uygun Fince ifadeyi seçin. Ardından ifadeyi sesli okuyarak telaffuz pratiği yapın. Bu bölüm deneme çalışmasıdır.',
  timeLimitSec: 1200,
  questions: [
    {
      id: 'yki-b-s1',
      type: 'multiple-choice',
      prompt: 'Kafeye girdiniz ve kahve sipariş etmek istiyorsunuz. Ne dersiniz?',
      options: [
        'Saisinko yhden kahvin, kiitos?',
        'Minä olen kahvi.',
        'Kahvi on hyvä, kiitos.',
        'Missä kahvi asuu?',
      ],
      answer: 'Saisinko yhden kahvin, kiitos?',
      explanation:
        'Saisinko...? = ...alabilir miyim? Sipariş için en doğal ve kibar kalıptır. Nesne tamlayan hâlde: yhden kahvin.',
    },
    {
      id: 'yki-b-s2',
      type: 'multiple-choice',
      prompt: 'Birisi size “Mitä kuuluu?” diye sordu. Uygun cevap hangisi?',
      options: [
        'Kiitos, hyvää. Entä sinulle?',
        'Minä olen kaksikymmentä.',
        'Kello on kolme.',
        'Minun nimeni on bussi.',
      ],
      answer: 'Kiitos, hyvää. Entä sinulle?',
      explanation:
        'Mitä kuuluu? = nasılsın? Cevap: Kiitos, hyvää = teşekkürler, iyiyim. Entä sinulle? = sana? (karşı tarafa soru).',
    },
    {
      id: 'yki-b-s3',
      type: 'multiple-choice',
      prompt: 'Tuvaletin nerede olduğunu sormak istiyorsunuz.',
      options: ['Missä on vessa?', 'Paljonko vessa maksaa?', 'Haluaisin vessan.', 'Vessa on minä.'],
      answer: 'Missä on vessa?',
      explanation:
        'Missä = nerede. “Missä on vessa?” en kısa ve doğal sorudur. “Haluaisin vessan” yanlış bir kullanımdır.',
    },
    {
      id: 'yki-b-s4',
      type: 'multiple-choice',
      prompt: 'Bir ürünün fiyatını sormak istiyorsunuz.',
      options: [
        'Paljonko tämä maksaa?',
        'Mikä sinun nimesi on?',
        'Missä sinä asut?',
        'Monesko päivä tänään on?',
      ],
      answer: 'Paljonko tämä maksaa?',
      explanation:
        'paljonko = ne kadar; maksaa = etmek (fiyat). “Paljonko tämä maksaa?” mağazada standart sorudur.',
    },
    {
      id: 'yki-b-s5',
      type: 'multiple-choice',
      prompt: 'Karşınızdakini anlamadınız. Ne dersiniz?',
      options: [
        'Anteeksi, en ymmärrä. Voitko toistaa?',
        'Anteeksi, minä puhun paljon.',
        'Kyllä, minä ymmärrän kaiken.',
        'En puhu suomea, mutta kiitos.',
      ],
      answer: 'Anteeksi, en ymmärrä. Voitko toistaa?',
      explanation:
        'en ymmärrä = anlamıyorum; voitko toistaa = tekrar edebilir misin? Anlamadığınızı belirtmek iletişimi sürdürür.',
    },
    {
      id: 'yki-b-s6',
      type: 'multiple-choice',
      prompt: 'Bir görüşmeden ayrılırken hangi ifade kibardır?',
      options: ['Näkemiin!', 'Moi moi, älä tule takaisin.', 'Mitä kuuluu?', 'Minä menen.'],
      answer: 'Näkemiin!',
      explanation:
        'Näkemiin = görüşmek üzere; resmî ve yarı resmî ortamlarda kullanılır. “Moi moi” samimidir, diğerleri vedalaşma ifadesi değildir.',
    },
  ],
}

const intermediateListening: ExamSection = {
  id: 'i-listen',
  skill: 'listening',
  title: 'Dinleme Anlama',
  instructions:
    '8 görev, yaklaşık 30 dakika. Günlük hayat, iş yeri ve resmî kurumlarla ilgili konuşmalar dinleyeceksiniz. Bazı görevler konuşma dili (puhekieli) içerir. Bu bölüm orta düzey (B1–B2) deneme çalışmasıdır; resmî YKI sonucu değildir.',
  timeLimitSec: 1800,
  questions: [
    {
      id: 'yki-i-l1',
      type: 'multiple-choice',
      prompt: 'Kela’yı aradınız ve bu cümleyi duydunuz. Ne talep ediliyor?',
      finnish: 'Minä haluaisin hakea sairauspäivärahaa.',
      options: [
        'Hastalık ödeneği başvurusu yapmak istiyorum.',
        'İşsizlik ödeneği almak istiyorum.',
        'Çocuk parası hakkında bilgi istiyorum.',
        'Vergi iadesi başvurusu yapmak istiyorum.',
      ],
      answer: 'Hastalık ödeneği başvurusu yapmak istiyorum.',
      explanation:
        'hakea = başvurmak; sairauspäiväraha = hastalık gün ödeneği. “haluaisin” koşul kipiyle kibar istek kurar.',
    },
    {
      id: 'yki-i-l2',
      type: 'multiple-choice',
      prompt: 'Kira ilanında ne söyleniyor?',
      finnish: 'Vuokra on 850 euroa kuussa, ja vesimaksu sisältyy vuokraan.',
      options: [
        'Aylık kira 850 euro ve su ücreti kiraya dahildir.',
        'Kira 850 euro ve su ücreti ayrıca ödenir.',
        'Kira 850 euro ve elektrik kiraya dahildir.',
        'Kira 850 euro ve depozito iki aylık kiradır.',
      ],
      answer: 'Aylık kira 850 euro ve su ücreti kiraya dahildir.',
      explanation:
        'sisältyä + illatiivi = içinde olmak, dahil olmak. vesimaksu sisältyy vuokraan = su ücreti kiraya dahildir. “vuokra” kira, “kuussa” ayda.',
    },
    {
      id: 'yki-i-l3',
      type: 'multiple-choice',
      prompt: 'Toplantı neden erteleniyor?',
      finnish: 'Palaveri siirretään torstaihin, koska esimies on matkalla.',
      options: [
        'Yönetici seyahatte olduğu için.',
        'Toplantı odası dolu olduğu için.',
        'Katılımcılar hasta olduğu için.',
        'Proje bittiği için.',
      ],
      answer: 'Yönetici seyahatte olduğu için.',
      explanation:
        'siirtää = ertelemek (pasif: siirretään = erteleniyor); koska = çünkü; esimies on matkalla = yönetici yolda/seyahatte.',
    },
    {
      id: 'yki-i-l4',
      type: 'multiple-choice',
      prompt: 'Grip olduğunuzda ne yapmanız söyleniyor?',
      finnish: 'Jos sinulla on flunssa, soita terveysasemalle ennen kuin tulet paikalle.',
      options: [
        'Sağlık merkezini arayıp sonra gitmelisin.',
        'Doğrudan acil servise gitmelisin.',
        'Hiçbir şey yapmadan beklemelisin.',
        'Reçetesiz ilaç almalısın.',
      ],
      answer: 'Sağlık merkezini arayıp sonra gitmelisin.',
      explanation:
        'ennen kuin = -den önce; tulet paikalle = yere gelirsin. Yani önce telefon et, sonra gel. terveysasema = sağlık merkezi.',
    },
    {
      id: 'yki-i-l5',
      type: 'multiple-choice',
      prompt: 'Ne oldu?',
      finnish: 'Migri lähetti minulle päätöksen oleskeluluvasta.',
      options: [
        'Göçmen dairesi bana oturma izni kararını gönderdi.',
        'Göçmen dairesi vatandaşlık başvurumu reddetti.',
        'Kela bana ödeme kararı gönderdi.',
        'Polis pasaportumu yeniledi.',
      ],
      answer: 'Göçmen dairesi bana oturma izni kararını gönderdi.',
      explanation:
        'lähettää = göndermek (geçmiş: lähetti); päätös = karar; oleskelulupa = oturma izni (-sta = hakkında).',
    },
    {
      id: 'yki-i-l6',
      type: 'multiple-choice',
      prompt: 'İş yerindeki kahve molası hakkında hangisi doğrudur?',
      finnish: 'Työpaikalla kahvitauko on kello kaksi, ja se kestää viisitoista minuuttia.',
      options: [
        'Saat 14.00’te başlıyor ve 15 dakika sürüyor.',
        'Saat 15.00’te başlıyor ve 20 dakika sürüyor.',
        'Saat 12.00’de başlıyor ve yarım saat sürüyor.',
        'Kahve molası sadece cuma günleri var.',
      ],
      answer: 'Saat 14.00’te başlıyor ve 15 dakika sürüyor.',
      explanation:
        'kello kaksi = saat iki (14.00 iş bağlamında). kestää = sürmek; viisitoista minuuttia = on beş dakika.',
    },
    {
      id: 'yki-i-l7',
      type: 'multiple-choice',
      prompt: 'Konuşma dili (puhekieli) cümlesinin standart Fince karşılığı hangisidir?',
      finnish: 'Mä meen huomenna kelaan ja sit mä käyn kaupassa.',
      options: [
        'Minä menen huomenna Kelaan ja sitten minä käyn kaupassa.',
        'Minä menin eilen Kelaan ja sitten kaupassa.',
        'Minä menen huomenna kauppaan ja sitten Kelaan.',
        'Minä olen huomenna Kelassa töissä.',
      ],
      answer: 'Minä menen huomenna Kelaan ja sitten minä käyn kaupassa.',
      explanation:
        'mä = minä, meen = menen, sit = sitten, kelaan = Kelaan (illatiivi). Konuşma dilinde “käydä kaupassa” = markete uğramak. Anlam sırası korunmalıdır.',
    },
    {
      id: 'yki-i-l8',
      type: 'multiple-choice',
      prompt: 'Haber bülteninde ne deniyor?',
      finnish: 'Uutisten mukaan junat kulkevat taas normaalisti huomisesta lähtien.',
      options: [
        'Habere göre trenler yarından itibaren normale dönüyor.',
        'Trenler bugün tamamen durdu.',
        'Trenler yalnızca hafta sonu çalışıyor.',
        'Tren ücretleri yarından itibaren artıyor.',
      ],
      answer: 'Habere göre trenler yarından itibaren normale dönüyor.',
      explanation:
        'uutisten mukaan = habere göre; kulkea = sefer yapmak/işlemek; huomisesta lähtien = yarından itibaren.',
    },
  ],
}

const intermediateReading: ExamSection = {
  id: 'i-read',
  skill: 'reading',
  title: 'Okuma Anlama',
  instructions:
    '8 görev, yaklaşık 45 dakika. Resmî kurum yazıları, iş yeri mesajları, ilanlar ve görüş metinlerini okuyacaksınız. Her metin için bir soru vardır. Bu bölüm orta düzey (B1–B2) deneme çalışmasıdır.',
  timeLimitSec: 2700,
  questions: [
    {
      id: 'yki-i-r1',
      type: 'multiple-choice',
      prompt: 'Genel konut desteği başvurusu hakkında hangisi doğrudur?',
      finnish:
        'Kela myöntää yleistä asumistukea pienituloisille ruokakunnille. Tukea haetaan sähköisesti Kelan verkkopalvelussa. Hakemukseen tarvitaan tiedot tuloista ja vuokrasta. Päätös tulee yleensä noin kahden viikon kuluessa.',
      options: [
        'Başvuru Kela’nın çevrimiçi hizmetinden yapılır ve gelir ile kira bilgileri gerekir.',
        'Başvuru yalnızca ofise giderek yapılabilir.',
        'Karar genellikle iki ay içinde gelir.',
        'Destek yalnızca ev sahiplerine verilir.',
      ],
      answer:
        'Başvuru Kela’nın çevrimiçi hizmetinden yapılır ve gelir ile kira bilgileri gerekir.',
      explanation:
        'sähköisesti Kelan verkkopalvelussa = Kela’nın çevrimiçi hizmetinden; tiedot tuloista ja vuokrasta = gelir ve kira bilgileri. “noin kahden viikon kuluessa” = yaklaşık iki hafta içinde.',
    },
    {
      id: 'yki-i-r2',
      type: 'multiple-choice',
      prompt: 'Kalıcı oturma izni için temel koşul nedir?',
      finnish:
        'Jos haet pysyvää oleskelulupaa, sinun on yleensä asuttava Suomessa yhtäjaksoisesti neljä vuotta. Hakemus jätetään Enter Finland -palvelussa. Käsittelyaika vaihtelee hakemusmäärän mukaan.',
      options: [
        'Genellikle dört yıl kesintisiz Finlandiya’da yaşamış olmak gerekir.',
        'En az bir yıl Finlandiya’da çalışmış olmak gerekir.',
        'Başvuru mutlaka postayla gönderilmelidir.',
        'İşlem süresi her zaman aynıdır.',
      ],
      answer: 'Genellikle dört yıl kesintisiz Finlandiya’da yaşamış olmak gerekir.',
      explanation:
        'yhtäjaksoisesti = kesintisiz; neljä vuotta = dört yıl. “yleensä” = genellikle ifadesi kuralın istisnaları olabileceğini gösterir. Süre ve koşullar değişebilir; resmî kaynaktan doğrulayın.',
    },
    {
      id: 'yki-i-r3',
      type: 'multiple-choice',
      prompt: 'Hibrit çalışma düzeni nasıldır?',
      finnish:
        'Hei tiimi, ensi viikolla siirrymme hybridityöhön: maanantai ja perjantai ovat etäpäiviä, muut päivät toimistolla. Muistakaa varata työhuone etukäteen.',
      options: [
        'Pazartesi ve cuma uzaktan, diğer günler ofiste.',
        'Her gün ofiste, cuma uzaktan.',
        'Pazartesi ve cuma ofiste, diğer günler uzaktan.',
        'Tüm hafta uzaktan çalışılacak.',
      ],
      answer: 'Pazartesi ve cuma uzaktan, diğer günler ofiste.',
      explanation:
        'etäpäivä = uzaktan çalışma günü; muut päivät = diğer günler; toimistolla = ofiste. “varata työhuone etukäteen” = çalışma odasını önceden ayırtmak.',
    },
    {
      id: 'yki-i-r4',
      type: 'multiple-choice',
      prompt: 'Hangisi ilanla çelişir?',
      finnish:
        'Vuokrataan kaksio Töölöstä, 48 m², 1 150 €/kk + sähkö. Sauna taloyhtiössä. Ei lemmikkejä. Vapaa 1.3. alkaen.',
      options: [
        'Elektrik kiraya dahildir.',
        'Daire 48 metrekaredir.',
        'Binada sauna vardır.',
        'Evcil hayvan kabul edilmez.',
      ],
      answer: 'Elektrik kiraya dahildir.',
      explanation:
        '“1 150 €/kk + sähkö” ifadesi elektriğin kiraya dahil olmadığını gösterir; bu yüzden ilk seçenek ilanla çelişir. “Ei lemmikkejä” = evcil hayvan yok.',
    },
    {
      id: 'yki-i-r5',
      type: 'multiple-choice',
      prompt: 'Randevuya gelmezseniz ne olabilir?',
      finnish:
        'Hyvä asiakas, aikanne terveysasemalle on keskiviikkona 12.4. kello 10.15. Jos et voi tulla, peru aika viimeistään vuorokautta ennen. Peruuttamatta jääneestä ajasta voidaan periä maksu.',
      options: [
        'Kullanılmayan randevu için ücret alınabilir.',
        'Bir sonraki randevu otomatik olarak iptal edilir.',
        'Randevu her durumda ücretsizdir.',
        'Sağlık merkezi kapıya kilitlenir.',
      ],
      answer: 'Kullanılmayan randevu için ücret alınabilir.',
      explanation:
        'peruuttaa = iptal etmek; peruuttamatta jäänyt aika = iptal edilmemiş randevu; periä maksu = ücret almak. “viimeistään vuorokautta ennen” = en geç bir gün önce.',
    },
    {
      id: 'yki-i-r6',
      type: 'multiple-choice',
      prompt: 'Hangi alanda yeni iş sayısı en çok arttı?',
      finnish:
        'Työ- ja elinkeinotoimisto kertoo, että avoimien työpaikkojen määrä on kasvanut kolme prosenttia viime vuodesta. Eniten uusia paikkoja on sosiaali- ja terveysalalla.',
      options: [
        'Sosyal ve sağlık sektöründe.',
        'Bilişim sektöründe.',
        'İnşaat sektöründe.',
        'Turizm sektöründe.',
      ],
      answer: 'Sosyal ve sağlık sektöründe.',
      explanation:
        'sosiaali- ja terveysala = sosyal ve sağlık sektörü. “Eniten uusia paikkoja” = en çok yeni pozisyon. “kasvanut kolme prosenttia” = yüzde üç artmış.',
    },
    {
      id: 'yki-i-r7',
      type: 'multiple-choice',
      prompt: 'Yazarın görüşü nedir?',
      finnish:
        'Mielestäni joukkoliikennettä pitäisi kehittää enemmän kuin teitä. Kun bussit ja junat toimivat luotettavasti, yhä useampi jättää auton kotiin. Tämä vähentäisi päästöjä ja ruuhkia keskustassa.',
      options: [
        'Toplu taşımayı yolları genişletmekten daha çok geliştirmek gerekir.',
        'Yolları genişletmek toplu taşımadan daha önemlidir.',
        'Otomobil kullanımı tamamen yasaklanmalıdır.',
        'Merkezde park ücretleri düşürülmelidir.',
      ],
      answer: 'Toplu taşımayı yolları genişletmekten daha çok geliştirmek gerekir.',
      explanation:
        '“pitäisi kehittää enemmän kuin teitä” = yollardan daha çok geliştirilmeli. Yazar, toplu taşımanın güvenilir olması hâlinde araç kullanımının azalacağını savunuyor.',
    },
    {
      id: 'yki-i-r8',
      type: 'multiple-choice',
      prompt: 'İş yeri duyurusuna göre grip aşısı için hangisi doğrudur?',
      finnish:
        'Työterveyshuolto järjestää influenssarokotukset marraskuun aikana. Rokotus on vapaaehtoinen ja maksuton henkilöstölle. Ilmoittaudu viimeistään 30.10.',
      options: [
        'Aşı isteğe bağlıdır ve personel için ücretsizdir; 30.10’a kadar kayıt gerekir.',
        'Aşı zorunludur ve ücretlidir.',
        'Aşı yalnızca yöneticilere yapılır.',
        'Kayıt olmadan herkes gelebilir.',
      ],
      answer:
        'Aşı isteğe bağlıdır ve personel için ücretsizdir; 30.10’a kadar kayıt gerekir.',
      explanation:
        'vapaaehtoinen = isteğe bağlı; maksuton = ücretsiz; ilmoittaudu viimeistään 30.10 = en geç 30.10’a kadar kaydol. työterveyshuolto = iş yeri sağlık hizmeti.',
    },
  ],
}

const intermediateWriting: ExamSection = {
  id: 'i-write',
  skill: 'writing',
  title: 'Yazma',
  instructions:
    '8 görev, yaklaşık 55 dakika. Resmî e-posta üslubu, dilbilgisi (partitiivi nesne, geçmiş zaman, pasif, koşul kipi) ve bir çeviri görevi vardır. Çeviri dışındaki sorular çoktan seçmelidir. Bu bölüm orta düzey deneme çalışmasıdır.',
  timeLimitSec: 3300,
  questions: [
    {
      id: 'yki-i-w1',
      type: 'multiple-choice',
      prompt: 'Migri’ye yazılacak resmî e-postaya hangi açılış uygundur?',
      options: [
        'Hyvä Maahanmuuttovirasto, kirjoitan teille oleskelulupahakemuksestani.',
        'Moi Migri!',
        'Terve, mulla ois yks kysymys.',
        'Hei tyypit, vastatkaa nopeasti.',
      ],
      answer: 'Hyvä Maahanmuuttovirasto, kirjoitan teille oleskelulupahakemuksestani.',
      explanation:
        'Resmî e-posta “Hyvä + kurum” ile başlar, “teille” hitabı kullanılır. Diğer seçenekler konuşma dilidir ve resmî başvuruya uygun değildir.',
    },
    {
      id: 'yki-i-w2',
      type: 'multiple-choice',
      prompt: 'Ev sahibine yazılacak şikâyet e-postasında hangi cümle uygundur?',
      options: [
        'Haluaisin ilmoittaa, että asunnon kylpyhuoneessa on vesivahinko.',
        'Teidän asunto on ihan paska.',
        'Korjatkaa heti tai haukun teidät oikeuteen.',
        'Moi, onks sul aikaa jutella?',
      ],
      answer: 'Haluaisin ilmoittaa, että asunnon kylpyhuoneessa on vesivahinko.',
      explanation:
        'Şikâyette sorun belirtilir, suçlama değil. “Haluaisin ilmoittaa” = bildirmek istiyorum; vesivahinko = su hasarı. Diğerleri saldırgan veya fazla samimidir.',
    },
    {
      id: 'yki-i-w3',
      type: 'fill-blank',
      prompt: 'Doğru pasif biçimi seçin: “Päätös ____ ensi viikolla.”',
      options: ['annetaan', 'annamme', 'antaa', 'annettu'],
      answer: 'annetaan',
      explanation:
        'Pasif geniş zaman: annetaan = verilir. “annamme” biz veririz, “antaa” o verir, “annettu” ise partisiipin geçmiş biçimidir.',
    },
    {
      id: 'yki-i-w4',
      type: 'fill-blank',
      prompt: 'Koşul kipini tamamlayın: “Jos minulla ____ enemmän aikaa, opiskelisin suomea joka päivä.”',
      options: ['olisi', 'on', 'olen', 'ollut'],
      answer: 'olisi',
      explanation:
        'Koşul kipi “olisi” ile kurulur: jos minulla olisi = eğer ... olsaydı. Ana cümlede de koşul biçimi vardır: opiskelisin.',
    },
    {
      id: 'yki-i-w5',
      type: 'fill-blank',
      prompt: 'Doğru nesne biçimini seçin: “Luen ____ joka aamu.”',
      options: ['sanomalehteä', 'sanomalehti', 'sanomalehden', 'sanomalehdessä'],
      answer: 'sanomalehteä',
      explanation:
        'Süren/bitmeyen eylemde nesne partitiivi olur: luen sanomalehteä = gazete okuyorum. “sanomalehden” tamamlanmış nesne olurdu (luen lehden = gazeteyi okurum).',
    },
    {
      id: 'yki-i-w6',
      type: 'true-false',
      prompt:
        'Fince’de resmî yazışmada “sinä” yerine “te” kullanmak daha resmî bir üslup yaratır.',
      options: ['Doğru', 'Yanlış'],
      answer: 'Doğru',
      explanation:
        'Kurumlara yazarken “te” ve çoğul fiil biçimleri kullanılır: te kirjoitatte, teidän hakemuksenne. Bu, resmî mesafe ve saygı gösterir.',
    },
    {
      id: 'yki-i-w7',
      type: 'multiple-choice',
      prompt: 'Bir iş başvurusu e-postasında konu satırı olarak hangisi uygundur?',
      options: [
        'Hakemus: kesätyöpaikka, hakemusnumero 245',
        'Selam, bir şey soracaktım',
        'Önemli!!!',
        'Moi moi',
      ],
      answer: 'Hakemus: kesätyöpaikka, hakemusnumero 245',
      explanation:
        'Konu satırı kısa, somut ve aranabilir olmalıdır: başvuru türü + pozisyon + numara. Selamlaşma veya ünlem konu satırı olarak uygun değildir.',
    },
    {
      id: 'yki-i-w8',
      type: 'translate',
      prompt: 'Türkçeden Finceye çevirin: “Dün Kela’ya başvuru yaptım çünkü işsiz kaldım.”',
      answer: 'Hain eilen Kelalle hakemuksen, koska jäin työttömäksi.',
      explanation:
        'hakea → hain (geçmiş); Kela → Kelalle (allatiivi, “-e”); hakemus → hakemuksen (nesne); jäädä työttömäksi = işsiz kalmak (translatiivi). “koska” yan cümleyi başlatır.',
    },
  ],
}

const intermediateSpeaking: ExamSection = {
  id: 'i-speak',
  skill: 'speaking',
  title: 'Konuşma',
  instructions:
    '8 görev, yaklaşık 20 dakika. Resmî kurumlar, iş yeri, sağlık ve günlük hayat durumlarında en uygun Fince ifadeyi seçin; sonra sesli okuyun. Bu bölüm orta düzey deneme çalışmasıdır.',
  timeLimitSec: 1200,
  questions: [
    {
      id: 'yki-i-s1',
      type: 'multiple-choice',
      prompt:
        'Migri hizmet noktasındasınız. Görevli “Miten voin auttaa?” diye soruyor. Ne dersiniz?',
      options: [
        'Minulla on aika kello 10 oleskelulupa-asioissa.',
        'Minä haluan kahvia.',
        'Missä on lähin ravintola?',
        'Minä olen lomalla.',
      ],
      answer: 'Minulla on aika kello 10 oleskelulupa-asioissa.',
      explanation:
        'Randevunuzu belirtin: Minulla on aika = randevum var; oleskelulupa-asioissa = oturma izni işlerinde (-ssa). Kısa ve net bilgi verir.',
    },
    {
      id: 'yki-i-s2',
      type: 'multiple-choice',
      prompt: 'Kela’yı arayıp durumunuzu açıklıyorsunuz. Hangi ifade uygundur?',
      options: [
        'Olen ollut sairaana kaksi viikkoa ja tarvitsen sairauspäivärahaa.',
        'Minä olen sairas eilen ja haluan rahaa nyt.',
        'Sairaus on minun nimi.',
        'Teidän täytyy maksaa minulle heti.',
      ],
      answer: 'Olen ollut sairaana kaksi viikkoa ja tarvitsen sairauspäivärahaa.',
      explanation:
        'Süre belirtmek önemlidir: olen ollut sairaana kaksi viikkoa = iki haftadır hastayım (perfekt). “tarvitsen” = ihtiyacım var. Emir kipi resmî görüşmede uygun değildir.',
    },
    {
      id: 'yki-i-s3',
      type: 'multiple-choice',
      prompt: 'Toplantıda bir şeyi anlamadınız ve açıklama istiyorsunuz.',
      options: [
        'Voitko selittää, mitä tämä tarkoittaa käytännössä?',
        'Mitä sinä puhut? En ymmärrä mitään.',
        'Puhu selvemmin tai lopetan.',
        'Tämä on tyhmä asia.',
      ],
      answer: 'Voitko selittää, mitä tämä tarkoittaa käytännössä?',
      explanation:
        'Voitko selittää = açıklayabilir misin; käytännössä = pratikte. Kibar soru, iş yerinde profesyonel bir tondur.',
    },
    {
      id: 'yki-i-s4',
      type: 'multiple-choice',
      prompt: 'Daireyi geziyorsunuz ve depozito miktarını soruyorsunuz.',
      options: [
        'Kuinka suuri vuokravakuus on?',
        'Paljonko kissa maksaa?',
        'Onko sinulla lapsia?',
        'Missä sinä olet töissä?',
      ],
      answer: 'Kuinka suuri vuokravakuus on?',
      explanation:
        'vuokravakuus = kira depozitosu; kuinka suuri = ne kadar büyük. Kira görüşmesinde doğrudan ve ilgili bir soru.',
    },
    {
      id: 'yki-i-s5',
      type: 'multiple-choice',
      prompt: 'Doktora şikâyetinizi anlatıyorsunuz.',
      options: [
        'Minulla on ollut päänsärkyä kolme päivää.',
        'Minä olen pää.',
        'Pää särkee sinua.',
        'Sinulla on päänsärky huomenna.',
      ],
      answer: 'Minulla on ollut päänsärkyä kolme päivää.',
      explanation:
        'Minulla on ollut + partitiivi = ... vardır (belirli süredir). “päänsärkyä” partitiivi biçimidir. Süre: kolme päivää = üç gün.',
    },
    {
      id: 'yki-i-s6',
      type: 'multiple-choice',
      prompt: 'Bir görüşte kibarca katılmadığınızı söylüyorsunuz. Hangisi uygundur?',
      options: [
        'Ymmärrän pointtisi, mutta minä näkisin asian hieman toisin.',
        'Sinä olet täysin väärässä.',
        'Tuo on typerä ajatus.',
        'En kuuntele sinua.',
      ],
      answer: 'Ymmärrän pointtisi, mutta minä näkisin asian hieman toisin.',
      explanation:
        'Önce anladığını belirtmek, sonra koşul kipiyle yumuşak itiraz etmek Finlandiya iş kültüründe yaygındır: näkisin asian toisin = konuya farklı bakardım.',
    },
    {
      id: 'yki-i-s7',
      type: 'multiple-choice',
      prompt: 'Bir toplantı için uygun saat öneriyorsunuz.',
      options: [
        'Sopiko sinulle tiistai kello 14?',
        'Tulet tiistaina kello 14.',
        'Minä olen tiistai.',
        'Tiistai on huono päivä, mutta tule silti.',
      ],
      answer: 'Sopiko sinulle tiistai kello 14?',
      explanation:
        'sopia + allatiivi = uygun olmak: Sopiko sinulle...? = sana uygun mu? Bu kalıp randevu önerirken kullanılır.',
    },
    {
      id: 'yki-i-s8',
      type: 'multiple-choice',
      prompt: 'İşe başlama tarihini görüşüyorsunuz. Uygun ifade hangisi?',
      options: [
        'Voisimmeko sopia, että aloitan työt ensi kuun alusta?',
        'Minä aloitan huomenna, se on päätetty.',
        'En tule ensi kuussa.',
        'Te päätätte, minä en välitä.',
      ],
      answer: 'Voisimmeko sopia, että aloitan työt ensi kuun alusta?',
      explanation:
        'Voisimmeko sopia = anlaşabilir miyiz? ensi kuun alusta = gelecek ayın başından itibaren. Öneri sunan kibar ve işbirlikçi bir yapıdır.',
    },
  ],
}

const advancedListening: ExamSection = {
  id: 'a-listen',
  skill: 'listening',
  title: 'Dinleme Anlama',
  instructions:
    '6 görev, yaklaşık 30 dakika. Haber, siyaset, ekonomi ve bilim konularında doğal hızda cümleler dinleyeceksiniz. Bu bölüm ileri düzey (C1–C2) deneme çalışmasıdır; resmî YKI sonucu değildir.',
  timeLimitSec: 1800,
  questions: [
    {
      id: 'yki-a-l1',
      type: 'multiple-choice',
      prompt: 'Haber cümlesinde ne deniyor?',
      finnish: 'Hallituksen esitys siirtyy eduskunnan käsittelyyn ensi viikolla.',
      options: [
        'Hükümet tasarısı gelecek hafta parlamentonun görüşmesine geçiyor.',
        'Hükümet tasarıyı gelecek hafta geri çekiyor.',
        'Parlamento hükümeti gelecek hafta kuracak.',
        'Hükümet parlamento seçimlerini erteledi.',
      ],
      answer: 'Hükümet tasarısı gelecek hafta parlamentonun görüşmesine geçiyor.',
      explanation:
        'esitys = tasarı/öneri; eduskunta = parlamento; siirtyä käsittelyyn = görüşmeye geçmek. Cümlede olumsuzluk veya iptal anlamı yoktur.',
    },
    {
      id: 'yki-a-l2',
      type: 'multiple-choice',
      prompt: 'Araştırma sonucu nedir?',
      finnish: 'Tutkimuksen mukaan nuorten lukutaito on heikentynyt kymmenen vuoden aikana.',
      options: [
        'Araştırmaya göre gençlerin okuma becerisi on yılda zayıfladı.',
        'Araştırmaya göre gençler on yılda daha çok kitap okuyor.',
        'Araştırma on yıl sürecek.',
        'Araştırma gençlerin matematik becerisini inceliyor.',
      ],
      answer: 'Araştırmaya göre gençlerin okuma becerisi on yılda zayıfladı.',
      explanation:
        'lukutaito = okuma becerisi; heikentyä = zayıflamak (heikentynyt = zayıflamış); kymmenen vuoden aikana = on yıl boyunca.',
    },
    {
      id: 'yki-a-l3',
      type: 'multiple-choice',
      prompt: 'Kiralık piyasası hakkında hangisi söyleniyor?',
      finnish:
        'Vaikka vuokramarkkinat ovat rauhoittuneet, kysyntä pienissä asunnoissa on edelleen suurta.',
      options: [
        'Kiralık piyasası sakinleşmiş olsa da küçük dairelere talep hâlâ yüksek.',
        'Küçük dairelere talep düştü ve piyasa canlandı.',
        'Kiralar iki katına çıktı.',
        'Büyük daireler artık daha çok talep görüyor.',
      ],
      answer: 'Kiralık piyasası sakinleşmiş olsa da küçük dairelere talep hâlâ yüksek.',
      explanation:
        'vaikka ... = ...-e rağmen; rauhoittua = sakinleşmek; kysyntä = talep; edelleen = hâlâ. Karşıtlık ilişkisi doğru kurulmalıdır.',
    },
    {
      id: 'yki-a-l4',
      type: 'multiple-choice',
      prompt: 'Şirketin kararı nedir?',
      finnish:
        'Yritys ilmoitti vähentävänsä henkilöstöä, mutta samalla se rekrytoi uusia asiantuntijoita.',
      options: [
        'Şirket personel azaltacağını duyurdu ama aynı zamanda yeni uzmanlar işe alıyor.',
        'Şirket tüm personelini işten çıkardı ve işe alım yapmıyor.',
        'Şirket yalnızca yönetici pozisyonlarına alım yapıyor.',
        'Şirket yeni bir fabrika açıyor.',
      ],
      answer: 'Şirket personel azaltacağını duyurdu ama aynı zamanda yeni uzmanlar işe alıyor.',
      explanation:
        'vähentää henkilöstöä = personel azaltmak; samalla = aynı zamanda; rekrytoida = işe almak. “mutta” karşıtlık bağlacıdır.',
    },
    {
      id: 'yki-a-l5',
      type: 'multiple-choice',
      prompt: 'Koşul cümlesinin anlamı nedir?',
      finnish: 'Jos hakemus olisi toimitettu ajoissa, päätös olisi jo annettu.',
      options: [
        'Başvuru zamanında teslim edilmiş olsaydı karar çoktan verilmiş olurdu.',
        'Başvuru zamanında teslim edildi ve karar verildi.',
        'Başvuru geç teslim edildi, bu yüzden karar verilmedi.',
        'Karar verilmesi için başvuru bekleniyor.',
      ],
      answer: 'Başvuru zamanında teslim edilmiş olsaydı karar çoktan verilmiş olurdu.',
      explanation:
        'olisi toimitettu = teslim edilmiş olsaydı (geçmiş koşul); olisi jo annettu = çoktan verilmiş olurdu. Bu yapı gerçekleşmemiş bir durumu anlatır.',
    },
    {
      id: 'yki-a-l6',
      type: 'multiple-choice',
      prompt: 'Kent konseyinin kararı nedir?',
      finnish: 'Kaupunginvaltuusto päätti äänin 45–30, että raitiotie rakennetaan.',
      options: [
        'Kent konseyi 45’e karşı 30 oyla tramvay hattının inşa edilmesine karar verdi.',
        'Kent konseyi tramvay hattını 30’a karşı 45 oyla reddetti.',
        'Kent konseyi kararı 45 gün sonra verecek.',
        'Kent konseyi 30 milyon euro bütçe ayırdı.',
      ],
      answer:
        'Kent konseyi 45’e karşı 30 oyla tramvay hattının inşa edilmesine karar verdi.',
      explanation:
        'valtuusto = konsey; äänin 45–30 = 45’e karşı 30 oyla (lehçe); rakennetaan = inşa edilir (pasif). Karar olumludur.',
    },
  ],
}

const advancedReading: ExamSection = {
  id: 'a-read',
  skill: 'reading',
  title: 'Okuma Anlama',
  instructions:
    '6 görev, yaklaşık 45 dakika. Başyazı, rapor, resmî belge, edebî metin ve bilimsel haber okuyacaksınız. Sorular metnin ana fikrini ve ince anlamını ölçer. Bu bölüm ileri düzey deneme çalışmasıdır.',
  timeLimitSec: 2700,
  questions: [
    {
      id: 'yki-a-r1',
      type: 'multiple-choice',
      prompt: 'Yazının ana düşüncesi nedir?',
      finnish:
        'Energiamurros etenee Suomessa nopeammin kuin monissa muissa maissa. Tuulivoiman osuus sähköntuotannosta on kasvanut merkittävästi, mutta samalla verkkojen kapasiteetti ja varastointiratkaisut ovat jääneet jälkeen. Ilman investointeja siirtoverkkoihin vihreä siirtymä hidastuu.',
      options: [
        'Enerji geçişi için iletim şebekelerine yatırım yapılmazsa süreç yavaşlar.',
        'Rüzgâr enerjisi Finlandiya’da artık kullanılmıyor.',
        'Finlandiya enerji geçişinde diğer ülkelerden yavaştır.',
        'Elektrik depolama sorunu tamamen çözüldü.',
      ],
      answer: 'Enerji geçişi için iletim şebekelerine yatırım yapılmazsa süreç yavaşlar.',
      explanation:
        '“Ilman investointeja ... vihreä siirtymä hidastuu” = yatırım olmadan yeşil geçiş yavaşlar. Metin, ilerlemeyi över ama altyapı eksikliğine dikkat çeker.',
    },
    {
      id: 'yki-a-r2',
      type: 'multiple-choice',
      prompt: 'Rapora göre belediyelerin temel sorunu nedir?',
      finnish:
        'Väestön ikääntyminen kasvattaa hoivapalvelujen tarvetta, kun taas työikäisen väestön osuus pienenee. Kuntien on samanaikaisesti sopeutettava talouttaan ja turvattava palvelujen saatavuus. Ratkaisuiksi on esitetty muun muassa maahanmuuttoa, työurien pidentämistä ja teknologian hyödyntämistä.',
      options: [
        'Bakım ihtiyacı artarken ekonomiyi uyarlamak ve hizmetleri sürdürmek zorundadırlar.',
        'Belediyeler tüm hizmetleri kapatmak istiyor.',
        'Genç nüfus hızla artıyor.',
        'Teknoloji kullanımı yasaklanmalıdır.',
      ],
      answer: 'Bakım ihtiyacı artarken ekonomiyi uyarlamak ve hizmetleri sürdürmek zorundadırlar.',
      explanation:
        'samanaikaisesti = aynı anda; sopeuttaa talouttaan = ekonomisini uyarlamak; turvata palvelujen saatavuus = hizmet erişimini güvence altına almak. İkilem vurgulanıyor.',
    },
    {
      id: 'yki-a-r3',
      type: 'multiple-choice',
      prompt: 'Resmî metne göre veri sorumlusunun yükümlülüğü nedir?',
      finnish:
        'Rekisterinpitäjän on annettava rekisteröidylle ymmärrettävässä muodossa tieto siitä, mihin henkilötietoja käytetään ja kuinka kauan niitä säilytetään. Tietojen käsittelylle on oltava laillinen peruste.',
      options: [
        'Kişisel verilerin kullanım amacını ve saklama süresini anlaşılır biçimde bildirmelidir.',
        'Verileri süresiz olarak saklayabilir.',
        'Veri sahibinin on annettava laillinen peruste.',
        'Tüm veriler reklam amacıyla kullanılabilir.',
      ],
      answer: 'Kişisel verilerin kullanım amacını ve saklama süresini anlaşılır biçimde bildirmelidir.',
      explanation:
        'Rekisterinpitäjä = veri sorumlusu; rekisteröity = veri sahibi; ymmärrettävässä muodossa = anlaşılır biçimde; säilyttää = saklamak. Laillinen peruste = hukuki dayanak veri sorumlusuna aittir.',
    },
    {
      id: 'yki-a-r4',
      type: 'multiple-choice',
      prompt: 'Betimlemede hangi duygu ve durum öne çıkar?',
      finnish:
        'Ikkunan takana lumi peitti pihan hiljaisuudella, jota mikään ääni ei rikkonut. Vanha mies asetti kahvikupin pöydälle ja katseli, miten höyry kohosi kohti kylmää lasia. Hän tiesi, että talvi oli vasta alussa.',
      options: [
        'Kışın başlangıcındaki sessizlik ve yalnızlık.',
        'Yaz sabahının neşesi ve kalabalık.',
        'Şehir merkezindeki gürültü.',
        'Bir kutlama hazırlığı.',
      ],
      answer: 'Kışın başlangıcındaki sessizlik ve yalnızlık.',
      explanation:
        'hiljaisuus, jota mikään ääni ei rikkonut = hiçbir sesin bozmadığı sessizlik; talvi oli vasta alussa = kış daha yeni başlıyordu. Betimleme sakin ve yalnız bir atmosfer kurar.',
    },
    {
      id: 'yki-a-r5',
      type: 'multiple-choice',
      prompt: 'Yazar göçün ekonomik etkisi hakkında ne savunuyor?',
      finnish:
        'Maahanmuuton taloudellisia vaikutuksia arvioitaessa on otettava huomioon sekä työllisyysaste että koulutustaso. Pelkkä maahanmuuttajien määrä ei kerro vaikutuksista, sillä työllistyminen ratkaisee, syntyykö julkiselle taloudelle nettohyötyä.',
      options: [
        'Etki yalnızca sayıya değil, istihdam oranına ve eğitim düzeyine bağlıdır.',
        'Göç her zaman kamu maliyesine zarar verir.',
        'Göçmen sayısı tek başına etkiyi açıklar.',
        'Eğitim düzeyi ekonomik etkiyi belirlemez.',
      ],
      answer: 'Etki yalnızca sayıya değil, istihdam oranına ve eğitim düzeyine bağlıdır.',
      explanation:
        'ottaa huomioon = dikkate almak; pelkkä määrä ei kerro = salt sayı göstermez; työllistyminen ratkaisee = istihdam belirler. Yazar, net etkinin koşullara bağlı olduğunu söyler.',
    },
    {
      id: 'yki-a-r6',
      type: 'multiple-choice',
      prompt: 'Yeni araştırmanın bulgusu nedir?',
      finnish:
        'Tuore tutkimus osoittaa, että kaupunkien viheralueet voivat laskea lämpötilaa jopa kahdella asteella helteisinä päivinä. Vaikutus riippuu kuitenkin kasvillisuuden määrästä ja siitä, miten alueet on yhdistetty toisiinsa.',
      options: [
        'Yeşil alanlar sıcak günlerde sıcaklığı düşürebilir, ama etki bitki miktarına ve alanların bağlantısına bağlıdır.',
        'Yeşil alanlar her zaman sıcaklığı beş derece düşürür.',
        'Araştırma kış aylarında yapılmıştır.',
        'Yeşil alanların sıcaklığa etkisi yoktur.',
      ],
      answer:
        'Yeşil alanlar sıcak günlerde sıcaklığı düşürebilir, ama etki bitki miktarına ve alanların bağlantısına bağlıdır.',
      explanation:
        'viheralue = yeşil alan; laskea lämpötilaa = sıcaklığı düşürmek; jopa kahdella asteella = iki dereceye kadar; riippuu ... = ...-e bağlıdır. “kuitenkin” kısıtlayıcı bir bağlaçtır.',
    },
  ],
}

const advancedWriting: ExamSection = {
  id: 'a-write',
  skill: 'writing',
  title: 'Yazma',
  instructions:
    '6 görev, yaklaşık 55 dakika. Resmî başvuru dili, bağlaçlar, ortaçlar ve pasif yapılar ile bir çeviri görevi vardır. C1–C2 düzeyinde doğru ve tutarlı yazma beklenir. Bu bölüm deneme çalışmasıdır.',
  timeLimitSec: 3300,
  questions: [
    {
      id: 'yki-a-w1',
      type: 'multiple-choice',
      prompt: 'Resmî bir ek süre başvurusuna hangi ifade uygundur?',
      options: [
        'Tässä hakemuksessani esitän perustelut sille, miksi minulle tulisi myöntää jatkoaikaa.',
        'Hei, voisitsä antaa mulle lisäaikaa?',
        'Moi! Mulla on ongelma.',
        'Anteeksi, mutta en jaksa kirjoittaa pitkästi.',
      ],
      answer:
        'Tässä hakemuksessani esitän perustelut sille, miksi minulle tulisi myöntää jatkoaikaa.',
      explanation:
        'Resmî başvuru, gerekçeyi açıkça sunar: esitän perustelut sille = bunun gerekçelerini sunuyorum; tulisi myöntää = verilmelidir (koşul kipiyle kibar zorunluluk).',
    },
    {
      id: 'yki-a-w2',
      type: 'multiple-choice',
      prompt: 'En uygun bağlacı seçin: “Hakemus on puutteellinen. ____ pyydämme täydentämään sitä.”',
      options: ['Tämän vuoksi', 'No', 'Niin', 'Jotenkin'],
      answer: 'Tämän vuoksi',
      explanation:
        'Tämän vuoksi = bu nedenle; resmî metinde neden-sonuç ilişkisini açıkça kurar. “No”, “niin” ve “jotenkin” konuşma diline aittir.',
    },
    {
      id: 'yki-a-w3',
      type: 'fill-blank',
      prompt: 'Doğru ortaç biçimini seçin: “____ päätös astuu voimaan heti.”',
      options: ['Tehty', 'Tehnyt', 'Tekevä', 'Tehdä'],
      answer: 'Tehty',
      explanation:
        'tehty = yapılmış (edilgen geçmiş ortaç). “Tehty päätös” = yapılmış karar. “tehnyt” etken ortaçtır ve özneyle uyum ister, “tehdä” mastardır.',
    },
    {
      id: 'yki-a-w4',
      type: 'fill-blank',
      prompt: 'Doğru biçimi seçin: “Asia ____ käsitelty jo aikaisemmin.”',
      options: ['on', 'ovat', 'ollut', 'oli'],
      answer: 'on',
      explanation:
        'Pasif perfekt: on käsitelty = ele alınmıştır. “Asia” tekil öznedir, bu yüzden “on”; “ollut” ise bu yapıda fazladır.',
    },
    {
      id: 'yki-a-w5',
      type: 'true-false',
      prompt:
        'Fince’de “puhekieli” (konuşma dili), resmî yazılı belgelerde kullanılması uygun olan dildir.',
      options: ['Doğru', 'Yanlış'],
      answer: 'Yanlış',
      explanation:
        'Resmî belgelerde “yleiskieli” (standart/ölçünlü dil) kullanılır. “Puhekieli” günlük konuşmaya aittir ve resmî metne uygun değildir.',
    },
    {
      id: 'yki-a-w6',
      type: 'translate',
      prompt:
        'Türkçeden Finceye çevirin: “Başvuru zamanında yapılmış olsaydı, karar bu zamana kadar çoktan verilmiş olurdu.”',
      answer: 'Jos hakemus olisi jätetty ajoissa, päätös olisi annettu jo.',
      explanation:
        'jättää hakemus = başvuruyu teslim etmek; olisi jätetty = teslim edilmiş olsaydı (pasif geçmiş koşul); olisi annettu = verilmiş olurdu. Geçmişte gerçekleşmemiş koşul bu yapıyla anlatılır.',
    },
  ],
}

const advancedSpeaking: ExamSection = {
  id: 'a-speak',
  skill: 'speaking',
  title: 'Konuşma',
  instructions:
    '6 görev, yaklaşık 20 dakika. Resmî toplantı, müzakere, sunum ve iş görüşmesi durumlarında en uygun ifadeyi seçin. İfadeleri sesli okuyarak akıcılık pratiği yapın. Bu bölüm ileri düzey deneme çalışmasıdır.',
  timeLimitSec: 1200,
  questions: [
    {
      id: 'yki-a-s1',
      type: 'multiple-choice',
      prompt: 'Resmî bir toplantıda sözü kibarca kesmek istiyorsunuz.',
      options: [
        'Anteeksi, saanko keskeyttää hetkeksi?',
        'Odota, minä puhun nyt.',
        'Sinä puhut liikaa.',
        'Hiljaa!',
      ],
      answer: 'Anteeksi, saanko keskeyttää hetkeksi?',
      explanation:
        'saanko keskeyttää = sözünüzü kesebilir miyim? “hetkeksi” = kısaca. Toplantıda söz almanın kibar yoludur.',
    },
    {
      id: 'yki-a-s2',
      type: 'multiple-choice',
      prompt: 'Bir müzakerede esneklik gösteriyorsunuz. Hangi ifade uygundur?',
      options: [
        'Olisimme valmiita tarkistamaan aikataulua, mikäli se helpottaisi yhteistyötä.',
        'Aikataulu ei muutu, se on lopullinen.',
        'Teidän on pakko hyväksyä tämä.',
        'Minä en välitä aikataulusta.',
      ],
      answer:
        'Olisimme valmiita tarkistamaan aikataulua, mikäli se helpottaisi yhteistyötä.',
      explanation:
        'olisi valmis = hazır olurdu; mikäli = eğer (resmî); helpottaa yhteistyötä = işbirliğini kolaylaştırmak. Koşullu ve yapıcı bir öneridir.',
    },
    {
      id: 'yki-a-s3',
      type: 'multiple-choice',
      prompt: 'Bir görüşe diplomatik biçimde katılmadığınızı belirtiyorsunuz.',
      options: [
        'Olen osittain samaa mieltä, mutta haluaisin nostaa esiin myös toisen näkökulman.',
        'Tuo on täysin väärin, eikä siinä ole mitään järkeä.',
        'Kukaan ei ajattele noin.',
        'Minä en kuuntele tätä ollenkaan.',
      ],
      answer:
        'Olen osittain samaa mieltä, mutta haluaisin nostaa esiin myös toisen näkökulman.',
      explanation:
        'osittain samaa mieltä = kısmen aynı fikirde; nostaa esiin = ortaya koymak; näkökulma = bakış açısı. Karşıtlık yumuşak ama nettir.',
    },
    {
      id: 'yki-a-s4',
      type: 'multiple-choice',
      prompt: 'Bir sunumda bir sonraki bölüme geçiyorsunuz.',
      options: [
        'Siirtyäkseni seuraavaan kohtaan, tarkastelkaamme taulukkoa 2.',
        'No niin, seuraava juttu.',
        'Älkää katsoko taulukkoa.',
        'Minä lopetan tähän, koska en muista.',
      ],
      answer: 'Siirtyäkseni seuraavaan kohtaan, tarkastelkaamme taulukkoa 2.',
      explanation:
        'siirtyäkseni = geçmek için (amaç yapısı -äkseen); tarkastelkaamme = inceleyelim (1. çoğul emir). Sunumda resmî ve akıcı bir geçiş sağlar.',
    },
    {
      id: 'yki-a-s5',
      type: 'multiple-choice',
      prompt: 'İş görüşmesinde gelişim imkânları hakkında ayrıntı istiyorsunuz.',
      options: [
        'Voisitteko kertoa tarkemmin, millaisia kehitysmahdollisuuksia tehtävässä on?',
        'Saanko heti ylennyksen?',
        'Kuinka monta lomapäivää minulla on?',
        'Onko teillä töitä vai ei?',
      ],
      answer:
        'Voisitteko kertoa tarkemmin, millaisia kehitysmahdollisuuksia tehtävässä on?',
      explanation:
        'Voisitteko + mastar = ...ebilir misiniz (resmî); kehitysmahdollisuus = gelişim imkânı; tehtävässä = pozisyonda. Ölçülü ve profesyonel bir sorudur.',
    },
    {
      id: 'yki-a-s6',
      type: 'multiple-choice',
      prompt: 'Bir kurumu arayıp başvurunuzun durumunu resmî biçimde soruyorsunuz.',
      options: [
        'Soitan tiedustellakseni, onko hakemukseni käsittely edennyt.',
        'Missä mun hakemus on, vastatkaa heti?',
        'Hei, onks sul aikaa?',
        'Minä en jaksa odottaa enää.',
      ],
      answer: 'Soitan tiedustellakseni, onko hakemukseni käsittely edennyt.',
      explanation:
        'tiedustellakseni = sormak için (-äkseen amaç yapısı); käsittely on edennyt = işlem ilerledi mi. Resmî telefon görüşmesine uygun açılıştır.',
    },
  ],
}

export const ykiExams: Exam[] = [
  {
    id: 'yki-basic',
    name: 'YKI Perustaso — Deneme 1',
    level: 'Perustaso (A1–A2)',
    description:
      'YKI temel düzey görevlerine benzeyen deneme sinavi. Günlük hayat, alisveris, saglik ve temel iletisim konularinda dinleme, okuma, yazma ve konusma bolumleri vardir. Bu calisma resmî YKI sinavi degildir ve resmî sertifika yerine gecmez.',
    sections: [basicListening, basicReading, basicWriting, basicSpeaking],
  },
  {
    id: 'yki-intermediate',
    name: 'YKI Keskitaso — Deneme 1',
    level: 'Keskitaso (B1–B2)',
    description:
      'YKI orta duzey (ozellikle 3–4) gorevlerine yonelik en kapsamli deneme sinavi. Kela, Migri, is yeri, kira, saglik hizmetleri, haberler ve gorus metinleri islenir; B1–B2 dilbilgisi (partitiivi nesne, gecmis zaman, pasif, kosul kipi) olculur. Resmî YKI sonucu yerine gecmez.',
    sections: [
      intermediateListening,
      intermediateReading,
      intermediateWriting,
      intermediateSpeaking,
    ],
  },
  {
    id: 'yki-advanced',
    name: 'YKI Ylätaso — Deneme 1',
    level: 'Ylätaso (C1–C2)',
    description:
      'YKI ileri duzey gorevlerine benzeyen deneme sinavi. Haber ve siyaset dili, resmî belgeler, editor yazilari, edebî metinler ve resmî muzakere dili uzerinde calisilir. Resmî YKI sinavi degildir; yalnizca pratik amaclidir.',
    sections: [advancedListening, advancedReading, advancedWriting, advancedSpeaking],
  },
]

export const ykiSpeakingSituations = ykiExams
  .flatMap((exam) => exam.sections)
  .filter((section) => section.skill === 'speaking')
  .flatMap((section) =>
    section.questions.map((question) => ({
      id: question.id,
      situation: question.prompt,
      modelAnswer: String(question.answer),
      explanation: question.explanation,
    })),
  )

export function getExamById(id: string): Exam | undefined {
  return ykiExams.find((exam) => exam.id === id)
}

export function examQuestionCount(exam: Exam): number {
  return exam.sections.reduce((sum, section) => sum + section.questions.length, 0)
}
