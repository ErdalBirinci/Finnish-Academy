// YKI beceri duzeyi (1-6) tahmini. Resmi YKI degerlendirmesi degildir;
// yalnizca bu platformdaki dogruluk yuzdesini kaba bir olcege cevirir.

/** Resmi YKI'de vatandaslik icin istenen yaygin esik: B1 = 3. */
export const CITIZENSHIP_LEVEL = 3

/** Yuzdeyi 1-6 arasi beceri duzeyine cevirir. Kayit yoksa 0 doner. */
export function skillLevel(percent: number): number {
  if (!Number.isFinite(percent) || percent <= 0) return 0
  if (percent < 35) return 1
  if (percent < 50) return 2
  if (percent < 65) return 3
  if (percent < 80) return 4
  if (percent < 90) return 5
  return 6
}

/** Duzeyin yaklasik CEFR karsiligi. 0 = henuz olculmedi. */
export function levelToCefr(level: number): string {
  const map: Record<number, string> = { 0: '—', 1: 'A1', 2: 'A2', 3: 'B1', 4: 'B2', 5: 'C1', 6: 'C2' }
  return map[level] ?? '—'
}

export function levelLabel(level: number): string {
  return level > 0 ? `Seviye ${level} · ${levelToCefr(level)}` : 'Henüz ölçülmedi'
}

export function citizenshipReady(level: number): boolean {
  return level >= CITIZENSHIP_LEVEL
}

/** Rapor icin kisa Turkce yorum. */
export function levelAdvice(level: number): string {
  if (level === 0) return 'Bu beceride henüz kayıt yok. Bir bölüm çözünce seviye görünür.'
  if (level >= 4) return 'Bu beceri vatandaşlık için gereken B1 eşiğinin üstünde.'
  if (level === 3) return 'Bu beceri B1 eşiğinde. Düzenli tekrarla korunmalı.'
  return `Bu beceri B1 eşiğinin ${CITIZENSHIP_LEVEL - level} seviye altında.`
}
