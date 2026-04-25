export const SECTORS = [
  "Commercial Banks",
  "Development Banks",
  "Finance",
  "Hydropower",
  "Hotels & Tourism",
  "Insurance (Life)",
  "Insurance (Non-Life)",
  "Investment",
  "Manufacturing",
  "Microfinance",
  "Mutual Funds",
  "Others",
  "Trading"
] as const;

export type Sector = typeof SECTORS[number];
