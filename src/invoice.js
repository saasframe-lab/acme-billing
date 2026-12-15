// Invoice totals for Acme's billing service.
export function lineTotal(item) {
  return Math.round(item.quantity * item.unitPrice * 100) / 100;
}

export function invoiceTotal(items, { taxRate = 0, discount = 0 } = {}) {
  const subtotal = items.reduce((sum, item) => sum + lineTotal(item), 0);
  const taxed = (subtotal - discount) * (1 + taxRate);
  return Math.round(taxed * 100) / 100;
}
