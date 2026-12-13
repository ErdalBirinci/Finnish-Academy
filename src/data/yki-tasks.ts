import type { ProductionTask } from '../types'

// YKI yazma ve konusma bolumleri icin serbest uretim gorevleri.
// Bu gorevler resmi YKI gorevi degildir; bicim ve olcut pratiği icindir.

export interface ExamProductionSet {
  examId: string
  writing: ProductionTask[]
  speaking: ProductionTask[]
}

export const examProductionSets: ExamProductionSet[] = [
  {
    examId: 'yki-basic',
    writing: [
      {
        id: 'bw-1',
        skill: 'writing',
        title: 'Arkadaşa kısa mesaj',
        promptTr:
          'Yeni evine taşındın. Arkadaşına kısa bir mesaj yaz: yeni adresini söyle, cumartesi kahve içmeye davet et. 30–50 kelime yeterli.',
        minWords: 30,
        maxWords: 60,
        checklist: [
          'Selamlama ve vedalaşma var.',
          'Yeni ev veya adres anlatılıyor.',
          'Davet açık bir cümleyle yapılıyor.',
          'Cümleler kısa ve anlaşılır.',
        ],
        modelAnswerFi:
          'Hei Milla! Muutin uuteen asuntoon. Osoite on Koulukatu 5. Asunto on pieni mutta valoisa. Tule lauantaina kahville kello kaksi. Minulla on uusi kahvinkeitin. Nähdään! Terveisin Emre',
        modelAnswerTr:
          'Selam Milla! Yeni eve taşındım. Adres Koulukatu 5. Ev küçük ama aydınlık. Cumartesi saat ikide kahveye gel. Yeni kahve makinem var. Görüşürüz! Selamlar Emre',
      },
      {
        id: 'bw-2',
        skill: 'writing',
        title: 'Ev sahibine kısa bildirim',
        promptTr:
          'Mutfak musluğu akıyor. Ev sahibine kısa bir mesaj yaz: sorunu anlat, ne zaman gelebileceğini sor. 30–50 kelime.',
        minWords: 30,
        maxWords: 60,
        checklist: [
          'Sorun tek cümleyle anlatılıyor.',
          'Uygun bir zaman öneriliyor.',
          'Kibar bir kapanış var.',
        ],
        modelAnswerFi:
          'Hei, keittiön hana vuotaa. Vesi tulee hanan alle, vaikka hana on kiinni. Voitko tulla katsomaan asiaa? Olen kotona maanantaina ja tiistaina kello 17 jälkeen. Kiitos! Emre',
        modelAnswerTr:
          'Merhaba, mutfak musluğu akıyor. Musluk kapalı olsa da su altına geliyor. Bakmaya gelebilir misin? Pazartesi ve salı 17’den sonra evdeyim. Teşekkürler! Emre',
      },
    ],
    speaking: [
      {
        id: 'bs-1',
        skill: 'speaking',
        title: 'Kendini tanıt',
        promptTr:
          'Kendini tanıt: adın, nerede yaşadığın, ne iş yaptığın ve Finceyi neden öğrendiğin. Yaklaşık 45 saniye konuş.',
        checklist: [
          'Ad ve yaşadığı yer söylendi.',
          'İş veya okul söylendi.',
          'Fince öğrenme nedeni söylendi.',
          'Cümleler anlaşılır ve akıcı.',
        ],
        modelAnswerFi:
          'Minä olen Emre. Asun Helsingissä. Työskentelen varastossa. Opiskelen suomea, koska haluan puhua työkavereiden kanssa ja haluan suorittaa YKI-kokeen. Perheeni asuu Turkissa, mutta minä asun Suomessa. Minulla on kaksi lasta.',
        modelAnswerTr:
          'Ben Emre. Helsinki’de yaşıyorum. Depoda çalışıyorum. Fince öğreniyorum çünkü iş arkadaşlarımla konuşmak ve YKI sınavına girmek istiyorum. Ailem Türkiye’de, ben Finlandiya’da yaşıyorum. İki çocuğum var.',
      },
      {
        id: 'bs-2',
        skill: 'speaking',
        title: 'Kafede sipariş',
        promptTr:
          'Kafedesin. Kahve ve bir simit istiyorsun. Fiyatı soruyor ve kartla ödüyorsun. Kısa bir diyalog kur.',
        checklist: [
          'Sipariş açıkça söylendi.',
          'Fiyat soruldu.',
          'Ödeme yöntemi söylendi.',
          'Kibar ifadeler kullanıldı.',
        ],
        modelAnswerFi:
          'Hei! Yksi kahvi ja yksi korvapuusti, kiitos. Paljonko se maksaa? Käykö kortti? Kiitos, hyvää päivää!',
        modelAnswerTr: 'Merhaba! Bir kahve ve bir tarçınlı rulo, lütfen. Ne kadar? Kart olur mu? Teşekkürler, iyi günler!',
      },
    ],
  },
  {
    examId: 'yki-intermediate',
    writing: [
      {
        id: 'iw-1',
        skill: 'writing',
        title: 'Kela’ya e-posta',
        promptTr:
          'Kela’ya başvurunun durumunu soran kısa ve resmî bir e-posta yaz. Başvuru tarihini ve konuyu belirt, ne zaman cevap alacağını sor. 60–90 kelime.',
        minWords: 60,
        maxWords: 110,
        checklist: [
          'Resmî selamlama ve kapanış var.',
          'Başvuru konusu ve tarihi yazılı.',
          'Soru açık ve tek anlamlı.',
          'Kibar ve kısa cümleler kullanıldı.',
        ],
        modelAnswerFi:
          'Hyvä Kela,\n\nLähetin opintotukihakemukseni 12.3. ja sain vastaanottovahvistuksen samana päivänä. Hakemukseni tilasta ei ole tullut uutta tietoa. Haluaisin kysyä, onko hakemukseni käsittely edennyt ja milloin päätös on arviolta valmis.\n\nMinulla on kaikki tarvittavat liitteet toimitettu. Voin toimittaa lisätietoja pyydettäessä.\n\nYstävällisin terveisin\nEmre Yılmaz\n040 123 4567',
        modelAnswerTr:
          'Sayın Kela,\n\nÖğrenim yardımı başvurumu 12.3’te gönderdim ve aynı gün teslim onayı aldım. Başvurumun durumu hakkında yeni bilgi gelmedi. Başvurumun işleme alınıp alınmadığını ve kararın yaklaşık ne zaman hazır olacağını sormak istiyorum.\n\nGerekli tüm ekleri teslim ettim. İstenirse ek bilgi gönderebilirim.\n\nSaygılarımla\nEmre Yılmaz\n040 123 4567',
      },
      {
        id: 'iw-2',
        skill: 'writing',
        title: 'Görüş yazısı: uzaktan çalışma',
        promptTr:
          'İş yerinde uzaktan çalışma hakkında kısa bir görüş yazısı yaz. Bir avantaj, bir dezavantaj ve kendi önerini belirt. 80–120 kelime.',
        minWords: 80,
        maxWords: 140,
        checklist: [
          'Görüş ilk paragrafta belli.',
          'Bir avantaj örnekle anlatıldı.',
          'Bir dezavantaj örnekle anlatıldı.',
          'Sonda öneri var.',
          'Bağlaçlar kullanıldı (koska, mutta, lisäksi).',
        ],
        modelAnswerFi:
          'Mielestäni etätyö sopii moniin töihin, mutta se ei sovi kaikille. Etätyön suurin etu on aika. Kun työmatka jää pois, työntekijä voi käyttää ajan perheeseen tai lepoon. Lisäksi työrauha on usein parempi kuin toimistossa.\n\nToisaalta etätyö voi tehdä työstä yksinäistä. Uudet työntekijät oppivat hitaammin, koska he eivät kuule kollegoiden keskusteluja. Myös työn ja vapaa-ajan raja hämärtyy helposti.\n\nEhdotan, että työpaikalla on kaksi etäpäivää viikossa ja kolme päivää toimistossa. Silloin työntekijä saa keskittyä rauhassa ja tiimi tapaa säännöllisesti.',
        modelAnswerTr:
          'Bence uzaktan çalışma birçok işe uyar, ama herkese uymaz. En büyük avantajı zamandır. Yol süresi kalkınca çalışan bu zamanı ailesine veya dinlenmeye ayırabilir. Ayrıca ofise göre çalışma huzuru genelde daha iyidir.\n\nÖte yandan uzaktan çalışma işi yalnızlaştırabilir. Yeni çalışanlar daha yavaş öğrenir çünkü iş arkadaşlarının konuşmalarını duymazlar. İş ile boş zaman arasındaki sınır da kolayca belirsizleşir.\n\nİş yerinde haftada iki uzaktan gün ve üç ofis günü olmasını öneriyorum. Böylece çalışan sakin çalışır ve ekip düzenli buluşur.',
      },
    ],
    speaking: [
      {
        id: 'is-1',
        skill: 'speaking',
        title: 'İş gününü anlat',
        promptTr:
          'Bir iş gününü anlat: saat kaçta başlıyorsun, neler yapıyorsun, kiminle çalışıyorsun. Yaklaşık 1 dakika konuş.',
        checklist: [
          'Başlama saati söylendi.',
          'En az üç iş görevi sayıldı.',
          'Çalışma arkadaşlarından söz edildi.',
          'Geçmiş zaman veya geniş zaman doğru kullanıldı.',
        ],
        modelAnswerFi:
          'Aloitan työn yleensä kello seitsemän. Ensin tarkistan päivän tilaukset ja järjestän varaston. Sitten puran kuorman ja merkitsen tuotteet järjestelmään. Työskentelen kolmen kollegan kanssa. Meillä on yhteinen tauko kello kymmenen. Iltapäivällä teen lähetyksiä ja vastaan asiakkaiden puheluihin. Työ loppuu kello kolme.',
        modelAnswerTr:
          'İşe genelde saat yedide başlıyorum. Önce günün siparişlerini kontrol ediyorum ve depoyu düzenliyorum. Sonra yükü indiriyorum ve ürünleri sisteme işliyorum. Üç iş arkadaşıyla çalışıyorum. Saat onda ortak molamız var. Öğleden sonra sevkiyat yapıyorum ve müşteri telefonlarına bakıyorum. İş saat üçte bitiyor.',
      },
      {
        id: 'is-2',
        skill: 'speaking',
        title: 'Toplu taşıma görüşü',
        promptTr:
          'Yaşadığın şehirde toplu taşıma hakkında görüşünü söyle: ne iyi, ne kötü, ne değişmeli? Yaklaşık 1 dakika.',
        checklist: [
          'Bir olumlu nokta söylendi.',
          'Bir olumsuz nokta söylendi.',
          'Bir öneri verildi.',
          'Görüş ifadeleri kullanıldı (mielestäni, minun mielestä).',
        ],
        modelAnswerFi:
          'Minun mielestäni Helsingin joukkoliikenne toimii melko hyvin. Junat ja raitiovaunut ovat yleensä täsmällisiä, ja matka keskustaan on nopea. Liput ovat kuitenkin melko kalliita, varsinkin jos matkustaa joka päivä. Lisäksi ruuhka-aikaan bussit ovat täynnä.\n\nEhdotan, että lippujen hintoja lasketaan opiskelijoille ja että vuoroja lisätään aamulla. Myös pyöräparkkeja pitäisi olla enemmän asemilla.',
        modelAnswerTr:
          'Bence Helsinki toplu taşıması oldukça iyi çalışıyor. Trenler ve tramvaylar genelde zamanında ve merkeze yolculuk hızlı. Ancak biletler oldukça pahalı, özellikle her gün yolculuk yapılırsa. Ayrıca yoğun saatlerde otobüsler dolu.\n\nBilet fiyatlarının öğrenciler için düşürülmesini ve sabah seferlerinin artırılmasını öneriyorum. İstasyonlarda daha çok bisiklet parkı da olmalı.',
      },
    ],
  },
  {
    examId: 'yki-advanced',
    writing: [
      {
        id: 'aw-1',
        skill: 'writing',
        title: 'Resmî şikâyet',
        promptTr:
          'Kiraladığın evde ısıtma iki haftadır çalışmıyor. Ev sahibine resmî bir şikâyet yaz: durumu, yaptığın bildirimleri ve talebini belirt. 120–160 kelime.',
        minWords: 120,
        maxWords: 190,
        checklist: [
          'Konu satırı açık.',
          'Olaylar tarih sırasıyla anlatıldı.',
          'Önceki bildirimler belirtildi.',
          'Somut bir talep ve süre var.',
          'Resmî ama ölçülü dil kullanıldı.',
        ],
        modelAnswerFi:
          'Aihe: Lämmityksen toimintahäiriö, Asunto Oy Kuusitie 4 B 12\n\nHyvä vastaanottaja,\n\nVuokra-asuntoni lämmitys on ollut pois päältä 14.11. alkaen. Asunnon lämpötila on ollut noin 16 astetta, ja kylmyys vaikeuttaa arkea sekä työntekoa.\n\nIlmoitin asiasta ensimmäisen kerran 15.11. puhelimitse ja uudelleen 18.11. sähköpostilla. Kummastakaan ilmoituksesta ei ole tullut korjausaikataulua. Olen myös valokuvannut lämpömittarin ja lähettänyt kuvan viestin liitteenä.\n\nPyydän, että lämmitys korjataan 5.12. mennessä. Jos korjausta ei tehdä, pyydän kirjallista selvitystä ja hyvitystä vuokrasta siltä ajalta, jona asunto ei ole ollut asianmukaisessa kunnossa.\n\nToivon pikaista vastausta sähköpostitse.\n\nYstävällisin terveisin\nEmre Yılmaz\n040 123 4567\nemre.yilmaz@example.com',
        modelAnswerTr:
          'Konu: Isıtma arızası, Kuusitie 4 B 12\n\nSayın yetkili,\n\nKiraladığım dairede ısıtma 14.11’den beri kapalı. Daire sıcaklığı yaklaşık 16 derece ve soğuk günlük yaşamı ve çalışmayı zorlaştırıyor.\n\nDurumu ilk kez 15.11’de telefonla, ikinci kez 18.11’de e-postayla bildirdim. İki bildirime de onarım takvimi verilmedi. Ayrıca termometreyi fotoğraflayıp görseli mesaja ekledim.\n\nIsıtmanın 5.12’ye kadar onarılmasını rica ediyorum. Onarım yapılmazsa yazılı açıklama ve dairenin uygun durumda olmadığı dönem için kira indirimi talep ediyorum.\n\nHızlı bir e-posta yanıtı bekliyorum.\n\nSaygılarımla\nEmre Yılmaz\n040 123 4567\nemre.yilmaz@example.com',
      },
      {
        id: 'aw-2',
        skill: 'writing',
        title: 'Görüş yazısı: şehirleşme',
        promptTr:
          'Küçük kasabaların boşalması ve büyük şehirlerin büyümesi hakkında görüş yazısı yaz. İki sonucu tartış ve bir çözüm öner. 150–200 kelime.',
        minWords: 150,
        maxWords: 230,
        checklist: [
          'Giriş, gövde ve sonuç yapısı var.',
          'En az iki sonuç tartışıldı.',
          'Karşı görüşe kısa yanıt verildi.',
          'Somut bir çözüm önerildi.',
          'Bağlaçlar ve ortaçlar kullanıldı.',
        ],
        modelAnswerFi:
          'Viime vuosikymmeninä monet pienet kunnat ovat menettäneet asukkaita, kun taas kasvukeskukset ovat laajentuneet nopeasti. Kehitys tuo mukanaan sekä mahdollisuuksia että ongelmia, eikä kumpaakaan voi sivuuttaa.\n\nEnsimmäinen seuraus on palvelujen heikkeneminen. Kun asukkaita on vähemmän, kouluja ja terveysasemia suljetaan, ja jäljelle jäävien on matkustettava kauas arjen asioiden vuoksi. Toinen seuraus on asuntopula kasvukeskuksissa: vuokrat nousevat ja nuorten on vaikea löytää kohtuuhintaista asuntoa.\n\nJotkut väittävät, että muutto on yksilön vapaa valinta eikä siihen pidä puuttua. Tämä pitää osittain paikkansa, mutta valintaan vaikuttavat myös työpaikat ja palvelut, joihin yksilö ei voi itse vaikuttaa.\n\nRatkaisuksi ehdotan hajautettua etätyötä ja parempia liikenneyhteyksiä. Jos työ on mahdollista tehdä etänä ja junayhteys toimii, perheet voivat jäädä pienemmille paikkakunnille. Samalla valtion tulisi tukea vuokra-asuntojen rakentamista kasvukeskuksissa.\n\nYhteenvetona: muuttoliike ei ole itsessään hyvä tai huono asia. Ratkaisevaa on, että päätöksentekijät reagoivat ajoissa palveluihin ja asumiseen.',
        modelAnswerTr:
          'Son yıllarda birçok küçük belediye nüfus kaybetti, büyüme merkezleri ise hızla genişledi. Bu gelişme hem fırsatlar hem sorunlar getiriyor ve ikisi de göz ardı edilemez.\n\nİlk sonuç hizmetlerin zayıflaması. Nüfus azalınca okullar ve sağlık merkezleri kapanıyor, kalanlar günlük işler için uzağa gitmek zorunda kalıyor. İkinci sonuç büyüme merkezlerinde konut sıkıntısı: kiralar yükseliyor ve gençler uygun fiyatlı konut bulmakta zorlanıyor.\n\nBazıları taşınmanın bireyin özgür seçimi olduğunu ve buna karışılmaması gerektiğini söylüyor. Bu kısmen doğru, ama seçimi bireyin etkileyemediği işler ve hizmetler de belirliyor.\n\nÇözüm olarak dağıtık uzaktan çalışma ve daha iyi ulaşım bağlantıları öneriyorum. İş uzaktan yapılabiliyorsa ve tren bağlantısı çalışıyorsa aileler daha küçük yerlerde kalabilir. Aynı zamanda devlet büyüme merkezlerinde kiralık konut yapımını desteklemeli.\n\nÖzetle: göç kendi başına iyi ya da kötü değildir. Belirleyici olan, karar vericilerin hizmetlere ve konuta zamanında tepki vermesidir.',
      },
    ],
    speaking: [
      {
        id: 'as-1',
        skill: 'speaking',
        title: 'Toplantıda öneri sun',
        promptTr:
          'İş yerinde bir toplantıdasın. Depo düzenini iyileştirmek için bir öneri sun: sorun, öneri ve beklenen sonuç. Yaklaşık 1 dakika.',
        checklist: [
          'Sorun tek cümleyle tanımlandı.',
          'Öneri adımlarla anlatıldı.',
          'Beklenen sonuç söylendi.',
          'Resmî ama doğal bir ton kullanıldı.',
        ],
        modelAnswerFi:
          'Haluaisin nostaa esille yhden ongelman. Tavaroiden etsiminen kestää usein kauan, koska hyllyt on järjestetty tuotemerkin mukaan eikä tilausmäärän mukaan.\n\nEhdotan, että siirrymme ABC-luokitteluun. Ensin kartoitamme, mitkä tuotteet lähtevät useimmin. Sen jälkeen siirrämme nopeasti liikkuvat tuotteet lähelle lastausovea. Lopuksi päivitämme hyllykartat ja koulutamme henkilöstön.\n\nArvioin, että keräilyaika lyhenee noin viidenneksellä ja virheet vähenevät. Voimme kokeilla järjestelyä yhdellä käytävällä ensi kuussa ja mitata tuloksen.',
        modelAnswerTr:
          'Bir sorunu gündeme getirmek istiyorum. Ürünleri bulmak sık sık uzun sürüyor çünkü raflar sipariş miktarına göre değil markaya göre düzenlenmiş.\n\nABC sınıflandırmasına geçmemizi öneriyorum. Önce hangi ürünlerin en sık gittiğini belirleriz. Sonra hızlı giden ürünleri yükleme kapısına yakın taşırız. Son olarak raf haritalarını günceller ve personeli eğitiriz.\n\nToplama süresinin yaklaşık beşte bir kısalacağını ve hataların azalacağını tahmin ediyorum. Gelecek ay bir koridorda deneyip sonucu ölçebiliriz.',
      },
      {
        id: 'as-2',
        skill: 'speaking',
        title: 'Karşı görüşe yanıt',
        promptTr:
          'Bir toplantıda meslektaşın "uzaktan çalışma verimliliği düşürür" dedi. Kibar bir şekilde karşı görüşünü söyle ve bir uzlaşma öner.',
        checklist: [
          'Karşı görüş kibar bir dille kabul edildi.',
          'Kendi görüşün örnekle desteklendi.',
          'Bir uzlaşma önerildi.',
          'Söz kesmeden, sakin bir ton kullanıldı.',
        ],
        modelAnswerFi:
          'Ymmärrän huolesi, ja olen osittain samaa mieltä. Jos tiimi ei tapaa koskaan, tiedonkulku kärsii varmasti.\n\nMeidän tiimissämme etäpäivät kuitenkin toimivat, koska tehtävät ovat selkeitä ja raportoimme niistä joka aamu. Viime kuussa käsittelimme etänä enemmän tilauksia kuin toimistossa.\n\nEhdotan kompromissia: kaksi etäpäivää viikossa ja yhteinen toimistopäivä keskiviikkona. Silloin jokainen tietää, milloin tiimi on samassa paikassa. Kokeillaan kuukausi ja katsotaan luvut yhdessä.',
        modelAnswerTr:
          'Endişenizi anlıyorum ve kısmen aynı fikirdeyim. Ekip hiç buluşmazsa bilgi akışı kesinlikle zarar görür.\n\nAncak bizim ekibimizde uzaktan günler işe yarıyor çünkü görevler net ve her sabah rapor veriyoruz. Geçen ay uzaktan ofistekinden daha çok sipariş işledik.\n\nBir uzlaşma öneriyorum: haftada iki uzaktan gün ve çarşamba ortak ofis günü. Böylece herkes ekibin ne zaman aynı yerde olduğunu bilir. Bir ay deneyip sayılara birlikte bakalım.',
      },
    ],
  },
]

export function productionTasksFor(examId: string, skill: 'writing' | 'speaking'): ProductionTask[] {
  const set = examProductionSets.find((row) => row.examId === examId)
  return set ? set[skill] : []
}
