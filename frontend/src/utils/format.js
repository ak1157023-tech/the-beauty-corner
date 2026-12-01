// Prices arrive as whole numbers in the smallest unit (paisa): 249000 means 2,490 taka.
export function formatPrice(minorUnits, symbol = '৳') {
  if (minorUnits === null || minorUnits === undefined) return '';
  const amount = minorUnits / 100;
  const text = new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: Number.isInteger(amount) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(amount);
  return `${symbol}${text}`;
}

export function discountPercent(regular, sale) {
  if (!regular || sale === null || sale === undefined || sale >= regular) return 0;
  return Math.round((1 - sale / regular) * 100);
}

export function whatsappLink(number, message) {
  const digits = String(number ?? '').replace(/\D/g, '');
  if (!digits) return '';
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

export function telLink(phone) {
  const cleaned = String(phone ?? '').replace(/[^\d+]/g, '');
  return cleaned ? `tel:${cleaned}` : '';
}
