import { site } from '../config/site'

export function whatsappHref(message = 'Olá! Gostaria de saber mais sobre os veículos da Carisma Automóveis.'): string | null {
  const digits = site.whatsappNumber.replace(/\D/g, '')
  if (!digits) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
