// Fince özel harfler için küçük düğme şeridi.
// Ä Ö Å Š Ž dahil; ekleme işini çağıran sayfa yapar (imleç konumu orada bilinir).
const FI_CHARS = ['ä', 'ö', 'å', 'š', 'ž', 'Ä', 'Ö', 'Å', 'Š', 'Ž'] as const

export function FiCharBar({
  onInsert,
  className = '',
}: {
  onInsert: (char: string) => void
  className?: string
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-1 ${className}`}
      role="group"
      aria-label="Fince özel harfler"
    >
      <span className="mr-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
        Fince harfler
      </span>
      {FI_CHARS.map((char) => (
        <button
          key={char}
          type="button"
          onClick={() => onInsert(char)}
          aria-label={`${char} harfini ekle`}
          title={`${char} harfini ekle`}
          className="grid h-7 w-7 place-items-center rounded-lg border border-frost bg-white text-xs font-semibold text-finland-800 transition-colors hover:bg-finland-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-finland-500"
        >
          {char}
        </button>
      ))}
    </div>
  )
}
