import { Link } from 'react-router-dom'
import type { Vehicle } from '../types/vehicle'
import Photo from './Photo'
import Icon from './Icon'
import { formatCurrency, formatMileage } from '../utils/format'
export default function VehicleCard({ vehicle }: { vehicle: Vehicle }) {
  return <article className="vehicle-card">
    <Link to={`/veiculo/${vehicle.slug}`} className="vehicle-cover-link" aria-label={`Ver detalhes de ${vehicle.make} ${vehicle.model}`}>
      <Photo src={vehicle.images[0]} alt={`${vehicle.make} ${vehicle.model}`} className="vehicle-photo" label="Adicionar foto do veículo" />
      {vehicle.demonstration && <span className="vehicle-chip">Exemplo</span>}
    </Link>
    <div className="vehicle-card-body">
      <p className="vehicle-make">{vehicle.make}</p>
      <h3><Link to={`/veiculo/${vehicle.slug}`}>{vehicle.model} <span>{vehicle.version}</span></Link></h3>
      <div className="vehicle-card-specs"><span>{vehicle.yearManufacture}/{vehicle.yearModel}</span><span>{formatMileage(vehicle.mileage)}</span><span>{vehicle.transmission}</span></div>
      <div className="vehicle-card-foot"><strong>{formatCurrency(vehicle.price)}</strong><Link className="vehicle-card-arrow" to={`/veiculo/${vehicle.slug}`} aria-label="Ver detalhes"><Icon name="arrow"/></Link></div>
    </div>
  </article>
}
