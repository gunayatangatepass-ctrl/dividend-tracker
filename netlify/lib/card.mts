// SVG version of generate_shareable_card() in app.py. Pillow isn't available in
// Netlify Functions, so the card is drawn as SVG with the same layout and the
// browser rasterizes it to PNG for download and copy.
import type { Dividend } from './dividends.mts'

const WIDTH = 1200
const HEIGHT = 2200
const PADDING = 60
const FONT = "'Segoe UI', Arial, Helvetica, sans-serif"

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;')

const rgb = (c: [number, number, number]) => `rgb(${c[0]},${c[1]},${c[2]})`

// Pillow positions text by its top edge; SVG by its baseline.
const text = (x: number, y: number, size: number, fill: [number, number, number], content: string, weight = 400) =>
  `<text x="${x}" y="${Math.round(y + size * 0.85)}" font-size="${size}" font-weight="${weight}" fill="${rgb(fill)}">${esc(content)}</text>`

const formatDate = (d: Date, opts: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', ...opts }).format(d)

export function generateShareableCard(dividends: Dividend[]): string {
  const eligible = dividends.filter((d) => d.eligible_if_buy_today).slice(0, 5)
  const parts: string[] = []

  // Gradient header
  parts.push(
    `<defs><linearGradient id="hdr" x1="0" y1="0" x2="0" y2="1">` +
      `<stop offset="0" stop-color="rgb(102,126,234)"/><stop offset="1" stop-color="rgb(118,75,162)"/>` +
      `</linearGradient></defs>`,
    `<rect width="${WIDTH}" height="${HEIGHT}" fill="#fff"/>`,
    `<rect width="${WIDTH}" height="300" fill="url(#hdr)"/>`,
  )

  const todayStr = formatDate(new Date(), { day: '2-digit', month: 'short', year: 'numeric' })
  parts.push(
    text(60, 80, 80, [255, 255, 255], '💰 DIVIDEND', 700),
    text(60, 170, 80, [255, 255, 255], 'OPPORTUNITIES', 700),
    text(60, 240, 38, [200, 200, 255], `📅 ${todayStr} • Top ${eligible.length} Companies`),
  )

  const contentY = 350
  parts.push(
    `<line x1="${PADDING}" y1="${contentY - 30}" x2="${WIDTH - PADDING}" y2="${contentY - 30}" stroke="rgb(200,210,255)" stroke-width="3"/>`,
  )

  // Column headers
  const headerH = 80
  parts.push(
    `<rect x="${PADDING}" y="${contentY}" width="${WIDTH - 2 * PADDING}" height="${headerH}" fill="rgb(245,247,255)" stroke="rgb(102,126,234)" stroke-width="4"/>`,
  )
  const col = {
    rank: PADDING + 40,
    symbol: PADDING + 120,
    company: PADDING + 280,
    dividend: PADDING + 700,
    date: PADDING + 950,
  }
  const headerColor: [number, number, number] = [102, 126, 234]
  parts.push(
    text(col.rank - 12, contentY + 15, 45, headerColor, '#', 700),
    text(col.symbol, contentY + 15, 45, headerColor, 'Symbol', 700),
    text(col.company, contentY + 15, 45, headerColor, 'Company', 700),
    text(col.dividend, contentY + 15, 45, headerColor, 'Dividend', 700),
    text(col.date, contentY + 15, 45, headerColor, 'Date', 700),
  )

  // Rows
  let rowY = contentY + headerH + 20
  const rowH = 180
  const rowColors = ['rgb(250,244,255)', 'rgb(240,248,255)']
  const borderColors = ['rgb(200,210,255)', 'rgb(180,200,255)']

  eligible.forEach((div, i) => {
    parts.push(
      `<rect x="${PADDING}" y="${rowY}" width="${WIDTH - 2 * PADDING}" height="${rowH}" fill="${rowColors[i % 2]}" stroke="${borderColors[i % 2]}" stroke-width="3"/>`,
      `<circle cx="${col.rank}" cy="${rowY + 30}" r="25" fill="rgb(102,126,234)" stroke="#fff" stroke-width="3"/>`,
      `<text x="${col.rank}" y="${rowY + 30}" font-size="32" font-weight="700" fill="#fff" text-anchor="middle" dominant-baseline="central">${i + 1}</text>`,
      text(col.symbol, rowY + 25, 42, [45, 50, 120], div.symbol, 700),
      text(col.company, rowY + 25, 38, [80, 90, 160], div.company_name.slice(0, 25)),
      text(col.dividend, rowY + 25, 42, [34, 177, 76], `₹${div.dividend_amount.toFixed(2)}`, 700),
      text(col.date, rowY + 25, 42, [230, 126, 34], formatDate(new Date(div.distribution_date), { day: '2-digit', month: 'short', timeZone: 'UTC' })),
      text(col.company, rowY + 95, 38, [155, 89, 182], `📊 Yield: ${div.dividend_yield}%`),
      div.eligible_if_buy_today
        ? text(col.symbol, rowY + 95, 38, [52, 152, 219], '✓ BUY TODAY!')
        : text(col.symbol, rowY + 95, 38, [192, 57, 43], '✗ MISSED'),
    )
    rowY += rowH + 25
  })

  // Footer
  const footerY = rowY + 40
  parts.push(
    `<line x1="${PADDING}" y1="${footerY}" x2="${WIDTH - PADDING}" y2="${footerY}" stroke="rgb(200,200,200)" stroke-width="3"/>`,
    text(PADDING, footerY + 50, 38, [80, 80, 80], '📱 Share this insight with your investment community'),
    text(PADDING, footerY + 110, 38, [100, 100, 100], '💡 Dividend Tracker • Smart Investment Tool'),
    text(PADDING, footerY + 170, 38, [120, 120, 120], '🎯 Invest Wisely • Track Dividends Daily'),
    `<rect x="0" y="${HEIGHT - 80}" width="${WIDTH}" height="80" fill="rgb(102,126,234)"/>`,
    text(60, HEIGHT - 62, 34, [255, 255, 255], 'www.dividendtracker.com • Made with ❤️ for Smart Investors'),
  )

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" font-family="${FONT}">` +
    parts.join('') +
    `</svg>`
  )
}
