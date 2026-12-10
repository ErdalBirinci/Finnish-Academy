import type { NounCase } from '../types'
import { caseById, nounCases } from './cases'
import { shuffle } from '../lib/srs'

// Hâl alıştırmaları: mevcut hâl tablosundaki doğrulanmış biçimlerden üretilir.
// Fince biçimler elle yazılmaz; her seçenek `nounCases[].forms` içinden gelir.
// Cümle kalıpları yalnızca tabloda kayıtlı isimlerle ve o ismin gerçek biçimiyle kurulur.

export type CaseDrillKind = 'cumle' | 'bicim'

export interface CaseDrillItem {
  id: string
  kind: CaseDrillKind
  /** Yalın hâldeki Fince isim */
  nounFi: string
  /** İsmin Türkçe anlamı */
  nounTr: string
  caseId: string
  caseName: string
  caseTrName: string
  /** Türkçe soru metni */
  prompt: string
  /** Boşluklu Fince cümle (varsa) */
  sentenceFi?: string
  /** İsmin anlamı için kısa ipucu */
  hintTr?: string
  options: string[]
  answer: string
  explanation: string
}

// Bu sayfada çalışılan on hâl (abessiivi kapsam dışı).
const DRILL_CASE_IDS = [
  'partitiivi',
  'genetiivi',
  'inessiivi',
  'elatiivi',
  'illatiivi',
  'adessiivi',
  'ablatiivi',
  'allatiivi',
  'essiivi',
  'translatiivi',
]

const NOUN_TR: Record<string, string> = {
  talo: 'ev',
  koti: 'yuva, ev',
  koulu: 'okul',
  lapsi: 'çocuk',
  kirja: 'kitap',
  kaupunki: 'şehir',
}

interface Frame {
  caseId: string
  /** ___ yerine ismin hâl biçimi gelir */
  template: string
  /** Yalnızca bu isimlerle kurulur; anlam ve çekim uyumu doğrulanmıştır. */
  nouns: string[]
  /** Türkçe kural açıklaması */
  why: string
}

const frames: Frame[] = [
  // Partitiivi
  {
    caseId: 'partitiivi',
    template: 'Ostan ___.',
    nouns: ['talo', 'kirja'],
    why: 'Süren alışverişte nesne partitiivi olur: ostan kirjaa.',
  },
  {
    caseId: 'partitiivi',
    template: 'Luen ___.',
    nouns: ['kirja'],
    why: 'Okuma sürerken nesne partitiivi olur: luen kirjaa.',
  },
  {
    caseId: 'partitiivi',
    template: 'Minulla ei ole ___.',
    nouns: ['talo', 'kirja', 'koti'],
    why: 'Olumsuz cümlede nesne partitiivi olur: minulla ei ole kirjaa.',
  },

  // Genetiivi
  {
    caseId: 'genetiivi',
    template: '___ ovi on auki.',
    nouns: ['talo', 'koti', 'koulu'],
    why: 'İyelik tamlayanı genetiivi olur: talon ovi (evin kapısı).',
  },
  {
    caseId: 'genetiivi',
    template: 'Ostin ___.',
    nouns: ['talo', 'kirja', 'koti'],
    why: 'Tamamlanmış eylemde belirli nesne genetiivi olur: ostin kirjan.',
  },

  // Inessiivi
  {
    caseId: 'inessiivi',
    template: 'Asun ___.',
    nouns: ['talo', 'kaupunki'],
    why: 'Yaşanan yer inessiivi ister: missä? -ssa / -ssä.',
  },
  {
    caseId: 'inessiivi',
    template: 'Olen ___.',
    nouns: ['koulu', 'talo', 'kaupunki'],
    why: 'Bir yerin içinde bulunma inessiivi ister: olen koulussa.',
  },

  // Illatiivi
  {
    caseId: 'illatiivi',
    template: 'Menen ___.',
    nouns: ['talo', 'koti', 'koulu', 'kaupunki'],
    why: 'İçine gitme illatiivi ister: mihin? -Vn / -hVn / -seen.',
  },
  {
    caseId: 'illatiivi',
    template: 'Muutan ___.',
    nouns: ['talo', 'koti', 'kaupunki'],
    why: 'Bir yere taşınma illatiivi ister: muutan kaupunkiin.',
  },

  // Elatiivi
  {
    caseId: 'elatiivi',
    template: 'Pidän ___.',
    nouns: ['talo', 'koti', 'koulu', 'lapsi', 'kirja', 'kaupunki'],
    why: '“Pitää” fiili -sta / -stä ister: pidän kirjasta.',
  },
  {
    caseId: 'elatiivi',
    template: 'Tulen ___.',
    nouns: ['koulu', 'talo', 'kaupunki', 'koti'],
    why: 'İçinden dışarı gelme elatiivi ister: mistä? -sta / -stä.',
  },

  // Adessiivi
  {
    caseId: 'adessiivi',
    template: 'Olen ___.',
    nouns: ['koulu', 'talo', 'kaupunki'],
    why: 'Bir yerde veya etkinlikte bulunma adessiivi ister: millä? -lla / -llä.',
  },
  {
    caseId: 'adessiivi',
    template: 'Kävin ___.',
    nouns: ['koulu', 'kaupunki', 'talo'],
    why: 'Bir yerde kısa süre bulunma adessiivi ister: kävin koululla.',
  },

  // Ablatiivi
  {
    caseId: 'ablatiivi',
    template: 'Tulen ___.',
    nouns: ['koulu', 'kaupunki', 'talo'],
    why: 'Bir yerden dönme ablatiivi ister: miltä? -lta / -ltä.',
  },
  {
    caseId: 'ablatiivi',
    template: 'Kysyin ___.',
    nouns: ['lapsi'],
    why: 'Bir kişiden sorma ablatiivi ister: kysyin lapselta.',
  },

  // Allatiivi
  {
    caseId: 'allatiivi',
    template: 'Menen ___.',
    nouns: ['koulu', 'kaupunki', 'talo'],
    why: 'Bir yere veya etkinliğe gitme allatiivi ister: mille? -lle.',
  },
  {
    caseId: 'allatiivi',
    template: 'Annan kirjan ___.',
    nouns: ['lapsi'],
    why: 'Bir kişiye verme allatiivi ister: annoin kirjan lapselle.',
  },

  // Essiivi
  {
    caseId: 'essiivi',
    template: 'Olin ___ onnellinen.',
    nouns: ['lapsi'],
    why: 'Bir dönemde olma essiivi ister: minä? -na / -nä. Lapsena = çocukken.',
  },
]

