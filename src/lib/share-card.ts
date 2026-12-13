// Haftalik ozet karti: tarayicida canvas ile cizilir, sunucu gerekmez.
// Kullanici dosyayi indirir ve istedigi yerde paylasir.

import type { UserData } from '../types'

export interface ShareWeekPoint {
  label: string
  minutes: number
}

const WIDTH = 1080
const HEIGHT = 1080

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

export function drawShareCard(ctx: CanvasRenderingContext2D, data: UserData, week: ShareWeekPoint[]): void {
  const gradient = ctx.createLinearGradient(0, 0, WIDTH, HEIGHT)
  gradient.addColorStop(0, '#0b3a63')
  gradient.addColorStop(1, '#0f4d86')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, WIDTH, HEIGHT)

  ctx.fillStyle = 'rgba(255,255,255,0.08)'
  ctx.beginPath()
  ctx.arc(940, 120, 220, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#bfdbfe'
  ctx.font = 'bold 34px Inter, Arial, sans-serif'
  ctx.fillText('FINNISH ACADEMY', 72, 96)

  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 78px Inter, Arial, sans-serif'
  ctx.fillText('Haftalık özet', 72, 196)

  const total = week.reduce((sum, row) => sum + row.minutes, 0)
  const activeDays = week.filter((row) => row.minutes > 0).length

  ctx.fillStyle = '#ffffff'
  ctx.font = 'bold 200px Inter, Arial, sans-serif'
  ctx.fillText(String(total), 64, 430)
  ctx.fillStyle = '#bfdbfe'
  ctx.font = 'bold 52px Inter, Arial, sans-serif'
  ctx.fillText('dakika', 78 + ctx.measureText(String(total)).width * 0.02 + 10, 430)

  ctx.fillStyle = 'rgba(255,255,255,0.14)'
  roundRect(ctx, 72, 486, 936, 210, 28)
  ctx.fill()

  const stats: [string, string][] = [
    ['Seri', `${data.streakCount} gün`],
    ['Aktif gün', `${activeDays}/7`],
    ['Toplam XP', String(data.xp)],
    ['Seviye', data.profile.level],
  ]
  stats.forEach(([label, value], index) => {
    const x = 116 + (index % 2) * 460
    const y = index < 2 ? 556 : 646
    ctx.fillStyle = '#bfdbfe'
    ctx.font = 'bold 28px Inter, Arial, sans-serif'
    ctx.fillText(label, x, y)
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 56px Inter, Arial, sans-serif'
    ctx.fillText(value, x, y + 62)
  })

  const max = Math.max(...week.map((row) => row.minutes), 30)
  const boxWidth = 936 / week.length
  week.forEach((row, index) => {
    const height = Math.max(10, Math.round((row.minutes / max) * 150))
    const x = 72 + index * boxWidth + boxWidth / 2 - 32
    const y = 900 - height
    ctx.fillStyle = row.minutes > 0 ? '#93c5fd' : 'rgba(255,255,255,0.2)'
    roundRect(ctx, x, y, 64, height, 16)
    ctx.fill()
    ctx.fillStyle = '#bfdbfe'
    ctx.font = 'bold 28px Inter, Arial, sans-serif'
    ctx.textAlign = 'center'
    ctx.fillText(row.label, x + 32, 950)
    ctx.textAlign = 'left'
  })

  ctx.fillStyle = 'rgba(255,255,255,0.7)'
  ctx.font = '28px Inter, Arial, sans-serif'
  ctx.fillText(`${data.profile.name} · ${new Date().toLocaleDateString('tr-TR')}`, 72, 1024)
}

export function shareCardBlob(data: UserData, week: ShareWeekPoint[]): Promise<Blob | null> {
  const canvas = document.createElement('canvas')
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const ctx = canvas.getContext('2d')
  if (!ctx) return Promise.resolve(null)
  drawShareCard(ctx, data, week)
  return new Promise((resolve) => canvas.toBlob((blob) => resolve(blob), 'image/png'))
}

export async function downloadShareCard(data: UserData, week: ShareWeekPoint[]): Promise<boolean> {
  const blob = await shareCardBlob(data, week)
  if (!blob) return false
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `finnish-academy-haftalik-${new Date().toISOString().slice(0, 10)}.png`
  document.body.appendChild(link)
  link.click()
  link.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 2000)
  return true
}
