"use client";

import { useState } from "react";
import { useStocks } from "@/hooks/useStocks";
import { SECTORS } from "@/constants/sectors";
import { formatPrice, formatPercent, formatVolume } from "@/utils/formatters";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Search, LayoutGrid, List } from "lucide-react";
import Link from "next/link";

export default function MarketsPage() {
  const { data: stocks, isLoading } = useStocks();
  const [search, setSearch] = useState("");
  const [selectedSector, setSelectedSector] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  const filteredStocks = stocks?.filter((stock: any) => {
    const matchesSearch = stock.symbol.toLowerCase().includes(search.toLowerCase()) ||
                         stock.company_name.toLowerCase().includes(search.toLowerCase());
    const matchesSector = !selectedSector || stock.sector === selectedSector;
    return matchesSearch && matchesSector;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold font-outfit text-white">NEPSE Markets</h1>
          <p className="text-zinc-500">{filteredStocks?.length || 0} stocks found</p>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-full md:w-64">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
            <Input
              placeholder="Search symbol or name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10 bg-zinc-900 border-zinc-800"
            />
          </div>
          <div className="flex border border-zinc-800 rounded-lg overflow-hidden bg-zinc-900">
            <Button
              variant={viewMode === 'table' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('table')}
              className="rounded-none h-10 w-10"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
              size="icon"
              onClick={() => setViewMode('grid')}
              className="rounded-none h-10 w-10"
            >
              <LayoutGrid className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Sector Filter Chips */}
      <div className="flex flex-nowrap overflow-x-auto gap-2 pb-6 no-scrollbar">
        <Button
          variant={selectedSector === null ? "default" : "outline"}
          size="sm"
          onClick={() => setSelectedSector(null)}
          className={selectedSector === null ? "bg-[#0B7A3E]" : "border-zinc-800 text-zinc-400"}
        >
          All
        </Button>
        {SECTORS.map((sector) => (
          <Button
            key={sector}
            variant={selectedSector === sector ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedSector(sector)}
            className={selectedSector === sector ? "bg-[#0B7A3E]" : "border-zinc-800 text-zinc-400 whitespace-nowrap"}
          >
            {sector}
          </Button>
        ))}
      </div>

      {viewMode === 'table' ? (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900/30 overflow-hidden">
          <Table>
            <TableHeader className="bg-zinc-900/50">
              <TableRow className="hover:bg-transparent border-zinc-800">
                <TableHead className="text-zinc-400">Symbol</TableHead>
                <TableHead className="text-zinc-400">Sector</TableHead>
                <TableHead className="text-right text-zinc-400">LTP</TableHead>
                <TableHead className="text-right text-zinc-400">Change%</TableHead>
                <TableHead className="text-right text-zinc-400">Volume</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStocks?.map((stock: any) => {
                const latestPrice = stock.price_history?.[0]?.close || 0;
                const changePercent = stock.price_history?.[0]?.change_percent || 0;
                const volume = stock.price_history?.[0]?.volume || 0;

                return (
                  <TableRow key={stock.symbol} className="border-zinc-800 hover:bg-zinc-800/50 cursor-pointer">
                    <TableCell className="font-bold text-white">
                      <Link href={`/stocks/${stock.symbol}`}>
                        {stock.symbol}
                        <span className="block text-[10px] font-normal text-zinc-500 uppercase tracking-tight truncate max-w-[150px]">
                          {stock.company_name}
                        </span>
                      </Link>
                    </TableCell>
                    <TableCell className="text-sm text-zinc-400">{stock.sector}</TableCell>
                    <TableCell className="text-right font-mono text-white">{formatPrice(latestPrice)}</TableCell>
                    <TableCell className={`text-right font-mono ${changePercent >= 0 ? "text-green-500" : "text-red-500"}`}>
                      {formatPercent(changePercent)}
                    </TableCell>
                    <TableCell className="text-right text-zinc-400">{formatVolume(volume)}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredStocks?.map((stock: any) => {
            const latestPrice = stock.price_history?.[0]?.close || 0;
            const changePercent = stock.price_history?.[0]?.change_percent || 0;

            return (
              <Link key={stock.symbol} href={`/stocks/${stock.symbol}`}>
                <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/30 hover:border-[#0B7A3E] transition-colors group">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-bold text-white group-hover:text-[#0B7A3E]">{stock.symbol}</h3>
                      <p className="text-[10px] text-zinc-500 uppercase truncate max-w-[120px]">{stock.company_name}</p>
                    </div>
                    <Badge variant="outline" className={`font-mono ${changePercent >= 0 ? "text-green-500 border-green-500/20" : "text-red-500 border-red-500/20"}`}>
                      {formatPercent(changePercent)}
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold font-mono text-white">
                    {formatPrice(latestPrice)}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
