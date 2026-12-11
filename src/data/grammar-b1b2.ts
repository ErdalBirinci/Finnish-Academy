import type { GrammarLesson } from '../types'

// B1-B2 genisletme dersleri. Ana veritabanina sona eklenir; mevcut dersler
// yeniden siralanmaz. Aciklamalar Turkce, ornekler Fince-Turkce ciftidir.

export const grammarB1B2Lessons: GrammarLesson[] = [
  {
    id: 'gr-b1-passive-perfect',
    level: 'B1',
    title: 'Edilgen Bitmiş Zaman: on tehty / oli tehty',
    finnishTerm: 'Passiivin perfekti ja pluskvamperfekti',
    summary:
      'Passiivin perfekti (on tehty) ve pluskvamperfekti (oli tehty) işin sonucunu ve geçmişteki önceliği anlatır. Türkçede “yapılmış” ve “yapılmıştı” karşılığıdır.',
    sections: [
      {
        heading: 'Yapı: on / oli + partisip',
        body:
          'Passiivin perfekti iki parçadan oluşur: on + passiivin partisiippi. Pluskvamperfekti aynı partisiple oli yardımcı fiilini kullanır.\n\nPartisip fiilin passiiv gövdesinden türetilir: tehdä → tehty, rakentaa → rakennettu, kirjoittaa → kirjoitettu, lähettää → lähetetty, julkaista → julkaistu, syödä → syöty.\n\nOlumsuz biçim: ei ole tehty (yapılmamış), ei ollut tehty (yapılmamıştı).',
      },
      {
        heading: 'Ne zaman kullanılır',
        body:
          'Passiivin perfekti, geçmişte yapılan işin sonucu şu anda görülüyorsa kullanılır: Talo on rakennettu vuonna 1950. (Ev 1950’de inşa edilmiştir.) Kirje on jo lähetetty. (Mektup çoktan gönderilmiştir.)\n\nPluskvamperfekti, geçmişteki bir andan önce tamamlanan işi anlatır: Kun tulin, ruoka oli jo syöty. (Geldiğimde yemek çoktan yenmişti.)\n\nTek olayı anlatan passiivin imperfekti tehtiin (yapıldı) ile karıştırmayın: tehtiin = yapıldı, on tehty = yapılmıştır.',
      },
      {
        heading: 'Resmî dilde ve tekrarda',
        body:
          'Haber ve resmî metinlerde passiivin perfekti sık görülür: Päätös on julkaistu. (Karar yayımlanmıştır.)\n\nPartisip isim gibi de kullanılır: tehty työ (yapılan iş), kirjoitettu kirje (yazılmış mektup). Bu kullanım cümleyi kısaltır.\n\nTekrarda yardımcı fiil atlanmaz: Talo on rakennettu ja korjattu. (Ev inşa edilmiş ve onarılmıştır.)',
      },
    ],
    examples: [
      { fi: 'Talo on rakennettu vuonna 1950.', tr: 'Ev 1950’de inşa edilmiştir.', note: 'on + rakennettu.' },
      { fi: 'Kirje on jo lähetetty.', tr: 'Mektup çoktan gönderilmiştir.' },
      { fi: 'Päätöstä ei ole vielä julkaistu.', tr: 'Karar henüz yayımlanmamıştır.', note: 'Olumsuz: ei ole + partisip.' },
      { fi: 'Kun tulin, ruoka oli jo syöty.', tr: 'Geldiğimde yemek çoktan yenmişti.', note: 'oli + syöty.' },
      { fi: 'Työ oli tehty ennen kokousta.', tr: 'İş toplantıdan önce yapılmıştı.' },
    ],
    turkishPitfalls: [
      'Passiivin imperfektiä (tehtiin) perfektin yerine kullanmak anlamı kaydırır: “Talo tehtiin vuonna 1950” olayı, “Talo on rakennettu” ise sonucu anlatır.',
      'Partisipin biçimini karıştırmak yaygındır: passiivissa kirjoitettu doğrudur; kirjoittanut aktiivin partisipidir ve passiivissa kullanılmaz.',
      'Türkçede “yapılmış” her zaman sonuç vurgusu taşımaz. Fincede on tehty sonucu, tehtiin olayı anlatır; bağlama göre seçin.',
    ],
    exercises: [
      {
        id: 'gr-b1-passive-perfect-ex1',
        type: 'multiple-choice',
        prompt: 'Hangi cümlede passiivin perfekti kullanılmıştır?',
        options: ['Talo on rakennettu.', 'Talo rakennetaan.', 'Talo rakennettiin.', 'Talo rakentaa.'],
        answer: 'Talo on rakennettu.',
        explanation: 'on + passiivin partisip (rakennettu) passiivin perfektin yapısıdır. rakennettiin basit geçmiş, rakennetaan geniş zamandır.',
      },
      {
        id: 'gr-b1-passive-perfect-ex2',
        type: 'fill-blank',
        prompt: 'Boşluğa doğru partisipi yazın: “Mektup henüz gönderilmedi.”',
        finnish: 'Kirjettä ei ole vielä ___.',
        options: ['lähetetty', 'lähettänyt', 'lähettää', 'lähetettiin'],
        answer: 'lähetetty',
        explanation: 'Passiivin perfektin olumsuzu ei ole + passiivin partisip: lähetetty. lähettänyt aktiivin partisipidir.',
      },
      {
        id: 'gr-b1-passive-perfect-ex3',
        type: 'true-false',
        prompt: 'Passiivin pluskvamperfekti muodostetaan oli + passiivin partisiippi.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Doğru',
        explanation: 'Örnek: oli tehty, oli syöty, oli lähetetty.',
      },
      {
        id: 'gr-b1-passive-perfect-ex4',
        type: 'multiple-choice',
        prompt: '“İş toplantıdan önce yapılmıştı” cümlesinin doğru Fince biçimi hangisidir?',
        options: [
          'Työ oli tehty ennen kokousta.',
          'Työ on tehty ennen kokousta.',
          'Työ tehtiin ennen kokousta.',
          'Työ oli tehnyt ennen kokousta.',
        ],
        answer: 'Työ oli tehty ennen kokousta.',
        explanation: 'Geçmişteki bir andan önce tamamlanan iş için pluskvamperfekti: oli + tehty.',
      },
      {
        id: 'gr-b1-passive-perfect-ex5',
        type: 'fill-blank',
        prompt: 'Boşluğa doğru biçimi yazın: “Karar henüz yayımlanmamıştı.”',
        finnish: 'Päätöstä ei ollut vielä ___.',
        options: ['julkaistu', 'julkaissut', 'julkaistaan', 'julkaisi'],
        answer: 'julkaistu',
        explanation: 'Olumsuz pluskvamperfekti: ei ollut + passiivin partisip (julkaistu).',
      },
      {
        id: 'gr-b1-passive-perfect-ex6',
        type: 'true-false',
        prompt: 'Passiivin perfektissä tekijä ilmaistaan aina.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Yanlış',
        explanation: 'Passiivi jättää tekijän taustalle. Tekijä voidaan kertoa erikseen, mutta se ei ole pakollinen.',
      },
    ],
  },
  {
    id: 'gr-b1-relative-reported',
    level: 'B1',
    title: 'İlgi Cümleleri ve Dolaylı Anlatım',
    finnishTerm: 'Relatiivilauseet ja referointi',
    summary:
      'joka ve mikä ilgi zamirleri ismi veya bütün cümleyi niteler. Dolaylı anlatımda että bağlacı kullanılır; Fince İngilizce gibi zamanı geriye kaydırmaz.',
    sections: [
      {
        heading: 'joka ve mikä',
        body:
          'joka insanı ve nesneyi niteler; cümledeki görevine göre çekim alır: joka → jonka → jossa → josta → jolle → jolla.\n\nMies, joka asuu naapurissa, on opettaja. (Komşuda oturan adam öğretmendir.) Kirja, jonka lainasin, on hyvä. (Ödünç aldığım kitap iyidir.) Talossa, jossa asun, on hissi. (Oturduğum binada asansör var.)\n\nmikä bütün bir cümleyi veya belirsiz bir şeyi niteler: Hän myöhästyi, mikä harmitti meitä. (Geç kaldı, bu bizi üzdü.)',
      },
      {
        heading: 'Virgül ve sıra',
        body:
          'İlgi cümlesi nitelediği isimden sonra gelir ve virgülle ayrılır. İngilizce’deki gibi isimden önce sıfat gibi yerleşmez.\n\nYanlış: Kirja, mikä lainasin. Doğru: Kirja, jonka lainasin.\n\nVirgül anlamı belirler: açıklayıcı ilgi cümlesi bilgi ekler, sınırlayıcı ilgi cümlesi ismi tanımlar. Resmî metinde ikisi de görülür; sınavda anlamı bozmayan kullanım seçin.',
      },
      {
        heading: 'Dolaylı anlatım (referointi)',
        body:
          'Dolaylı anlatımda että bağlacı kullanılır ve zaman genellikle olduğu gibi kalır: Hän sanoi, että tulee huomenna. (Yarın geleceğini söyledi.)\n\nGeçmişte olan bir olay aktarılırken geçmiş zaman kullanılır: Hän kertoi, että oli käynyt Lapissa. (Laponya’ya gittiğini anlattı.)\n\nDolaylı soruda -ko eki düşer: Hän kysyi, missä asun. (Nerede oturduğumu sordu.)',
      },
    ],
    examples: [
      { fi: 'Se on mies, joka myi minulle auton.', tr: 'Bana arabayı satan adam odur.' },
      { fi: 'Kirja, jonka lainasin, on hyvä.', tr: 'Ödünç aldığım kitap iyidir.', note: 'Nesne → jonka.' },
      { fi: 'Talossa, jossa asun, on hissi.', tr: 'Oturduğum binada asansör var.', note: 'Yer → jossa.' },
      { fi: 'Hän sanoi, että tulee huomenna.', tr: 'Yarın geleceğini söyledi.' },
      { fi: 'Hän kysyi, missä asun.', tr: 'Nerede oturduğumu sordu.', note: 'Dolaylı soruda -ko yok.' },
      { fi: 'Opettaja kertoi, että koe on perjantaina.', tr: 'Öğretmen sınavın cuma günü olduğunu söyledi.' },
    ],
    turkishPitfalls: [
      'İnsan için mikä kullanmak yanlıştır: “mies, mikä asuu…” değil “mies, joka asuu…”.',
      'İlgi zamirinin hâlini karıştırmak yaygındır: “Kirja, joka lainasin” yanlış; kitap nesne olduğu için “jonka lainasin”.',
      'Türkçede dolaylı anlatımda zaman kayması doğaldır; Fince että cümlesinde kaydırılmaz: “Hän sanoi, että tulee”, “tuli” değil.',
    ],
    exercises: [
      {
        id: 'gr-b1-relative-reported-ex1',
        type: 'multiple-choice',
        prompt: '“Bana arabayı satan adam” ifadesinin doğru Fince biçimi hangisidir?',
        options: [
          'Mies, joka myi minulle auton.',
          'Mies, mikä myi minulle auton.',
          'Mies, jonka myi minulle auton.',
          'Mies, jolle myi minulle auton.',
        ],
        answer: 'Mies, joka myi minulle auton.',
        explanation: 'İnsan özne olduğu için joka kullanılır: mies, joka myi.',
      },
      {
        id: 'gr-b1-relative-reported-ex2',
        type: 'fill-blank',
        prompt: 'Boşluğa doğru ilgi zamirini yazın: “Ödünç aldığım kitap iyidir.”',
        finnish: 'Kirja, ___ lainasin, on hyvä.',
        options: ['jonka', 'joka', 'jossa', 'jolle'],
        answer: 'jonka',
        explanation: 'Kitap cümlede nesnedir; genitif biçim jonka gerekir.',
      },
      {
        id: 'gr-b1-relative-reported-ex3',
        type: 'true-false',
        prompt: 'İlgi zamiri, ilgi cümlesindeki görevine göre çekim alır.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Doğru',
        explanation: 'joka, jonka, jossa, josta gibi biçimler cümledeki göreve göre seçilir.',
      },
      {
        id: 'gr-b1-relative-reported-ex4',
        type: 'multiple-choice',
        prompt: '“Yarın geleceğini söyledi” cümlesinin doğru Fince biçimi hangisidir?',
        options: [
          'Hän sanoi, että tulee huomenna.',
          'Hän sanoi, että tuli huomenna.',
          'Hän sanoi, että tullut huomenna.',
          'Hän sanoi, että tulemme huomenna.',
        ],
        answer: 'Hän sanoi, että tulee huomenna.',
        explanation: 'Fince että cümlesinde zamanı geriye kaydırmaz; gelecek için tulee kalır.',
      },
      {
        id: 'gr-b1-relative-reported-ex5',
        type: 'fill-blank',
        prompt: 'Boşluğa doğru fiil biçimini yazın: “Nerede oturduğumu sordu.”',
        finnish: 'Hän kysyi, missä ___.',
        options: ['asun', 'asut', 'asuu', 'asumme'],
        answer: 'asun',
        explanation: 'Dolaylı soruda özne ben olduğu için asun kullanılır; soru eki -ko düşer.',
      },
      {
        id: 'gr-b1-relative-reported-ex6',
        type: 'true-false',
        prompt: 'Fince’de dolaylı anlatımda İngilizce’deki gibi zaman geriye kaydırılır.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Yanlış',
        explanation: 'Fince että cümlesinde zaman kaydırması yapılmaz; olayın zamanı korunur.',
      },
    ],
  },
  {
    id: 'gr-b2-nominal-forms',
    level: 'B2',
    title: 'Adlaşmış Fiiller ve Kısaltılmış Yan Cümleler',
    finnishTerm: 'Nominaalimuodot ja lauseenvastikkeet',
    summary:
      '-minen adlaştırması ve -essa, -akseen, -vansa yapıları yan cümleleri kısaltır. Bu yapılar yazılı ve resmî Fincenin temelidir.',
    sections: [
      {
        heading: '-minen: fiilden isim',
        body:
          'Fiil -minen ekiyle isme dönüşür: opiskella → opiskeleminen (öğrenmek), tehdä → tekeminen (yapmak).\n\nİsim gibi çekim alır: Opiskeleminen on tärkeää. (Öğrenmek önemlidir.) Opiskelemisesta on hyötyä. (Öğrenmenin faydası vardır.)\n\nYazılı dilde “miten tehdä” yerine çoğu zaman adlaşmış biçim tercih edilir: Asian tekeminen vaatii aikaa. (İşi yapmak zaman ister.)',
      },
      {
        heading: 'Yan cümleyi kısaltan üç yapı',
        body:
          'Temporaalirakenne (-essa/-essä + iyelik): Opiskellessani Suomessa asuin Vuosaaressa. (Finlandiya’da okurken Vuosaari’de oturuyordum.) Syödessään hän luki. (Yemek yerken okuyordu.)\n\nFinaalirakenne (-akseen): Hän meni kauppaan ostaakseen ruokaa. (Yemek almak için markete gitti.)\n\nReferatiivirakenne (-vansa/-vänsä): Hän sanoi tulevansa myöhemmin. (Daha sonra geleceğini söyledi.)',
      },
      {
        heading: 'İyelik eki ve özne',
        body:
          'Bu yapılarda iyelik eki özneye göre değişir: opiskellessani (ben okurken), opiskellessasi (sen okurken), opiskellessaan (o okurken); tulevani, tulevasi, tulevansa.\n\nYapılar resmî ve yazılı metinlerde yoğundur; konuşmada että ve kun cümleleri daha yaygındır.\n\nUzun cümleyi çözerken önce -essa, -akseen veya -vansa ekini bulun, sonra özneyi belirleyin.',
      },
    ],
    examples: [
      { fi: 'Opiskeleminen vaatii aikaa ja kärsivällisyyttä.', tr: 'Öğrenmek zaman ve sabır ister.' },
      { fi: 'Hän sanoi tulevansa myöhemmin.', tr: 'Daha sonra geleceğini söyledi.', note: 'Referatiivirakenne.' },
      { fi: 'Opiskellessani Helsingissä asuin Vuosaaressa.', tr: 'Helsinki’de okurken Vuosaari’de oturuyordum.' },
      { fi: 'Kävelen kouluun säästääkseni rahaa.', tr: 'Para biriktirmek için okula yürüyorum.', note: 'Finaalirakenne, özne ben.' },
      { fi: 'Saavuttuaan asemalle hän osti lipun.', tr: 'İstasyona vardığında bilet aldı.' },
    ],
    turkishPitfalls: [
      '“-minen” eki fiile bitişik yazılır: opiskeleminen doğru, “opiskella minen” yanlıştır.',
      'Finaalirakenteessa eki özneye uyar: ostaakseen (o almak için), ostaakseni (ben almak için). Yanlış eki seçmek özneyi değiştirir.',
      'Bu yapılar Türkçedeki “-ken, -mek için, -diğini” cümleciklerine benzer; birebir çeviri yerine eki ve özneyi eşleştirin.',
    ],
    exercises: [
      {
        id: 'gr-b2-nominal-forms-ex1',
        type: 'multiple-choice',
        prompt: '“Daha sonra geleceğini söyledi” cümlesinin doğru Fince biçimi hangisidir?',
        options: [
          'Hän sanoi tulevansa myöhemmin.',
          'Hän sanoi tulee myöhemmin.',
          'Hän sanoi tullut myöhemmin.',
          'Hän sanoi tulevan myöhemmin.',
        ],
        answer: 'Hän sanoi tulevansa myöhemmin.',
        explanation: 'Referatiivirakenne: tuleva + iyelik -nsa → tulevansa.',
      },
      {
        id: 'gr-b2-nominal-forms-ex2',
        type: 'fill-blank',
        prompt: 'Boşluğa doğru biçimi yazın: “Finlandiya’da okurken yeni insanlarla tanıştım.”',
        finnish: '___ Suomessa tutustuin uusiin ihmisiin.',
        options: ['Opiskellessani', 'Opiskelen', 'Opiskeltuani', 'Opiskeleminen'],
        answer: 'Opiskellessani',
        explanation: 'Temporaalirakenne: opiskella → opiskele- + -essa + iyelik -ni → opiskellessani.',
      },
      {
        id: 'gr-b2-nominal-forms-ex3',
        type: 'true-false',
        prompt: '-akseen yapısı amaç bildirir.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Doğru',
        explanation: 'Finaalirakenne vastaa kysymykseen “miksi?”: ostaakseen ruokaa = yemek almak için.',
      },
      {
        id: 'gr-b2-nominal-forms-ex4',
        type: 'multiple-choice',
        prompt: '“Para biriktirmek için okula yürüyorum” cümlesinin doğru Fince biçimi hangisidir?',
        options: [
          'Kävelen kouluun säästääkseni rahaa.',
          'Kävelen kouluun säästää rahaa.',
          'Kävelen kouluun säästettyäni rahaa.',
          'Kävelen kouluun säästäminen rahaa.',
        ],
        answer: 'Kävelen kouluun säästääkseni rahaa.',
        explanation: 'Özne ben olduğu için -akseen eki -kseni biçimini alır: säästääkseni.',
      },
      {
        id: 'gr-b2-nominal-forms-ex5',
        type: 'multiple-choice',
        prompt: '“Yemek yerken okuyordu” cümlesinin doğru Fince biçimi hangisidir?',
        options: [
          'Syödessään hän luki.',
          'Syötyään hän luki.',
          'Syöminen hän luki.',
          'Syödessä hän luki.',
        ],
        answer: 'Syödessään hän luki.',
        explanation: 'Temporaalirakenne: syödä → syö- + -dessä + iyelik -än → syödessään.',
      },
      {
        id: 'gr-b2-nominal-forms-ex6',
        type: 'true-false',
        prompt: 'Kısaltılmış yan cümleler metni että cümlelerinden daha resmî yapar.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Doğru',
        explanation: 'Lauseenvastikkeet tiivistävät tekstiä ja antavat sille muodollisen sävyn.',
      },
    ],
  },
]
