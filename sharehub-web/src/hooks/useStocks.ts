import { useQuery } from '@tanstack/react-query';
import { nepseService } from '@/services/nepseService';

export const useStocks = (sector?: string, sort?: string) => {
  return useQuery({
    queryKey: ['stocks', sector, sort],
    queryFn: () => nepseService.getAllStocks(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useTopGainers = () => {
  return useQuery({
    queryKey: ['top-gainers'],
    queryFn: async () => {
      const stocks = await nepseService.getAllStocks();
      return stocks
        .filter((s: any) => s.price_history && s.price_history.length > 0)
        .sort((a: any, b: any) => b.price_history[0].change_percent - a.price_history[0].change_percent)
        .slice(0, 10);
    },
    staleTime: 5 * 60 * 1000,
  });
};
