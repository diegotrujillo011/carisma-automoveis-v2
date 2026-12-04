import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { site } from '../config/site'
import { vehicles } from '../data/vehicles'
import SectionTitle from '../components/SectionTitle'
import Photo from '../components/Photo'
import VehicleCard from '../components/VehicleCard'
import DemoNotice from '../components/DemoNotice'
import Icon from '../components/Icon'
import { whatsappHref } from '../utils/contact'
import { externalUrl } from '../utils/format'

export default function Home() {
  const navigate = useNavigate()
  const [make, setMake] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const makes = [...new Set(vehicles.map(x => x.make))].sort()
  const whatsapp = whatsappHref()
  const instagram = externalUrl(site.instagramUrl)
  const facebook = externalUrl(site.facebookUrl)
  const searchVehicles = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const params = new URLSearchParams()
    if (make) params.set('marca', make)
    if (maxPrice) params.set('precoMax', maxPrice)
    navigate(`/estoque${params.size ? `?${params.toString()}` : ''}`)
  }
  return <>
    <section className={`hero ${site.heroImage ? 'hero-has-photo' : 'hero-awaiting-photo'}`}>
      {site.heroImage && <div className="hero-bg"><Photo src={site.heroImage} alt="Showroom da Carisma Automóveis" className="hero-showroom" label="Foto do showroom" priority/></div>}
      <div className="container hero-grid">
        <div className="hero-copy">
          <span className="hero-kicker"><span className="kicker-line"/> 36 ANOS DE HISTÓRIA</span>
          <h1>{site.heroTitle}</h1>
          <p>{site.heroSubtitle}</p>
          <div className="hero-actions"><Link to="/estoque" className="btn btn-primary">Encontre seu carro <Icon name="arrow" size={18}/></Link>
            <Link to="/sobre" className="btn btn-outline-light">Conheça nossa história</Link></div>
          {whatsapp && <a className="hero-minor-link" href={whatsapp} target="_blank" rel="noopener noreferrer">Ou fale diretamente com nossa equipe <Icon name="arrow" size={16}/></a>}
        </div>
        {!site.heroImage && <div className="hero-visual">
          <Photo alt="Showroom da Carisma Automóveis" className="hero-showroom" label="Aguardando foto panorâmica real do showroom" priority/>
          <div className="hero-photo-caption"><span className="caption-dot"/> O lugar onde novas histórias começam</div>
        </div>}
      </div>
    </section>
    <section className="search-strip" aria-labelledby="search-title"><div className="container">
      <form className="search-box" onSubmit={searchVehicles}>
        <div className="search-box-title"><span className="icon-tile"><Icon name="search" size={22}/></span><div><h2 id="search-title">Encontre seu próximo veículo</h2><p>Explore as opções com tranquilidade.</p></div></div>
        <label className="field"><span>Marca</span><select value={make} onChange={e => setMake(e.target.value)}><option value="">Todas as marcas</option>{makes.map(v => <option key={v} value={v}>{v}</option>)}</select></label>
        <label className="field"><span>Preço até</span><select value={maxPrice} onChange={e => setMaxPrice(e.target.value)}><option value="">Qualquer valor</option><option value="80000">R$ 80 mil</option><option value="100000">R$ 100 mil</option><option value="120000">R$ 120 mil</option><option value="150000">R$ 150 mil</option></select></label>
        <button className="btn btn-primary search-submit" type="submit">Buscar <Icon name="arrow" size={18}/></button>
      </form>
    </div></section>
    <section className="section values-section"><div className="container">
      <SectionTitle eyebrow="NOSSO JEITO DE SER" title="O cuidado faz parte de cada conquista." description="Trabalhamos para que você se sinta seguro em cada etapa da escolha do seu próximo carro."/>
      <div className="values-grid">
        <div className="value-card"><div className="value-icon"><Icon name="shield" size={25}/></div><h3>Confiança</h3><p>Transparência e respeito em cada conversa.</p></div>
        <div className="value-card"><div className="value-icon"><Icon name="award" size={25}/></div><h3>Qualidade</h3><p>Atenção aos detalhes e ao que importa para você.</p></div>
        <div className="value-card"><div className="value-icon"><Icon name="heart" size={25}/></div><h3>Dedicação</h3><p>Atendimento próximo, com cuidado de verdade.</p></div>
        <div className="value-card"><div className="value-icon"><Icon name="clock" size={25}/></div><h3>Tradição</h3><p>Uma história construída ao longo de 36 anos.</p></div>
      </div>
    </div></section>
    <section className="section section-soft"><div className="container">
      <SectionTitle eyebrow="ENCONTRE O SEU" title="Veículos em destaque" description="Conheça alguns exemplos de como nosso catálogo ficará organizado." action={<Link className="text-link" to="/estoque">Ver estoque completo <Icon name="arrow" size={18}/></Link>}/>
      <DemoNotice/>
      <div className="vehicle-grid">{vehicles.filter(v => v.highlight).slice(0, 4).map(v => <VehicleCard key={v.id} vehicle={v}/>)}</div>
    </div></section>
    <section className="section story-section"><div className="container story-grid">
      <Photo src={site.currentStoreImage} alt="Fachada atual da Carisma" className="story-photo" label="Foto da fachada atual será adicionada"/>
      <div className="story-copy"><p className="eyebrow">NOSSA HISTÓRIA</p><h2>Uma trajetória feita de pessoas e conquistas.</h2><p>Há 36 anos, a Carisma Automóveis faz parte da história de quem está em busca de um novo veículo. Queremos compartilhar essa trajetória com você — desde a primeira loja até os dias de hoje.</p><p className="muted-note">Em breve: fotografias e história contada pela família.</p><Link className="btn btn-dark" to="/sobre">Conheça a Carisma <Icon name="arrow" size={18}/></Link></div>
    </div></section>
    <section className="section home-social"><div className="container home-social-inner">
      <div><p className="eyebrow">ACOMPANHE A CARISMA</p><h2>Estamos por aqui para ajudar.</h2><p className="muted-note">Entre em contato pelo WhatsApp ou acompanhe nossas novidades nas redes sociais.</p></div>
      <div className="home-social-links">
        {whatsapp && <a className="btn btn-primary" href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="message" size={18}/> WhatsApp</a>}
        {instagram && <a className="btn btn-outline-dark" href={instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={18}/> Instagram</a>}
        {facebook && <a className="btn btn-outline-dark" href={facebook} target="_blank" rel="noopener noreferrer"><Icon name="facebook" size={18}/> Facebook</a>}
        {site.phoneDisplay && <a className="btn btn-outline-dark" href={`tel:+${site.phoneHref}`}><Icon name="phone" size={18}/> {site.phoneDisplay}</a>}
      </div>
    </div></section>
    <section className="contact-band"><div className="container contact-band-inner"><div><p className="eyebrow eyebrow-light">ESTAMOS AQUI PARA VOCÊ</p><h2>Seu próximo capítulo pode começar aqui.</h2><p>Conheça nosso estoque ou entre em contato com a equipe.</p></div><Link to="/contato" className="btn btn-white">Fale com a Carisma <Icon name="arrow" size={18}/></Link></div></section>
  </>
}
