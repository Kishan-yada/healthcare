export const nepseService = {
  async getAllStocks() {
    const response = await fetch('/api/stocks')
    return response.json()
  },

  async getPriceHistory(symbol: string, days: number = 30) {
    const response = await fetch(`/api/stocks/${symbol}/history?days=${days}`)
    return response.json()
  },

  async getStockBySymbol(symbol: string) {
    const response = await fetch(`/api/stocks/${symbol}`)
    return response.json()
  }
}
