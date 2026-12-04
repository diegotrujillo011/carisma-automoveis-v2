import { whatsappHref } from '../utils/contact'
import Icon from './Icon'
export default function WhatsAppFloat() {
  const url = whatsappHref()
  // Não exibir CTA quebrado enquanto não tivermos o número oficial.
  if (!url) return null
  return <a className="whatsapp-float" href={url} target="_blank" rel="noopener noreferrer" aria-label="Falar com a Carisma pelo WhatsApp" title="Falar no WhatsApp">
    <Icon name="message" size={24}/>
  </a>
}
