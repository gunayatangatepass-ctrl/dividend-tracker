// Replaces the Flask /api/generate-card and /api/download-card routes in app.py.
import { getUpcomingDividends } from '../lib/dividends.mts'
import { generateShareableCard } from '../lib/card.mts'

export default async (req: Request) => {
  try {
    const svg = generateShareableCard(getUpcomingDividends())

    if (new URL(req.url).pathname === '/api/download-card') {
      const stamp = new Date().toISOString().replace(/[-:]/g, '').replace('T', '_').slice(0, 15)
      return new Response(svg, {
        headers: {
          'Content-Type': 'image/svg+xml',
          'Content-Disposition': `attachment; filename="dividend_tracker_${stamp}.svg"`,
        },
      })
    }

    return Response.json({
      status: 'success',
      image: `data:image/svg+xml;base64,${Buffer.from(svg, 'utf8').toString('base64')}`,
    })
  } catch (error) {
    return Response.json({ status: 'error', message: String(error) }, { status: 500 })
  }
}

export const config = { path: ['/api/generate-card', '/api/download-card'] }
