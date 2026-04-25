import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 bg-zinc-950 py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B7A3E] font-bold text-white">
                SH
              </div>
              <span className="text-xl font-bold font-outfit">
                ShareHub <span className="text-[#0B7A3E]">Nepal</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm text-zinc-400">
              Nepal's most advanced stock market analytics platform. Empowering investors with real-time data and AI-driven insights.
            </p>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Markets</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/markets" className="hover:text-white">Live Prices</Link></li>
              <li><Link href="/ipo" className="hover:text-white">IPO Tracker</Link></li>
              <li><Link href="/indices" className="hover:text-white">Market Indices</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Features</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/signals" className="hover:text-white">AI Signals</Link></li>
              <li><Link href="/portfolio" className="hover:text-white">Portfolio Tracker</Link></li>
              <li><Link href="/alerts" className="hover:text-white">Price Alerts</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-6 text-sm font-semibold uppercase tracking-wider text-white">Company</h4>
            <ul className="space-y-4 text-sm text-zinc-400">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
              <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-zinc-900 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© 2026 CreateX. All rights reserved.</p>
          <p className="max-w-md text-center md:text-right italic">
            Investing in stocks involves risk. Please do your own research or consult with a financial advisor.
          </p>
        </div>
      </div>
    </footer>
  );
}
