// Replaces the Flask /api/dividends route in app.py.
import { getUpcomingDividends } from '../lib/dividends.mts'

export default async () => {
  const dividends = getUpcomingDividends()
  return Response.json({
    dividends,
    last_update: new Date().toISOString(),
    total_count: dividends.length,
  })
}

export const config = { path: '/api/dividends' }
