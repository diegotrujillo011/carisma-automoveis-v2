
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

  // Filtros selecionados
  const search = params.get('busca') ?? ''
  const make = params.get('marca') ?? ''
  const model = params.get('modelo') ?? ''
  const minYear = params.get('anoMin') ?? ''
  const transmission = params.get('cambio') ?? ''
  const maxPrice = params.get('precoMax') ?? ''
  const order = params.get('ordenar') ?? 'recentes'

  // Marcas disponíveis
  const makes = [
    ...new Set(vehicles.map(v => v.make))
  ].sort()

  // Modelos disponíveis conforme a marca escolhida
  const models = [
    ...new Set(
      vehicles
        .filter(v => !make || v.make === make)
        .map(v => v.model)
    )
  ].sort()

  // Anos disponíveis, do mais novo ao mais antigo
  const years = [
    ...new Set(vehicles.map(v => v.yearModel))
  ].sort((a, b) => b - a)

  // Atualiza os parâmetros de busca na URL
  const setFilter = (key: string, value: string) => {
    const next = new URLSearchParams(params)

    if (value) {
      next.set(key, value)
    } else {
      next.delete(key)
    }

    // Ao trocar a marca, limpa o modelo anterior
    if (key === 'marca') {
      next.delete('modelo')
    }

    setParams(next)
  }

  // Filtra e ordena os veículos
  const results = useMemo(() => {
    const filtered = vehicles.filter(v => {
      const haystack =
        `${v.make} ${v.model} ${v.version}`.toLowerCase()

      return (
        (!search ||
          haystack.includes(search.trim().toLowerCase())) &&
        (!make || v.make === make) &&
        (!model || v.model === model) &&
        (!minYear || v.yearModel >= Number(minYear)) &&
        (!transmission || v.transmission === transmission) &&
        (!maxPrice || v.price <= Number(maxPrice))
      )
    })

    return filtered.sort((a, b) => {
      if (order === 'menor-preco') {
        return a.price - b.price
      }

      if (order === 'maior-preco') {
        return b.price - a.price
      }

      return b.yearModel - a.yearModel
    })
  }, [
    search,
    make,
    model,
    minYear,
    transmission,
    maxPrice,
    order
  ])

  // Limpa todos os filtros
  const clearFilters = () => {
    setParams(new URLSearchParams())
  }

  return (
    <div className="estoque-page">
      <PageIntro
        eyebrow="CARISMA AUTOMÓVEIS"
        title="Nosso Estoque"
      >
        Encontre o veículo ideal para você.
        Explore nossas opções e descubra sua próxima conquista.
      </PageIntro>

      <section className="section section-soft">
        <div className="container">
          <DemoNotice />

          <div className="inventory-layout">

            {/* Painel de filtros */}
            <aside
              className={`filters-panel ${
                filtersOpen ? 'filters-open' : ''
              }`}
              aria-label="Filtros de veículos"
            >
              <div className="filters-title">
                <h2>Filtrar veículos</h2>
                <Icon name="sliders" size={20} />
              </div>

              {/* Pesquisa */}
              <label className="field">
                <span>Pesquisar</span>
                <input
                  type="search"
                  placeholder="Marca, modelo..."
                  value={search}
                  onChange={e =>
                    setFilter('busca', e.target.value)
                  }
                />
              </label>

              {/* Marca */}
              <label className="field">
                <span>Marca</span>
                <select
                  value={make}
                  onChange={e =>
                    setFilter('marca', e.target.value)
                  }
                >
                  <option value="">Todas as marcas</option>
                  {makes.map(m => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>

              {/* Modelo */}
              <label className="field">
                <span>Modelo</span>
                <select
                  value={model}
                  onChange={e =>
                    setFilter('modelo', e.target.value)
                  }
                >
                  <option value="">Todos os modelos</option>
                  {models.map(m => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </label>

              {/* Ano mínimo */}
              <label className="field">
                <span>Ano a partir de</span>
                <select
                  value={minYear}
                  onChange={e =>
                    setFilter('anoMin', e.target.value)
                  }
                >
                  <option value="">Qualquer ano</option>
                  {years.map(y => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </label>

              {/* Câmbio */}
              <label className="field">
                <span>Câmbio</span>
                <select
                  value={transmission}
                  onChange={e =>
                    setFilter('cambio', e.target.value)
                  }
                >
                  <option value="">Todos</option>
                  <option value="Automático">Automático</option>
                  <option value="Manual">Manual</option>
                  <option value="CVT">CVT</option>
                </select>
              </label>

              {/* Preço máximo */}
              <label className="field">
                <span>Preço máximo</span>
                <select
                  value={maxPrice}
                  onChange={e =>
                    setFilter('precoMax', e.target.value)
                  }
                >
                  <option value="">Sem limite</option>
                  <option value="80000">R$ 80 mil</option>
                  <option value="100000">R$ 100 mil</option>
                  <option value="120000">R$ 120 mil</option>
                  <option value="150000">R$ 150 mil</option>
                </select>
              </label>

              <button
                className="filter-clear"
                type="button"
                onClick={clearFilters}
              >
                Limpar filtros
              </button>
            </aside>

            {/* Resultados do catálogo */}
            <div className="inventory-results">

              <div className="inventory-toolbar">
                <div>
                  <strong>
                    {results.length}{' '}
                    {results.length === 1
                      ? 'veículo encontrado'
                      : 'veículos encontrados'}
                  </strong>

                  <span>Resultados ilustrativos</span>
                </div>

                <div className="toolbar-actions">
                  <button
                    type="button"
                    className="mobile-filter-toggle"
                    onClick={() =>
                      setFiltersOpen(open => !open)
                    }
                    aria-expanded={filtersOpen}
                  >
                    <Icon name="sliders" size={18} />
                    Filtros
                  </button>

                  <label className="sort-label">
                    <span>Ordenar:</span>
                    <select
                      value={order}
                      onChange={e =>
                        setFilter('ordenar', e.target.value)
                      }
                    >
                      <option value="recentes">
                        Ano mais recente
                      </option>
                      <option value="menor-preco">
                        Menor preço
                      </option>
                      <option value="maior-preco">
                        Maior preço
                      </option>
                    </select>
                  </label>
                </div>
              </div>

              {/* Lista de veículos */}
              {results.length > 0 ? (
                <div className="vehicle-grid inventory-grid">
                  {results.map(vehicle => (
                    <VehicleCard
                      key={vehicle.id}
                      vehicle={vehicle}
                    />
                  ))}
                </div>
              ) : (
                <div className="empty-results">
                  <Icon name="search" size={38} />

                  <h2>Nenhum veículo encontrado</h2>

                  <p>
                    Experimente ajustar os filtros
                    para encontrar outras opções.
                  </p>

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={clearFilters}
                  >
                    Limpar filtros
                  </button>
                </div>
              )}

            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
