import type { CitizenTopic } from '../types'

// Finlandiya toplumu, tarihi, hukuku ve kurumlari hakkinda Turkce bilgi bankasi.
// Resmi sinav sorusu degildir; bilgiler 2026-12 itibariyla resmi kaynaklara gore yazilmistir.
// Degisebilen ucret ve rakamlar icin her zaman kaynaktaki guncel bilgi kontrol edilmelidir.

export const citizenTopics: CitizenTopic[] = [
  {
    id: 'ct-history-1',
    category: 'history',
    title: 'Erken Tarih ve İsveç Dönemi',
    content: [
      {
        heading: 'Finlandiya adı ve ilk yerleşimler',
        body: 'Finlandiya topraklarinda insan yerleştigi yaklaşık 10.000 yıl oncesine, büzül cagindan sonraki döneme dayanir. İlk sakinler avcı ve toplayici topluluklardi; doğu ve guneyden gelen göçlerle nüfus çeşitlendi. Demir caginda bölgede farklı kabile topluluklari yasadi: güneybatı ve iç bölgelerde Finnler (suomalaiset), doguda Karelyalilar, kuzeyde Sami halkı.\n\nFinlandiya adinin kaynagi kesin değildir. Yaygın açıklama, İsveççe Finland (Finlerin ülkesi) adinin zamanla yerleşmesidir. Finler kendi ülkelerine Suomi der; dilin adı Suomi.\n\nYazılı tarih, Hristiyanligin yayilmasiyla başlar. 12. ve 13. yuzyilda İsveç kralligi bölgeye seferler düzenledi ve kilise orgutu kuruldu. Türk öğrenciler için önemli nokta: Finlandiya tarihi yalnızca Finlerin değil, İsveç, Rusya ve Baltık ticaretinin ortak etkişiyle şekillendi.',
      },
      {
        heading: 'İsveç kralligi dönemi (yaklaşık 1150-1809)',
        body: 'Finlandiya yaklaşık 600 yıl İsveç kralliginin bir parcasiydi. Bu dönemde İsveççe yönetim ve eğitim dili oldu; Fin dili ise halk arasında ve kilisede yasadi. 1548de Mikael Agricola İlk Ahdi Finceye cevirdi ve Fin yazılı dilinin temelini atti. Bu, Fin dilinin resmi yazıminin başlangıçi sayılir.\n\nİsveç döneminde Finlandiya, Rusya ile yapılan savaşlarda sinir bölgesi oldu. 1808-1809 savaşinda Rusya bölgeyi işgal etti ve 1809da Haminan rauha (Hamina antlaşması) ile Finlandiya Rusya İmparatorluğuna bağlı özerk bir Grandukluk oldu.\n\nBugün İsveç döneminin izleri hukukta, kilise yapisinda ve İsveççe konuşan azinlikta görülür. İsveççe, Finlandiya’da resmi azınlık dilidir.',
      },
      {
        heading: 'Neden önemli?',
        body: 'Fin toplumunun kurumlari, hukuk anlayisi ve dini yapısı bu 600 yıllık dönemin mirasini taşır. Orn. İsveççe okullar, iki dilli kent adlari (Helsinki/Helsingfors) ve İsveççe konuşan azinligin hakları bu mirasin sonucudur.\n\nVatandaşlık bilgisi acisindan bu bölüm sınav sorusu ezberletmez; toplumun neden bu şekilde orgutlendigini anlamayi amaçlar.\n\nNot: Finlandiya’da vatandaşlık için genel ve zorunlu bir bilgi sınavı yoktur. Dil yeterliliği ayrı bir koşuldur ve güncel kurallar Migri.fi adresinden kontrol edilmelidir.',
      },
    ],
    terms: [
      {
        fi: 'esihistoria',
        tr: 'tarih oncesi dönem',
      },
      {
        fi: 'valtakunta',
        tr: 'krallık, imparatorluk',
      },
      {
        fi: 'kuningas',
        tr: 'kral',
      },
      {
        fi: 'kirjakieli',
        tr: 'yazılı dil',
      },
      {
        fi: 'suomalaiset',
        tr: 'Finler',
      },
      {
        fi: 'saamelaiset',
        tr: 'Sami halkı',
      },
      {
        fi: 'ruotsinkielinen',
        tr: 'İsveççe konuşan',
      },
    ],
    keyFacts: [
      'Finlandiya adı İsveççe Finland kelimesinden gelir; Finler ülkelerine Suomi der.',
      'Yaklaşık 600 yıl İsveç kralligina bağlı kaldi.',
      '1548de Mikael Agricola Fin yazılı dilinin temelini atti.',
      'İsveççe bugün de Finlandiya’da resmi azınlık dilidir.',
    ],
    sources: [
      {
        label: 'InfoFinland - Finlandiya tarihi',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'Suomi.fi - Kamu hizmetleri rehberi',
        url: 'https://www.suomi.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-history-2',
    category: 'history',
    title: 'Rusya Grandüklüğü Dönemi (1809–1917)',
    content: [
      {
        heading: 'Özerk bir büyük dukalık',
        body: '1809da Finlandiya, Rusya İmparatorluğu içinde özerk bir Grandukluk (suuriruhtinaskunta) oldu. Cari I. Aleksandr, Finlere geniş özerklik tanidi: kendi yasama organi, kendi hukuk sistemi ve ayrı bir yönetim. Finler vergi ve askerlik konusunda Büyük Dukalığın ayrı kurallarına tabiydi.\n\nBu dönemde Finlandiya ekonomik olarak geçti: ilk demiryollari kuruldu, sanayi gelişti, nüfus artti ve kentleşme başladı. 1860lardan itibaren Fin dili yönetimde ve okullarda İsveççe ile birlikte kullanılmaya başladı. 1863te Fin dili resmi dil olarak tanındı.\n\nÖzerklik, kendi kurumlarini kurma firsati verdi: 1812de Helsinki başkent oldu, 1828de üniversite Helsinkiye taşındi.',
      },
      {
        heading: 'Milliyetçilik ve bağımsızlık hareketi',
        body: '19. yuzyilin sonunda Fin milliyetciligi buyudu. Elias Lonnrotun 1835 ve 1849da yayimladigi Kalevala destani, Fin dilinin ve kültürünün simgesi oldu. Fennoman hareketi Fin dilinin eğitimde ve yönetimde guclenmesini savundu.\n\n1899dan sonra Rusya ozerkligi kişitlamaya başladı: Ruslaştırma politikasi, Fin ordüşünun kaldirilmasi ve vali Nikolay Bobrikovun sert yönetimi tepki yaratti. Bobrikov 1904te suikaste kurban gitti. 1905 devrimi sonrası Finlandiya genel oy hakkı kazandi: 1906da tek meclisli Eduskunta kuruldu ve kadınlar seçme seçilme hakkını aldı.\n\nBu dönem, Fin kimliginin nasıl oluştugunu gösterir: dil, destan, eğitim ve sonunda bağımsızlık.',
      },
      {
        heading: 'Dönemin mirasi',
        body: 'Rusya dönemi, Fin hukuk ve yönetim geleneginin korunmasını sagladi; Finlandiya bağımsızlık sonrası da bu temel üzerine kuruldu.\n\nBugün Finlandiya’da hem İsveççe hem Fin dili resmi dildir; ancak tarihsel olarak dil çatışmasi yumusamistir. İki dilli kimlik, modern Fin toplumunun bir özelligidir.\n\nNot: Vatandaşlık için Finlandiya’da zorunlu bir bilgi sınavı yoktur; dil koşulları ve güncel uygulamalar Migri.fi adresinde doğrulanmalıdır.',
      },
    ],
    terms: [
      {
        fi: 'suuriruhtinaskunta',
        tr: 'büyük dukalık',
      },
      {
        fi: 'itsenaisyys',
        tr: 'bağımsızlık',
      },
      {
        fi: 'kansallisuusaate',
        tr: 'milliyetçilik fikri',
      },
      {
        fi: 'valtiopaivat',
        tr: 'meclis (eski dönem)',
      },
      {
        fi: 'eduskunta',
        tr: 'Fin parlamentosu',
      },
      {
        fi: 'kansalliseepos',
        tr: 'ulusal destan',
      },
    ],
    keyFacts: [
      '1809–1917 arasında Finlandiya, Rusya İmparatorluğu’na bağlı özerk bir grandüklüktü.',
      '1863te Fin dili resmi dil olarak tanındı.',
      '1906da Eduskunta kuruldu; kadınlar seçme ve seçilme hakkını aldı.',
      'Kalevala, Fin kültürünün ulusal destanidir.',
    ],
    sources: [
      {
        label: 'InfoFinland - Tarih',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'Fin Ulusal Ajansı (OPH)',
        url: 'https://www.oph.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-history-3',
    category: 'history',
    title: 'Bağımsızlık, İç Savaş ve Cumhuriyet',
    content: [
      {
        heading: '1917 bağımsızlık',
        body: 'Rusyada 1917 Ekim Devrimi sonrası Finlandiya 6 Aralık 1917de bağımsızligini ilan etti. Eduskunta bağımsızlık bildirisini kabul etti; Sovyet Rusya 31 Aralık 1917de bağımsızlığı tanidi. İsveç, Almanya ve diğer devletler kısa sürede tanidi.\n\nBağımsızlık ilani bugün 6 Aralıkta Itsenaisyyspaiva (Bağımsızlık Günü) olarak kutlanir; resmi tatildir.',
      },
      {
        heading: '1918 iç savaş',
        body: 'Bağımsızliktan birkaç ay sonra Finlandiya iç savaşa girdi. Beyazlar (valkoiset, burjuva ve çiftçi kesim) ile Kızıllar (punaiset, işçi hareketi) arasındaki savaş Ocak-Mayıs 1918de yasandi. Savaş, Alman destegiyle Beyazlarin zaferiyle bitti.\n\nSavaş ağır izler birakti: yaklaşık 37.000 kişi oldu; bunlarin büyük bölümü hastalık, açlık ve savaş sonrası kamplarda hayatini kaybetti. Toplumsal bölünme on yillar boyunca devam etti.\n\nBugün tarihciler bu dönemi dikkatli ve dengeli anlatır. Kavramlar: sisällissota (iç savaş), punakaarti (Kızıl muhafız), valkokaarti (Beyaz muhafız).',
      },
      {
        heading: 'Cumhuriyetin kuruluşu',
        body: '1919da cumhuriyet ilan edildi ve ilk anayasa (hallitusmuoto) kabul edildi. Cumhurbaşkanı doğrudan halk tarafından değil, seciciler aracılığıyla secildi; 1994ten itibaren doğrudan halk oyuyla seçilir.\n\n1920lerde toprak reformlari yapıldi, eğitim yaygınlasti ve toplumsal uzlaşma adimlari atildi. 1930larda ise siyasi gerilim artti.\n\nNot: Vatandaşlık başvurusunda tarih bilgisi bir sınav olarak istenmez; bu bölüm toplumu anlamak icindir.',
      },
    ],
    terms: [
      {
        fi: 'itsenaisyyspaiva',
        tr: 'bağımsızlık günü (6 Aralık)',
      },
      {
        fi: 'sisällissota',
        tr: 'iç savaş',
      },
      {
        fi: 'tasavalta',
        tr: 'cumhuriyet',
      },
      {
        fi: 'hallitusmuoto',
        tr: 'hükümet biçimi / eski anayasa',
      },
      {
        fi: 'punaiset',
        tr: 'Kızıllar',
      },
      {
        fi: 'valkoiset',
        tr: 'Beyazlar',
      },
    ],
    keyFacts: [
      'Finlandiya 6 Aralık 1917’de bağımsızlığını ilan etti.',
      'İç savaş Ocak-Mayıs 1918de yasandi.',
      'Cumhuriyet 1919da ilan edildi.',
      'Cumhurbaşkanı 1994ten beri doğrudan halk tarafından seçilir.',
    ],
    sources: [
      {
        label: 'InfoFinland - Tarih',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'Finlandiya Cumhurbaşkanlığı',
        url: 'https://www.presidentti.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-history-4',
    category: 'history',
    title: 'Kış Savaşı ve Devam Savaşı',
    content: [
      {
        heading: 'Kış Savaşı (1939-1940)',
        body: 'II. Dünya Savaşı basladiginda Sovyetler Birliği Finlandiyadan toprak ve us talebinde bulundu. Finlandiya bu talepleri reddetti. 30 Kasım 1939da Sovyetler Birliği Finlandiya’ya saldirdi.\n\nKış Savaşı (talvisota) 105 gün surdu. Küçük Finlandiya ordusu, sert kış koşullarinda savunma yapti. Savaş 13 Mart 1940ta Moskova barış antlasmasiyla bitti. Finlandiya topraklarinin yaklaşık %10unu, Karelya bölgesini ve Vyborgu kaybetti; yaklaşık 400.000 kişi evini terk etmek zorunda kaldi.\n\nSavaşın simgesi, savunma hattina verilen ad olan Mannerheim-linja ve keskin nişancı Simo Hayha oldu. Kış Savaşı, Fin ulusal kimliginde dayanikliligin simgesidir.',
      },
      {
        heading: 'Devam Savaşı (1941-1944)',
        body: 'Finlandiya 1941de Almanya ile birlikte Sovyetler Birliğine karşı savaşa girdi; bu dönem jatkosota (devam savaşı) olarak adlandirilir. Amaç kaybedilen topraklari geri almaktı.\n\nSavaş 1944te Moskova ateşkesiyle sona erdi. Finlandiya tekrar toprak kaybetti ve ağır savaş tazminati ödemek zorunda kaldi. Lapland Savaşı (1944-1945) ise Finlandiya’nın kuzeyde Alman birliklerini ülkeden çıkarmak için yaptıği savaştir.\n\nSavaş sonrası dönemde Finlandiya tarafsızlık politikasi izledi ve Sovyetler Birliği ile iyi komşuluk ilişkileri kurdu. Bu politika "finlandizasyon" olarak da anilir.',
      },
      {
        heading: 'Savaşın toplumsal etkileri',
        body: 'Savaşlar nüfus kaybi, yer değiştirme ve ağır ekonomik yük getirdi. Karelyali mülteciler (siirtolaiset) ülkenin farklı bölgelerine yerleştirildi. Savaş sonrası doğum orani artti (baby boom) ve hızlı yeniden yapılanma başladı.\n\nSavaş gazileri ve kadinlarin savaş dönemindeki rolü (lotta) Fin toplumunda saygiyla anilir. Her yıl 6 Aralıkta bağımsızlık, savaş anmalariyla birlikte anilir.',
      },
    ],
    terms: [
      {
        fi: 'talvisota',
        tr: 'Kış Savaşı (1939-1940)',
      },
      {
        fi: 'jatkosota',
        tr: 'Devam Savaşı (1941-1944)',
      },
      {
        fi: 'rauhansopimus',
        tr: 'barış antlaşması',
      },
      {
        fi: 'sotakorvaus',
        tr: 'savaş tazminati',
      },
      {
        fi: 'siirtolainen',
        tr: 'göçmen, yerinden edilmis kişi',
      },
      {
        fi: 'puolueettomuus',
        tr: 'tarafsızlık',
      },
    ],
    keyFacts: [
      'Kış Savaşı 30 Kasım 1939 – 13 Mart 1940 arasında yaşandı.',
      'Finlandiya topraklarinin yaklaşık %10unu kaybetti.',
      'Devam Savaşı 1941-1944 arasında surdu.',
      'Savaş sonrası Finlandiya tarafsızlık politikasi izledi.',
    ],
    sources: [
      {
        label: 'InfoFinland - Tarih',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'Fin Ulusal Ajansı (OPH)',
        url: 'https://www.oph.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-history-5',
    category: 'history',
    title: 'Savaş Sonrası ve Refah Devleti',
    content: [
      {
        heading: 'Yeniden yapılanma',
        body: 'Savaş sonrası Finlandiya hızlı bir sanayileşme ve kentleşme süreçine girdi. Savaş tazminatlari ağır makine sanayisinin gelişmesini zorunlu kildi; bu sanayi daha sonra ihracat motoru oldu.\n\n1940larin sonunda sosyal reformlar başladı. 1948de çocuk yardımı (lapsilisä) sistemi kuruldu. 1950lerde okul sistemi genisledi ve kadınlar iş gucune daha fazla katildi.\n\n1960larda büyük bir iç göç yasandi: kırsal bölgelerden guneye ve İsveç\'e göç oldu. Bu, kentleşme ve konut ihtiyacini artirdi.',
      },
      {
        heading: 'Kuzey refah modeli',
        body: '1970lerden itibaren Finlandiya, İskandinav refah modelini guclendirdi: ücretsiz eğitim, kamu sağlık hizmetleri, sosyal güvenlik, yaşlı bakimi ve eşitlikci vergi sistemi.\n\n1980lerde teknoloji ve eğitim yatırımlari artti. 1990larin basinda derin bir ekonomik kriz yasandi; işsizlik %15in üzerine çıktı. Kriz sonrası Nokia ve teknoloji sektoru ekonomiyi tasidi.\n\n2000lerde Finlandiya eğitim sisteminin basarisi uluslararası testlerde (PISA) one çıktı. Bu, Fin eğitim modelinin dünyada taninmasini sagladi.',
      },
      {
        heading: 'Modern Finlandiya',
        body: 'Finlandiya 1995te Avrupa Birliğine katildi. 2002de euro para birimine gecti. Nisan 2023te NATO üyeliği tamamlandı. Ülke, iklim politikalari ve teknoloji eğitimiyle de one çıkar.\n\nBugün Finlandiya, 5,5 milyon nüfuslu, yüksek yaşam kalitesine sahip, iki dilli bir cumhuriyettir. Nüfus yaslanmakta ve iş gücü ihtiyacı göçle karşılanmaktadir. Bu nedenle Fince öğrenmek, iş ve toplum hayatina katılım için temel bir anahtardir.',
      },
    ],
    terms: [
      {
        fi: 'hyvinvointivaltio',
        tr: 'refah devleti',
      },
      {
        fi: 'lapsilisä',
        tr: 'çocuk yardımı',
      },
      {
        fi: 'sosiaaliturva',
        tr: 'sosyal güvenlik',
      },
      {
        fi: 'kaupungistuminen',
        tr: 'kentleşme',
      },
      {
        fi: 'talouskriisi',
        tr: 'ekonomik kriz',
      },
      {
        fi: 'Nato-jäsenyys',
        tr: 'NATO üyeliği',
      },
    ],
    keyFacts: [
      'Finlandiya 1995’te AB’ye, 2002’de euroya geçti.',
      'Nisan 2023te NATO üyeliği tamamlandı.',
      'Ülke, İskandinav refah modelini uygular.',
      'Nüfus yaklaşık 5,5 milyondur ve yaslanmaktadir.',
    ],
    sources: [
      {
        label: 'InfoFinland - Finlandiya hakkında',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'İstatistik Kurumu (Tilastokeskus)',
        url: 'https://www.stat.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-politics-1',
    category: 'politics',
    title: 'Anayasa ve Temel Haklar',
    content: [
      {
        heading: 'Finlandiya Anayasası',
        body: 'Finlandiya’nın anayasası tek bir belge değil, dört temel yasadan oluşur: perustuslaki (anayasa), valtiopaivajarjestys (meclis tüzüğü), vaalilaki (seçim yasası) ve valtioneuvoston ohjesääntö (hükümet tüzüğü). En önemlisi 1999’da kabul edilen ve 2000’de yürürlüğe giren perustuslaki’dir.\n\nAnayasa, devletin temel yapısını ve bireyin temel haklarını belirler. Egemenlik halkındır; halk bu yetkiyi seçimlerle Eduskunta’ya devreder. Yargı bağımsızdır; mahkemeler yalnızca yasaya tabidir.\n\nAnayasa değişikliği zor bir süreçtir: Eduskunta önce değişikliği kabul eder, seçimlerden sonra yeni meclis aynı metni 2/3 çoğunlukla onaylar. Bu, temel kuralların günlük siyasetten korunmasını amaçlar.',
      },
      {
        heading: 'Temel haklar',
        body: 'Anayasanın 2. bölümü temel hakları (perusoikeudet) sayar: yaşam hakkı, kişisel özgürlük ve dokunulmazlık, eşitlik, ifade özgürlüğü, din ve vicdan özgürlüğü, toplanma ve örgütlenme özgürlüğü, mülkiyet hakkı, eğitim hakkı, sosyal güvenlik ve yeterli yaşam standardı.\n\nEşitlik ilkesi (yhdenvertaisuus) ayrım yasağını da kapsar: cinsiyet, yaş, etnik köken, din, engellilik ve cinsel yönelim temelinde ayrım yasaktır. Ayrımcılık durumunda yhdenvertaisuusvaltuutettu (eşitlik ombudsmani) ve oikeusasiamies (hukuk ombudsmani) başvurulabilir.\n\nHaklar sınırsız değildir: başkasının haklarını ihlal etmemek ve yasayla belirlenen sınırlara uymak gerekir.',
      },
      {
        heading: 'Hakların uygulanması',
        body: 'Finlandiya’da kamu otoriteleri temel hakları uygulamakla yükümlüdür. Bir karar hakkınızı ihlal ediyorsa idari şikâyet (oikaisuvaatimus) veya valitus yoluyla itiraz edebilirsiniz. Gerekirse eduskunnan oikeusasiamies veya oikeuskansleri devreye girer.\n\nVatandaşlık için getirilen dil yeterliliği koşulu ile bu haklar ayrı şeylerdir. Finlandiya’da genel ve zorunlu bir vatandaşlık bilgi sınavı yoktur; güncel koşullar Migri.fi adresinden doğrulanmalıdır.',
      },
    ],
    terms: [
      {
        fi: 'perustuslaki',
        tr: 'anayasa',
      },
      {
        fi: 'perusoikeudet',
        tr: 'temel haklar',
      },
      {
        fi: 'yhdenvertaisuus',
        tr: 'eşitlik',
      },
      {
        fi: 'oikeusasiamies',
        tr: 'hukuk ombudsmani',
      },
      {
        fi: 'kansalaisvapaudet',
        tr: 'vatandaş özgürlukleri',
      },
      {
        fi: 'eduskunta',
        tr: 'parlamento',
      },
    ],
    keyFacts: [
      'Finlandiya’da yazılı tek anayasa yoktur; dört temel yasa anayasal niteliktedir.',
      'Anayasa 2000 yılında yürürlüğe girdi.',
      'Eşitlik ve ayrım yasağı anayasal güvence altındadır.',
      'Finlandiya’da genel vatandaşlık bilgi sınavı yoktur.',
    ],
    sources: [
      {
        label: 'Finlex - Perustuslaki',
        url: 'https://www.finlex.fi',
        verified: '2026-12',
      },
      {
        label: 'Eduskunta',
        url: 'https://www.eduskunta.fi',
        verified: '2026-12',
      },
      {
        label: 'Migri',
        url: 'https://migri.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-politics-2',
    category: 'politics',
    title: 'Cumhurbaşkanı ve Eduskunta',
    content: [
      {
        heading: 'Cumhurbaşkanı (tasavallan presidentti)',
        body: 'Cumhurbaşkanı devletin basidir. 1994ten beri doğrudan halk tarafından seçilir. Görev süresi altı yildir ve bir kişi en fazla iki dönem ust üste seçilebilir. Seçim iki türlü yapılır: ilk turda salt cogünlük saglanamazsa en çok oy alan iki aday ikinci tura kalır.\n\nCumhurbaskaninin yetkileri: dış politika yönetiminde basbakanla birlikte hareket etmek, kanunlari onaylamak, af yetkişi, yüksek devlet memurlarini atamak ve savunma kuvvetlerinin baskomutani olmak.\n\nCumhurbaşkanı tarafsız bir rol oynamali ve parti siyasetinin ustunde durmalidir. Bu nedenle görevdeyken parti üyeliği askidadir.',
      },
      {
        heading: 'Eduskunta (parlamento)',
        body: 'Eduskunta 200 uyeden oluşur ve tek meclislidir. Uyeler dört yıllık dönem için seçilir. Yasama yetkişi Eduskuntaya aittir; bütçeyi onaylar, hukumeti denetler ve hukumeti güvensizlik oyuyla dusürebilir.\n\nEduskunta çalışmasi komisyonlarda (valiokunnat) yurutulur. Büyük komisyon, anayasa komisyonu, dış işler komisyonu ve maliye komisyonu en önemlileridir.\n\nMilletvekilleri (kansanedustaja) görüşlerinden dolayı sorumlu tutulamaz; bu parlamenter dokunulmazliktir. Ancak ağır suç islenmesi halinde dokunulmazlık kaldirilabilir.',
      },
      {
        heading: 'Vatandaş için ne anlama gelir?',
        body: 'Finlandiya’da yasalar Eduskuntada yapılır; belediye kararlari ise belediye meclisinde. Bir sorununuz olduğunda önce muhatabinizi belirleyin: yerel konular (okul, kütüphane, cadde) belediyeye, ulusal konular (vergi, izin) devlet kurumlarina aittir.\n\nSeçme hakkı: Finlandiya vatandaşları 18 yasindan itibaren Eduskunta seçimlerinde oy kullanabilir. AB vatandaşları belediye seçimlerinde, belirli koşullarla yabancı kalıcı oturum sahipleri de oy kullanabilir; güncel kurallar vaalit.fi adresinde kontrol edilmelidir.',
      },
    ],
    terms: [
      {
        fi: 'tasavallan presidentti',
        tr: 'cumhurbaşkanı',
      },
      {
        fi: 'kansanedustaja',
        tr: 'milletvekili',
      },
      {
        fi: 'valiokunta',
        tr: 'komisyon',
      },
      {
        fi: 'lakiesitys',
        tr: 'kanun teklifi',
      },
      {
        fi: 'hallitus',
        tr: 'hükümet',
      },
      {
        fi: 'vaalit',
        tr: 'seçimler',
      },
    ],
    keyFacts: [
      'Cumhurbaşkanı 1994’ten beri doğrudan halk tarafından seçilir.',
      'Görev süresi altı yıl, en fazla iki dönem.',
      'Eduskunta 200 uyeden oluşur, dönem dört yildir.',
      'Yasama yetkişi Eduskuntaya aittir.',
    ],
    sources: [
      {
        label: 'Finlandiya Cumhurbaşkanlığı',
        url: 'https://www.presidentti.fi',
        verified: '2026-12',
      },
      {
        label: 'Eduskunta',
        url: 'https://www.eduskunta.fi',
        verified: '2026-12',
      },
      {
        label: 'Vaalit.fi - Seçim bilgisi',
        url: 'https://vaalit.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-politics-3',
    category: 'politics',
    title: 'Hükümet ve Bakanlıklar',
    content: [
      {
        heading: 'Hukumetin oluşumu',
        body: 'Hükümet (valtioneuvosto) başbakan ve bakanlardan oluşur. Eduskunta seçimlerinden sonra partiler hükümet kurma görüşmelerine başlar. Hükümet, Eduskuntanin güvenoyuna ihtiyaç duyar.\n\nBaşbakan (paaministeri) hukometin çalışmasını yönetir. Bakanlıklar (ministeriöt) belirli alanlardan sorumludur: iç işler, dış işler, adalet, maliye, eğitim, sosyal işler ve sağlık, çalışma, çevre, ulaşım ve haberleşme, savunma.\n\nHükümet kararlari istisna olarak cumhurbaşkanı ile birlikte alınır; genel olarak başbakan ve ilgili bakan karar verir. Bakanlar, görevlerini yasalara uygun yapmakla yükümlüdür.',
      },
      {
        heading: 'Bakanlıklar ve kurumlar',
        body: 'Bakanlıklar politika belirler; uygulama daha çok alt kurumlarda olur. Orn. iç işler bakanligina bağlı Migri göç islerini, maliye bakanligina bağlı Vero vergi islerini, sosyal işler bakanligina bağlı Kela sosyal güvenliği yürütür.\n\nBu ayrım günlük hayatta önemlidir: bir konuda doğru kuruma başvurmak süreci hizlandirir. Orn. oturma izni Migri, çocuk yardımı Kela, nüfus kaydi DVV isidir.',
      },
      {
        heading: 'Kamu yönetimi ve şeffaflık',
        body: 'Finlandiya kamu yönetiminde şeffaflık (julkisuusperiaate) temel ilkedir. Resmi belgeler kural olarak kamuya açıktır; gizlilik istisnadir ve yasayla belirlenir. Bu ilke, vatandaşin karar alma süreçini izlemesini sağlar.\n\nKamu görevlisi tarafsız, eşit ve yasaya uygun davranmak zorundadir. Kötü idare durumunda oikeusasiamies e şikâyet edilebilir.',
      },
    ],
    terms: [
      {
        fi: 'valtioneuvosto',
        tr: 'hükümet (devlet konseyi)',
      },
      {
        fi: 'paaministeri',
        tr: 'başbakan',
      },
      {
        fi: 'ministeriö',
        tr: 'bakanlık',
      },
      {
        fi: 'julkisuusperiaate',
        tr: 'şeffaflık ilkesi',
      },
      {
        fi: 'virkamies',
        tr: 'kamu görevlisi',
      },
      {
        fi: 'asetus',
        tr: 'tüzük, yönetmelik',
      },
    ],
    keyFacts: [
      'Hükümet başbakandan ve bakanlardan oluşur.',
      'Hükümet Eduskuntanin güvenoyuna ihtiyaç duyar.',
      'Bakanlıklar politika yapar, alt kurumlar uygular.',
      'Finlandiya’da kamu belgeleri kural olarak açıktır.',
    ],
    sources: [
      {
        label: 'Valtioneuvosto - Hükümet',
        url: 'https://valtioneuvosto.fi',
        verified: '2026-12',
      },
      {
        label: 'Suomi.fi',
        url: 'https://www.suomi.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-politics-4',
    category: 'politics',
    title: 'Belediyeler, Bölgeler, Seçimler ve Partiler',
    content: [
      {
        heading: 'Belediyeler (kunnat)',
        body: 'Finlandiya 300den fazla belediyeye ayrilir. Belediye, yerel hizmetlerden sorumludur: ilkokul ve lise oncesi eğitim, yerel planlama, kütüphane, spor tesisleri, şu ve atık yönetimi, yerel yollar, itfaiye ve kısmen sağlık hizmetleri.\n\nBelediye kararlari belediye meclisinde (valtuusto) alınır. Meclis uyeleri dört yılda bir yapılan belediye seçimleriyle belirlenir. Belediye vergisi (kunnallisvero) belediyenin önemli gelir kaynagidir; oran belediyeye göre değişir.',
      },
      {
        heading: 'Bölgeler ve sağlık reformu',
        body: '2023ten itibaren Finlandiya’da 21 refah bölgesi (hyvinvointialue) kuruldu. Bu bölgeler sosyal, sağlık ve acil hizmetlerden sorumludur. Amaç, hizmetlerin belediyeden daha geniş bir alanda planlanmasidir.\n\nHelsinki gibi bazı büyük kentler bu hizmetleri kendi yönetir. Bölge seçimleri dört yılda bir yapılır.\n\nPratik sonuç: sağlık merkezi (terveysasema) ve sosyal hizmetler için muhatabiniz çoğu yerde belediye değil, refah bölgesidir.',
      },
      {
        heading: 'Seçimler ve partiler',
        body: 'Finlandiya’da dört tur seçim vardır: Eduskunta seçimleri (4 yıl), belediye seçimleri (4 yıl), refah bölgesi seçimleri (4 yıl) ve cumhurbaşkanı seçimi (6 yıl). Ayrıca AB parlamentosu seçimleri 5 yılda bir yapılır.\n\nBaşlıca partiler: SDP (sosyal demokratlar), Kokoomus (muhafazakâr-milliyetçi liberal), Keskusta (merkez), Perussuomalaiset (Finlandiyalilar partisi), Vihreat (yesiller), Vasemmistoliitto (sol ittifak), RKP (İsveç halk partisi), KD (hristiyan demokratlar) ve Liike Nyt.\n\nOy verme 18 yaşında başlar. Seçim günü genellikle pazar gunudur; önceden oy verme (ennakkoäänestys) yaygındır.',
      },
    ],
    terms: [
      {
        fi: 'kunta',
        tr: 'belediye',
      },
      {
        fi: 'valtuusto',
        tr: 'belediye meclisi',
      },
      {
        fi: 'hyvinvointialue',
        tr: 'refah bölgesi',
      },
      {
        fi: 'kunnallisvero',
        tr: 'belediye vergisi',
      },
      {
        fi: 'ennakkoäänestys',
        tr: 'önceden oy verme',
      },
      {
        fi: 'puolue',
        tr: 'siyasi parti',
      },
    ],
    keyFacts: [
      'Belediyeler yerel hizmetlerden sorumludur.',
      '2023ten itibaren 21 refah bölgesi sağlık ve sosyal hizmetleri yürütür.',
      'Eduskunta ve belediye seçimleri dört yılda bir yapılır.',
      'Oy verme yaşı 18dir.',
    ],
    sources: [
      {
        label: 'Vaalit.fi',
        url: 'https://vaalit.fi',
        verified: '2026-12',
      },
      {
        label: 'Kuntaliitto - Belediyeler birliği',
        url: 'https://www.kuntaliitto.fi',
        verified: '2026-12',
      },
      {
        label: 'Suomi.fi',
        url: 'https://www.suomi.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-society-1',
    category: 'society',
    title: 'Fin Değerleri, Eşitlik ve Güven',
    content: [
      {
        heading: 'Temel değerler',
        body: 'Fin toplumunda one çıkan değerler: eşitlik, güven, dürüstlük, bağımsızlık, doğa ile yakınlık ve kamu kurumlarina güven. Bu değerler günlük davranista görülür: siraya girmek, sözunu tutmak, randevuya zamanında gelmek.\n\nFinlandiya dünyada en az yolsuzluk algilanan ülkeler arasında yer alır. Rüşvet ve torpil (hyvän veljen verkosto) kabul edilmez; kamu görevlisi hediye almaz. Bu, kurumlara güveni besler.',
      },
      {
        heading: 'Eşitlik ve ayrım yasağı',
        body: 'Yhdenvertaisuuslaki (eşitlik yasası) ayrımı yasaklar. İş ilanlarinda cinsiyet, yaş, etnik köken veya din temelinde ayrım yapılamaz. Ayrımcılık iddiasinda yhdenvertaisuusvaltuutettu ya da tyosuojelu (iş güvenliği) makamina başvurulabilir.\n\nFinlandiya’da herkesin aynı haklara sahip olması beklenir: kadın ve erkek, yerli ve göçmen, engelli ve engelsiz. Ancak pratikte ayrım yasanabilir; bu durumda sessiz kalmamak ve resmi yola başvurmak önemlidir.',
      },
      {
        heading: 'Sosyal güven ve yalnızlık',
        body: 'Finler kişisel alana saygı duyar; kalabalikta sessizlik normaldir. Bu mesafeli görünen tutum, güvensizlik değildir. İş yerinde doğrudan iletişim beklenir; dolaylı ima yerine açık ve kısa konuşma tercih edilir.\n\nToplumsal güvenin bir bedeli vardır: yalnızlık, özellikle yaslilar ve yeni gelenler arasında yaygındır. Belediyeler, dernekler (yhdistykset) ve kutuphaneler sosyal bağ kurmak için ücretsiz firsatlar sunar.\n\nGöçmen için onerilen adım: yerel derneklere, dil kafelerine (kielikahvila) ve mahalle etkinliklerine katılmak.',
      },
    ],
    terms: [
      {
        fi: 'yhdenvertaisuus',
        tr: 'eşitlik',
      },
      {
        fi: 'syrjinta',
        tr: 'ayrımcılık',
      },
      {
        fi: 'luottamus',
        tr: 'güven',
      },
      {
        fi: 'rehellisyys',
        tr: 'dürüstlük',
      },
      {
        fi: 'yhdistys',
        tr: 'dernek',
      },
      {
        fi: 'yksinaisyys',
        tr: 'yalnızlık',
      },
    ],
    keyFacts: [
      'Finlandiya, yolsuzluğun en az algılandığı ülkeler arasındadır.',
      'Eşitlik yasası ayrımı yasaklar.',
      'İş yerinde açık ve doğrudan iletişim beklenir.',
      'Kutuphaneler ve dernekler ücretsiz sosyal bağ firsatlari sunar.',
    ],
    sources: [
      {
        label: 'InfoFinland - Fin toplumu',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'Oikeusministeriö - Adalet bakanlığı',
        url: 'https://oikeusministerio.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-society-2',
    category: 'society',
    title: 'Toplumsal Cinsiyet Eşitliği',
    content: [
      {
        heading: 'Yasal temel',
        body: 'Finlandiya, toplumsal cinsiyet eşitliginde dunyanin onde gelen ülkelerindendir. Laki naisten ja miesten valisesta tasa-arvosta (kadın-erkek eşitliği yasası) iş hayatinda eşitliği zorunlu kilar. İşveren, 30dan fazla çalışani varsa eşitlik plani (tasa-arvosuunnitelma) hazirlamakla yükümlüdür.\n\n1906da kadınlar seçme ve seçilme hakkını aldı; Finlandiya bu hakkı ilk tanian ülkelerden biridir. 1907de 19 kadın milletvekili secildi. Bugün Eduskuntada kadın orani yaklaşık %46 civarindadir.\n\nÜcret farkı (palkkaero) hala bir sorundur: sektorlere göre değişen bir fark vardır ve hukomet bu farkı kapatmak için programlar yürütür.',
      },
      {
        heading: 'Günlük hayatta eşitlik',
        body: 'Babalarin ebeveyn izni (isyysvapaa) kullanmasi teşvik edilir; ev islerinin paylasimi normdur. Kadinlarin iş gucune katilimi yüksektir. Anaokulu ve okul oncesi eğitim, ebeveynlerin çalışmasını kolaylastirir.\n\nİş yerinde cinsel taciz (seksuaalinen hairinta) yasaktır ve bildirilebilir. Eşitlik valtuutettu (tasa-arvovaltuutettu) bu konuda rehberlik yapar.\n\nKültürel not: Fin kadinlari bağımsız davranmayi bekler; hesabi paylaşmak, kapıyı açmak gibi nezaketler normaldir ancak kadinin kendi kararini vermesi esastır.',
      },
    ],
    terms: [
      {
        fi: 'tasa-arvo',
        tr: 'eşitlik (cinsiyet)',
      },
      {
        fi: 'tasa-arvovaltuutettu',
        tr: 'eşitlik valtuutettu',
      },
      {
        fi: 'isyysvapaa',
        tr: 'babalık izni',
      },
      {
        fi: 'palkkaero',
        tr: 'ücret farkı',
      },
      {
        fi: 'seksuaalinen hairinta',
        tr: 'cinsel taciz',
      },
      {
        fi: 'tyosyrjinta',
        tr: 'iste ayrımcılık',
      },
    ],
    keyFacts: [
      'Kadınlar 1906’da seçme ve seçilme hakkını aldı.',
      'Eşitlik yasası iş yerinde eşitliği zorunlu kilar.',
      '30+ çalışani olan işveren eşitlik plani yapar.',
      'Cinsel taciz yasaktır ve bildirilebilir.',
    ],
    sources: [
      {
        label: 'Tasa-arvovaltuutettu',
        url: 'https://tasa-arvo.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland - Eşitlik',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-society-3',
    category: 'society',
    title: 'İfade Özgürlüğü, Din ve Basın',
    content: [
      {
        heading: 'İfade özgürlüğü',
        body: 'Anayasa ifade özgürlugunu (sananvapaus) güvence altina alır. Herkes görüşunu açıklayabilir, elestirebilir ve bilgi yayabilir. Bu özgürlük, demokrasinin temelidir.\n\nAncak sınırlar vardır: hakaret (kunnianloukkaus), iftira, nefret söylemi (kiihottaminen kansanryhmaa vastaan) ve gizli bilgi yayma yasaktır. Sosyal medyada yazılanlar da aynı kurallara tabidir.\n\nGazetecilikte kaynak koruma ve kamu yarari ilkesi geçerlidir. Finlandiya basın özgürlüğü siralamalarinda ust siralardadir; Yle (kamu yayincisi) tarafsızlık yukumlulugune tabidir.',
      },
      {
        heading: 'Din ve vicdan özgürlüğü',
        body: 'Din ve vicdan özgürlüğü anayasal haktir. Herkes istediği dine inanabilir, inançini değiştirebilir veya hiçbir dine inanmayabilir. Devletin resmi dini yoktur; iki ulusal kilise (Evangelical Lutheran ve Orthodox) özel hukuki statuye sahiptir.\n\nDin dersi okullarda verilir; ancak öğrenci kendi dinine uygun ders alabilir veya etiik dersi (elamankatsomustieto) secebilir. Dini semboller konuşunda okul ve iş yeri kuralları farklılık gösterebilir.\n\nİş yerinde din temelinde ayrım yasaktır. Oruç, namaz veya bayram gibi ihtiyaclar için işverenle makul düzenleme konuşulabilir.',
      },
    ],
    terms: [
      {
        fi: 'sananvapaus',
        tr: 'ifade özgürlüğü',
      },
      {
        fi: 'kunnianloukkaus',
        tr: 'hakaret, şeref ihlali',
      },
      {
        fi: 'uskonnonvapaus',
        tr: 'din özgürlüğü',
      },
      {
        fi: 'vakaumus',
        tr: 'inanç, kanaat',
      },
      {
        fi: 'julkinen sanoma',
        tr: 'kamu yayını',
      },
      {
        fi: 'lahdekaitos',
        tr: 'kaynak koruması',
      },
    ],
    keyFacts: [
      'İfade özgürlüğü anayasal bir haktır.',
      'Hakaret, iftira ve nefret söylemi yasaktır.',
      'Devletin resmi dini yoktur.',
      'Okullarda etik dersi alternatifi vardır.',
    ],
    sources: [
      {
        label: 'Finlex - Perustuslaki',
        url: 'https://www.finlex.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-society-4',
    category: 'society',
    title: 'Eğitim Sistemi',
    content: [
      {
        heading: 'Temel eğitim',
        body: 'Finlandiya’da zorunlu eğitim (oppivelvollisuus) 7 yaşında başlar ve 18 yasina kadar sürer. Temel eğitim (perusopetus) 9 yilliktir ve ücretsizdir: ders kitaplari, okul yemegi, sağlık hizmetleri ve ulaşım dahildir.\n\nOkullar genellikle kapsayicidir (inklusiivinen): özel destek ihtiyacı olan öğrenciler aynı sinifta destek alır. Öğretmenler yüksek lisans mezunudur ve meslekleri saygın bir konumdadir.\n\nDeğerlendirme notla değil, gelişimle ilgilidir. İlk yillarda sınav yoktur; öğrenciye geri bildirim verilir.',
      },
      {
        heading: 'Lise ve meslek eğitimi',
        body: 'Temel eğitimden sonra öğrenci iki yola ayrilir: genel lise (lukio) veya meslek okulu (ammattikoulu). Lukio genellikle 3 yıl sürer ve yükseköğretime hazirlar; yliopistokokeet (üniversite sınavı) ile üniversiteye gecilir. Ammattikoulu 2-3 yıl sürer ve meslek yeterliliği verir.\n\nYetişkinler için de eğitim yolları vardır: aikuislukio, ammatillinen aikuiskoulutus ve valmentava koulutus (hazırlık eğitimi). Göçmenler için kotoutumiskoulutus (uyum eğitimi) Fince ve iş hayati becerileri sunar.\n\nEgemenlik ve ücretsizlik: yükseköğretimde öğrenim ücreti AB/ETA dışı öğrenciler için alinabilir; lisans öğrencileri için öğrenim destegi (opintotuki) vardır.',
      },
    ],
    terms: [
      {
        fi: 'oppivelvollisuus',
        tr: 'zorunlu eğitim',
      },
      {
        fi: 'perusopetus',
        tr: 'temel eğitim',
      },
      {
        fi: 'lukio',
        tr: 'genel lise',
      },
      {
        fi: 'ammattikoulu',
        tr: 'meslek okulu',
      },
      {
        fi: 'kotoutumiskoulutus',
        tr: 'uyum eğitimi',
      },
      {
        fi: 'opintotuki',
        tr: 'öğrenim destegi',
      },
    ],
    keyFacts: [
      'Zorunlu eğitim 7 yaşında başlar ve 18 yaşına kadar sürer.',
      'Temel eğitim ücretsizdir; yemek ve kitaplar dahildir.',
      'Lukio ve ammattikoulu temel eğitim sonrası iki yöldür.',
      'Göçmenler için uyum eğitimi Fince öğretir.',
    ],
    sources: [
      {
        label: 'OPH - Fin Ulusal Eğitim Ajansı',
        url: 'https://www.oph.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland - Eğitim',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-society-5',
    category: 'society',
    title: 'Çalışma Kültürü ve Sosyal Güvenlik',
    content: [
      {
        heading: 'İş kültürü',
        body: 'Fin iş kültürü düz ve açık iletisime dayanir. Toplantilar planlı başlar, kısa sürer ve karar odaklidir. Hierarşi duzdur: bir çalışan, yöneticiye doğrudan soru sorabilir.\n\nÇalışma saatleri genellikle 8-16 veya 9-17 arasıdir; esnek çalışma yaygınlasmistir. Kahve molası (kahvitauko) sosyal hayatin parcasidir. İş ve özel hayat dengesi önemsenir; fazla mesai teşvik edilmez.\n\nİş arama: TE-palvelut (iş ve ekonomi hizmetleri), tyomarkkinatori.fi, LinkedIn ve yerel aglar kullanılır. CV ve iş başvurusu Fin veya İngilizce olabilir; Fince bilgisi birçok iste avantajdir.\n\nİş sözleşmesi (tyosopimus) yazılı olmalıdır; deneme süresi (koeaika) genellikle 6 aya kadar cikabilir.',
      },
      {
        heading: 'Sosyal güvenlik',
        body: 'Finlandiya sosyal güvenlik sistemi Kela tarafından yurutulur: çocuk yardımı, isssizlik yardımı, hastalık parası, öğrenim destegi, yaşlılık ayligi ve sağlık giderlerinin karşılanmasi.\n\nİşsizlik yardımı (tyottomyysetuus) için TE-palvelut a kayıt olmak gerekir. İş arayan olarak aktif olmak ve iş tekliflerini değerlendirmek beklenir.\n\nÇalışan herkes işçi sagligi hizmetlerinden (tyoterveyshuolto) yararlanir; işveren bu hizmeti saglamakla yükümlüdür. İş kazasi ve meslek hastaligi sigortası zorunludur.',
      },
    ],
    terms: [
      {
        fi: 'tyosopimus',
        tr: 'iş sözleşmesi',
      },
      {
        fi: 'koeaika',
        tr: 'deneme süresi',
      },
      {
        fi: 'tyoterveyshuolto',
        tr: 'işçi sagligi hizmeti',
      },
      {
        fi: 'tyottomyysetuus',
        tr: 'işsizlik yardımı',
      },
      {
        fi: 'kahvitauko',
        tr: 'kahve molası',
      },
      {
        fi: 'tyomarkkinatori',
        tr: 'iş piyasası / iş bulma platformu',
      },
    ],
    keyFacts: [
      'Fin iş kültürü düz hiyerarşiye ve açık iletişime dayanır.',
      'İş sözleşmesi yazılı olmalıdır; deneme süresi olabilir.',
      'Kela sosyal güvenlik yardımlarini yürütür.',
      'İşsizlik yardımı için TE-palvelut a kayıt gerekir.',
    ],
    sources: [
      {
        label: 'Kela',
        url: 'https://www.kela.fi',
        verified: '2026-12',
      },
      {
        label: 'Tyomarkkinatori',
        url: 'https://tyomarkkinatori.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland - Çalışma',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-law-1',
    category: 'law',
    title: 'Hukukun Temel İlkeleri ve Haklar',
    content: [
      {
        heading: 'Temel ilkeler',
        body: 'Finlandiya’da hukuk devleti (oikeusvaltio) ilkesi geçerlidir: herkes yasa önünde eşittir, ceza ancak yasayla konulabilir ve kimse yasaya aykırı olarak cezalandırılamaz. Masumiyet karinesi (syyttomyysolettama) esastır: suçluluk kanıtlanana kadar kişi masumdur.\n\nCeza davasında syyttaja (savcı) kanıt sunar; tuomioistuin (mahkeme) karar verir. Şüpheliye avukat (puoluştusasianajaja) atanabilir. Ücretsiz hukuki yardım (oikeusapu) düşük gelirli kişiler için mümkündür.\n\nBir karar size tebliğ edildiğinde (tiedoksianto) itiraz süresi kaçırılmamalıdır. Kararda genellikle itiraz yolu ve süresi yazılıdır.',
      },
      {
        heading: 'Birey hakları ve yükümlülükler',
        body: 'Finlandiya’da yaşayan herkes temel haklardan yararlanır; bazı haklar (oy verme, bazı işler) vatandaşlığa bağlıdır. Yükümlülükler: vergi ödemek, yasalara uymak, çocukların okula gitmesini sağlamak ve gerekli izinlere sahip olmak.\n\nPolis (poliisi) kimlik sorabilir; kimlik belgesi taşımak pratikte zorunludur. Gözaltı (kiinniotto) ve tutuklama (vankeus) yasal sürelere tabidir.\n\nHukuki yardım için: oikeusaputoimisto (hukuki yardım burosu), kuluttajaneuvonta (tüketici danışma) ve serbest avukatlar.\n\nNot: Bu bilgi genel rehberdir, hukuki danışmanlık değildir. Somut durumda avukata danışın.',
      },
    ],
    terms: [
      {
        fi: 'oikeusvaltio',
        tr: 'hukuk devleti',
      },
      {
        fi: 'syyttomyysolettama',
        tr: 'masumiyet karinesi',
      },
      {
        fi: 'syyttaja',
        tr: 'savcı',
      },
      {
        fi: 'tuomioistuin',
        tr: 'mahkeme',
      },
      {
        fi: 'oikeusapu',
        tr: 'hukuki yardım',
      },
      {
        fi: 'tiedoksianto',
        tr: 'tebligat',
      },
    ],
    keyFacts: [
      'Finlandiya bir hukuk devletidir; herkes yasa önünde eşittir.',
      'Masumiyet karinesi geçerlidir.',
      'Düşük gelirliler ücretsiz hukuki yardım alabilir.',
      'İtiraz süresi kaçırılmamalıdır; kararda yazar.',
    ],
    sources: [
      {
        label: 'Finlex - Mevzuat',
        url: 'https://www.finlex.fi',
        verified: '2026-12',
      },
      {
        label: 'Oikeus.fi - Yargı hizmetleri',
        url: 'https://www.oikeus.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-law-2',
    category: 'law',
    title: 'İş Hukuku ve Çalışan Hakları',
    content: [
      {
        heading: 'İş sözleşmesi ve haklar',
        body: 'Tyosopimuslaki (iş sözleşmesi yasası) çalışanın temel haklarını belirler. Sözleşme yazılı yapılmali ve isin tanımi, ücret, çalışma saatleri, izinler ve deneme süresi yazılmalidir. Sözleşme Fin veya İsveççe olabilir; anlamadiginiz belgeyi imzalamadan önce tercüme isteyin.\n\nAsgari ücret yasayla belirlenmez; sektörel toplu sözleşmeler (tyoehtosopimus) ücretleri belirler. Ücret en az ayda bir ödenir ve bordro (palkkalaskelma) verilmelidir.\n\nYıllık izin (vuosiloma) genellikle yılda 2,5 gün/ay çalışma ile birikir. Hastalık durumunda ilk gün genellikle ücretsizdir (karenssipaiva), sonrası hastalık parası ile karşılanır.',
      },
      {
        heading: 'İş sözleşmesinin sonu ve sorunlar',
        body: 'İş sözleşmesi deneme süresinde (koeaika) veya yasal nedenlerle sona erdirilebilir. İşverenin fesih nedeni (irtisanomisperuste) yasal olmalıdır; keyfi çıkarma yasaktır.\n\nSorun durumunda: luottamusmies (iş yeri temsilcisi), tyosuojeluviranomainen (iş güvenliği makami), ammattiliitto (sendika) veya oikeusapu. Ücret alinamazsa kante palkkaturva (ücret güvencesi) başvurusu yapılabilir.\n\nYabancı çalışanın çalışma izni (tyolupa) varsa, iş değiştirme koşulları izin turune göre değişir; Migri kuralları kontrol edilmelidir.',
      },
    ],
    terms: [
      {
        fi: 'tyosopimuslaki',
        tr: 'iş sözleşmesi yasası',
      },
      {
        fi: 'tyoehtosopimus',
        tr: 'toplu iş sözleşmesi',
      },
      {
        fi: 'palkkalaskelma',
        tr: 'bordro',
      },
      {
        fi: 'vuosiloma',
        tr: 'yıllık izin',
      },
      {
        fi: 'karenssipaiva',
        tr: 'ücretsiz bekleme günü',
      },
      {
        fi: 'palkkaturva',
        tr: 'ücret güvencesi',
      },
    ],
    keyFacts: [
      'İş sözleşmesi yazılı olmalıdır.',
      'Asgari ücret yasayla değil, sektörel sözleşmelerle belirlenir.',
      'Yıllık izin genellikle 2,5 gün/ay olarak birikir.',
      'Keyfi çıkarma yasaktır; itiraz yolları vardır.',
    ],
    sources: [
      {
        label: 'Tyosuojelu.fi',
        url: 'https://tyosuojelu.fi',
        verified: '2026-12',
      },
      {
        label: 'Finlex - Tyosopimuslaki',
        url: 'https://www.finlex.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-law-3',
    category: 'law',
    title: 'Vergiler ve Vergi Sistemi',
    content: [
      {
        heading: 'Vergi türleri',
        body: 'Finlandiya’da vergiler Vero (Verohallinto) tarafından toplanir. Başlıca vergiler: gelir vergisi (tulovero), belediye vergisi (kunnallisvero), katma değer vergisi (ALV), emlak vergisi (kiinteistovero) ve özel tüketim vergileri.\n\nÜcretli çalışanın vergisi işveren tarafından kesilir (ennakonpidätys). Vergi kartı (verokortti) her yıl güncellenir; oran gelire göre değişir.\n\nVergi beyannamesi (veroilmoitus) genellikle hazır gelir; kontrol edip onaylamak yeterlidir. Ek gelir, kira geliri veya yurt dışı geliri varsa beyan edilmelidir.',
      },
      {
        heading: 'Pratik bilgiler',
        body: 'Vergi indirimleri: iş seyahati, eğitim giderleri, sendika aidati ve bazı ev giderleri. Vergi iadesi (veronpalautus) veya ek vergi (jaamäVero) yıl sonunda hesaplanir.\n\nYeni gelenler için: ilk kez çalışirken vergi kartı almak için Vero ya başvurun. Verokortti\'nin güncel olmamasi fazla vergi kesilmesine yol açabilir.\n\nFinlandiya’da vergi oranlari ve kurallar her yıl değişir; kesin tutarlar için Vero.fi adresindeki güncel bilgiye bakin. Bu sayfa genel bilgi verir, mali danışmanlık değildir.',
      },
    ],
    terms: [
      {
        fi: 'tulovero',
        tr: 'gelir vergisi',
      },
      {
        fi: 'kunnallisvero',
        tr: 'belediye vergisi',
      },
      {
        fi: 'arvonlisavero (ALV)',
        tr: 'katma değer vergisi',
      },
      {
        fi: 'verokortti',
        tr: 'vergi kartı',
      },
      {
        fi: 'veroilmoitus',
        tr: 'vergi beyannamesi',
      },
      {
        fi: 'veronpalautus',
        tr: 'vergi iadesi',
      },
    ],
    keyFacts: [
      'Vergileri Vero toplar.',
      'Çalışanın vergisi işveren tarafından kesilir.',
      'Vergi kartı her yıl güncellenir.',
      'Oranlar yıllık değişir; Vero.fi kontrol edilmelidir.',
    ],
    sources: [
      {
        label: 'Vero - Vergi idaresi',
        url: 'https://www.vero.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-law-4',
    category: 'law',
    title: 'Tüketici, Trafik, Veri ve Çocuk Koruma',
    content: [
      {
        heading: 'Tüketici hakları ve trafik',
        body: 'Tüketici hakları (kuluttajansuoja) güçlü korunur: ayıplı ürün için tamir, değişim veya para iadesi istenebilir. İnternetten yapılan alisveriste 14 gün içinde cayma hakkı (peruutusoikeus) vardır. Şikâyet için önce saticiya yazılı başvuru yapılır; sonuç yoksa kuluttajariitalautakunta (tüketici uyuşmazlık kurulu) devreye girer.\n\nTrafikte: emniyet kemeri zorunludur, alkol sınırı 0,5 promil, kişin kış lastiği (talvirengas) zorunludur. Bisiklet ve yaya yolları ayridir. Ehliyet yaşı B sinifi için 18dir.\n\nKiracı için: depozito (vuokravakuus) genellikle 1-3 aylık kira kadardir; kira sözleşmesi (vuokrasopimus) yazılı yapılır.',
      },
      {
        heading: 'Veri koruma ve çocuk hakları',
        body: 'GDPR ve ulusal veri koruma yasası (tietosuojalaki) kişisel verileri korur. Kurumlar verinizi hangi amacla isledigini açıklamak zorundadir. Kendi verilerinize erişme, düzeltme ve silme hakkıniz vardır. Şikâyet için tietosuojavaltuutettu (veri koruma ombudsmani) makamina başvurulabilir.\n\nÇocuk koruma (lastensuojelu): cocugun fiziksel cezalandirilmasi yasaktır. Kötü muamele suphesinde lastensuojelu ya da polis bilgilendirilmelidir. Okul ve anaokulu çalışanlari bildirim yukumlulugu taşır.\n\nAcil bir çocuk koruma durumunda 112 veya yerel sosyal hizmetler (sosiaalipaivystys) aranir.',
      },
    ],
    terms: [
      {
        fi: 'kuluttajansuoja',
        tr: 'tüketici koruması',
      },
      {
        fi: 'peruutusoikeus',
        tr: 'cayma hakkı',
      },
      {
        fi: 'vuokravakuus',
        tr: 'kira depozitosu',
      },
      {
        fi: 'tietosuoja',
        tr: 'veri koruma',
      },
      {
        fi: 'lastensuojelu',
        tr: 'çocuk koruma',
      },
      {
        fi: 'talvirengas',
        tr: 'kış lastiği',
      },
    ],
    keyFacts: [
      'İnternet alışverişinde 14 gün cayma hakkı vardır.',
      'Alkol sınırı 0,5 promildir.',
      'Kişin kış lastiği zorunludur.',
      'Cocuga fiziksel ceza yasaktır; bildirim yukumlulugu vardır.',
    ],
    sources: [
      {
        label: 'Kilpailu- ja kuluttajavirasto',
        url: 'https://www.kkv.fi',
        verified: '2026-12',
      },
      {
        label: 'Tietosuojavaltuutetun toimisto',
        url: 'https://tietosuoja.fi',
        verified: '2026-12',
      },
      {
        label: 'Finlex',
        url: 'https://www.finlex.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-geography-1',
    category: 'geography',
    title: 'Bölgeler, Şehirler ve Komşular',
    content: [
      {
        heading: 'Konum ve bölgeler',
        body: 'Finlandiya Kuzey Avrupa’da; İsveç, Norveç ve Rusya ile komşudur. Batıda Botnia Körfezi (Pohjanlahti) üzerinden İsveç, kuzeyde Norveç, doğuda uzun bir sınırla Rusya yer alır. Güneyde Finlandiya Körfezi ve Baltık Denizi vardır. Estonya, Finlandiya Körfezi’nin öteki yakasındadır.\n\nÜlke 19 bölgeye (maakunta) ayrılır. Başlıca bölgeler: Uusimaa (Helsinki), Varsinais-Suomi (Turku), Pirkanmaa (Tampere), Pohjois-Pohjanmaa (Oulu), Keski-Suomi (Jyväskylä), Lappi (Rovaniemi), Satakunta (Pori), Kymenlaakso (Kotka).\n\nBüyük şehirler: Helsinki (başkent), Espoo, Tampere, Vantaa, Oulu, Turku, Jyväskylä, Lahti, Kuopio. Nüfusun büyük bölümü güneyde yaşar.',
      },
      {
        heading: 'Pratik coğrafya',
        body: 'Helsinki ve çevresi (pääkaupunkiseutu) iş imkânlarının çoğunu barındırır: Espoo, Vantaa ve Kauniainen aynı büyükşehir alanındadır. Toplu taşıma (HSL) bu alanda ortak bilet sistemi kullanır.\n\nKuzeyde Lappi bölgesi seyrek nüfusludur; Rovaniemi idari merkezdir. Kışın kuzeyde kutup gecesi (kaamos) yaşanır; yaz aylarında gece güneşinin (yötön yö) altında gündüz bitmez.\n\nTürkiye kökenli öğrenciler için yön bulma: Helsinki–Turku otoyolu 1 numaralı, Tampere yolu 3 numaralıdır. Mesafeler uzundur; şehirler arası tren (VR) yaygın kullanılır.',
      },
    ],
    terms: [
      {
        fi: 'maakunta',
        tr: 'bölge',
      },
      {
        fi: 'paakaupunkiseutu',
        tr: 'başkent bölgesi',
      },
      {
        fi: 'Pohjanlahti',
        tr: 'Botnia Körfezi',
      },
      {
        fi: 'kaamos',
        tr: 'kutup gecesi',
      },
      {
        fi: 'yoton yö',
        tr: 'gece güneşi / yaz gecesi',
      },
      {
        fi: 'naapurimaa',
        tr: 'komşu ülke',
      },
    ],
    keyFacts: [
      'Finlandiya; İsveç, Norveç ve Rusya ile komşudur.',
      'Ülke 19 bölgeye ayrılır.',
      'Başkent Helsinki, başkent bölgesi Helsinki-Espoo-Vantaa-Kauniainen.',
      'Kuzeyde kutup gecesi yaşanır.',
    ],
    sources: [
      {
        label: 'InfoFinland - Bölgeler',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'Tilastokeskus',
        url: 'https://www.stat.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-geography-2',
    category: 'geography',
    title: 'Göller, Doğa, İklim ve Milli Parklar',
    content: [
      {
        heading: 'Doğal özellikler',
        body: 'Finlandiya bin göller ülkesi (tuhansien jarvi) olarak bilinir; yaklaşık 188.000 göl vardır. En büyük göl Saimaa, en uzun nehir Kemijoki dir. Ormanlar ülke yuzeyinin yaklaşık %75ini kaplar; ağırlıklı olarak cam ve hus agaci bulunur.\n\nBatı ve güney kıyılari binlerce ada içeren takimadalarla cevrilidir (saaristo). Kuzeyde Lappi bölgesinde tundra ve fjel topraklari vardır.\n\nHerkesin doğa hakkı (jokamiehenoikeus) önemlidir: dogada yürüyüş, mantar ve yabancı meyve toplama izinlidir; ancak başkasının avlusuna girmek, ateş yakmak izinsiz yasaktır.',
      },
      {
        heading: 'İklim, milli parklar ve geri dönüşüm',
        body: 'İklim karasal ve denizel arası gecistir: kisler soğuk ve karlidir, yazlar serin ve aydinliktir. Kar genellikle kasım-mart arasında kalır; kuzeyde daha uzun sürer. Yazın sıcaklık 15-25 derece arasındadır.\n\n40tan fazla milli park (kansallispuisto) vardır; Lemmenjoki, Pallas-Yllastunturi ve Nuuksio en bilinenlerdendir. Metsahallitus parklari yönetir; giriş genellikle ücretsizdir.\n\nAtık yönetimi (jatehuolto): evde atık ayrilir; ambalaj atıkları, biyo atık, kâğıt ve metal ayrı toplanir. Depozitolu şişe ve konserveler otomatlarda iade edilir (pantti).',
      },
    ],
    terms: [
      {
        fi: 'jarvi',
        tr: 'göl',
      },
      {
        fi: 'joki',
        tr: 'nehir',
      },
      {
        fi: 'metsa',
        tr: 'orman',
      },
      {
        fi: 'jokamiehenoikeus',
        tr: 'herkesin doğa hakkı',
      },
      {
        fi: 'kansallispuisto',
        tr: 'milli park',
      },
      {
        fi: 'jatehuolto',
        tr: 'atık yönetimi',
      },
      {
        fi: 'pantti',
        tr: 'depozito (şişe)',
      },
    ],
    keyFacts: [
      'Finlandiya’da yaklaşık 188.000 göl vardır.',
      'Ormanlar ülke yuzeyinin yaklaşık %75ini kaplar.',
      'Herkesin doğa hakkı dogada yurumeyi sağlar, ateş yakmayi saglamaz.',
      'Milli parklara giriş genellikle ücretsizdir.',
    ],
    sources: [
      {
        label: 'Metsähallitus - Doğa yönetimi',
        url: 'https://www.metsa.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland - Doğa',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-institutions-1',
    category: 'institutions',
    title: 'Migri — Göç İdaresi',
    content: [
      {
        heading: 'Görevleri',
        body: 'Maahanmuuttovirasto (Migri), iç işler bakanligina bağlı göç idaresidir. Oturma izni (oleskelulupa), çalışma izni, vatandaşlık (kansalaisuus), uluslararası koruma, pasaport ve yabancı kimlik işlemlerini yürütür.\n\nBaşvurular genellikle Enter Finland (enterfinland.fi) üzerinden elektronik yapılır. Kimlik doğrulama için Finlandiya’da bir Migri hizmet noktaşına (palvelupiste) gitmek gerekir. Randevu online alınır.\n\nVatandaşlık başvurusu (kansalaisuusilmoitus / hakemus) için oturma süresi, yaş ve dil yeterliliği gibi koşullar vardır. Dil yeterliliği genellikle YKI sertifikasi veya kabul edilen başka bir belgeyle gösterilir. Koşullar ve ücretler değişebilir; Migri.fi adresinden güncel bilgi alinmalidir.',
      },
      {
        heading: 'Pratik ipuçları ve sınırlar',
        body: 'Başvuru süreçinde eksik belge, süreçin uzamasina yol acar. Karar (paatos) tebliğ edilir; olumsuz kararda itiraz (valitus) yolu ve süresi kararda yazar.\n\nMigri kararlari idari mahkemede (hallinto-oikeus) temyiz edilebilir; bazı durumlarda en yüksek idari mahkeme (korkein hallinto-oikeus) son mercidir.\n\nÖnemli: Bu platform resmi bir makam değildir ve resmi karar/garanti vermez. Güncel ücretler, işlem süreleri ve koşullar yalnızca Migri.fi adresinde doğrulanmalıdır. Bilgi doğrulama tarihi: 2026-12.',
      },
    ],
    terms: [
      {
        fi: 'oleskelulupa',
        tr: 'oturma izni',
      },
      {
        fi: 'kansalaisuus',
        tr: 'vatandaşlık',
      },
      {
        fi: 'hakemus',
        tr: 'başvuru',
      },
      {
        fi: 'palvelupiste',
        tr: 'hizmet noktası',
      },
      {
        fi: 'paatos',
        tr: 'karar',
      },
      {
        fi: 'valitus',
        tr: 'itiraz, temyiz',
      },
    ],
    keyFacts: [
      'Migri; göç, oturma izni ve vatandaşlık işlerinden sorumludur.',
      'Başvurular çoğunlukla Enter Finland üzerinden yapılır.',
      'Kimlik doğrulama için hizmet noktaşına gidilir; randevu gerekir.',
      'Güncel koşullar ve ücretler Migri.fi adresinde kontrol edilmelidir.',
    ],
    sources: [
      {
        label: 'Migri - Resmi site',
        url: 'https://migri.fi',
        verified: '2026-12',
      },
      {
        label: 'Enter Finland',
        url: 'https://enterfinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-institutions-2',
    category: 'institutions',
    title: 'Kela — Sosyal Güvenlik Kurumu',
    content: [
      {
        heading: 'Kela ne yapar?',
        body: 'Kansaneläkelaitos (Kela) sosyal güvenlik yardımlarını yürütür: çocuk yardımı (lapsilisä), genel konut yardımı (yleinen asumistuki), işsizlik yardımı, hastalık parası (sairauspäiväraha), öğrenim desteği, yaşlılık aylığı ve sağlık giderlerinin geri ödemesi.\n\nBaşvuru genellikle Kela.fi üzerinden elektronik yapılır; kimlik doğrulama banka kodu veya mobil sertifika ile olur. Karar postayla veya OmaKela hizmetinde görülür.\n\nKela yardımları için Finlandiya’da yaşama ve sosyal güvenlik kapsamına girme koşulları vardır; AB dışından gelenler için oturma izni türü önemlidir.',
      },
      {
        heading: 'Sık kullanılan yardımlar',
        body: 'İş arayanların ilk başvurusu TE-palvelut’a, maddi yardım başvurusu Kela’ya yapılır. İş arama süresince aktif olmak gerekir.\n\nSağlık giderleri: reçete ilaçları, doktor ücretleri ve diş tedavisi için Kela geri ödemesi (korvaus) alınabilir. Avrupa Sağlık Sigorta Kartı (EHIC) ile geçici seyahatte sağlık hizmeti alınabilir.\n\nSorular için Kela müşteri hizmetleri, OmaKela veya yerel Kela ofisi kullanılır. Randevu bazı işlemler için gereklidir.',
      },
    ],
    terms: [
      {
        fi: 'Kansanelakelaitos (Kela)',
        tr: 'Sosyal Güvenlik Kurumu',
      },
      {
        fi: 'lapsilisä',
        tr: 'çocuk yardımı',
      },
      {
        fi: 'asumistuki',
        tr: 'konut yardımı',
      },
      {
        fi: 'sairauspaivaraha',
        tr: 'hastalık parası',
      },
      {
        fi: 'korvaus',
        tr: 'geri ödeme, tazminat',
      },
      {
        fi: 'opintotuki',
        tr: 'öğrenim desteği',
      },
    ],
    keyFacts: [
      'Kela sosyal güvenlik yardımlarını yürütür.',
      'Başvurular Kela.fi veya OmaKela üzerinden yapılır.',
      'Sağlık giderleri için geri ödeme alınabilir.',
      'Yardım koşulları oturma izni türüne bağlı olabilir.',
    ],
    sources: [
      {
        label: 'Kela - Resmi site',
        url: 'https://www.kela.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland - Sosyal güvenlik',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-institutions-3',
    category: 'institutions',
    title: 'DVV ve Vero — Nüfus ve Vergi',
    content: [
      {
        heading: 'DVV - Nüfus kayıt kurumu',
        body: 'Digi- ja vaestotietovirasto (DVV) nüfus kayitlarini tutar. Finlandiya’ya taşındiginizda kişisel kimlik numarası (henkilotunnus) ve kayıtlı ikamet adresi (kotikunta) için DVV ye başvurulur. Bu işlem Suomi.fi veya DVV ofisinde yapılır.\n\nHenkilotunnus, sağlık, banka, vergi ve işlemlerin çoğu için gereklidir. Adres değişikliği (muuttoilmoitus) Posti ve DVV ye birlikte bildirilir; genellikle tek bir online form kullanılır.\n\nDVV ayrıca dijital kimlik (Suomi.fi-tunnistus), vekâletname ve noter işlemlerini de yürütür.',
      },
      {
        heading: 'Vero - Vergi idaresi',
        body: 'Verohallinto (Vero) vergileri toplar. Çalışan kişi vergi kartı (verokortti) alır ve işverene verir. Vergi beyannamesi genellikle hazır gelir ve OmaVero üzerinden kontrol edilir.\n\nVero ayrıca işletme kaydi, KDV kaydi ve uluslararası vergi işlemlerini yürütür. Vergi borcu veya iade durumu OmaVero da görülür.\n\nSorunlarda Vero müşteri hizmetleri veya verotoimisto (vergi ofisi) kullanılır. Kesin oranlar yıllık değişir; Vero.fi güncel kaynaktir.',
      },
    ],
    terms: [
      {
        fi: 'henkilotunnus',
        tr: 'kişisel kimlik numarası',
      },
      {
        fi: 'kotikunta',
        tr: 'kayıtlı ikamet belediyesi',
      },
      {
        fi: 'muuttoilmoitus',
        tr: 'adres değişikliği bildirimi',
      },
      {
        fi: 'verokortti',
        tr: 'vergi kartı',
      },
      {
        fi: 'OmaVero',
        tr: 'Vero nun online hizmeti',
      },
      {
        fi: 'suomi.fi-tunnistus',
        tr: 'dijital kimlik doğrulama',
      },
    ],
    keyFacts: [
      'DVV nüfus kaydını tutar ve kimlik numarasını verir.',
      'Kimlik numarası birçok hizmet için zorunludur.',
      'Adres değişikliği DVV ye bildirilir.',
      'Vero vergileri toplar; işlemler OmaVero üzerinden yapılır.',
    ],
    sources: [
      {
        label: 'DVV - Resmi site',
        url: 'https://dvv.fi',
        verified: '2026-12',
      },
      {
        label: 'Vero - Resmi site',
        url: 'https://www.vero.fi',
        verified: '2026-12',
      },
      {
        label: 'Suomi.fi',
        url: 'https://www.suomi.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-institutions-4',
    category: 'institutions',
    title: 'TE, Polis, Mahkemeler ve Sağlık Hizmetleri',
    content: [
      {
        heading: 'TE-palvelut ve polis',
        body: 'TE-palvelut (tyo- ja elinkeinopalvelut), iş arayanlarin kayıt olduğu ve iş bulma destegi aldıği kamu hizmetidir. İş arayan olarak kayıt (tyonhakijaksi ilmoittautuminen) online yapılır; iş planini güncellemek ve teklifleri değerlendirmek gerekir.\n\nPolis (poliisi) kamu düzenini sağlar, suç sorusturur ve pasaport gibi belgeleri verir. Kayıp eşya, trafik kazasi ve acil olmayan durumlar için 0295 417 700 numaralı polis danışma hattini arayabilirsiniz. Acil durumda 112.\n\nPolis, kimlik sorabilir ve gerekli durumlarda gozaltina alabilir; bu işlemler yasal sürelere tabidir.',
      },
      {
        heading: 'Mahkemeler ve sağlık',
        body: 'Finlandiya’da mahkemeler: karajaoikeus (yerel mahkeme, ilk derece), hovioikeus (istinaf), korkein oikeus (yüksek mahkeme). İdari davalar hallinto-oikeus ve korkein hallinto-oikeus ta görülür.\n\nSağlık hizmetleri: terveysasema (sağlık merkezi) birinci basamaktir; randevu genellikle online veya telefonla alınır. Acil durumda 112 veya paivystys (acil servis). İşçi sagligi (tyoterveys) çalışanlar için ayrı hizmetir.\n\nEczane (apteekki) reçete ilaclarini verir; reçete (resepti) elektronik olarak doktor tarafından yazılır. Acil reçetesiz ilaç için eczacidan danışma alinabilir.',
      },
    ],
    terms: [
      {
        fi: 'TE-palvelut',
        tr: 'iş ve ekonomi hizmetleri',
      },
      {
        fi: 'poliisi',
        tr: 'polis',
      },
      {
        fi: 'karajaoikeus',
        tr: 'yerel mahkeme',
      },
      {
        fi: 'hallinto-oikeus',
        tr: 'idari mahkeme',
      },
      {
        fi: 'terveysasema',
        tr: 'sağlık merkezi',
      },
      {
        fi: 'apteekki',
        tr: 'eczane',
      },
    ],
    keyFacts: [
      'İş arayanlar TE-palvelut’a kayıt olur.',
      'Acil olmayan polis işleri için 0295 417 700.',
      'Acil durum numarası 112dir.',
      'Sağlık merkezi birinci basamak, acil servis acil durum icindir.',
    ],
    sources: [
      {
        label: 'TE-palvelut',
        url: 'https://tyomarkkinatori.fi',
        verified: '2026-12',
      },
      {
        label: 'Poliisi',
        url: 'https://poliisi.fi',
        verified: '2026-12',
      },
      {
        label: 'Suomi.fi - Sağlık',
        url: 'https://www.suomi.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-everyday-1',
    category: 'everyday',
    title: 'Kiralık Konut ve Komşuluk',
    content: [
      {
        heading: 'Kiralık ev bulma',
        body: 'Kiralık evler vuokraovi.com, Oikotie, ilmoitus panolari ve Facebook gruplarinda bulunur. Kira sözleşmesi (vuokrasopimus) yazılı yapılır; süre, kira, depozito ve fesih koşulları yazılıdır.\n\nDepozito (vuokravakuus) genellikle 1-3 aylık kiradır. Eve taşınmadan önce bir muayene (muuttotarkastus) yapin, hasarlari fotoğraf ile belgeleyin; çıkışta depozitonun kesilmesini onler.\n\nKira genellikle banka havalesiyle ödenir ve kiracı, odedigini belgelemelidir. Kira artisi sözleşmedeki koşullara göre yapılır.',
      },
      {
        heading: 'Komşuluk ve ev kuralları',
        body: 'Apartmanda sessizlik saatleri (hiljaisuus) genellikle 22:00-07:00 arasıdir. Ortak alanlar (porras, pesula, sauna) için bina kuralları (jarjestyssaanto) vardır; çamaşırhane ve sauna için sıra rezervasyonu yapılır.\n\nKomsuya selam vermek normdur: \'Paivaa\' veya \'Moi\'. Sorun olduğunda önce komsuyla konuşmak, sonra isletmeciye (isannointi) başvurmak onerilir.\n\nEv sigortası (kotivakuutus) kiracı için önemlidir; yangın, şu baskini ve hırsızlık gibi durumlari kapsar.',
      },
    ],
    terms: [
      {
        fi: 'vuokrasopimus',
        tr: 'kira sözleşmesi',
      },
      {
        fi: 'vuokravakuus',
        tr: 'depozito',
      },
      {
        fi: 'isannointi',
        tr: 'bina işletmecisi',
      },
      {
        fi: 'hiljaisuus',
        tr: 'sessizlik saati',
      },
      {
        fi: 'kotivakuutus',
        tr: 'ev sigortası',
      },
      {
        fi: 'muuttotarkastus',
        tr: 'taşınma muayenesi',
      },
    ],
    keyFacts: [
      'Kira sözleşmesi yazılı yapılır.',
      'Depozito genellikle 1-3 aylık kiradır.',
      'Sessizlik saatleri çoğunlukla 22:00-07:00.',
      'Ev sigortası kiracinin sorumlulugundadir.',
    ],
    sources: [
      {
        label: 'InfoFinland - Konut',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'Kilpailu- ja kuluttajavirasto',
        url: 'https://www.kkv.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-everyday-2',
    category: 'everyday',
    title: 'Banka, Dijital Hizmetler ve Kimlik',
    content: [
      {
        heading: 'Banka işlemleri',
        body: 'Finlandiya’da bankacılık güçlü dijital sistemlere dayanir. Banka hesabi açmak için kimlik belgesi ve Finlandiya’da kayıtlı ikamet gerekir. Banka kodu (verkkopankkitunnukset) birçok kamu hizmetine giriş için de kullanılır.\n\nBankacilikta güvenlik önemlidir: şifre ve kodlari kimseyle paylasmayin; telefonla arayan \'banka görevlisi\' bilgi isterse kapatip bankayi kendiniz arayin.\n\nKart ile ödeme yaygındır; bazı yerlerde yalnızca kart kabul edilir. Nakit kullanımı azalmistir.',
      },
      {
        heading: 'Dijital kamu hizmetleri',
        body: 'Suomi.fi üzerinden birçok kamu hizmeti tek yerden yurutulur: adres değişikliği, belgeler, izinler ve bildirimler. Giriş için banka kodu, mobil sertifika veya Suomi.fi kimligi gerekir.\n\nOmaKela, OmaVero, OmaMigri gibi kişisel hizmetler kendi işlemlerinizi takip etmenizi sağlar. Vahva tunnistautuminen (güçlü kimlik doğrulama) dijital hizmetlerin temelidir.\n\nDijital hizmetleri kullanamiyorsaniz kamu ofislerinde yüz yuze yardım ve telefon hizmetleri de vardır.',
      },
    ],
    terms: [
      {
        fi: 'verkkopankki',
        tr: 'internet bankacılığı',
      },
      {
        fi: 'suomi.fi',
        tr: 'kamu dijital hizmet portalı',
      },
      {
        fi: 'vahva tunnistautuminen',
        tr: 'güçlü kimlik doğrulama',
      },
      {
        fi: 'OmaKela',
        tr: 'Kela nin kişisel hizmeti',
      },
      {
        fi: 'tilisiirto',
        tr: 'banka havalesi',
      },
      {
        fi: 'maksukortti',
        tr: 'ödeme kartı',
      },
    ],
    keyFacts: [
      'Banka kodları (verkkopankki) kamu hizmetlerine girişte de kullanılır.',
      'Suomi.fi birçok hizmeti tek yerde toplar.',
      'Güçlü kimlik doğrulama dijital hizmetlerin temelidir.',
      'Şifre ve kodlar kimseyle paylaşılmaz.',
    ],
    sources: [
      {
        label: 'Suomi.fi',
        url: 'https://www.suomi.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland - Bankacılık',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-everyday-3',
    category: 'everyday',
    title: 'Geri Dönüşüm ve Çevre',
    content: [
      {
        heading: 'Evde atık ayırma',
        body: 'Finlandiya’da atık ayırma (lajittelu) normaldir ve bina kurallarına göre yapılır. Ayrı toplanan atıklar: sekajate (karışık atık), biojate (biyo atık), paperi (kâğıt), pahvi (karton), lasi (cam), metalli (metal) ve muovi (plastik).\n\nPil ve elektronik atık normal copa atilmaz; marketlerde ve atık noktalarinda ayrı kutular vardır. İlaç atıkları eczaneye iade edilir.\n\nDepozitolu siseler (pantillinen pullo) marketlerdeki otomatlara verilir ve depozito geri alınır.',
      },
      {
        heading: 'Çevre ve sürdürulebilirlik',
        body: 'Finlandiya 2035te karbon nötr olmayi hedefler. Enerji, ulaşım ve atık yönetimi bu hedefin parcasidir. Geri dönüşüm merkezleri (kierratyskeskus) ve ikinci el magazalar (kirpputori) yaygındır.\n\nŞu tasarrufu ve enerji tasarrufu teşvik edilir. Konutlarda ısıtma maliyeti yüksektir; kısa düş ve akıllı ısıtma onerilir.\n\nYerel çevre kuralları belediyeye göre değişebilir; oturdugunuz binanin atık talimatlarini (jateohje) okuyun.',
      },
    ],
    terms: [
      {
        fi: 'lajittelu',
        tr: 'atık ayırma',
      },
      {
        fi: 'biojate',
        tr: 'biyo atık',
      },
      {
        fi: 'muovi',
        tr: 'plastik',
      },
      {
        fi: 'kierratys',
        tr: 'geri dönüşüm',
      },
      {
        fi: 'kirpputori',
        tr: 'ikinci el pazarı',
      },
      {
        fi: 'hiilineutraali',
        tr: 'karbon nötr',
      },
    ],
    keyFacts: [
      'Atık ayırma bina kurallarına göre yapılır.',
      'Pil ve elektronik atık ayrı toplanir.',
      'Şişe depozitolari otomatlarda geri alınır.',
      'Finlandiya 2035 karbon nötr hedefi koymuştur.',
    ],
    sources: [
      {
        label: 'Ympäristöministeriö - Çevre bakanlığı',
        url: 'https://ym.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland - Çevre',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-everyday-4',
    category: 'everyday',
    title: 'Acil Durumlar ve Güvenlik',
    content: [
      {
        heading: '112 ve acil durumlar',
        body: 'Avrupa acil durum numarası 112 tüm acil durumlar için kullanılır: yangın, kaza, ciddi hastalık, suç. Arama ücretsizdir ve İngilizce hizmet mevcuttur.\n\nAramada siraya göre söyleyin: ne oldu, nerede oldu (adres, şehir), kaç kişi etkilendi, tehlikeli madde var mi. Telefonu kapatmayin; operatör yönlendirir.',
      },
      {
        heading: 'Diğer önemli numaralar ve güvenlik',
        body: 'Acil olmayan polis işleri: 0295 417 700. Myrkytystietokeskus (zehir danışma): 0800 147 111. Terveysneuvonta (sağlık danışması) numarası belediyeye göre değişir.\n\nKonutlarda duman dedektörü (palovaroitin) zorunludur; binada yangın merdiveni ve çıkış yolları öğrenilmelidir. Yangın söndürücü ve ilk yardım cantasi onerilir.\n\nKadinlara ve çocuklara yönelik şiddet durumunda turvakoti (sığınma evi) ve Naisten Linja destek hatti vardır. Acil tehlikede 112 arayin.',
      },
    ],
    terms: [
      {
        fi: 'hatanumero',
        tr: 'acil durum numarası',
      },
      {
        fi: 'palovaroitin',
        tr: 'duman dedektörü',
      },
      {
        fi: 'ensiapu',
        tr: 'ilk yardım',
      },
      {
        fi: 'turvakoti',
        tr: 'sığınma evi',
      },
      {
        fi: 'myrkytystietokeskus',
        tr: 'zehir danışma merkezi',
      },
      {
        fi: 'hatailmoitus',
        tr: 'acil durum bildirimi',
      },
    ],
    keyFacts: [
      'Acil numara 112’dir; arama ücretsizdir ve İngilizce destek vardır.',
      'Acil olmayan polis işleri 0295 417 700.',
      'Duman dedektörü konutlarda zorunludur.',
      'Zehir danışma 0800 147 111.',
    ],
    sources: [
      {
        label: '112 Suomi',
        url: 'https://112.fi',
        verified: '2026-12',
      },
      {
        label: 'Poliisi',
        url: 'https://poliisi.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-everyday-5',
    category: 'everyday',
    title: 'Toplu Taşıma ve Ulaşım',
    content: [
      {
        heading: 'Toplu taşıma kullanımı',
        body: 'Helsinki bölgesinde HSL, Tampere bölgesinde Nysse, Türkü bölgesinde Foli gibi yerel kurumlar toplu taşıma isletir. Bilet mobil uygulama, kart veya otomattan alınır.\n\nOtobuse on kapıdan binilir ve karta okutulur. Tramvay ve metroda da benzer sistem vardır. Bilet denetimi (lipputarkastus) yapılır; biletsiz yolculuk ceza demektir.\n\nŞehirler arası ulasimda VR trenleri, Matkahuolto otobusleri ve OnniBus kullanılır. Tren bileti genellikle vr.fi üzerinden alınır.',
      },
      {
        heading: 'Bisiklet, araba ve kışlar',
        body: 'Finlandiya bisiklet ülkesidir: şehirlerde ayrı bisiklet yolları vardır. Bisiklet isiklari ve el isareti kullanılır; kask çocuklar için önemlidir.\n\nAraba kullanımı için ehliyet (ajokortti) ve araç sigortası (liikennevakuutus) zorunludur. Park ücretleri sehre göre değişir; park uygulamalari yaygındır. Kişin kış lastiği zorunludur.\n\nFinlandiya’da mesafeler uzundur; tren ve otobüs saatlerini önceden kontrol etmek zaman kazandirir.',
      },
    ],
    terms: [
      {
        fi: 'joukkoliikenne',
        tr: 'toplu taşıma',
      },
      {
        fi: 'lippu',
        tr: 'bilet',
      },
      {
        fi: 'lipputarkastus',
        tr: 'bilet denetimi',
      },
      {
        fi: 'ajokortti',
        tr: 'ehliyet',
      },
      {
        fi: 'liikennevakuutus',
        tr: 'trafik sigortası',
      },
      {
        fi: 'pyoratieliu',
        tr: 'bisiklet yolu',
      },
    ],
    keyFacts: [
      'Bilet uygulamadan, karttan veya otomattan alınır.',
      'Biletsiz yolculuk cezaya tabidir.',
      'Şehirler arası trenler VR tarafından isletilir.',
      'Araç sigortası ve kış lastiği zorunludur.',
    ],
    sources: [
      {
        label: 'HSL - Helsinki bölgesi ulaşım',
        url: 'https://www.hsl.fi',
        verified: '2026-12',
      },
      {
        label: 'VR - Demiryolları',
        url: 'https://www.vr.fi',
        verified: '2026-12',
      },
      {
        label: 'InfoFinland - Ulaşım',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
    ],
  },
  {
    id: 'ct-everyday-6',
    category: 'everyday',
    title: 'Sağlık Randevusu ve Eczane',
    content: [
      {
        heading: 'Sağlık hizmetine başvuru',
        body: 'Sağlık merkezine (terveysasema) başvuru genellikle online (Omaolo, paikallinen ajanvaraus) veya telefonla yapılır. Acil durumda 112 veya paivystys (acil servis) kullanılır; acil servise gitmeden önce 116117 numaralı sağlık danışma hattini aramak onerilir.\n\nRandevuya kimlik belgesi ve Kela kartı ile gidin. Tercüman (tulkki) gerekirse randevu alirken bildirin; tercüman hizmeti genellikle ücretsizdir.\n\nReçete (resepti) elektronik yazılır ve eczanede kimlik numarası ile görülür.',
      },
      {
        heading: 'Eczane ve acil ilaç',
        body: 'Apteekki reçeteli ve reçetesiz ilaç satar. Reçetesiz ağrı kesici ve soğuk alginligi ilaclari eczacidan alinabilir. Eczacı ilaç etkilesimi hakkında danışma verir.\n\nGece açık eczane (yopaivystys) büyük şehirlerde vardır. İlaç fiyatlarinda Kela geri ödemesi otomatik uygulanır; yıllık ust sinir (vuosiomavastuu) asildiginda ek indirim vardır.\n\nSağlık bilgileri gizlidir; doktor ve personel gizlilik yukumlulugune tabidir.',
      },
    ],
    terms: [
      {
        fi: 'terveysasema',
        tr: 'sağlık merkezi',
      },
      {
        fi: 'ajanvaraus',
        tr: 'randevu alma',
      },
      {
        fi: 'tulkki',
        tr: 'tercüman',
      },
      {
        fi: 'resepti',
        tr: 'reçete',
      },
      {
        fi: 'apteekki',
        tr: 'eczane',
      },
      {
        fi: 'paivystys',
        tr: 'acil servis / nöbet',
      },
    ],
    keyFacts: [
      'Randevu online veya telefonla alınır.',
      'Tercüman hizmeti istenebilir ve genellikle ücretsizdir.',
      'Reçete elektroniktir; eczanede kimlikle görülür.',
      'Sağlık bilgileri gizlilik altındadır.',
    ],
    sources: [
      {
        label: 'InfoFinland - Sağlık',
        url: 'https://www.infofinland.fi',
        verified: '2026-12',
      },
      {
        label: 'Kela - İlaç geri ödemesi',
        url: 'https://www.kela.fi',
        verified: '2026-12',
      },
    ],
  },
]
