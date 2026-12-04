export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 }).format(value)
}
export function formatMileage(value: number): string {
  return `${new Intl.NumberFormat('pt-BR').format(value)} km`
}
export function externalUrl(value: string): string | null {
  if (!value.trim()) return null
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) ? url.href : null
  } catch { return null }
}
