// Market data service dengan mock data untuk development
// Production akan menggunakan Binance WebSocket

export interface PriceData {
  timestamp: number
  open: number
  high: number
  low: number
  close: number
  volume: number
}

export interface TickerData {
  symbol: string
  price: number
  change24h: number
  changePercent24h: number
  high24h: number
  low24h: number
  volume24h: number
}

class MarketDataService {
  private subscribers: Map<string, Set<(data: TickerData) => void>> = new Map()
  private mockInterval: NodeJS.Timeout | null = null
  private currentPrices: Map<string, number> = new Map()

  constructor() {
    // Initialize with some base prices
    this.currentPrices.set('BTCUSDT', 43250.50)
    this.currentPrices.set('ETHUSDT', 2285.75)
    this.currentPrices.set('BNBUSDT', 312.40)
    this.currentPrices.set('ADAUSDT', 0.5820)
  }

  // Subscribe to real-time price updates
  subscribe(symbol: string, callback: (data: TickerData) => void) {
    if (!this.subscribers.has(symbol)) {
      this.subscribers.set(symbol, new Set())
    }
    this.subscribers.get(symbol)!.add(callback)

    // Start mock updates if not already running
    if (!this.mockInterval) {
      this.startMockUpdates()
    }

    // Send initial data
    const currentPrice = this.currentPrices.get(symbol) || 0
    callback(this.generateTickerData(symbol, currentPrice))
  }

  // Unsubscribe from price updates
  unsubscribe(symbol: string, callback: (data: TickerData) => void) {
    const subs = this.subscribers.get(symbol)
    if (subs) {
      subs.delete(callback)
      if (subs.size === 0) {
        this.subscribers.delete(symbol)
      }
    }

    // Stop mock updates if no subscribers
    if (this.subscribers.size === 0 && this.mockInterval) {
      clearInterval(this.mockInterval)
      this.mockInterval = null
    }
  }

  // Generate mock price movement
  private startMockUpdates() {
    this.mockInterval = setInterval(() => {
      this.subscribers.forEach((callbacks, symbol) => {
        const currentPrice = this.currentPrices.get(symbol) || 0
        // Random price movement between -0.5% to +0.5%
        const change = currentPrice * (Math.random() * 0.01 - 0.005)
        const newPrice = currentPrice + change

        this.currentPrices.set(symbol, newPrice)

        const tickerData = this.generateTickerData(symbol, newPrice)

        callbacks.forEach(callback => {
          callback(tickerData)
        })
      })
    }, 2000) // Update every 2 seconds
  }

  private generateTickerData(symbol: string, price: number): TickerData {
    const basePrice = price * 0.98 // Assume 2% range for 24h
    return {
      symbol,
      price,
      change24h: price - basePrice,
      changePercent24h: ((price - basePrice) / basePrice) * 100,
      high24h: price * 1.015,
      low24h: price * 0.985,
      volume24h: Math.random() * 1000000 + 500000,
    }
  }

  // Get historical candle data for charts
  async getCandleData(symbol: string, interval: string, limit: number = 100): Promise<PriceData[]> {
    const currentPrice = this.currentPrices.get(symbol) || 43250
    const data: PriceData[] = []
    const now = Date.now()

    // Generate mock historical data
    for (let i = limit - 1; i >= 0; i--) {
      const timestamp = now - i * this.getIntervalMs(interval)
      const basePrice = currentPrice * (1 - Math.random() * 0.02) // Within 2% range
      const open = basePrice
      const close = basePrice * (1 + (Math.random() * 0.02 - 0.01))
      const high = Math.max(open, close) * (1 + Math.random() * 0.01)
      const low = Math.min(open, close) * (1 - Math.random() * 0.01)
      const volume = Math.random() * 10000 + 1000

      data.push({
        timestamp,
        open,
        high,
        low,
        close,
        volume,
      })
    }

    return data
  }

  private getIntervalMs(interval: string): number {
    const intervals: { [key: string]: number } = {
      '1m': 60 * 1000,
      '5m': 5 * 60 * 1000,
      '15m': 15 * 60 * 1000,
      '1h': 60 * 60 * 1000,
      '4h': 4 * 60 * 60 * 1000,
      '1D': 24 * 60 * 60 * 1000,
    }
    return intervals[interval] || 60 * 1000
  }

  // Get current price
  getCurrentPrice(symbol: string): number {
    return this.currentPrices.get(symbol) || 0
  }

  // Cleanup
  destroy() {
    if (this.mockInterval) {
      clearInterval(this.mockInterval)
      this.mockInterval = null
    }
    this.subscribers.clear()
  }
}

// Singleton instance
export const marketDataService = new MarketDataService()
