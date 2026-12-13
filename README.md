# Finnish Academy

Türkçe konuşanlar için Fince öğrenme ve Finlandiya toplumu hazırlık platformu.
A0'dan C2'ye dilbilgisi, kelime, dinleme, okuma, konuşma, yazma, YKI denemeleri ve
vatandaşlık bilgisi tek uygulamada.

## Canlı demo

https://erdalbirinci.github.io/Finnish-Academy/

GitHub Pages yalnızca statik dosyaları çalıştırır. Bu nedenle AI öğretmen ve
yönetici içerik sunucusu orada kapalıdır; uygulama paketlenen içerikle çalışır.

Yayın otomatiktir: `main` dalına her push'ta `.github/workflows/deploy-pages.yml`
siteyi derler ve GitHub Pages'e gönderir. Ayrı bir yayın dalı yoktur.

## Hızlı başlangıç

```bash
npm install
npm run dev        # http://127.0.0.1:5173
```

Üretim:

```bash
npm run build      # dist/
npm run server     # http://127.0.0.1:8787 (statik dosyalar + /api/tutor)
```

Demo hesaplar (ilk açılışta otomatik oluşturulur):

| Rol | E-posta | Şifre |
| --- | --- | --- |
| Öğrenci | demo@finnishacademy.fi | demo1234 |
| Yönetici | admin@finnishacademy.fi | admin1234 |

> Tarayıcı `crypto.subtle` kullandığı için uygulamayı `127.0.0.1` veya `localhost`
> üzerinden açın. LAN IP'si ile açıldığında hesap oluşturma çalışmaz.

## İçerik envanteri

`npm run validate` ile doğrulanır (0 hata):

| Modül | Adet |
| --- | --- |
| Dilbilgisi dersi | 45 (270 alıştırma) |
| Kelime | 480 / 30 konu |
| Dinleme | 26 kayıt (130 soru) |
| Okuma | 28 metin (140 soru) |
| Konuşma senaryosu | 24 (148 tur) |
| Yazma görevi | 22 (model cevaplı) |
| YKI denemesi | 3 (80 görev, 4 beceri) |
| Vatandaşlık konusu | 30 |
| Vatandaşlık sorusu | 1014 (500 elle yazılmış + 514 konu içeriğinden üretilen) |
| Hâl alıştırması | 61 soruluk havuz (10 soruluk oturum) |
| Başarı (rozet) | 12 |

Tüm eğitim içeriği `src/data/*.ts` dosyalarında, uygulama mantığından ayrı tutulur
ve `src/types.ts` sözleşmesine uyar. Yeni ders eklemek için veri dosyasına kayıt
eklemek yeterlidir; React bileşeni değiştirilmez.

## Mimari

```
src/
  types.ts            # içerik ve kullanıcı verisi sözleşmesi
  data/               # ders, kelime, sınav, vatandaşlık içeriği
  lib/
    storage.ts        # hesap + ilerleme deposu (localStorage adaptörü), PBKDF2 hash
    store.tsx         # React context: oturum, XP, seri, rozet, ilerleme
    srs.ts            # Leitner aralıklı tekrar, benzerlik, karıştırma
    examPlan.ts       # YKI tarihine göre günlük odak planı
    writing.ts        # kural tabanlı yazma analizi (AI değil)
    tutor.ts          # AI istemcisi (/api/tutor)
    speech.ts         # tarayıcı TTS (fi-FI) ve STT sarmalayıcıları
    stats.ts          # puan, öneri, zayıf alan hesapları
  components/         # Layout, Quiz, AudioPlayer, UI kit
  pages/              # 15 ekran
server/index.mjs      # statik sunucu + AI proxy (anahtar yalnızca sunucuda)
```

### AI öğretmen

Anahtar istemciye gömülmez. Sunucuda ayarlanır:

```bash
cp .env.example .env      # AI_API_KEY, AI_BASE_URL, AI_MODEL
npm run build && npm run server
```

`AI_API_KEY` yoksa `/api/tutor` 503 döner ve arayüz bunu açıkça söyler; sahte AI
cevabı üretilmez. Öğretmen sayfasındaki çevrimdışı rehber, gerçek ders içeriğinde
arama yapar ve AI olmadığını belirtir.

### Konuşma ve telaffuz

- Sesli okuma: tarayıcının `speechSynthesis` API'si, `fi-FI` ses paketi.
  Paket yoksa arayüz uyarı gösterir ve hız 0.65x'e alınabilir.
