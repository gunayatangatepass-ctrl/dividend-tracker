// Port of the dividend logic in app.py (SAMPLE_DIVIDENDS + get_upcoming_dividends)
// so the API can run as Netlify Functions instead of a Flask server.

export interface CompanyInfo {
  name: string
  sector: string
  price: number
  yield: number
  market_cap: string
  pe_ratio: number
  high_52w: number
  low_52w: number
  description: string
}

// Same entries, in the same order, as SAMPLE_DIVIDENDS in app.py.
export const SAMPLE_DIVIDENDS: [string, CompanyInfo][] = [
  ["TCS.NS", {"name": "Tata Consultancy Services", "sector": "IT", "price": 3850, "yield": 2.1, "market_cap": "14.5L Cr", "pe_ratio": 26.5, "high_52w": 4200, "low_52w": 3100, "description": "Leading IT services company"}],
  ["INFY.NS", {"name": "Infosys Limited", "sector": "IT", "price": 1980, "yield": 1.5, "market_cap": "8.2L Cr", "pe_ratio": 24.3, "high_52w": 2150, "low_52w": 1650, "description": "Global IT consulting firm"}],
  ["WIPRO.NS", {"name": "Wipro Limited", "sector": "IT", "price": 380, "yield": 3.2, "market_cap": "3.8L Cr", "pe_ratio": 18.2, "high_52w": 450, "low_52w": 320, "description": "IT services and consulting"}],
  ["HCL.NS", {"name": "HCL Technologies", "sector": "IT", "price": 1720, "yield": 2.8, "market_cap": "6.2L Cr", "pe_ratio": 22.1, "high_52w": 1950, "low_52w": 1450, "description": "IT services provider"}],
  ["TECH.NS", {"name": "Tech Mahindra", "sector": "IT", "price": 1280, "yield": 2.0, "market_cap": "4.8L Cr", "pe_ratio": 20.5, "high_52w": 1550, "low_52w": 1100, "description": "IT services company"}],
  ["MPHASIS.NS", {"name": "Mphasis", "sector": "IT", "price": 2850, "yield": 1.8, "market_cap": "2.1L Cr", "pe_ratio": 19.2, "high_52w": 3200, "low_52w": 2400, "description": "IT services and BPO"}],
  ["MINDTREE.NS", {"name": "MindTree Limited", "sector": "IT", "price": 3680, "yield": 1.5, "market_cap": "2.8L Cr", "pe_ratio": 21.8, "high_52w": 4100, "low_52w": 3100, "description": "Digital transformation services"}],
  ["LT.NS", {"name": "Larsen & Toubro", "sector": "Infrastructure", "price": 3950, "yield": 1.9, "market_cap": "4.5L Cr", "pe_ratio": 23.4, "high_52w": 4300, "low_52w": 3200, "description": "Engineering & construction"}],
  ["HDFCBANK.NS", {"name": "HDFC Bank Limited", "sector": "Banks", "price": 1580, "yield": 2.5, "market_cap": "12.1L Cr", "pe_ratio": 28.7, "high_52w": 1850, "low_52w": 1200, "description": "Leading private sector bank"}],
  ["ICICIBANK.NS", {"name": "ICICI Bank Limited", "sector": "Banks", "price": 1220, "yield": 2.8, "market_cap": "9.2L Cr", "pe_ratio": 25.3, "high_52w": 1450, "low_52w": 950, "description": "Major private bank"}],
  ["AXISBANK.NS", {"name": "Axis Bank Limited", "sector": "Banks", "price": 1090, "yield": 2.6, "market_cap": "7.8L Cr", "pe_ratio": 22.9, "high_52w": 1300, "low_52w": 850, "description": "Private sector bank"}],
  ["SBIN.NS", {"name": "State Bank of India", "sector": "Banks", "price": 890, "yield": 3.5, "market_cap": "8.5L Cr", "pe_ratio": 19.2, "high_52w": 1050, "low_52w": 700, "description": "Largest public sector bank"}],
  ["INDUSIND.NS", {"name": "IndusInd Bank", "sector": "Banks", "price": 1450, "yield": 2.1, "market_cap": "1.9L Cr", "pe_ratio": 24.1, "high_52w": 1700, "low_52w": 1100, "description": "Private sector bank"}],
  ["KOTAKBANK.NS", {"name": "Kotak Mahindra Bank", "sector": "Banks", "price": 2320, "yield": 2.3, "market_cap": "3.2L Cr", "pe_ratio": 26.8, "high_52w": 2700, "low_52w": 1950, "description": "Premium banking services"}],
  ["FEDERALBNK.NS", {"name": "Federal Bank Limited", "sector": "Banks", "price": 185, "yield": 2.9, "market_cap": "1.2L Cr", "pe_ratio": 20.5, "high_52w": 220, "low_52w": 140, "description": "Private sector bank"}],
  ["IDFCFIRSTB.NS", {"name": "IDFC FIRST Bank", "sector": "Banks", "price": 92, "yield": 1.2, "market_cap": "0.8L Cr", "pe_ratio": 15.2, "high_52w": 110, "low_52w": 65, "description": "New private sector bank"}],
  ["AUBANK.NS", {"name": "AU Small Finance Bank", "sector": "Banks", "price": 650, "yield": 2.0, "market_cap": "0.9L Cr", "pe_ratio": 18.3, "high_52w": 800, "low_52w": 500, "description": "Small finance bank"}],
  ["HDFC.NS", {"name": "Housing Development Finance Corporation", "sector": "Finance", "price": 2850, "yield": 3.1, "market_cap": "4.2L Cr", "pe_ratio": 27.5, "high_52w": 3200, "low_52w": 2100, "description": "Housing finance company"}],
  ["RELIANCE.NS", {"name": "Reliance Industries Limited", "sector": "Energy", "price": 1280, "yield": 1.8, "market_cap": "15.2L Cr", "pe_ratio": 32.1, "high_52w": 1450, "low_52w": 1050, "description": "Diversified conglomerate"}],
  ["NTPC.NS", {"name": "NTPC Limited", "sector": "Energy", "price": 320, "yield": 5.2, "market_cap": "2.8L Cr", "pe_ratio": 14.2, "high_52w": 380, "low_52w": 250, "description": "Largest power producer"}],
  ["POWERGRID.NS", {"name": "Power Grid Corporation of India", "sector": "Energy", "price": 310, "yield": 4.8, "market_cap": "3.1L Cr", "pe_ratio": 16.8, "high_52w": 370, "low_52w": 240, "description": "Transmission company"}],
  ["COALINDIA.NS", {"name": "Coal India Limited", "sector": "Energy", "price": 450, "yield": 6.1, "market_cap": "2.5L Cr", "pe_ratio": 12.3, "high_52w": 520, "low_52w": 350, "description": "Coal mining company"}],
  ["ONGC.NS", {"name": "Oil and Natural Gas Corporation", "sector": "Energy", "price": 320, "yield": 5.9, "market_cap": "2.2L Cr", "pe_ratio": 11.5, "high_52w": 380, "low_52w": 260, "description": "Oil & gas explorer"}],
  ["OIL.NS", {"name": "Oil India Limited", "sector": "Energy", "price": 540, "yield": 4.2, "market_cap": "0.9L Cr", "pe_ratio": 13.2, "high_52w": 650, "low_52w": 420, "description": "Oil exploration company"}],
  ["BHARTIARTL.NS", {"name": "Bharti Airtel Limited", "sector": "Telecom", "price": 1750, "yield": 2.4, "market_cap": "4.2L Cr", "pe_ratio": 85.3, "high_52w": 1950, "low_52w": 1400, "description": "Telecom service provider"}],
  ["VODAFONE.NS", {"name": "Vodafone Idea Limited", "sector": "Telecom", "price": 8.5, "yield": 0.0, "market_cap": "0.2L Cr", "pe_ratio": 3.1, "high_52w": 15, "low_52w": 5, "description": "Telecom operator"}],
  ["IDEA.NS", {"name": "Idea Cellular Limited", "sector": "Telecom", "price": 7.2, "yield": 0.0, "market_cap": "0.15L Cr", "pe_ratio": 2.8, "high_52w": 12, "low_52w": 4, "description": "Telecom services"}],
  ["MARUTI.NS", {"name": "Maruti Suzuki India", "sector": "Auto", "price": 10850, "yield": 1.2, "market_cap": "2.1L Cr", "pe_ratio": 31.2, "high_52w": 12000, "low_52w": 8500, "description": "Car manufacturer"}],
  ["TATAMOTORS.NS", {"name": "Tata Motors Limited", "sector": "Auto", "price": 655, "yield": 0.5, "market_cap": "1.8L Cr", "pe_ratio": 28.1, "high_52w": 850, "low_52w": 500, "description": "Auto manufacturing"}],
  ["BAJAJ-AUTO.NS", {"name": "Bajaj Auto Limited", "sector": "Auto", "price": 9850, "yield": 1.1, "market_cap": "1.5L Cr", "pe_ratio": 35.2, "high_52w": 11000, "low_52w": 7800, "description": "Two and three wheeler manufacturer"}],
  ["HYUNDAI.NS", {"name": "Hyundai Motor India", "sector": "Auto", "price": 1955, "yield": 2.3, "market_cap": "1.2L Cr", "pe_ratio": 40.1, "high_52w": 2250, "low_52w": 1500, "description": "Car manufacturer"}],
  ["ITC.NS", {"name": "ITC Limited", "sector": "FMCG", "price": 440, "yield": 3.8, "market_cap": "4.1L Cr", "pe_ratio": 24.3, "high_52w": 520, "low_52w": 350, "description": "Diversified FMCG company"}],
  ["HUL.NS", {"name": "Hindustan Unilever Limited", "sector": "FMCG", "price": 2650, "yield": 2.3, "market_cap": "7.2L Cr", "pe_ratio": 51.2, "high_52w": 3000, "low_52w": 2200, "description": "Leading FMCG company"}],
  ["NESTLEIND.NS", {"name": "Nestlé India Limited", "sector": "FMCG", "price": 2280, "yield": 1.6, "market_cap": "2.8L Cr", "pe_ratio": 58.3, "high_52w": 2600, "low_52w": 1800, "description": "Food and beverages"}],
  ["BRITANNIA.NS", {"name": "Britannia Industries Limited", "sector": "FMCG", "price": 4850, "yield": 0.9, "market_cap": "2.3L Cr", "pe_ratio": 45.2, "high_52w": 5500, "low_52w": 3800, "description": "Food products company"}],
  ["MARICO.NS", {"name": "Marico Limited", "sector": "FMCG", "price": 685, "yield": 2.7, "market_cap": "1.9L Cr", "pe_ratio": 38.1, "high_52w": 800, "low_52w": 550, "description": "Consumer products"}],
  ["GODREJ.NS", {"name": "Godrej Industries Limited", "sector": "FMCG", "price": 880, "yield": 1.5, "market_cap": "0.8L Cr", "pe_ratio": 35.2, "high_52w": 1050, "low_52w": 700, "description": "Consumer goods company"}],
  ["HINDUNILVR.NS", {"name": "Hindustan Unilever (Personal Care)", "sector": "FMCG", "price": 2650, "yield": 2.3, "market_cap": "7.2L Cr", "pe_ratio": 51.2, "high_52w": 3000, "low_52w": 2200, "description": "Personal care products"}],
  ["COLPAL.NS", {"name": "Colgate-Palmolive (India)", "sector": "FMCG", "price": 2480, "yield": 1.8, "market_cap": "1.6L Cr", "pe_ratio": 42.5, "high_52w": 2850, "low_52w": 1950, "description": "Oral care and hygiene"}],
  ["DRREDDY.NS", {"name": "Dr. Reddy's Laboratories", "sector": "Pharma", "price": 6785, "yield": 1.2, "market_cap": "4.8L Cr", "pe_ratio": 29.3, "high_52w": 7500, "low_52w": 5200, "description": "Pharmaceutical company"}],
  ["SUNPHARMA.NS", {"name": "Sun Pharmaceutical Industries", "sector": "Pharma", "price": 780, "yield": 0.8, "market_cap": "2.1L Cr", "pe_ratio": 26.2, "high_52w": 950, "low_52w": 600, "description": "Pharma manufacturer"}],
  ["CIPLA.NS", {"name": "Cipla Limited", "sector": "Pharma", "price": 1580, "yield": 2.1, "market_cap": "2.2L Cr", "pe_ratio": 24.5, "high_52w": 1850, "low_52w": 1200, "description": "Pharmaceutical company"}],
  ["LUPIN.NS", {"name": "Lupin Limited", "sector": "Pharma", "price": 1845, "yield": 1.5, "market_cap": "1.9L Cr", "pe_ratio": 28.1, "high_52w": 2200, "low_52w": 1400, "description": "Pharma company"}],
  ["ULTRACEMCO.NS", {"name": "UltraTech Cement Limited", "sector": "Cement", "price": 11850, "yield": 1.3, "market_cap": "3.2L Cr", "pe_ratio": 32.5, "high_52w": 13200, "low_52w": 9000, "description": "Cement manufacturer"}],
  ["AMBUJACEM.NS", {"name": "Ambuja Cements Limited", "sector": "Cement", "price": 680, "yield": 3.9, "market_cap": "1.8L Cr", "pe_ratio": 18.2, "high_52w": 800, "low_52w": 520, "description": "Cement producer"}],
  ["LARSENTOUB.NS", {"name": "Larsen & Toubro Limited", "sector": "Infrastructure", "price": 3950, "yield": 1.9, "market_cap": "4.5L Cr", "pe_ratio": 23.4, "high_52w": 4300, "low_52w": 3200, "description": "Engineering & construction"}],
  ["BHARATIFRA.NS", {"name": "Bharati Infrastructure", "sector": "Infrastructure", "price": 250, "yield": 2.5, "market_cap": "0.5L Cr", "pe_ratio": 19.8, "high_52w": 320, "low_52w": 180, "description": "Infrastructure company"}],
  ["JSWSTEEL.NS", {"name": "JSW Steel Limited", "sector": "Steel", "price": 920, "yield": 2.6, "market_cap": "2.8L Cr", "pe_ratio": 21.3, "high_52w": 1100, "low_52w": 700, "description": "Steel manufacturer"}],
  ["DLF.NS", {"name": "DLF Limited", "sector": "RealEstate", "price": 850, "yield": 3.2, "market_cap": "1.2L Cr", "pe_ratio": 25.1, "high_52w": 1000, "low_52w": 650, "description": "Real estate company"}],
  ["HDFCLIFE.NS", {"name": "HDFC Life Insurance Company", "sector": "Insurance", "price": 650, "yield": 1.9, "market_cap": "2.1L Cr", "pe_ratio": 35.2, "high_52w": 800, "low_52w": 500, "description": "Life insurance company"}],
  ["ICICIPRULI.NS", {"name": "ICICI Prudential Life Insurance", "sector": "Insurance", "price": 680, "yield": 1.5, "market_cap": "1.8L Cr", "pe_ratio": 38.1, "high_52w": 850, "low_52w": 520, "description": "Life insurance provider"}],
]

