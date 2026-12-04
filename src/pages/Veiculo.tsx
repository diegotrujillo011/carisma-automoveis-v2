import { Link, useParams } from 'react-router-dom'
import { vehicles } from '../data/vehicles'
import { site } from '../config/site'
import Photo from '../components/Photo'
import Icon from '../components/Icon'
import { formatCurrency, formatMileage, externalUrl } from '../utils/format'
import { whatsappHref } from '../utils/contact'
import NotFound from './NotFound'

export default function Veiculo() {
  const { slug } = useParams()
  const vehicle = vehicles.find(v=>v.slug === slug)
  if (!vehicle) return <NotFound/>
  const whatsapp = whatsappHref(`Olá! Vi o ${vehicle.make} ${vehicle.model} ${vehicle.version} no site da Carisma Automóveis e gostaria de saber mais.`)
  const webmotors = externalUrl(vehicle.webmotorsUrl || '')
  return <>
    <section className="detail-shell"><div className="container">
      <nav className="breadcrumbs" aria-label="Você está aqui"><Link to="/">Início</Link><span>/</span><Link to="/estoque">Estoque</Link><span>/</span><span>{vehicle.make} {vehicle.model}</span></nav>
      {vehicle.demonstration && <div className="demo-notice"><strong>Veículo demonstrativo.</strong> Nome, preço, descrição e quilometragem são fictícios. Não representa uma oferta real.</div>}
      <div className="detail-grid">
        <div className="detail-main"><Photo src={vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} className="detail-photo" label="Foto principal do veículo"/>
          <div className="detail-thumbs">{[1,2,3].map((number)=><Photo key={number} src={vehicle.images[number]} alt={`Foto ${number + 1} do ${vehicle.model}`} className="detail-thumb" label={`Foto ${number+1}`}/>)}</div>
          <section className="detail-block"><p className="eyebrow">SOBRE O VEÍCULO</p><h2>Descrição</h2><p>{vehicle.description}</p></section>
          <section className="detail-block"><h2>Itens e opcionais</h2><div className="features-grid">{vehicle.features.map(feature=><div key={feature}><Icon name="check" size={18}/>{feature}</div>)}</div></section>
        </div>
        <aside className="detail-sidebar"><p className="eyebrow">{vehicle.make.toUpperCase()}</p><h1>{vehicle.model}</h1><p className="detail-version">{vehicle.version}</p><p className="detail-price">{formatCurrency(vehicle.price)}</p><p className="detail-price-note">{vehicle.demonstration ? 'Preço ilustrativo' : 'Consulte condições com a loja'}</p>
          <div className="detail-specs">
            <div><Icon name="clock" size={20}/><span>Ano</span><strong>{vehicle.yearManufacture}/{vehicle.yearModel}</strong></div>
            <div><Icon name="speed" size={20}/><span>Quilometragem</span><strong>{formatMileage(vehicle.mileage)}</strong></div>
            <div><Icon name="gear" size={20}/><span>Câmbio</span><strong>{vehicle.transmission}</strong></div>
            <div><Icon name="fuel" size={20}/><span>Combustível</span><strong>{vehicle.fuel}</strong></div>
          </div>
          {whatsapp ? <a className="btn btn-primary btn-wide" href={whatsapp} target="_blank" rel="noopener noreferrer"><Icon name="message" size={20}/> Falar no WhatsApp</a> : <Link to="/contato" className="btn btn-primary btn-wide"><Icon name="message" size={20}/> Consultar a loja</Link>}
          {webmotors ? <a className="btn btn-outline-dark btn-wide" href={webmotors} target="_blank" rel="noopener noreferrer">Ver na Webmotors <Icon name="external" size={18}/></a> : <p className="detail-unconfigured">Link da Webmotors ainda não cadastrado.</p>}
          {site.phoneDisplay && <a className="detail-call" href={`tel:+${site.phoneHref || site.phoneDisplay.replace(/\D/g, '')}`}><Icon name="phone" size={18}/> {site.phoneDisplay}</a>}
        </aside>
      </div>
    </div></section>
  </>
}