- Konuşma tanıma: `SpeechRecognition`, `fi-FI`. Üretilen metin örnek cevapla
  karşılaştırılır ve **tahmini benzerlik** puanı verilir. Bu puan telaffuzun
  resmî değerlendirmesi değildir; arayüz bunu her yerde belirtir.

### Veri ve gizlilik

- Hesaplar ve ilerleme bu cihazda (localStorage) saklanır. Şifreler
  PBKDF2-SHA256 (120.000 tur, kullanıcıya özel tuz) ile özetlenir.
- Ayarlar sayfasından tek hesabın veya tüm hesapların JSON yedeği alınır;
  ilerleme sıfırlama ve hesap silme yapılır. Her hesabın verisi ayrı anahtarda
  tutulur; oturum değişince yalnızca o hesabın verisi yüklenir.
- Kullanıcı kayıtları başka kullanıcılara gösterilmez; yönetici paneli yalnızca
  ad/e-posta/rol listesini gösterir.
- Bulut servisi, veritabanı sunucusu veya üçüncü taraf hesap sistemi yoktur.
  Firebase, Supabase ve benzeri bağımlılıklar kaldırılmıştır. Cihaz değiştirmek
  için JSON yedeğini indirip yeni cihazda geri yükleyin.

## Testler

```bash
npm run validate   # içerik bütünlüğü: id tekilliği, cevap/seçenek tutarlılığı, sayılar
npm run build      # TypeScript + üretim derlemesi
```

Birim testleri: `npm test` (Vitest, 211 test). Yedek doğrulama, hesap ayrımı, çok
hesaplı yedek, otomatik kopyalar, depolama onarımı, erişilebilirlik, Anki/CSV,
odak sayacı, seri dondurma, hata zamanlaması ve sınav planı test edilir.
Tarayıcı uçtan uca testi yoktur.

## Öne çıkan araçlar

- **Sınav planı:** Ayarlar'dan YKI tarihini girin. Pano, kalan güne göre evre,
  günlük üç odak ve haftalık dakika hedefi gösterir.
- **Hâl alıştırmaları:** `/hallinnat` adresinde 10 soruluk hâl çekimi oturumu;
  her cevaptan sonra Türkçe açıklama.
- **Tüm sesleri indir:** Dinleme sayfasından 12 kaydı tek işlemde cihaza alın;
  ilerleme, iptal ve toplu silme vardır.
- **Kaynaklar:** Her vatandaşlık konusunda resmî bağlantılar ve varsa gözden
  geçirme tarihi görünür.
- **Yazdırılabilir kâğıt:** Dilbilgisi dersinde ve kelime konusunda "Yazdır"
  düğmesi; cevap anahtarı isteğe bağlıdır.
- **Tüm hesapların yedeği:** Ayarlar'dan bu cihazdaki bütün hesaplar tek JSON
  dosyasına indirilir. Geri yükleme birleştirir (mevcut şifreler korunur, daha
  çok XP biriktiren veri tutulur) veya dosyadaki hesaplarla değiştirir.
- **Otomatik kopyalar:** Son 5 sürüm kendiliğinden tutulur (günde en fazla bir,
  ayrıca sıfırlama ve yedek yüklemeden önce). Ayarlar'dan tarih seçip geri dönülür.
- **Depolama sağlığı:** Kullanılan alan, kota yüzdesi ve bozuk kayıtlar görünür;
  bozuk kayıt onarılmadan önce karantinaya kopyalanır.
- **Fince yazma yardımcısı:** Yazma ve öğretmen ekranlarında ä ö å š ž düğmeleri
  imleci bozmadan harf ekler.
- **Erişilebilirlik:** Yazı boyutu (normal/büyük/çok büyük), yüksek karşıtlık ve
  hareketi azaltma seçenekleri.
- **Anki / CSV:** Kelime sayfasında `fi;tr;ornek` biçiminde içe ve dışa aktarma.
- **Odak zamanlayıcısı:** Üst çubukta 15/25/45 dakikalık oturum; bitince istenirse
  günlük oturuma eklenir.
- **Aralıklı tekrar:** Hata defteri SM-2 benzeri aralık kullanır; vatandaşlık
  soruları için ayrı Leitner tekrarı vardır. Her konu başlığından hedefli tekrar
  oturumu başlatılır.
- **Fiil çekimi laboratuvarı:** `/fiil-cekimleri` adresinde fiil tipleri 1–6,
  kişi ekleri, geçmiş zaman ve olumsuz çekim için 67 soruluk havuz; 10 soruluk
  oturum ve Türkçe açıklama.
