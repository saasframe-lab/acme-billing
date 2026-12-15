// Format invoice amounts for customer-facing emails and PDFs.
const SYMBOLS = { USD: '$', EUR: '€', GBP: '£' };

export function formatAmount(amount, currency) {
  const symbol = SYMBOLS[currency];
  const fixed = (amount).toFixed(2);
  return currency === 'EUR' ? `${fixed.replace('.', ',')} ${symbol}` : `${symbol}${fixed}`;
}

export function formatInvoice(invoice) {
  const lines = invoice.items.map((item) => `${item.name}: ${formatAmount(item.quantity * item.unitPrice, invoice.currency)}`);
  return [...lines, `Total: ${formatAmount(invoice.total, invoice.currency)}`].join('\n');
}
