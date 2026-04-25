"use client";

import { useStocks } from "@/hooks/useStocks";
import { formatPrice, formatPercent } from "@/utils/formatters";

export function LiveTicker() {
  const { data: stocks } = useStocks();

  if (!stocks || stocks.length === 0) return null;

  return (
    <div className="w-full overflow-hidden bg-zinc-900 border-b border-zinc-800 py-2">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...stocks, ...stocks].map((stock: any, index: number) => {
          const latestPrice = stock.price_history?.[0]?.close || 0;
          const changePercent = stock.price_history?.[0]?.change_percent || 0;
          const isPositive = changePercent >= 0;

          return (
            <div key={`${stock.symbol}-${index}`} className="mx-6 flex items-center gap-2 text-sm font-mono">
              <span className="font-bold text-white">{stock.symbol}</span>
              <span className="text-zinc-400">Rs {latestPrice.toFixed(1)}</span>
              <span className={isPositive ? "text-green-500" : "text-red-500"}>
                {isPositive ? "▲" : "▼"} {Math.abs(changePercent).toFixed(2)}%
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
