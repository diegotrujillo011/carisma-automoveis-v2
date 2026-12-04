import { Link } from 'react-router-dom'
import { site } from '../config/site'
import { externalUrl } from '../utils/format'
import Icon from './Icon'
export default function Footer() {
  const instagram = externalUrl(site.instagramUrl)
  const facebook = externalUrl(site.facebookUrl)
  const webmotors = externalUrl(site.webmotorsStoreUrl)
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div>
        <img className="footer-symbol" src="/images/carisma-ca-branco.svg" alt="" />
        <h2>Carisma Automóveis</h2>
        <p>Mais do que carros, valorizamos suas conquistas.</p>
        <span className="footer-small">{site.city} • {site.state}</span>
      </div>
      <div><h3>Navegação</h3><Link to="/">Início</Link><Link to="/estoque">Estoque</Link><Link to="/sobre">Nossa história</Link><Link to="/faq">Dúvidas frequentes</Link><Link to="/contato">Contato</Link></div>
      <div><h3>Fale com a gente</h3>
        {site.phoneDisplay && <a href={`tel:+${site.phoneHref || site.phoneDisplay.replace(/\D/g, '')}`}><Icon name="phone" size={16}/> {site.phoneDisplay}</a>}
        {site.address ? <p><Icon name="pin" size={16}/> {site.address}</p> : <p><Icon name="pin" size={16}/> {site.city} - {site.state}</p>}
        {instagram && <a href={instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={16}/> Instagram</a>}
        {facebook && <a href={facebook} target="_blank" rel="noopener noreferrer"><Icon name="facebook" size={16}/> Facebook</a>}
        {webmotors && <a href={webmotors} target="_blank" rel="noopener noreferrer"><Icon name="external" size={16}/> Webmotors</a>}
        {!site.phoneDisplay && !instagram && !facebook && !webmotors && <span className="footer-small">Contatos oficiais em preparação.</span>}
      </div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Carisma Automóveis</span><span>Feito com cuidado, para cada conquista.</span></div>
  </footer>
}
