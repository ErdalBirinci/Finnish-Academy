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
| Dilbilgisi dersi | 42 (252 alıştırma) |
| Kelime | 480 / 30 konu |
| Dinleme | 26 kayıt (130 soru) |
| Okuma | 26 metin (130 soru) |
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
    firebase.ts       # Firebase girişi + Firestore eşitlemesi
    sync.ts           # Eşitlemede hangi kopya tutulacak kararı
    speech.ts         # tarayıcı TTS (fi-FI) ve STT sarmalayıcıları
    stats.ts          # puan, öneri, zayıf alan hesapları
  components/         # Layout, Quiz, AudioPlayer, UI kit
  pages/              # 15 ekran
server/index.mjs      # statik sunucu + AI proxy (anahtar yalnızca sunucuda)
supabase/schema.sql   # sunucu tarafına taşımak için PostgreSQL şeması + RLS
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

### Firebase ile eşitleme (isteğe bağlı)

Yapılandırma yoksa uygulama yerel modda çalışır. Bulut eşitlemeyi açmak için:

1. [Firebase konsolunda](https://console.firebase.google.com) yeni proje oluşturun.
2. Authentication → Sign-in method → **E-posta/Şifre** sağlayıcısını açın.
3. Firestore Database oluşturun (production modu yeterlidir).
4. `firebase/firestore.rules` içeriğini Firestore → Rules alanına yapıştırın:
   her kullanıcı yalnızca `users/{uid}` belgesini okur ve yazar.
5. Proje ayarları → Web uygulaması ekleyin ve SDK yapılandırmasını alın.
6. GitHub → Settings → Secrets and variables → Actions → **Variables**
   bölümüne şu adları ekleyin: `VITE_FIREBASE_API_KEY`,
   `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`,
   `VITE_FIREBASE_APP_ID`, isteğe bağlı `VITE_FIREBASE_MESSAGING_SENDER_ID`.
   Bu değerler gizli değildir; web yapılandırması herkese açıktır.
7. Yerelde `.env` dosyasına aynı adları yazın.

Davranış: giriş Firebase ile yapılır; ilerleme `users/{uid}` belgesinde tek JSON
olarak tutulur ve her değişiklikten ~1,5 saniye sonra yazılır. Girişte daha çok
XP biriktiren kopya seçilir; Ayarlar'dan "Şimdi eşitle" ve "Buluttan getir" ile
karar değiştirilebilir. Çevrimdışıyken veri cihazda kalır.

### Veri ve gizlilik

- Bulut açıksa hesap Firebase Authentication'da, ilerleme Firestore'da tutulur;
  cihazda çevrimdışı kopya kalır. Kapalıysa hesap ve ilerleme bu cihazda
  (localStorage) saklanır. Yerel şifreler PBKDF2-SHA256 (120.000 tur,
  kullanıcıya özel tuz) ile özetlenir.
- Ayarlar sayfasından JSON dışa aktarma, ilerleme sıfırlama ve hesap silme yapılır.
- Kullanıcı kayıtları başka kullanıcılara gösterilmez; yönetici paneli yalnızca
  ad/e-posta/rol listesini gösterir.
- Sunucu tarafı kurulum için `supabase/schema.sql` hazırdır (RLS politikalarıyla).
  Uygulama şu anda bu şemaya bağlı değildir; `lib/storage.ts` adaptör katmanıdır.

## Testler

```bash
npm run validate   # içerik bütünlüğü: id tekilliği, cevap/seçenek tutarlılığı, sayılar
npm run build      # TypeScript + üretim derlemesi
```

Birim testleri: `npm test` (Vitest, 54 test). Yedek doğrulama, seri dondurma, hata
zamanlaması ve sınav planı test edilir. Tarayıcı uçtan uca testi yoktur.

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

## Bilinen sınırlar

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
