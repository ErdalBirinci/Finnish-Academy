import type { ReadingText } from '../types'

// B1-B2 okuma metinleri. Ana listeye sona eklenir.

export const readingB1B2Texts: ReadingText[] = [
  {
    id: 're-b1-9',
    level: 'B1',
    title: 'Muutto Helsinkiin — Yeni bir şehirde',
    kind: 'Kısa anlatı',
    paragraphs: [
      {
        fi: 'Muutin Suomeen kolme vuotta sitten. Aluksi asuin Helsingissä pienessä vuokra-asunnossa. Minulla oli vain kaksi laukkua ja tietokone. En tuntenut ketään, mutta naapurit tervehtivät minua aina rappukäytävässä.',
        tr: 'Üç yıl önce Finlandiya’ya taşındım. Başta Helsinki’de küçük bir kiralık dairede oturdum. Sadece iki valizim ve bilgisayarım vardı. Kimseyi tanımıyordum ama komşular beni merdiven boşluğunda hep selamlıyordu.',
      },
      {
        fi: 'Ensimmäisenä syksynä kävin suomen kielen kurssilla. Kurssilla opin, että suomea voi oppia puhumalla rohkeasti. Aluksi pelkäsin virheitä, mutta opettaja sanoi, että virheet ovat osa oppimista. Nykyään puhun suomea joka päivä töissä ja kaupassa.',
        tr: 'İlk sonbaharda Fince kursuna gittim. Kursta cesurca konuşarak Fince öğrenilebileceğini öğrendim. Başta hatalardan korkuyordum ama öğretmen hataların öğrenmenin bir parçası olduğunu söyledi. Bugün işte ve markette her gün Fince konuşuyorum.',
      },
      {
        fi: 'Helsinki tuntuu nyt kodilta. Työmatka kestää puoli tuntia, ja matkalla luen uutisia suomeksi. Joskus kaipaan kotimaan ruokaa, joten teen sitä itse. Ystäväni sanovat, että minun suomeni paranee koko ajan.',
        tr: 'Helsinki artık bana ev gibi geliyor. İşe gidiş yarım saat sürüyor ve yolda haberleri Fince okuyorum. Bazen memleket yemeklerini özlüyorum, bu yüzden kendim yapıyorum. Arkadaşlarım Fincemin sürekli geliştiğini söylüyor.',
      },
    ],
    glossary: [
      { fi: 'vuokra-asunto', tr: 'kiralık daire' },
      { fi: 'rappukäytävä', tr: 'merdiven boşluğu, apartman girişi' },
      { fi: 'rohkeasti', tr: 'cesurca' },
      { fi: 'virhe', tr: 'hata' },
      { fi: 'työmatka', tr: 'işe gidiş yolu' },
      { fi: 'kaivata', tr: 'özlüyorum, arıyorum' },
      { fi: 'parantua', tr: 'iyileşmek, gelişmek' },
    ],
    questions: [
      {
        id: 're-b1-9-q1',
        type: 'multiple-choice',
        prompt: 'Missä kirjoittaja asui aluksi?',
        options: ['Helsingissä pienessä vuokra-asunnossa.', 'Turussa hotellissa.', 'Lapissa mökissä.', 'Espoossa omakotitalossa.'],
        answer: 'Helsingissä pienessä vuokra-asunnossa.',
        explanation: 'İlk paragrafta yazıyor: Aluksi asuin Helsingissä pienessä vuokra-asunnossa.',
      },
      {
        id: 're-b1-9-q2',
        type: 'true-false',
        prompt: 'Kirjoittaja pelkäsi aluksi virheitä.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Doğru',
        explanation: 'Metin sanoo: Aluksi pelkäsin virheitä.',
      },
      {
        id: 're-b1-9-q3',
        type: 'multiple-choice',
        prompt: 'Mitä opettaja sanoi virheistä?',
        options: ['Ne ovat osa oppimista.', 'Niitä pitää välttää kokonaan.', 'Niitä ei saa tehdä kurssilla.', 'Niistä ei puhuta tunnilla.'],
        answer: 'Ne ovat osa oppimista.',
        explanation: 'Öğretmen hataların öğrenmenin parçası olduğunu söyledi.',
      },
      {
        id: 're-b1-9-q4',
        type: 'true-false',
        prompt: 'Kirjoittaja puhuu suomea vain kurssilla.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Yanlış',
        explanation: 'Nykyään hän puhuu suomea joka päivä töissä ja kaupassa.',
      },
      {
        id: 're-b1-9-q5',
        type: 'multiple-choice',
        prompt: 'Mitä kirjoittaja tekee työmatkalla?',
        options: ['Lukee uutisia suomeksi.', 'Kuuntelee musiikkia.', 'Soittaa ystävilleen.', 'Nukkuu bussissa.'],
        answer: 'Lukee uutisia suomeksi.',
        explanation: 'Matkalla luen uutisia suomeksi.',
      },
    ],
  },
  {
    id: 're-b2-9',
    level: 'B2',
    title: 'Etätyö ja viestintä — Uzaktan çalışmada iletişim',
    kind: 'İş yazışması',
    paragraphs: [
      {
        fi: 'Monet suomalaiset työpaikat ovat siirtyneet osittaiseen etätyöhön. Etätyö antaa joustavuutta, mutta se vaatii selkeitä pelisääntöjä. Työnantajan on kerrottava, milloin työntekijän odotetaan olevan paikalla ja miten tavoitteet mitataan.',
        tr: 'Birçok Fin işyeri kısmi uzaktan çalışmaya geçti. Uzaktan çalışma esneklik verir ama açık kurallar gerektirir. İşveren, çalışanın ne zaman yerinde olması beklendiğini ve hedeflerin nasıl ölçüleceğini açıklamalıdır.',
      },
      {
        fi: 'Sähköposti on edelleen tärkein viestintäkanava, mutta pikaviestit ovat yleistyneet nopeissa kysymyksissä. Asiantuntijat suosittelevat, että tärkeät päätökset kirjataan yhteiseen järjestelmään. Muuten tieto katoaa helposti yksittäisiin keskusteluihin.',
        tr: 'E-posta hâlâ en önemli iletişim kanalı ama hızlı sorularda anlık mesajlar yaygınlaştı. Uzmanlar önemli kararların ortak sisteme kaydedilmesini öneriyor. Yoksa bilgi kolayca tek tek sohbetlerde kaybolur.',
      },
      {
        fi: 'Esimies voi tukea etätyötä sopimalla säännöllisistä tapaamisista. Lyhyt viikoittainen palaveri auttaa pitämään ryhmän ajan tasalla. On myös tärkeää muistaa, että kaikki eivät voi tehdä etätyötä. Siksi ratkaisujen pitää olla reiluja koko työyhteisölle.',
        tr: 'Yönetici düzenli toplantılar konusunda anlaşarak uzaktan çalışmayı destekleyebilir. Kısa haftalık bir toplantı ekibi güncel tutmaya yardım eder. Ayrıca herkesin uzaktan çalışamayacağını hatırlamak önemlidir. Bu yüzden çözümler tüm iş topluluğu için adil olmalıdır.',
      },
    ],
    glossary: [
      { fi: 'etätyö', tr: 'uzaktan çalışma' },
      { fi: 'joustavuus', tr: 'esneklik' },
      { fi: 'pelisäännöt', tr: 'oyun kuralları, ortak kurallar' },
      { fi: 'työnantaja', tr: 'işveren' },
      { fi: 'tavoite', tr: 'hedef' },
      { fi: 'pikaviesti', tr: 'anlık mesaj' },
      { fi: 'kirjata', tr: 'kaydetmek, yazıya geçirmek' },
      { fi: 'esimies', tr: 'yönetici, amir' },
      { fi: 'palaveri', tr: 'toplantı' },
      { fi: 'reilu', tr: 'adil' },
    ],
    questions: [
      {
        id: 're-b2-9-q1',
        type: 'multiple-choice',
        prompt: 'Mitä etätyö vaatii tekstin mukaan?',
        options: ['Selkeitä pelisääntöjä.', 'Enemmän sähköpostia.', 'Pidempiä työpäiviä.', 'Uusia tietokoneita.'],
        answer: 'Selkeitä pelisääntöjä.',
        explanation: 'Etätyö antaa joustavuutta, mutta se vaatii selkeitä pelisääntöjä.',
      },
      {
        id: 're-b2-9-q2',
        type: 'true-false',
        prompt: 'Tekstin mukaan sähköposti on kokonaan korvattu pikaviesteillä.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Yanlış',
        explanation: 'Sähköposti on edelleen tärkein viestintäkanava; pikaviestit ovat yleistyneet vain nopeissa kysymyksissä.',
      },
      {
        id: 're-b2-9-q3',
        type: 'multiple-choice',
        prompt: 'Mitä asiantuntijat suosittelevat?',
        options: [
          'Tärkeät päätökset kirjataan yhteiseen järjestelmään.',
          'Kaikki viestintä siirretään pikaviesteihin.',
          'Palaverit lopetetaan kokonaan.',
          'Etätyö kielletään kokonaan.',
        ],
        answer: 'Tärkeät päätökset kirjataan yhteiseen järjestelmään.',
        explanation: 'Asiantuntijat suosittelevat, että tärkeät päätökset kirjataan yhteiseen järjestelmään.',
      },
      {
        id: 're-b2-9-q4',
        type: 'true-false',
        prompt: 'Tekstin mukaan kaikki työntekijät voivat tehdä etätyötä.',
        options: ['Doğru', 'Yanlış'],
        answer: 'Yanlış',
        explanation: 'Tekstissä sanotaan, että kaikki eivät voi tehdä etätyötä.',
      },
      {
        id: 're-b2-9-q5',
        type: 'multiple-choice',
        prompt: 'Mikä auttaa pitämään ryhmän ajan tasalla?',
        options: ['Lyhyt viikoittainen palaveri.', 'Pidempi työmatka.', 'Suurempi toimisto.', 'Uusi järjestelmä ilman koulutusta.'],
        answer: 'Lyhyt viikoittainen palaveri.',
        explanation: 'Lyhyt viikoittainen palaveri auttaa pitämään ryhmän ajan tasalla.',
      },
    ],
  },
]
