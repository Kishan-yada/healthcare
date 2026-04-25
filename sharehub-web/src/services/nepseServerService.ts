import { createClient } from "@/lib/supabaseServer"

const NEPSE_API_BASE = "https://nepalstock.com.np/api/nots"

export const nepseServerService = {
  async getTodayPrice() {
    const response = await fetch(`${NEPSE_API_BASE}/nepse-data/today-price?size=500`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    })
    return response.json()
  },

  async getIndices() {
    const response = await fetch(`${NEPSE_API_BASE}/nepse-index`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    })
    return response.json()
  },

  async getAllStocks() {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('stocks')
      .select('*, price_history(close, change, change_percent, volume)')
      .order('symbol', { ascending: true })
    if (error) throw error
    return data
  },

  async getStockBySymbol(symbol: string) {
    const supabase = await createClient()
    const { data, error } = await supabase
      .from('stocks')
      .select('*')
      .eq('symbol', symbol)
      .single()
    if (error) throw error
    return data
  }
}
