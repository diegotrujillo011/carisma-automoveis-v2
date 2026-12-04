import { useState } from 'react'
import Icon from './Icon'

interface Props { src?: string; alt: string; className?: string; label?: string; priority?: boolean }
export default function Photo({ src, alt, className = '', label = 'Foto a adicionar', priority = false }: Props) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <div className={`photo-placeholder ${className}`} role="img" aria-label={`${alt} — foto ainda não adicionada`}>
      <Icon name="camera" size={34}/><span>{label}</span></div>
  }
  return <img src={src} alt={alt} className={`photo-img ${className}`}
    loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : undefined}
    decoding="async" onError={() => setFailed(true)}/>
}
