// Shows cents as dollars for receipts and emails
export function formatCents(cents) {
  const dollars = Math.floor(cents / 100);
  const rest = cents % 100;
  return `$${dollars}.${String(rest).padStart(2, "0")}`;
}
