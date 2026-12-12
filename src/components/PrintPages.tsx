import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/** Kâğıt çıktısında bölünmemesi gereken tek parça (başlık, görev, kelime...). */
export type PrintBlock = {
  key: string
  node: ReactNode
  /** Devam sayfalarının üst satırında görünen bölüm etiketi. */
  tag?: string
  /** Bu parça yeni sayfada başlar. */
  newPage?: boolean
}

type PrintPage = { blocks: PrintBlock[]; tags: string[] }

const MM = 96 / 25.4
// Kâğıt iç alanı: A4'te 265 mm, Letter'da 247 mm. Bölme en küçük alana göre
// yapılır; altbilgiye de yer kalır.
const PAGE_LIMIT_PX = 238 * MM

function paginate(blocks: PrintBlock[], heights: number[]): PrintPage[] {
  const pages: PrintPage[] = []
  let current: PrintPage = { blocks: [], tags: [] }
  let used = 0

  blocks.forEach((block, index) => {
    const height = heights[index] ?? 0
    const needsBreak = block.newPage && current.blocks.length > 0
    const overflows = current.blocks.length > 0 && used + height > PAGE_LIMIT_PX
    if (needsBreak || overflows) {
      pages.push(current)
      current = { blocks: [], tags: [] }
      used = 0
    }
    current.blocks.push(block)
    if (block.tag && !current.tags.includes(block.tag)) current.tags.push(block.tag)
    used += height
  })

  if (current.blocks.length > 0) pages.push(current)
  return pages
}

const signature = (pages: PrintPage[]) =>
  pages.map((page) => page.blocks.map((block) => block.key).join(',')).join('|')

const pageContext = (title: string, page: PrintPage) => [title, ...page.tags].join(' · ')

function Block({ block }: { block: PrintBlock }) {
  return <div className="print-block">{block.node}</div>
}

/** Kâğıtta tek soru; numarası sayfa boyunca devam eder. */
export type PrintQuestion = { id: string; prompt: string; finnish?: string; options?: string[] }

export function PrintQuestionBlock({ question, number, heading }: { question: PrintQuestion; number: number; heading?: ReactNode }) {
  return (
    <>
      {heading}
      <ol start={number}>
        <li className="print-exercise">
          <p className="print-prompt">{question.prompt}</p>
          {question.finnish && <p className="print-fi">{question.finnish}</p>}
          {question.options && question.options.length > 0 ? (
            <ol className="print-options">
              {question.options.map((option) => (
                <li key={option}>{option}</li>
              ))}
            </ol>
          ) : (
            <div className="print-lines" aria-hidden="true">
              {[0, 1, 2, 3].map((line) => (
                <span key={line} />
              ))}
            </div>
          )}
        </li>
      </ol>
    </>
  )
}

/**
 * Kâğıdı yaprak başına bir sayfaya böler ve her sayfaya "Sayfa X / Y" yazar.
 * Ölçüm yoksa içerik tek akışta basılır; kâğıt boş çıkmaz.
 */
export function PrintPages({ title, blocks }: { title: string; blocks: PrintBlock[] }) {
  const measureRef = useRef<HTMLDivElement | null>(null)
  const [pages, setPages] = useState<PrintPage[]>([])
  // Son ölçüm: aynı içerik ve aynı yükseklikler için yeniden bölme yapılmaz.
  // Bu kayıt olmadan sayfa bölünmesi kendi kendini tetikleyip sonsuz döngüye girebiliyor.
  const lastMeasure = useRef<{ key: string; heights: number[]; runs: number }>({ key: '', heights: [], runs: 0 })

  useLayoutEffect(() => {
    const host = measureRef.current
    if (!host) return

    const measure = () => {
      const heights = Array.from(host.children, (child) => child.getBoundingClientRect().height)
      // Ölçüm güvenilmezse (0 yükseklik) sayfa bölmeyiz.
      if (heights.length === 0 || heights.some((height) => height <= 0)) return

      const key = blocks.map((block) => block.key).join(',')
      const previous = lastMeasure.current
      const sameKey = previous.key === key
      const sameHeights =
        sameKey &&
        previous.heights.length === heights.length &&
        previous.heights.every((height, index) => Math.abs(height - heights[index]) < 0.5)
      if (sameHeights) return
      // Aynı içerik için ölçüm salınırsa (yazı tipi, kaydırma çubuğu) en fazla 3 kez böl.
      if (sameKey && previous.runs >= 3) return
      lastMeasure.current = { key, heights, runs: sameKey ? previous.runs + 1 : 1 }

      setPages((prev) => {
        const next = paginate(blocks, heights)
        return signature(prev) === signature(next) ? prev : next
      })
    }

    measure()
    // Inter yazı tipi sonradan yüklenirse ölçüler değişir: bir kez daha böl.
    let alive = true
    void document.fonts?.ready.then(() => {
      if (alive) measure()
    })
    return () => {
      alive = false
    }
  })

  return (
    <>
      <div ref={measureRef} className="print-measure print-sheet" aria-hidden="true">
        {blocks.map((block) => (
          <Block key={block.key} block={block} />
        ))}
      </div>

      <section className="print-only print-sheet">
        {pages.length === 0
          ? blocks.map((block) => <Block key={block.key} block={block} />)
          : pages.map((page, index) => (
              <div key={index} className="print-page">
                {index > 0 && <p className="print-page-run">{pageContext(title, page)}</p>}
                {page.blocks.map((block) => (
                  <Block key={block.key} block={block} />
                ))}
                <p className="print-page-foot">
                  Sayfa {index + 1} / {pages.length}
                </p>
              </div>
            ))}
      </section>
    </>
  )
}
