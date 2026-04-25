import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabaseServer"

export async function GET(
  request: NextRequest,
  { params }: { params: { symbol: string } }
) {
  const { symbol } = params
  const { searchParams } = new URL(request.url)
  const days = parseInt(searchParams.get("days") || "30")

  try {
    const supabase = await createClient()
    const date = new Date()
    date.setDate(date.getDate() - days)

    const { data, error } = await supabase
      .from('price_history')
      .select('date, open, high, low, close, volume')
      .eq('symbol', symbol)
      .gte('date', date.toISOString().split('T')[0])
      .order('date', { ascending: true })

    if (error) throw error
    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
