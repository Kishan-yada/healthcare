"use client";

import { useQuery } from "@tanstack/react-query";
import { nepseService } from "@/services/nepseService";
import { TradingViewChart } from "@/components/stocks/TradingViewChart";
import { formatPrice, formatPercent, formatVolume } from "@/utils/formatters";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Bell, Share2, Loader2 } from "lucide-react";
import { useParams } from "next/navigation";

export default async function StockDetailPage() {
  const { symbol } = useParams() as { symbol: string };

  const { data: stock, isLoading: isStockLoading } = useQuery({
    queryKey: ["stock", symbol],
    queryFn: () => nepseService.getStockBySymbol(symbol),
  });

  const { data: history, isLoading: isHistoryLoading } = useQuery({
    queryKey: ["history", symbol],
    queryFn: async () => {
      const data = await nepseService.getPriceHistory(symbol);
      return data.map((d: any) => ({
        time: d.date,
        open: d.open,
        high: d.high,
        low: d.low,
        close: d.close,
      }));
    },
  });

  if (isStockLoading || isHistoryLoading) {
    return (
      <div className="flex h-96 items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-[#0B7A3E]" />
      </div>
    );
  }

  if (!stock) return <div className="p-20 text-center">Stock not found</div>;

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-zinc-500">
            <span>Home</span>
            <span>/</span>
            <span>Markets</span>
            <span>/</span>
            <span className="text-[#0B7A3E]">{symbol}</span>
          </div>
          <h1 className="text-4xl font-bold font-outfit text-white">
            {stock.company_name} <span className="text-zinc-500">({symbol})</span>
          </h1>
          <div className="mt-4 flex items-center gap-4">
            <span className="text-3xl font-bold font-mono text-white">
              {formatPrice(stock.price_history?.[0]?.close || 0)}
            </span>
            <span className={`text-lg font-mono ${stock.price_history?.[0]?.change >= 0 ? "text-green-500" : "text-red-500"}`}>
              {stock.price_history?.[0]?.change >= 0 ? "+" : ""}{stock.price_history?.[0]?.change} ({formatPercent(stock.price_history?.[0]?.change_percent || 0)})
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <Button variant="outline" className="border-zinc-800 bg-zinc-900 text-white">
            <Star className="mr-2 h-4 w-4" /> Watchlist
          </Button>
          <Button variant="outline" className="border-zinc-800 bg-zinc-900 text-white">
            <Bell className="mr-2 h-4 w-4" /> Alert
          </Button>
          <Button variant="outline" className="border-zinc-800 bg-zinc-900 text-white">
            <Share2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Chart Section */}
      <Card className="mb-8 border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-800 py-3">
          <div className="flex gap-2">
            {["1D", "1W", "1M", "3M", "1Y", "ALL"].map((t) => (
              <Button key={t} variant="ghost" size="sm" className="h-8 px-3 text-xs text-zinc-400 hover:text-white">
                {t}
              </Button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="pt-6">
          {history && <TradingViewChart data={history} />}
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: "High", value: formatPrice(stock.price_history?.[0]?.high || 0) },
          { label: "Low", value: formatPrice(stock.price_history?.[0]?.low || 0) },
          { label: "Volume", value: formatVolume(stock.price_history?.[0]?.volume || 0) },
          { label: "Turnover", value: stock.price_history?.[0]?.turnover ? `Rs ${(stock.price_history[0].turnover / 100000).toFixed(2)}L` : "-" },
        ].map((stat) => (
          <Card key={stat.label} className="border-zinc-800 bg-zinc-900/30">
            <CardContent className="p-4">
              <p className="text-xs text-zinc-500 uppercase mb-1">{stat.label}</p>
              <p className="text-lg font-bold font-mono text-white">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
