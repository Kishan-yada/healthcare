"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useMarketStore } from "@/stores/marketStore";

export default function HomePage() {
  const { isMarketOpen } = useMarketStore();

  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[calc(100vh-64px)] flex items-center overflow-hidden border-b border-zinc-900 px-4 pt-20">
        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <div className="flex items-center gap-2">
              <Badge variant="outline" className={`border-[#0B7A3E] text-[#0B7A3E] ${isMarketOpen ? "animate-pulse" : ""}`}>
                {isMarketOpen ? "Market Open" : "Market Closed"}
              </Badge>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold font-outfit leading-tight text-white">
              Trade Smarter on <br />
              <span className="bg-gradient-to-r from-[#0B7A3E] to-blue-500 bg-clip-text text-transparent">
                Nepal's Best
              </span> <br />
              Stock Platform
            </h1>

            <p className="text-lg text-zinc-400 max-w-lg leading-relaxed">
              Join thousands of smart investors in Nepal. Get real-time NEPSE data,
              AI-driven trading signals, and powerful portfolio analytics.
            </p>

            <div className="flex flex-wrap gap-4 mt-4">
              <Link href="/markets">
                <Button size="lg" className="bg-[#0B7A3E] hover:bg-[#0B7A3E]/90 text-white px-8">
                  Explore Markets
                </Button>
              </Link>
              <Link href="/pricing">
                <Button size="lg" variant="outline" className="border-zinc-700 text-white hover:bg-zinc-800 px-8">
                  View Plans
                </Button>
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-10 text-sm text-zinc-500 font-mono">
              <div className="flex flex-col">
                <span className="text-white font-bold text-xl">5M+</span>
                Demat Holders
              </div>
              <div className="flex flex-col border-l border-zinc-800 pl-10">
                <span className="text-white font-bold text-xl">250+</span>
                Listed Stocks
              </div>
              <div className="flex flex-col border-l border-zinc-800 pl-10">
                <span className="text-white font-bold text-xl">99.9%</span>
                Data Uptime
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="rounded-2xl border border-zinc-800 bg-zinc-900/50 p-8 backdrop-blur-sm shadow-2xl">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white font-outfit">NEPSE Index</h3>
                  <p className="text-sm text-zinc-500 font-mono">Real-time Tracker</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-green-500 font-mono">2,145.20</div>
                  <div className="text-sm text-green-500">+12.40 (0.58%)</div>
                </div>
              </div>
              <div className="h-64 w-full bg-zinc-950/50 rounded-lg border border-zinc-800 flex items-end justify-between p-4 gap-2">
                 {[40, 55, 45, 60, 75, 65, 80, 95, 85, 100, 90, 110].map((h, i) => (
                   <motion.div
                    key={i}
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
                    className="flex-1 bg-[#0B7A3E]/40 rounded-t-sm"
                   />
                 ))}
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  { s: "NABIL", p: "452.0", c: "+1.2%" },
                  { s: "AKPL", p: "245.5", c: "-0.5%" },
                ].map((item) => (
                  <div key={item.s} className="rounded-lg bg-zinc-950 p-3 flex justify-between items-center border border-zinc-800">
                    <span className="font-bold text-sm text-white">{item.s}</span>
                    <span className={`text-xs ${item.c.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>{item.c}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
