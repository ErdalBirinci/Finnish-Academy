import type { CEFR } from '../types'

export interface RoadmapLevel {
  level: CEFR
  title: string
  subtitle: string
  objectives: string[]
  grammarTarget: number
  vocabTarget: number
  minutesTarget: number
}

export const roadmapLevels: RoadmapLevel[] = [
  {
    level: 'A0',
    title: 'Mutlak Başlangıç',
    subtitle: 'Fince ile ilk tanışma',
    objectives: [
      'Fince alfabeyi ve harflerin okunuşunu tanımak',
      'Uzun ve kısa sesli harfleri ayırt etmek',
      'Selamlaşma ve kendini tanıtma kalıplarını kullanmak',
      'Sayıları 0–100 arası tanımak',
      'Temel 100 kelimeyi tanımak',
    ],
    grammarTarget: 6,
    vocabTarget: 120,
    minutesTarget: 300,
  },
  {
    level: 'A1',
    title: 'Başlangıç',
    subtitle: 'Günlük temel iletişim',
    objectives: [
      'Geniş zaman fiil çekimlerini kullanmak',
      'Yerel hâlleri (inessive, adessive) tanımak',
      'Aile, yemek, alışveriş konularında konuşmak',
      'Kısa mesaj ve e-posta yazmak',
      'Yavaş konuşulan Finceyi anlamak',
    ],
    grammarTarget: 10,
    vocabTarget: 400,
    minutesTarget: 900,
  },
  {
    level: 'A2',
    title: 'Temel',
    subtitle: 'Günlük hayatı yönetmek',
    objectives: [
      'Geçmiş zamanı (imperfekti) kullanmak',
      'Partitiivi hâlini doğru kullanmak',
      'Resmî kurumlarda temel işlemleri yapmak',
      'Telefon görüşmesi ve randevu almak',
      'Kısa haber ve duyuruları anlamak',
    ],
    grammarTarget: 14,
    vocabTarget: 900,
    minutesTarget: 1800,
  },
  {
    level: 'B1',
    title: 'Orta',
    subtitle: 'İş ve toplum hayatı',
    objectives: [
      'Mükemmel zaman ve koşul kipini kullanmak',
      'Farklı cümle yapılarını birleştirmek',
      'İş görüşmesi ve resmî yazışma yapmak',
      'Doğal hızda konuşulan Finceyi izlemek',
      'YKI orta düzey (3–4) görevlerini çözmek',
    ],
    grammarTarget: 18,
    vocabTarget: 1600,
    minutesTarget: 3000,
  },
  {
    level: 'B2',
    title: 'Orta Üstü',
    subtitle: 'Bağımsız ve akıcı kullanım',
    objectives: [
      'Pasif yapı ve ortaçları (partisiipit) kullanmak',
      'Karmaşık metinleri özetlemek',
      'Tartışma ve görüş yazısı üretmek',
      'Haber ve röportajları anlamak',
      'Mesleki Fince ile çalışmak',
    ],
    grammarTarget: 22,
    vocabTarget: 2400,
    minutesTarget: 4200,
  },
  {
    level: 'C1',
    title: 'İleri',
    subtitle: 'Akademik ve mesleki ustalık',
    objectives: [
      'Nadir hâlleri (abessive, instructive) tanımak',
      'Akademik ve resmî metinleri çözümlemek',
      'Nüanslı tartışma yazıları yazmak',
      'Hızlı ve doğal konuşmayı izlemek',
      'Karmaşık yapıları doğru üretmek',
    ],
    grammarTarget: 26,
    vocabTarget: 3400,
    minutesTarget: 5400,
  },
  {
    level: 'C2',
    title: 'Yetkinlik',
    subtitle: 'Ana dili konuşuru düzeyi',
    objectives: [
      'Edebî ve teknik metinleri tam anlamak',
      'Deyimleri ve mecazları doğal kullanmak',
      'Her konuda akıcı ve kesin konuşmak',
      'Resmî belge ve sözleşmeleri yorumlamak',
      'Dilsel incelikleri ayırt etmek',
    ],
    grammarTarget: 30,
    vocabTarget: 4500,
    minutesTarget: 6600,
  },
]

export function getRoadmapLevel(level: CEFR): RoadmapLevel {
  return roadmapLevels.find((r) => r.level === level) ?? roadmapLevels[0]
}

export const levelOrder: CEFR[] = ['A0', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2']
