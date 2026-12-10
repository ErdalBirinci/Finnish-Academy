import type { ListeningTrack } from '../types'

// FSI Conversational Finnish (1987) kayitlarindan iki kisa diyalog.
// Kaynak: ABD Disisleri Bakanligi Dil Okulu (FSI), kamu mali (public domain).
// Ders kitabi: https://archive.org/details/Fsi-ConversationalFinnish-StudentText
// Ses dosyalari FSI arsivinden kesilmistir; kesitler kamu mali kayittir.

export const fsiExtraTracks: ListeningTrack[] = [
  {
    id: 'li-native-fsi-smalltalk',
    level: 'A2',
    title: 'Rupattelua: sinutellaan',
    style: 'yleiskieli',
    context:
      'FSI dersinin 4. ünitesindeki Dialog A: iki kişi tanışıyor, “sinä” diye konuşmaya başlıyor ve günlük konulara geçiyor: hava, okula geliş, araba. Replikler arasında kısa duraklar var. Kayıt yaklaşık 1 dakika 10 saniye.',
    audio: {
      src: '/audio/fsi-unit4-smalltalk.mp3',
      durationSec: 69,
      credit: 'FSI (Foreign Service Institute), Conversational Finnish, Unit 4, Dialog A (Rupattelua)',
      license: 'Public domain (ABD hükümeti kaydı)',
      sourceUrl: 'https://archive.org/details/Fsi-ConversationalFinnish-StudentText',
    },
    transcriptNote:
      'Transkript kaydın tamamıdır ve FSI ders kitabının 4. ünitesindeki Dialog A metniyle aynıdır. Kayıtta replikler tek tek okunur; arada kısa duraklar vardır.',
    transcript: [
      { fi: 'Emmekö voisi sinutella? Minä olen Liisa.', tr: 'Sen diye konuşsak olmaz mı? Ben Liisa.' },
      { fi: 'Minä olen Larry.', tr: 'Ben Larry.' },
      { fi: 'Mitä sinulle kuuluu?', tr: 'Sen nasılsın?' },
      { fi: 'Siinähän se menee. Entä itsellesi?', tr: 'İdare edip gidiyor. Ya sen nasılsın?' },
      { fi: 'Kas vain, sinähän puhut jo hyvin suomea.', tr: 'Vay canına, sen zaten iyi Fince konuşuyorsun.' },
      {
        fi: 'Kiitos kohteliaisuudesta, mutta en minä edes ymmärrä sitä.',
        tr: 'İltifatın için teşekkürler ama ben onu anlamıyorum bile.',
      },
      {
        fi: 'Minä en osaa englantia ollenkaan. Lapset kyllä puhuvat sitä sujuvasti.',
        tr: 'Ben İngilizce hiç bilmiyorum. Çocuklar onu akıcı konuşuyor.',
      },
      { fi: 'Älä puhu soopaa. Hienostihan sinäkin puhut.', tr: 'Saçmalama. Sen de güzel konuşuyorsun.' },
      { fi: 'Kuule, mitä arvelet, jos mentäisiin oluelle?', tr: 'Dinle, ne dersin, bira içmeye gitsek?' },
      { fi: 'Mikäs siinä. Mennään vain.', tr: 'Bana uyar. Hadi gidelim.' },
      { fi: 'Onpa tänään kaunis ilma!', tr: 'Bugün hava ne güzel!' },
      {
        fi: 'Niin on, ja radion mukaan ei sada tänään. Liikennekin sujui nopeasti.',
        tr: 'Öyle, radyoya göre bugün yağmur yok. Trafik de hızlı aktı.',
      },
      { fi: 'No, miten tulet kouluun? Autollako?', tr: 'Peki, okula nasıl geliyorsun? Arabayla mı?' },
      {
        fi: 'Autolla. Ajan itse vain joka toinen päivä. Olen autoporukassa Matin kanssa.',
        tr: 'Arabayla. Ben sadece gün aşırı kendim sürüyorum. Matti ile araba paylaşımındayım.',
      },
      { fi: 'Minkälainen auto sinulla on?', tr: 'Nasıl bir araban var?' },
      { fi: 'Vanha romu. Ajoin kolarin viime viikolla.', tr: 'Eski bir hurda. Geçen hafta kaza yaptım.' },
      { fi: 'Eihän! Mikä vahinko!', tr: 'Yok artık! Ne talihsizlik!' },
      { fi: 'Sille ei nyt voi mitään.', tr: 'Elden bir şey gelmez.' },
      {
        fi: 'Anteeksi, että keskeytän, mutta autoporukka lähtee viiden minuutin päästä.',
        tr: 'Lafımı böldüğüm için özür dilerim ama araba paylaşımı beş dakika sonra kalkıyor.',
      },
    ],
    vocabulary: [
      { fi: 'sinutella', tr: 'sen diye konuşmak, samimi hitap etmek' },
      { fi: 'kohteliaisuus', tr: 'iltifat, nezaket' },
      { fi: 'soopa', tr: 'saçmalık (konuşma dili)' },
      { fi: 'romu', tr: 'hurda, eski araç' },
      { fi: 'autoporukka', tr: 'araba paylaşımı, birlikte araba kullanan grup' },
    ],
    questions: [
      {
        id: 'li-native-fsi-smalltalk-q1',
        type: 'multiple-choice',
        prompt: 'Liisa, Larry’nin Fince konuşması hakkında ne diyor?',
        options: ['Çok hızlı konuştuğunu', 'Zaten iyi Fince konuştuğunu', 'Hiç anlamadığını', 'Aksanının bozuk olduğunu'],
        answer: 'Zaten iyi Fince konuştuğunu',
        explanation: '“Kas vain, sinähän puhut jo hyvin suomea.” (Vay canına, sen zaten iyi Fince konuşuyorsun.)',
      },
      {
        id: 'li-native-fsi-smalltalk-q2',
        type: 'multiple-choice',
        prompt: 'Larry iltifata nasıl karşılık veriyor?',
        options: [
          'Finceyi anlamadığını söylüyor',
          'Finceyi çok iyi bildiğini söylüyor',
          'Konuyu değiştiriyor',
          'Teşekkür edip susuyor',
        ],
        answer: 'Finceyi anlamadığını söylüyor',
        explanation: '“Kiitos kohteliaisuudesta, mutta en minä edes ymmärrä sitä.” (İltifat için teşekkürler ama ben onu anlamıyorum bile.)',
      },
      {
        id: 'li-native-fsi-smalltalk-q3',
        type: 'multiple-choice',
        prompt: 'Larry ne yapmayı öneriyor?',
        options: ['Sinemaya gitmeyi', 'Bira içmeye gitmeyi', 'Okula dönmeyi', 'Arabayı tamir etmeyi'],
        answer: 'Bira içmeye gitmeyi',
        explanation: '“Kuule, mitä arvelet, jos mentäisiin oluelle?” — oluelle: biraya (bira içmeye).',
      },
      {
        id: 'li-native-fsi-smalltalk-q4',
        type: 'multiple-choice',
        prompt: 'Hava ve trafik hakkında ne söyleniyor?',
        options: [
          'Hava güzel ve bugün yağmur beklenmiyor',
          'Yağmur yağıyor ve trafik sıkışık',
          'Kar yağıyor ve yollar kapalı',
          'Hava rüzgârlı, trafik yavaş',
        ],
        answer: 'Hava güzel ve bugün yağmur beklenmiyor',
        explanation: '“Onpa tänään kaunis ilma!” ve “...radion mukaan ei sada tänään. Liikennekin sujui nopeasti.”',
      },
      {
        id: 'li-native-fsi-smalltalk-q5',
        type: 'true-false',
        prompt: 'Larry okula her gün kendi arabasıyla geliyor.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Yanlış',
        explanation: '“Ajan itse vain joka toinen päivä.” — Sadece gün aşırı kendisi sürüyor; Matti ile araba paylaşımında.',
      },
    ],
  },
  {
    id: 'li-native-fsi-taksit',
    level: 'B1',
    title: 'Taksilla kaupungilla: kolme asiointia',
    style: 'yleiskieli',
    context:
      'FSI dersinin 6. ünitesinden üç kısa konuşma: taksi durağını sorma, telefonla taksi çağırma ve Stockmann’a gitme. Nazik istek kalıpları (saisinko, olkaa hyvä) ve günlük şehir sözcükleri vardır. Kayıt yaklaşık 1 dakika 40 saniye.',
    audio: {
      src: '/audio/fsi-unit6-taksit.mp3',
      durationSec: 100,
      credit: 'FSI (Foreign Service Institute), Conversational Finnish, Unit 6, Scenes 5–7 (Taksin tilaaminen)',
      license: 'Public domain (ABD hükümeti kaydı)',
      sourceUrl: 'https://archive.org/details/Fsi-ConversationalFinnish-StudentText',
    },
    transcriptNote:
      'Transkript FSI ders kitabının 6. ünitesindeki 5–7. sahnelerin metnidir. Kayıtta sahneler arasında “seitsemäs jakso” (yedinci bölüm) gibi kısa Fince anonslar duyulur; bunlar transkripte yazılmadı.',
    transcript: [
      { speaker: 'A', fi: 'Missä lähin taksiasema on?', tr: 'En yakın taksi durağı nerede?' },
      {
        speaker: 'B',
        fi: 'Meitä lähinnä on Kauppahallin taksiasema. Sen puhelinnumero on 651 434.',
        tr: 'Bize en yakın olanı Kauppahalli taksi durağı. Telefon numarası 651 434.',
      },
      { speaker: 'C', fi: 'Taksikeskus.', tr: 'Taksi merkezi.' },
      {
        speaker: 'A',
        fi: 'Täällä puhuu rouva Smith. Saisinko taksin tänne Amerikan lähetystöön, Itäinen Puistotie 14 A?',
        tr: 'Ben Bayan Smith. Amerikan büyükelçiliğine, Itäinen Puistotie 14 A’ya bir taksi alabilir miyim?',
      },
      { speaker: 'C', fi: 'Tulee heti.', tr: 'Hemen geliyor.' },
      {
        speaker: 'A',
        fi: 'Päivää. Stockmannille, olkaa hyvä, ja pitäkää kiirettä.',
        tr: 'Merhaba. Stockmann’a lütfen, hem de acele edin.',
      },
      { speaker: 'C', fi: 'No, mikäs nyt semmoinen kiire on?', tr: 'Peki, ne bu acele?' },
      {
        speaker: 'A',
        fi: 'Siellä alkaa suuri alennusmyynti yhdeksältä.',
        tr: 'Orada saat dokuzda büyük bir indirim başlıyor.',
      },
      {
        speaker: 'C',
        fi: 'Kummalle puolelle ajetaan, Mannerheimintien vai Keskuskadun puolelle?',
        tr: 'Hangi taraftan gidelim, Mannerheimintie tarafından mı yoksa Keskuskatu tarafından mı?',
      },
      { speaker: 'A', fi: 'Jommalle kummalle.', tr: 'Hangisi olursa.' },
      { speaker: 'C', fi: 'Selvä on.', tr: 'Tamam.' },
    ],
    vocabulary: [
      { fi: 'taksiasema', tr: 'taksi durağı' },
      { fi: 'puhelinnumero', tr: 'telefon numarası' },
      { fi: 'lähetystö', tr: 'büyükelçilik' },
      { fi: 'alennusmyynti', tr: 'indirim, indirim satışı' },
      { fi: 'pitää kiirettä', tr: 'acele etmek' },
    ],
    questions: [
      {
        id: 'li-native-fsi-taksit-q1',
        type: 'multiple-choice',
        prompt: 'Yolcuya en yakın taksi durağı nerede?',
        options: ['Kauppahalli’de', 'Havalimanında', 'Stockmann’ın önünde', 'Itäinen Puistotie’de'],
        answer: 'Kauppahalli’de',
        explanation: '“Meitä lähinnä on Kauppahallin taksiasema.” (Bize en yakın olan Kauppahalli taksi durağı.)',
      },
      {
        id: 'li-native-fsi-taksit-q2',
        type: 'multiple-choice',
        prompt: 'Bayan Smith taksiyi nereye istiyor?',
        options: [
          'Amerikan büyükelçiliğine, Itäinen Puistotie 14 A',
          'Kauppahalli’ye',
          'Stockmann’a',
          'Taksi merkezine',
        ],
        answer: 'Amerikan büyükelçiliğine, Itäinen Puistotie 14 A',
        explanation: '“...Saisinko taksin tänne Amerikan lähetystöön, Itäinen Puistotie 14 A?”',
      },
      {
        id: 'li-native-fsi-taksit-q3',
        type: 'multiple-choice',
        prompt: 'Yolcu neden acele ediyor?',
        options: [
          'Stockmann’da saat dokuzda büyük indirim başlıyor',
          'Uçağı kaçırıyor',
          'Büyükelçilikte toplantısı var',
          'Trafik sıkışık',
        ],
        answer: 'Stockmann’da saat dokuzda büyük indirim başlıyor',
        explanation: '“Siellä alkaa suuri alennusmyynti yhdeksältä.” (Orada saat dokuzda büyük indirim başlıyor.)',
      },
      {
        id: 'li-native-fsi-taksit-q4',
        type: 'multiple-choice',
        prompt: 'Şoför hangi güzergâhı soruyor?',
        options: [
          'Mannerheimintie mi Keskuskatu mu',
          'Kauppahalli mi Stockmann mı',
          'Itäinen Puistotie mi Mannerheimintie mi',
          'Taksi merkezi mi büyükelçilik mi',
        ],
        answer: 'Mannerheimintie mi Keskuskatu mu',
        explanation: '“Kummalle puolelle ajetaan, Mannerheimintien vai Keskuskadun puolelle?”',
      },
      {
        id: 'li-native-fsi-taksit-q5',
        type: 'true-false',
        prompt: 'Yolcu iki caddeden birini kesin olarak seçiyor.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Yanlış',
        explanation: '“Jommalle kummalle.” (Hangisi olursa.) Yolcu seçimi şoföre bırakıyor.',
      },
    ],
  },
]
