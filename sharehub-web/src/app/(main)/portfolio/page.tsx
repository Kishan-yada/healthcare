"use client";

import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";
import { formatPrice, formatPercent } from "@/utils/formatters";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Plus, Download, TrendingUp, TrendingDown } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { redirect } from "next/navigation";

export default function PortfolioPage() {
  const { user, isLoading: isAuthLoading } = useAuth();

  const { data: holdings, isLoading: isHoldingsLoading } = useQuery({
    queryKey: ["portfolio", user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data, error } = await supabase
        .from("portfolio_holdings")
        .select("*, stocks(symbol, company_name)")
        .eq("user_id", user.id);
      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  if (isAuthLoading) return null;
  if (!user) redirect("/login");

  const totalInvested = holdings?.reduce((acc: number, h: any) => acc + (h.qty * h.avg_price), 0) || 0;
  const currentValue = holdings?.reduce((acc: number, h: any) => acc + (h.qty * (h.ltp || h.avg_price)), 0) || 0;
  const totalPL = currentValue - totalInvested;
  const plPercent = totalInvested > 0 ? (totalPL / totalInvested) * 100 : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold font-outfit text-white">Portfolio Tracker</h1>
        <div className="flex gap-2">
          <Button variant="outline" className="border-zinc-800 bg-zinc-900 text-white">
            <Download className="mr-2 h-4 w-4" /> Import
          </Button>
          <Button className="bg-[#0B7A3E] hover:bg-[#0B7A3E]/90 text-white">
            <Plus className="mr-2 h-4 w-4" /> Add Holding
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Total Investment</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white font-mono">{formatPrice(totalInvested)}</div>
          </CardContent>
        </Card>
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Current Value</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white font-mono">{formatPrice(currentValue)}</div>
          </CardContent>
        </Card>
        <Card className="border-zinc-800 bg-zinc-900/50">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-zinc-400">Total P&L</CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold font-mono ${totalPL >= 0 ? "text-green-500" : "text-red-500"}`}>
              {totalPL >= 0 ? "+" : ""}{formatPrice(totalPL)} ({formatPercent(plPercent)})
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Holdings Table */}
      <Card className="border-zinc-800 bg-zinc-900/30 overflow-hidden">
        <Table>
          <TableHeader className="bg-zinc-900/50">
            <TableRow className="border-zinc-800">
              <TableHead className="text-zinc-400">Symbol</TableHead>
              <TableHead className="text-right text-zinc-400">Qty</TableHead>
              <TableHead className="text-right text-zinc-400">Avg. Price</TableHead>
              <TableHead className="text-right text-zinc-400">LTP</TableHead>
              <TableHead className="text-right text-zinc-400">P&L</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {holdings?.map((holding: any) => {
              const pl = (holding.ltp - holding.avg_price) * holding.qty;
              return (
                <TableRow key={holding.id} className="border-zinc-800 hover:bg-zinc-800/50">
                  <TableCell className="font-bold text-white">{holding.stocks?.symbol}</TableCell>
                  <TableCell className="text-right text-zinc-400 font-mono">{holding.qty}</TableCell>
                  <TableCell className="text-right text-zinc-400 font-mono">{formatPrice(holding.avg_price)}</TableCell>
                  <TableCell className="text-right text-white font-mono">{formatPrice(holding.ltp || holding.avg_price)}</TableCell>
                  <TableCell className={`text-right font-mono ${pl >= 0 ? "text-green-500" : "text-red-500"}`}>
                    {pl >= 0 ? "+" : ""}{formatPrice(pl)}
                  </TableCell>
                </TableRow>
              );
            })}
            {(!holdings || holdings.length === 0) && (
              <TableRow>
                <TableCell colSpan={5} className="h-24 text-center text-zinc-500">
                  No holdings found. Click "Add Holding" to start tracking.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
