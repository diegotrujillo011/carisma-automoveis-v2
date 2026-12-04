import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DemoNotice from '../components/DemoNotice'
import Icon from '../components/Icon'
import PageIntro from '../components/PageIntro'
import VehicleCard from '../components/VehicleCard'
import { vehicles } from '../data/vehicles'

export default function Estoque() {
  const [params, setParams] = useSearchParams()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const search = params.get('busca') ?? ''
  const make = params.get('marca') ?? ''
  const transmission = params.get('cambio') ?? ''
  const maxPrice = params.get('precoMax') ?? ''
  const order = params.get('ordenar') ?? 'recentes'
  const makes = [...new Set(vehicles.map(v => v.make))].sort()
  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }
  const results = useMemo(() => {
    const filtered = vehicles.filter(v => {
      const haystack = `${v.make} ${v.model} ${v.version}`.toLowerCase()
      return (!search || haystack.includes(search.toLowerCase())) && (!make || v.make === make) &&
        (!transmission || v.transmission === transmission) && (!maxPrice || v.price <= Number(maxPrice))
    })
    return filtered.sort((a,b) => order === 'menor-preco' ? a.price - b.price : order === 'maior-preco' ? b.price - a.price : b.yearModel - a.yearModel)
  }, [search, make, transmission, maxPrice, order])
  return <>
    <PageIntro eyebrow="CARISMA AUTOMÓVEIS" title="Encontre o carro certo para você.">Explore os veículos, compare características e descubra sua próxima conquista.</PageIntro>
    <section className="section section-soft"><div className="container"><DemoNotice/>
      <div className="inventory-layout">
        <aside className={`filters-panel ${filtersOpen ? 'filters-open' : ''}`} aria-label="Filtros de veículos">
          <div className="filters-title"><h2>Filtrar veículos</h2><Icon name="sliders" size={20}/></div>
          <label className="field"><span>Pesquisar</span><input type="search" placeholder="Marca, modelo..." value={search} onChange={e=>setFilter('busca',e.target.value)}/></label>
          <label className="field"><span>Marca</span><select value={make} onChange={e=>setFilter('marca',e.target.value)}><option value="">Todas</option>{makes.map(m=><option key={m} value={m}>{m}</option>)}</select></label>
          <label className="field"><span>Câmbio</span><select value={transmission} onChange={e=>setFilter('cambio',e.target.value)}><option value="">Todos</option><option>Automático</option><option>Manual</option><option>CVT</option></select></label>
          <label className="field"><span>Preço máximo</span><select value={maxPrice} onChange={e=>setFilter('precoMax',e.target.value)}><option value="">Sem limite</option><option value="80000">R$ 80 mil</option><option value="100000">R$ 100 mil</option><option value="120000">R$ 120 mil</option><option value="150000">R$ 150 mil</option></select></label>
          <button className="filter-clear" type="button" onClick={()=>setParams(new URLSearchParams())}>Limpar filtros</button>
        </aside>
        <div className="inventory-results">
          <div className="inventory-toolbar"><div><strong>{results.length} {results.length === 1 ? 'veículo encontrado' : 'veículos encontrados'}</strong><span>Resultados ilustrativos</span></div><div className="toolbar-actions"><button type="button" className="mobile-filter-toggle" onClick={()=>setFiltersOpen(x=>!x)}><Icon name="sliders" size={18}/> Filtros</button><label className="sort-label"><span>Ordenar:</span><select value={order} onChange={e=>setFilter('ordenar',e.target.value)}><option value="recentes">Ano mais recente</option><option value="menor-preco">Menor preço</option><option value="maior-preco">Maior preço</option></select></label></div></div>
          {results.length ? <div className="vehicle-grid inventory-grid">{results.map(v=><VehicleCard key={v.id} vehicle={v}/>)}</div> : <div className="empty-results"><Icon name="search" size={38}/><h2>Nenhum veículo encontrado</h2><p>Experimente ajustar os filtros para ver outras opções.</p><button type="button" className="btn btn-primary" onClick={()=>setParams(new URLSearchParams())}>Limpar filtros</button></div>}
        </div>
      </div>
    </div></section>
  </>
}
