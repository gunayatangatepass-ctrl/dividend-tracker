// Replaces the Flask /api/refresh route in app.py. Data is computed per request,
// so there is no cache to rebuild.
import { getUpcomingDividends } from '../lib/dividends.mts'

export default async () => {
  try {
    const dividends = getUpcomingDividends()
    return Response.json({
      status: 'success',
      message: 'Dividends updated successfully',
      total_count: dividends.length,
    })
  } catch (error) {
    return Response.json({ status: 'error', message: String(error) }, { status: 500 })
  }
}

export const config = { path: '/api/refresh' }
