import { Link } from 'react-router-dom'
import Icon from '../components/Icon'
export default function NotFound() {
  return <section className="notfound"><div className="container"><p className="eyebrow">PÁGINA NÃO ENCONTRADA</p><h1>Oops! Essa página pegou outro caminho.</h1><p>Vamos ajudar você a voltar para o início.</p><Link to="/" className="btn btn-primary">Voltar ao início <Icon name="arrow" size={18}/></Link></div></section>
}