- **YKI üretim görevleri:** Yazma ve konuşma bölümleri artık çoktan seçmeli
  değil. Yazmada serbest metin yerel olarak değerlendirilir; konuşmada 60 saniye
  kayıt, kontrol listesi ve örnek cevap vardır.
- **Beceri düzeyi:** YKI raporu her beceriyi 1–6 düzeyine çevirir ve vatandaşlık
  için yaygın B1 (3) eşiğini gösterir.
- **Bağlam kartları:** Kelime sayfasında örnek cümlede boşluk doldurma oturumu.
- **Aktarım kodu:** Ayarlar'dan ilerleme tek metin koda yazılır; isteğe bağlı
  şifre ile AES-GCM kullanılır. Telefon ile bilgisayar arasında bulut gerekmez.
- **Haftalık paylaşım kartı:** İlerleme sayfası haftalık özeti PNG olarak indirir.
- **Seviye belgesi:** `/sertifika` adresinde yazdırılabilir çalışma belgesi.
- **Hızlı kurulum:** İlk açılışta hedef, sınav tarihi ve seviye üç adımda sorulur.
- **Sorun bildir:** Her alıştırmanın altında içerik bildirimi; kayıt cihazda tutulur,
  GitHub konusu taslağı açılabilir.
- **Telaffuz geri bildirimi:** Konuşulan metin kelime kelime karşılaştırılır;
  eksik ve yakın kelimeler işaretlenir, Türkçe ipucu verilir.
- **Beceri ustalığı ve rapor:** İlerleme sayfasında altı beceri çubuğu, hedefe
  kalan süre tahmini ve yazdırılabilir ilerleme raporu bulunur.
- **Yazdırılabilir YKI:** Her deneme, isteğe bağlı cevap anahtarıyla kâğıda
  basılabilir.
- **Tam metin arama:** Ders, transkript, alıştırma ve vatandaşlık içinde arama.
- **Koyu tema ve uygulama kilidi:** Görünüm seçimi ve isteğe bağlı 4-8 haneli PIN.
- **İçerik taslakları:** Yönetici dersi tarayıcıda düzenler, yama dosyası indirir.

## Bilinen sınırlar

- Cihazlar arası otomatik eşitleme yoktur; ilerleme yedek dosyası veya aktarım
  koduyla taşınır.
- Kelime ve örnek cümleler için hazır ses kaydı yoktur; sesli okuma tarayıcının
  `fi-FI` ses paketine bağlıdır.
- İçerik hacmi 480 kelime ve 45 derstir. Yol haritasındaki B1 hedefi (1600 kelime)
  için genişletme sürüyor.
- YKI üretim bölümlerinde deneme başına 2 yazma ve 2 konuşma görevi vardır;
  gerçek sınavda görev sayısı daha yüksektir.
- Yönetici paneli içerik envanteri ve soru bankası denetimi sunar; tarayıcı içinden
  ders düzenleme/yayın durumu (taslak → inceleme → yayın) henüz yoktur. İçerik
  kaynak dosyada düzenlenip yeniden derlenir.
- Dinleme içeriği açık lisanslı gerçek kayıtlardır. Bir kayıtta (Satakauno) satır
  zamanlaması yoktur; oynatıcı, dikte ve gölgeleme bunu Türkçe açıklar.
- Vatandaşlık soruları, elle yazılmış 30 konunun doğrulanmış terim ve ana
  bilgilerinden üretilir; resmî sınav sorusu değildir.
- YKI denemeleri özgün alıştırmalardır; resmî YKI materyali kopyalanmamıştır.
- Fince içeriğin yayın öncesi ana dili konuşuru son okuması önerilir.

## Resmî kaynaklar

Finlandiya ve YKI bilgileri 2026-12 tarihinde gözden geçirilmiştir. Ücret, süre ve
koşullar değişebilir; her zaman resmî kaynağı doğrulayın:

- Migri — https://migri.fi
- OPH / YKI — https://www.oph.fi
- Kela — https://www.kela.fi
- DVV — https://dvv.fi
- Vero — https://www.vero.fi
- InfoFinland — https://www.infofinland.fi
- Suomi.fi — https://www.suomi.fi
- Finlex — https://www.finlex.fi

Finlandiya'da vatandaşlık için genel bir bilgi sınavı yoktur; dil yeterliliği ayrı
bir koşuldur. Platform bu konuda resmî bilgi veya garanti vermez.
