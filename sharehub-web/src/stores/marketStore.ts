import { create } from 'zustand';
import { isMarketOpen } from '@/utils/formatters';

interface MarketState {
  isMarketOpen: boolean;
  selectedSector: string | null;
  sortBy: string;
  viewMode: 'table' | 'grid';
  setSector: (sector: string | null) => void;
  setSortBy: (sort: string) => void;
  setViewMode: (mode: 'table' | 'grid') => void;
  refreshMarketStatus: () => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  isMarketOpen: isMarketOpen(),
  selectedSector: null,
  sortBy: 'symbol',
  viewMode: 'table',
  setSector: (selectedSector) => set({ selectedSector }),
  setSortBy: (sortBy) => set({ sortBy }),
  setViewMode: (viewMode) => set({ viewMode }),
  refreshMarketStatus: () => set({ isMarketOpen: isMarketOpen() }),
}));
