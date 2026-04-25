"use client";

import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/lib/supabaseClient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Users, TrendingUp } from "lucide-react";

export default function IPOPage() {
  const { data: ipos, isLoading } = useQuery({
    queryKey: ["ipos"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("ipos")
        .select("*")
        .order("opening_date", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-outfit text-white">IPO Tracker</h1>
        <p className="text-zinc-500">Track upcoming and active IPOs in Nepal</p>
      </div>

      <Tabs defaultValue="active" className="w-full">
        <TabsList className="bg-zinc-900 border-zinc-800 mb-8">
          <TabsTrigger value="active">Open Now</TabsTrigger>
          <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
          <TabsTrigger value="closed">Closed</TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ipos?.filter(i => i.status === 'open').map((ipo: any) => (
            <Card key={ipo.id} className="border-zinc-800 bg-zinc-900/30 overflow-hidden group hover:border-[#0B7A3E] transition-colors">
              <div className="h-2 w-full bg-[#0B7A3E]" />
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge className="bg-[#0B7A3E]">{ipo.sector}</Badge>
                  <span className="text-xs text-zinc-500 font-mono">Closing in 2 days</span>
                </div>
                <CardTitle className="text-xl text-white group-hover:text-[#0B7A3E] transition-colors">
                  {ipo.company_name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-zinc-500 uppercase text-[10px] tracking-wider">Price per Share</p>
                    <p className="text-white font-bold font-mono">Rs {ipo.price}</p>
                  </div>
                  <div>
                    <p className="text-zinc-500 uppercase text-[10px] tracking-wider">Min Units</p>
                    <p className="text-white font-bold font-mono">{ipo.min_units}</p>
                  </div>
                </div>
                <Button className="w-full bg-[#0B7A3E] hover:bg-[#0B7A3E]/90 text-white">
                  Apply via Meroshare
                </Button>
              </CardContent>
            </Card>
          ))}
          {(!ipos || ipos.filter(i => i.status === 'open').length === 0) && (
            <div className="col-span-full py-20 text-center text-zinc-500 border border-dashed border-zinc-800 rounded-xl">
              No active IPOs at the moment.
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