const DAY_MS = 24 * 60 * 60 * 1000

// toFixed rounds the exact binary value, matching Python's round(n, 2)
const round2 = (n: number) => Number(n.toFixed(2))

// Today's date at UTC midnight, taken from the Indian calendar day since the app tracks NSE stocks.
function todayUtc(): Date {
  const ymd = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date())
  return new Date(`${ymd}T00:00:00Z`)
}

const addDays = (d: Date, days: number) => new Date(d.getTime() + days * DAY_MS)
const iso = (d: Date) => d.toISOString().slice(0, 10)
const daysBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / DAY_MS)

export function getUpcomingDividends() {
  const today = todayUtc()

  const upcoming = SAMPLE_DIVIDENDS.map(([symbol, info], i) => {
    // Distribute dividends across next 10 days
    const daysUntil = (i % 10) + 1
    const dividendDate = addDays(today, daysUntil)
    const exDividendDate = addDays(dividendDate, -1)
    const recordDate = addDays(exDividendDate, 1)
    const distributionDate = addDays(recordDate, 6)

    // You must own the stock BEFORE the ex-dividend date
    const eligible = today < exDividendDate

    const annualDividend = (info.yield * info.price) / 100

    return {
      symbol,
      company_name: info.name,
      sector: info.sector,
      announcement_date: iso(dividendDate),
      ex_dividend_date: iso(exDividendDate),
      record_date: iso(recordDate),
      distribution_date: iso(distributionDate),
      dividend_amount: round2(annualDividend / 4), // Quarterly dividend
      current_price: round2(info.price),
      dividend_yield: round2(info.yield),
      days_until: daysUntil,
      days_until_ex_date: daysBetween(today, exDividendDate),
      days_until_distribution: daysBetween(today, distributionDate),
      eligible_if_buy_today: eligible,
      eligibility_status: eligible ? 'QUALIFIED' : 'NOT QUALIFIED',
      market_cap: info.market_cap,
      pe_ratio: info.pe_ratio,
      high_52w: info.high_52w,
      low_52w: info.low_52w,
      description: info.description,
      annual_dividend: round2(annualDividend),
      five_year_dividend: round2(annualDividend * 5),
      roi_1year: round2(info.yield),
      roi_5year: round2(info.yield * 5),
    }
  })

  // Sort by days until dividend (stable, like Python's sort)
  upcoming.sort((a, b) => a.days_until - b.days_until)
  return upcoming
}

export type Dividend = ReturnType<typeof getUpcomingDividends>[number]
