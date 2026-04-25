import { formatDistanceToNow } from 'date-fns';

export const formatPrice = (n: number) => {
  return new Intl.NumberFormat('en-NP', {
    style: 'currency',
    currency: 'NPR',
    minimumFractionDigits: 2,
  }).format(n).replace('NPR', 'Rs');
};

export const formatPercent = (n: number) => {
  const formatted = new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
    signDisplay: 'exceptZero',
  }).format(n / 100);
  return formatted;
};

export const formatVolume = (n: number) => {
  if (n >= 1000000) return (n / 1000000).toFixed(2) + 'M';
  if (n >= 1000) return (n / 1000).toFixed(1) + 'K';
  return n.toString();
};

export const formatTurnover = (n: number) => {
  if (n >= 10000000) return 'Rs ' + (n / 10000000).toFixed(2) + 'Cr';
  if (n >= 100000) return 'Rs ' + (n / 100000).toFixed(2) + 'L';
  return formatPrice(n);
};

export const timeAgo = (date: Date | string) => {
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};

export const isMarketOpen = () => {
  const now = new Date();
  const nptOffset = 5.75 * 60 * 60 * 1000;
  const nptDate = new Date(now.getTime() + nptOffset);

  const day = nptDate.getUTCDay();
  const hour = nptDate.getUTCHours();

  // Sun-Thu: 0, 1, 2, 3, 4
  if (day >= 0 && day <= 4) {
    if (hour >= 11 && hour < 15) {
      return true;
    }
  }
  return false;
};
