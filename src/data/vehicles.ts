import type { Vehicle } from '../types/vehicle'

/**
 * Veículos TOTALMENTE FICTÍCIOS para testar a interface.
 * Substitua por dados reais, autorizados e atualizados ANTES de publicar o site.
 * A Webmotors ainda NÃO está integrada.
 */
export const vehicles: Vehicle[] = [
  {
    id: 'demo-01', slug: 'honda-civic-exl-demo', make: 'Honda', model: 'Civic',
    version: 'EXL 2.0', yearManufacture: 2021, yearModel: 2022,
    mileage: 42000, transmission: 'CVT', fuel: 'Flex', price: 124900,
    images: [], features: ['Ar-condicionado digital', 'Câmera de ré', 'Central multimídia'],
    description: 'Descrição ilustrativa. Substituir pelas informações oficiais do veículo.',
    highlight: true, demonstration: true, webmotorsUrl: '',
  },
  {
    id: 'demo-02', slug: 'hyundai-hb20-comfort-demo', make: 'Hyundai', model: 'HB20',
    version: 'Comfort 1.0', yearManufacture: 2022, yearModel: 2023,
    mileage: 29000, transmission: 'Manual', fuel: 'Flex', price: 71900,
    images: [], features: ['Direção elétrica', 'Bluetooth', 'Vidros elétricos'],
    description: 'Descrição ilustrativa. Substituir pelas informações oficiais do veículo.',
    highlight: true, demonstration: true, webmotorsUrl: '',
  },
  {
    id: 'demo-03', slug: 'toyota-corolla-xei-demo', make: 'Toyota', model: 'Corolla',
    version: 'XEi 2.0', yearManufacture: 2020, yearModel: 2021,
    mileage: 51000, transmission: 'CVT', fuel: 'Flex', price: 119900,
    images: [], features: ['Chave presencial', 'Piloto automático', 'Câmera de ré'],
    description: 'Descrição ilustrativa. Substituir pelas informações oficiais do veículo.',
    highlight: true, demonstration: true, webmotorsUrl: '',
  },
  {
    id: 'demo-04', slug: 'volkswagen-tcross-demo', make: 'Volkswagen', model: 'T-Cross',
    version: 'Comfortline 1.0 TSI', yearManufacture: 2021, yearModel: 2022,
    mileage: 38000, transmission: 'Automático', fuel: 'Flex', price: 109900,
    images: [], features: ['Sensores de estacionamento', 'Multimídia', 'Rodas de liga leve'],
    description: 'Descrição ilustrativa. Substituir pelas informações oficiais do veículo.',
    highlight: true, demonstration: true, webmotorsUrl: '',
  },
  {
    id: 'demo-05', slug: 'chevrolet-onix-lt-demo', make: 'Chevrolet', model: 'Onix',
    version: 'LT 1.0', yearManufacture: 2022, yearModel: 2023,
    mileage: 35000, transmission: 'Manual', fuel: 'Flex', price: 72900,
    images: [], features: ['Computador de bordo', 'Ar-condicionado', 'Bluetooth'],
    description: 'Descrição ilustrativa. Substituir pelas informações oficiais do veículo.',
    demonstration: true, webmotorsUrl: '',
  },
  {
    id: 'demo-06', slug: 'fiat-pulse-drive-demo', make: 'Fiat', model: 'Pulse',
    version: 'Drive 1.3', yearManufacture: 2022, yearModel: 2023,
    mileage: 26000, transmission: 'CVT', fuel: 'Flex', price: 89900,
    images: [], features: ['Central multimídia', 'Controle de estabilidade', 'Câmera de ré'],
    description: 'Descrição ilustrativa. Substituir pelas informações oficiais do veículo.',
    demonstration: true, webmotorsUrl: '',
  },
]
