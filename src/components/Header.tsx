import { useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import Icon from './Icon'

const pages = [
  { path: '/', label: 'Início', end: true },
  { path: '/estoque', label: 'Estoque' },
  { path: '/sobre', label: 'Sobre' },
  { path: '/faq', label: 'FAQ' },
  { path: '/contato', label: 'Contato' },
]
export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  // Fechar no clique, sem manter o menu aberto após mudança de rota.
  return <header className="site-header">
    <div className="header-main container">
      <Link to="/" className="brand-mark" aria-label="Carisma Automóveis — início" onClick={() => setOpen(false)}><img className="brand-logo" src="/images/carisma-ca-branco.svg" alt="" /></Link>
      <button type="button" className="menu-toggle" aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} onClick={() => setOpen(x => !x)}>
        <Icon name={open ? 'close' : 'menu'} size={24}/>
      </button>
    </div>
    <nav className={`nav ${open ? 'nav-open' : ''}`} aria-label="Navegação principal">
      <div className="nav-inner container">
        {pages.map(page => <NavLink key={page.path} to={page.path} end={page.end}
          className={({ isActive }) => `nav-item ${isActive && (page.path === '/' ? location.pathname === '/' : true) ? 'nav-item-active' : ''}`}
          onClick={() => setOpen(false)}>{page.label}</NavLink>)}
      </div>
    </nav>
  </header>
}
