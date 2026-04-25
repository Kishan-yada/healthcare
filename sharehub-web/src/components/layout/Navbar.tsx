"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Search, User, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Badge } from "@/components/ui/badge";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Markets", href: "/markets" },
  { name: "IPO", href: "/ipo" },
  { name: "Signals", href: "/signals" },
  { name: "Pricing", href: "/pricing" },
  { name: "Learn", href: "/learn" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B7A3E] font-bold text-white">
              SH
            </div>
            <span className="hidden text-xl font-bold font-outfit sm:block">
              ShareHub <span className="text-[#0B7A3E]">Nepal</span>
            </span>
            <Badge variant="outline" className="ml-1 border-[#B8860B] text-[#B8860B] hidden md:flex">
              NEPAL
            </Badge>
          </Link>

          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="relative text-sm font-medium text-zinc-400 transition-colors hover:text-white"
              >
                {link.name}
                {pathname === link.href && (
                  <motion.div
                    layoutId="navbar-underline"
                    className="absolute -bottom-[21px] left-0 h-0.5 w-full bg-[#0B7A3E]"
                  />
                )}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
            <Search className="h-5 w-5" />
          </Button>

          {user ? (
            <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-white">
              <User className="h-5 w-5" />
            </Button>
          ) : (
            <Link href="/login">
              <Button className="bg-[#0B7A3E] hover:bg-[#0B7A3E]/90 text-white">
                Login
              </Button>
            </Link>
          )}

          <Button variant="ghost" size="icon" className="lg:hidden text-zinc-400 hover:text-white">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
