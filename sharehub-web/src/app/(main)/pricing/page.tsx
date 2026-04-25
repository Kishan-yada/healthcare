"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";

const PLANS = [
  {
    name: "Free",
    price: "Rs 0",
    description: "Basic features for beginner investors",
    features: ["3 Watchlists", "3 Price Alerts", "Real-time Prices", "Basic Charts"],
    button: "Current Plan",
    premium: false,
  },
  {
    name: "Premium Monthly",
    price: "Rs 299",
    description: "Advanced tools for active traders",
    features: ["Unlimited Watchlists", "Unlimited Alerts", "AI Trading Signals", "IPO Probability", "Advanced Analytics", "Ad-free Experience"],
    button: "Upgrade Now",
    premium: true,
  },
  {
    name: "Premium Annual",
    price: "Rs 2,499",
    description: "Save 30% with yearly subscription",
    features: ["All Premium Features", "Priority Support", "Early Access to Features", "Exclusive Market Reports"],
    button: "Go Yearly",
    premium: true,
    popular: true,
  },
];

export default function PricingPage() {
  return (
    <div className="container mx-auto px-4 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-bold font-outfit text-white mb-4">Simple, Transparent Pricing</h1>
        <p className="text-zinc-500 text-lg">Choose the plan that fits your investing style</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {PLANS.map((plan) => (
          <Card key={plan.name} className={`border-zinc-800 bg-zinc-900/50 flex flex-col relative ${plan.popular ? "border-[#0B7A3E] ring-1 ring-[#0B7A3E]" : ""}`}>
            {plan.popular && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#0B7A3E] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                Most Popular
              </div>
            )}
            <CardHeader>
              <CardTitle className="text-white text-2xl font-outfit">{plan.name}</CardTitle>
              <CardDescription className="text-zinc-500">{plan.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
              <div className="mb-8">
                <span className="text-4xl font-bold text-white font-mono">{plan.price}</span>
                {plan.name !== "Free" && <span className="text-zinc-500 text-sm ml-2">/ month</span>}
              </div>
              <ul className="space-y-4">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-sm text-zinc-400">
                    <Check className="h-4 w-4 text-[#0B7A3E]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className={`w-full ${plan.premium ? "bg-[#0B7A3E] hover:bg-[#0B7A3E]/90 text-white" : "border-zinc-700 bg-zinc-800 text-white"}`}>
                {plan.button}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
