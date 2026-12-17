export function formatPrice(price: number): string {
  if (price === 0) {
    return 'Free';
  }

  const formatter = new Intl.NumberFormat('en-LK', {
    style: 'currency',
    currency: 'LKR',
    maximumFractionDigits: 0,
  });

  return formatter.format(price);
}

export function seatsLeft(total: number, booked: number): number {
  return Math.max(0, total - booked);
}

export function formatDate(isoString: string): string {
  const date = new Date(isoString);

  const dateFormatter = new Intl.DateTimeFormat('en-GB', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    timeZone: 'Asia/Colombo',
  });

  const timeFormatter = new Intl.DateTimeFormat('en-GB', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Colombo',
  });

  return `${dateFormatter.format(date)} · ${timeFormatter.format(date)}`;
}