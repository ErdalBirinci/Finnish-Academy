// Telaffuz Laboratuvari: Fince ses uzunlugu ciftleri.
// Bu kelimeler gercek Fince sozcuklerdir; yalnizca sesin uzunlugu anlami degistirir.

export type PairGroup = 'ünlü uzunluğu' | 'ünsüz uzunluğu'

export interface MinimalPair {
  id: string
  group: PairGroup
  /** Kisa sesli kelime */
  short: { fi: string; tr: string }
  /** Uzun sesli kelime */
  long: { fi: string; tr: string }
  /** Turkce tek cumlelik fark aciklamasi */
  hint: string
  /** Iki kelimeyi birlikte kullanan kisa Fince ornek */
  example: { fi: string; tr: string }
}

export const minimalPairs: MinimalPair[] = [
  {
    id: 'mp-tuli-tuuli',
    group: 'ünlü uzunluğu',
    short: { fi: 'tuli', tr: 'ateş' },
    long: { fi: 'tuuli', tr: 'rüzgâr' },
    hint: 'Tek u kısa, çift uu uzundur; “tuli” ateş, “tuuli” rüzgâr demektir.',
    example: { fi: 'Tuli on kuuma, tuuli on kylmä.', tr: 'Ateş sıcak, rüzgâr soğuk.' },
  },
  {
    id: 'mp-muta-muuta',
    group: 'ünlü uzunluğu',
    short: { fi: 'muta', tr: 'çamur' },
    long: { fi: 'muuta', tr: 'başka, diğer' },
    hint: 'Çift uu sesi uzatır: “muta” çamur, “muuta” başka demektir.',
    example: { fi: 'Lapsen kengät ovat täynnä mutaa.', tr: 'Çocuğun ayakkabıları çamur dolu.' },
  },
  {
    id: 'mp-sata-sataa',
    group: 'ünlü uzunluğu',
    short: { fi: 'sata', tr: 'yüz (100)' },
    long: { fi: 'sataa', tr: 'yağmur yağıyor' },
    hint: 'Sonundaki çift aa fiili uzatır: “sata” yüz sayısı, “sataa” yağmur yağması.',
    example: { fi: 'Sata euroa on paljon, ja ulkona sataa.', tr: 'Yüz euro çok para, ve dışarıda yağmur yağıyor.' },
  },
  {
    id: 'mp-tili-tiili',
    group: 'ünlü uzunluğu',
    short: { fi: 'tili', tr: 'banka hesabı' },
    long: { fi: 'tiili', tr: 'tuğla' },
    hint: 'Çift ii sesi uzatır ve anlamı değiştirir: “tili” hesap, “tiili” tuğla.',
    example: { fi: 'Pankkitili on suljettu.', tr: 'Banka hesabı kapalı.' },
  },
  {
    id: 'mp-sika-siika',
    group: 'ünlü uzunluğu',
    short: { fi: 'sika', tr: 'domuz' },
    long: { fi: 'siika', tr: 'siika (bir tatlı su balığı)' },
    hint: 'Çift ii domuzu balığa çevirir; uzun ses anlamı tamamen değiştirir.',
    example: { fi: 'Sika on eläin, siika on kala.', tr: 'Domuz bir hayvandır, siika bir balıktır.' },
  },
  {
    id: 'mp-kuka-kukka',
    group: 'ünsüz uzunluğu',
    short: { fi: 'kuka', tr: 'kim' },
    long: { fi: 'kukka', tr: 'çiçek' },
    hint: 'Çift kk “kim” sorusunu “çiçek” yapar.',
    example: { fi: 'Kuka toi tämän kukan?', tr: 'Bu çiçeği kim getirdi?' },
  },
  {
    id: 'mp-kisa-kissa',
    group: 'ünsüz uzunluğu',
    short: { fi: 'kisa', tr: 'yarış, müsabaka' },
    long: { fi: 'kissa', tr: 'kedi' },
    hint: 'Çift ss “yarış” kelimesini “kedi” yapar.',
    example: { fi: 'Kissa voitti kisan.', tr: 'Kedi yarışı kazandı.' },
  },
  {
    id: 'mp-kyla-kylla',
    group: 'ünsüz uzunluğu',
    short: { fi: 'kylä', tr: 'köy' },
    long: { fi: 'kyllä', tr: 'evet' },
    hint: 'Çift ll “köy” kelimesini “evet” yapar.',
    example: { fi: 'Kyllä, minä asun kylässä.', tr: 'Evet, ben köyde yaşıyorum.' },
  },
  {
    id: 'mp-laki-lakki',
    group: 'ünsüz uzunluğu',
    short: { fi: 'laki', tr: 'yasa, kanun' },
    long: { fi: 'lakki', tr: 'şapka' },
    hint: 'Çift kk “kanun” kelimesini “şapka” yapar.',
    example: { fi: 'Laki on uusi, lakki on vanha.', tr: 'Kanun yeni, şapka eski.' },
  },
  {
    id: 'mp-tuli-tulli',
    group: 'ünsüz uzunluğu',
    short: { fi: 'tuli', tr: 'ateş' },
    long: { fi: 'tulli', tr: 'gümrük' },
    hint: 'Çift ll “ateş” kelimesini “gümrük” yapar.',
    example: { fi: 'Tullissa kysytään passia.', tr: 'Gümrükte pasaport sorulur.' },
  },
]
