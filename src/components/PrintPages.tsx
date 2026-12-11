import { useLayoutEffect, useRef, useState, type ReactNode } from 'react'

/** Kâğıt çıktısında bölünmemesi gereken tek parça (başlık, görev, kelime...). */
export type PrintBlock = {
  key: string
  node: ReactNode
  /** Sayfanın altbilgisinde görünen bölüm etiketi. */
  tag?: string
  /** Bu parça yeni sayfada başlar. */
  newPage?: boolean
}

type PrintPage = { blocks: PrintBlock[]; tags: string[] }

// A4 (210 x 297 mm) - @page kenar boşluğu 14 mm yatay, 16 mm dikey.
const MM = 96 / 25.4
const PAGE_WIDTH_MM = 182
const PAGE_CONTENT_MM = 250
const FOOTER_SLACK_PX = 2

function paginate(blocks: PrintBlock[], heights: number[]): PrintPage[] {
  const max = PAGE_CONTENT_MM * MM - FOOTER_SLACK_PX
  const pages: PrintPage[] = []
  let current: PrintPage = { blocks: [], tags: [] }
  let used = 0

  blocks.forEach((block, index) => {
    const height = heights[index] ?? 0
    const needsBreak = block.newPage && current.blocks.length > 0
    const overflows = current.blocks.length > 0 && used + height > max
    if (needsBreak || overflows) {
      pages.push(current)
      current = { blocks: [], tags: [] }
      used = 0
    }
    current.blocks.push(block)
    if (block.tag && !current.tags.includes(block.tag)) current.tags.push(block.tag)
    used += height
  })

  if (current.blocks.length > 0 || pages.length === 0) pages.push(current)
  return pages
}

const pageSignature = (pages: PrintPage[]) =>
  pages.map((page) => page.blocks.map((block) => block.key).join(',')).join('|')

/**
 * Kâğıdı sabit yükseklikte sayfalara böler ve her sayfaya
 * "Sayfa X / Y" altbilgisi ile bölüm etiketi yazar.
 */
export function PrintPages({ title, blocks }: { title: string; blocks: PrintBlock[] }) {
  const measureRef = useRef<HTMLDivElement | null>(null)
  const [pages, setPages] = useState<PrintPage[]>([])

  const [, setFontReady] = useState(0)

  // Inter yazı tipi sonradan yüklenirse ölçüler değişir: bir kez daha böl.
  useLayoutEffect(() => {
    let alive = true
    void document.fonts?.ready.then(() => {
      if (alive) setFontReady((count) => count + 1)
    })
    return () => {
      alive = false
    }
  }, [])

  useLayoutEffect(() => {
    const host = measureRef.current
    if (!host) return
    const heights = Array.from(host.children).map((child) => child.getBoundingClientRect().height)
    // Ölçüm güvenilmezse (0 yükseklik) sayfa bölmeyiz; içerik tek akışta basılır.
    if (heights.length === 0 || heights.some((height) => !(height > 0))) return
    setPages((prev) => {
      const next = paginate(blocks, heights)
      return pageSignature(prev) === pageSignature(next) ? prev : next
    })
  })

  return (
    <>
      <div ref={measureRef} className="print-measure print-sheet" aria-hidden="true">
        {blocks.map((block) => (
          <div key={block.key} className="print-block">
            {block.node}
          </div>
        ))}
      </div>

      <section className="print-only print-sheet print-paged">
        {/* Ölçüm henüz yoksa kâğıt boş basılmasın: tüm içerik tek akışta çıkar. */}
        {pages.length === 0 &&
          blocks.map((block) => (
            <div key={block.key} className="print-block">
              {block.node}
            </div>
          ))}
        {pages.map((page, pageIndex) => (
          <div key={pageIndex} className="print-page">
            {pageIndex > 0 && (
              <p className="print-page-run">
                {title}
                {page.tags.length > 0 ? ` · ${page.tags.join(' · ')}` : ''}
              </p>
            )}
            {page.blocks.map((block) => (
              <div key={block.key} className="print-block">
                {block.node}
              </div>
            ))}
            <div className="print-page-foot">
              <span className="print-page-foot-label">
                {title}
                {page.tags.length > 0 ? ` · ${page.tags.join(' · ')}` : ''}
              </span>
              <span>
                Sayfa {pageIndex + 1} / {Math.max(1, pages.length)}
              </span>
            </div>
          </div>
        ))}
      </section>
    </>
  )
}