/** Bir ismin tabloda kayıtlı tüm hâl biçimleri. */
function formsOf(noun: string): { caseId: string; form: string }[] {
  const out: { caseId: string; form: string }[] = []
  for (const nounCase of nounCases) {
    for (const item of nounCase.forms) {
      if (item.word === noun) out.push({ caseId: nounCase.id, form: item.form })
    }
  }
  return out
}

/** Aynı ismin başka hâllerinden üç çeldirici seçer. */
function distractorsFor(noun: string, answer: string): string[] {
  const picked: string[] = []
  for (const candidate of shuffle(formsOf(noun))) {
    if (picked.length >= 3) break
    if (candidate.form === answer) continue
    if (!picked.includes(candidate.form)) picked.push(candidate.form)
  }
  return picked
}

function buildFrameItem(frame: Frame, noun: string, frameIndex: number): CaseDrillItem | null {
  const nounCase: NounCase | undefined = caseById(frame.caseId)
  const own = nounCase?.forms.find((item) => item.word === noun)
  if (!nounCase || !own) return null
  const options = distractorsFor(noun, own.form)
  if (options.length < 3) return null
  const nounTr = NOUN_TR[noun] ?? ''
  return {
    id: `cumle-${nounCase.id}-${noun}-${frameIndex}`,
    kind: 'cumle',
    nounFi: noun,
    nounTr,
    caseId: nounCase.id,
    caseName: nounCase.name,
    caseTrName: nounCase.trName,
    prompt: 'Bu cümlede hangi biçim gerekli?',
    sentenceFi: frame.template,
    hintTr: nounTr ? `“${noun}” = ${nounTr}` : undefined,
    options: shuffle([own.form, ...options]),
    answer: own.form,
    explanation: `${own.form}, ${nounCase.name} (${nounCase.trName}) biçimidir; ek ${nounCase.suffix}. ${frame.why} Tam cümle: ${frame.template.replace('___', own.form)}`,
  }
}

function buildFormItem(nounCase: NounCase, noun: string): CaseDrillItem | null {
  const own = nounCase.forms.find((item) => item.word === noun)
  if (!own) return null
  const options = distractorsFor(noun, own.form)
  if (options.length < 3) return null
  const nounTr = NOUN_TR[noun] ?? ''
  return {
    id: `bicim-${nounCase.id}-${noun}`,
    kind: 'bicim',
    nounFi: noun,
    nounTr,
    caseId: nounCase.id,
    caseName: nounCase.name,
    caseTrName: nounCase.trName,
    prompt: `“${nounTr || noun}” anlamındaki ${noun} için ${nounCase.name} (${nounCase.trName}) biçimi hangisi?`,
    hintTr: nounTr ? `“${noun}” = ${nounTr}` : undefined,
    options: shuffle([own.form, ...options]),
    answer: own.form,
    explanation: `${own.form}, ${nounCase.name} (${nounCase.trName}) biçimidir; ek ${nounCase.suffix}. ${nounCase.usage[0] ?? ''}`.trim(),
  }
}

/** Tüm alıştırma havuzu. */
export function buildCaseDrillPool(): CaseDrillItem[] {
  const items: CaseDrillItem[] = []
  frames.forEach((frame, index) => {
    for (const noun of frame.nouns) {
      const item = buildFrameItem(frame, noun, index)
      if (item) items.push(item)
    }
  })

  // Essiivi ve translatiivi günlük cümlede seyrek geçer; tablodaki biçimler
  // tek tek sorulur. İki hâl de böylece oturumda yer alır.
  for (const caseId of ['essiivi', 'translatiivi']) {
    const nounCase = caseById(caseId)
    if (!nounCase) continue
    for (const noun of ['talo', 'koti', 'koulu', 'lapsi', 'kirja', 'kaupunki']) {
      const item = buildFormItem(nounCase, noun)
      if (item) items.push(item)
    }
  }

  return items
}

/**
 * 10 soruluk oturum üretir. Önce her hâlden bir soru seçilir; böylece tek
 * oturumda bütün hâller görülür. Sonra havuzdan rastgele doldurulur.
 */
export function buildCaseDrillSession(size = 10): CaseDrillItem[] {
  const pool = buildCaseDrillPool()
  const byCase = new Map<string, CaseDrillItem[]>()
  for (const item of pool) {
    const list = byCase.get(item.caseId) ?? []
    list.push(item)
    byCase.set(item.caseId, list)
  }

  const picked: CaseDrillItem[] = []
  for (const caseId of shuffle(DRILL_CASE_IDS)) {
    const list = byCase.get(caseId)
    if (!list?.length) continue
    picked.push(list[Math.floor(Math.random() * list.length)])
  }

  const rest = shuffle(pool.filter((item) => !picked.some((chosen) => chosen.id === item.id)))
  while (picked.length < size && rest.length) {
    const next = rest.pop()
    if (next) picked.push(next)
  }

  return shuffle(picked).slice(0, size)
}
