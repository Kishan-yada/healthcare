"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useStocks } from "@/hooks/useStocks";

export function SearchDialog() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();
  const { data: stocks } = useStocks();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => void) => {
    setOpen(false);
    command();
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="relative flex h-9 w-full items-center justify-start rounded-md border border-zinc-800 bg-zinc-900 px-3 text-sm text-zinc-500 hover:bg-zinc-800 md:w-64"
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search stocks...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-2 top-2 hidden h-5 select-none items-center gap-1 rounded border border-zinc-700 bg-zinc-800 px-1.5 font-mono text-[10px] font-medium text-zinc-500 opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Type a symbol or company name..." />
        <CommandList className="bg-zinc-900 text-white border-zinc-800">
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Stocks">
            {stocks?.map((stock: any) => (
              <CommandItem
                key={stock.symbol}
                value={`${stock.symbol} ${stock.company_name}`}
                onSelect={() => {
                  runCommand(() => router.push(`/stocks/${stock.symbol}`));
                }}
                className="hover:bg-zinc-800 cursor-pointer p-3"
              >
                <div className="flex flex-col">
                  <span className="font-bold text-[#0B7A3E]">{stock.symbol}</span>
                  <span className="text-xs text-zinc-500">{stock.company_name}</span>
                </div>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}
