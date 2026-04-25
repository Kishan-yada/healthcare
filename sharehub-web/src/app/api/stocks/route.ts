import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabaseServer"
import * as z from "zod"

const querySchema = z.object({
  sector: z.string().optional(),
  sort: z.enum(["change", "volume", "symbol"]).default("symbol"),
  limit: z.coerce.number().optional().default(500),
})

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = querySchema.safeParse(Object.fromEntries(searchParams))

  if (!query.success) {
    return NextResponse.json({ error: query.error }, { status: 400 })
  }

  const { sector, sort, limit } = query.data

  try {
    const supabase = await createClient()
    let dbQuery = supabase
      .from('stocks')
      .select('*, price_history(close, change, change_percent, volume)')
      .limit(limit)

    if (sector) {
      dbQuery = dbQuery.eq('sector', sector)
    }

    const { data, error } = await dbQuery
    if (error) throw error

    return NextResponse.json(data)
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
