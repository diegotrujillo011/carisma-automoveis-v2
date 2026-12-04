export type Transmission = 'Automático' | 'Manual' | 'CVT'
export type Fuel = 'Flex' | 'Gasolina' | 'Diesel' | 'Híbrido' | 'Elétrico'

export interface Vehicle {
  id: string
  slug: string
  make: string
  model: string
  version: string
  yearManufacture: number
  yearModel: number
  mileage: number
  transmission: Transmission
  fuel: Fuel
  price: number
  images: string[]
  features: string[]
  description: string
  webmotorsUrl?: string
  highlight?: boolean
  demonstration?: boolean
}
