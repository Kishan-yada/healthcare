"use client";

import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, Minus, Lock, Loader2 } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function SignalsPage() {
  const { user } = useAuth();
  const isPremium = false; // Placeholder for subscription check

  const { data: signals, isLoading } = useQuery({
    queryKey: ["signals"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ai_signals")
        .select("*, stocks(symbol, company_name)")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-outfit text-white">AI Trading Signals</h1>
        <p className="text-zinc-500">Intelligent buy/sell signals based on technical analysis</p>
      </div>

      {!isPremium && (
        <Card className="mb-12 border-[#B8860B]/50 bg-[#B8860B]/10 overflow-hidden relative">
          <CardContent className="p-12 text-center flex flex-col items-center">
            <Lock className="h-12 w-12 text-[#B8860B] mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Premium Feature</h2>
            <p className="text-zinc-400 max-w-md mb-8">
              AI Signals are only available to Premium members. Upgrade your plan to get real-time buy/sell alerts and advanced market analysis.
            </p>
            <Button className="bg-[#B8860B] hover:bg-[#B8860B]/90 text-white px-10">
              Upgrade to Premium
            </Button>
          </CardContent>
          <div className="absolute inset-0 bg-zinc-950/40 backdrop-blur-[2px] -z-10" />
        </Card>
      )}

      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 ${!isPremium ? "opacity-50 pointer-events-none" : ""}`}>
        {signals?.map((signal: any) => (
          <Card key={signal.id} className="border-zinc-800 bg-zinc-900/30">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-white">{signal.stocks?.symbol}</CardTitle>
                <p className="text-[10px] text-zinc-500 uppercase">{signal.stocks?.company_name}</p>
              </div>
              <Badge className={
                signal.signal === 'strong_buy' || signal.signal === 'buy' ? "bg-green-500" :
                signal.signal === 'sell' || signal.signal === 'strong_sell' ? "bg-red-500" :
                "bg-zinc-500"
              }>
                {signal.signal.replace('_', ' ').toUpperCase()}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs text-zinc-500">Confidence</span>
                <span className="text-sm font-bold text-white">{signal.confidence}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#0B7A3E]"
                  style={{ width: `${signal.confidence}%` }}
                />
              </div>
              <p className="mt-6 text-sm text-zinc-400 italic">
                "{signal.reasoning}"
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
