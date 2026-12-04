import { Link } from 'react-router-dom'
import { site } from '../config/site'
import PageIntro from '../components/PageIntro'
import Icon from '../components/Icon'
import { externalUrl } from '../utils/format'
import { whatsappHref } from '../utils/contact'

export default function Contato() {
  const whatsapp = whatsappHref()
  const maps = externalUrl(site.mapsUrl)
  const instagram = externalUrl(site.instagramUrl)
  const facebook = externalUrl(site.facebookUrl)
  const webmotors = externalUrl(site.webmotorsStoreUrl)
  return <>
    <PageIntro eyebrow="FALE CONOSCO" title="A gente está aqui para ajudar.">Seja para conhecer um veículo ou tirar uma dúvida, será um prazer conversar com você.</PageIntro>
    <section className="section"><div className="container contact-layout">
      <div className="contact-card contact-card-primary"><p className="eyebrow">ENTRE EM CONTATO</p><h2>Vamos conversar sobre seu próximo carro?</h2><p>Escolha o canal que preferir. Nosso objetivo é facilitar cada etapa da sua busca.</p>
        <div className="contact-links">
          {whatsapp ? <a className="contact-link" href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="message"/> WhatsApp <Icon name="arrow"/></a> : <div className="contact-link contact-link-pending"><Icon name="message"/> WhatsApp — aguardando número oficial</div>}
          {site.phoneDisplay ? <a className="contact-link" href={`tel:+${site.phoneHref || site.phoneDisplay.replace(/\D/g,'')}`}><Icon name="phone"/> {site.phoneDisplay} <Icon name="arrow"/></a> : <div className="contact-link contact-link-pending"><Icon name="phone"/> Telefone — aguardando confirmação</div>}
          {instagram && <a className="contact-link" href={instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram"/> Instagram <Icon name="external"/></a>}
          {facebook && <a className="contact-link" href={facebook} target="_blank" rel="noopener noreferrer"><Icon name="facebook"/> Facebook <Icon name="external"/></a>}
          {webmotors && <a className="contact-link" href={webmotors} target="_blank" rel="noopener noreferrer"><Icon name="car"/> Loja na Webmotors <Icon name="external"/></a>}
        </div>
        <p className="muted-note">Telefone e WhatsApp exibidos conforme a arte da loja, sujeitos à confirmação. Os demais canais podem ser atualizados em <code>src/config/site.ts</code>.</p>
      </div>
      <div className="contact-card contact-info-card"><h2>Venha nos visitar</h2><div className="info-line"><Icon name="pin" size={22}/><div><strong>Localização</strong><p>{site.address || `${site.city}, ${site.state}`}</p></div></div><div className="info-line"><Icon name="clock" size={22}/><div><strong>Horário de atendimento</strong><p>{site.businessHours || 'A confirmar com a loja'}</p></div></div><div className="map-placeholder"><Icon name="pin" size={32}/><span>Mapa e endereço oficial da Carisma</span>{maps && <a href={maps} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark">Abrir mapa <Icon name="external" size={18}/></a>}</div></div>
    </div></section>
    <section className="section section-soft"><div className="container contact-last"><h2>Prefere começar pelo catálogo?</h2><p>Explore os veículos e encontre aquele que combina com você.</p><Link to="/estoque" className="btn btn-primary">Ver veículos <Icon name="arrow" size={18}/></Link></div></section>
  </>
}
