export interface Badge {
  id: string
  name: string
  description: string
  icon: string
  test: (stats: BadgeStats) => boolean
}

export interface BadgeStats {
  xp: number
  streak: number
  wordsLearned: number
  grammarDone: number
  listeningDone: number
  readingDone: number
  conversations: number
  writings: number
  exams: number
  citizenshipDone: number
  level: string
}

export const badges: Badge[] = [
  {
    id: 'first-word',
    name: 'İlk Fince Kelime',
    description: 'İlk kelimeyi öğren.',
    icon: '🌱',
    test: (s) => s.wordsLearned >= 1,
  },
  {
    id: 'first-conversation',
    name: 'İlk Konuşma',
    description: 'İlk konuşma senaryosunu tamamla.',
    icon: '💬',
    test: (s) => s.conversations >= 1,
  },
  {
    id: 'grammar-explorer',
    name: 'Dilbilgisi Kâşifi',
    description: '5 dilbilgisi dersini tamamla.',
    icon: '🧭',
    test: (s) => s.grammarDone >= 5,
  },
  {
    id: 'listening-master',
    name: 'Dinleme Ustası',
    description: '5 dinleme alıştırmasını çöz.',
    icon: '🎧',
    test: (s) => s.listeningDone >= 5,
  },
  {
    id: 'writing-champion',
    name: 'Yazma Şampiyonu',
    description: '3 yazma görevi gönder.',
    icon: '✍️',
    test: (s) => s.writings >= 3,
  },
  {
    id: 'yki-candidate',
    name: 'YKI Adayı',
    description: 'İlk YKI deneme sınavını tamamla.',
    icon: '🎓',
    test: (s) => s.exams >= 1,
  },
  {
    id: 'society-explorer',
    name: 'Fin Toplumu Kâşifi',
    description: '10 vatandaşlık konusunu tamamla.',
    icon: '🇫🇮',
    test: (s) => s.citizenshipDone >= 10,
  },
  {
    id: 'a1',
    name: 'A1 Mezunu',
    description: 'A1 seviyesine ilerle.',
    icon: '🥉',
    test: (s) => ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].includes(s.level),
  },
  {
    id: 'b1',
    name: 'B1 Başarısı',
    description: 'B1 seviyesine ilerle.',
    icon: '🥈',
    test: (s) => ['B1', 'B2', 'C1', 'C2'].includes(s.level),
  },
  {
    id: 'b2',
    name: 'B2 Başarısı',
    description: 'B2 seviyesine ilerle.',
    icon: '🥇',
    test: (s) => ['B2', 'C1', 'C2'].includes(s.level),
  },
  {
    id: 'streak-7',
    name: 'Yedi Gün Serisi',
    description: '7 gün üst üste çalış.',
    icon: '🔥',
    test: (s) => s.streak >= 7,
  },
  {
    id: 'xp-1000',
    name: 'Bilgi Birikimi',
    description: '1000 XP topla.',
    icon: '⚡',
    test: (s) => s.xp >= 1000,
  },
]
