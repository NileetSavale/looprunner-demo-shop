// Shows cents as dollars for receipts and emails
export function formatCents(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}
