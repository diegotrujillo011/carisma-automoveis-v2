import type { ReactNode } from 'react'
interface Props { eyebrow?: string; title: string; description?: string; action?: ReactNode }
export default function SectionTitle({ eyebrow, title, description, action }: Props) {
  return <div className="section-heading">
    <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{description && <p className="section-lead">{description}</p>}</div>
    {action && <div>{action}</div>}
  </div>
}
