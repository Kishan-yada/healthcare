import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabaseServer"
import { nepseServerService } from "@/services/nepseServerService"

export async function GET(request: NextRequest) {
  const authHeader = request.headers.get("authorization")
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  try {
    const supabase = await createClient()
    const todayPriceData = await nepseServerService.getTodayPrice()
    const indicesData = await nepseServerService.getIndices()

    for (const item of todayPriceData.content) {
      await supabase.from('stocks').upsert({
        symbol: item.symbol,
        company_name: item.companyName,
        sector: item.sectorName,
      }, { onConflict: 'symbol' })

      await supabase.from('price_history').upsert({
        symbol: item.symbol,
        date: new Date().toISOString().split('T')[0],
        open: item.openPrice,
        high: item.highPrice,
        low: item.lowPrice,
        close: item.lastTradedPrice,
        volume: item.totalTradedQuantity,
        turnover: item.totalTradedValue,
        change: item.change,
        change_percent: item.percentChange,
      }, { onConflict: 'symbol,date' })
    }

    for (const index of indicesData) {
      await supabase.from('market_indices').upsert({
        name: index.indexName,
        value: index.currentValue,
        change: index.change,
        percent_change: index.perChange,
        date: new Date().toISOString().split('T')[0],
      }, { onConflict: 'name,date' })
    }

    return NextResponse.json({ success: true })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
