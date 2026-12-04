import type { SVGProps, ReactNode } from 'react'

type IconName = 'arrow' | 'search' | 'car' | 'shield' | 'heart' | 'award' | 'clock' |
  'menu' | 'close' | 'phone' | 'pin' | 'instagram' | 'message' | 'external' |
  'facebook' | 'chevron' | 'sliders' | 'check' | 'fuel' | 'gear' | 'speed' | 'camera'
interface Props extends SVGProps<SVGSVGElement> { name: IconName; size?: number }

const shapes: Record<IconName, ReactNode> = {
  arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
  search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
  car: <><path d="M5 17h14l1-5-3-2H7l-3 2 1 5Z"/><path d="m7 10 2-4h6l2 4"/><path d="M7 17v2M17 17v2"/><path d="M8 14h.01M16 14h.01"/></>,
  shield: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></>,
  heart: <path d="M20.8 8.6c0 5-8.8 11-8.8 11s-8.8-6-8.8-11a5 5 0 0 1 8.8-3.1 5 5 0 0 1 8.8 3.1Z"/>,
  award: <><circle cx="12" cy="8" r="5"/><path d="m8 13-1 9 5-3 5 3-1-9"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  menu: <><path d="M4 7h16M4 12h16M4 17h16"/></>,
  close: <path d="M5 5 19 19M19 5 5 19"/>,
  phone: <path d="M6 3h4l1 5-2.5 2.5a16 16 0 0 0 5 5L16 13l5 1v4c0 1.7-1.4 3-3 3A15 15 0 0 1 3 6c0-1.6 1.3-3 3-3Z"/>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  facebook: <path d="M15 21v-8h3l.5-4H15V7c0-1.2.4-2 2-2h2V2.5A27 27 0 0 0 16 2c-3 0-5 1.8-5 5v2H8v4h3v8"/>,
  message: <path d="M20 11.5a8 8 0 0 1-12 7L3 20l1.5-5A8 8 0 1 1 20 11.5Z"/>,
  external: <><path d="M14 4h6v6M20 4l-9 9"/><path d="M20 14v5H4V5h6"/></>,
  chevron: <path d="m6 9 6 6 6-6"/>,
  sliders: <><path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2"/><circle cx="15" cy="17" r="2"/></>,
  check: <path d="m5 12 5 5 9-10"/>,
  fuel: <><path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 12h10"/><path d="m14 8 4 4v5a2 2 0 0 0 4 0v-7l-3-4"/></>,
  gear: <><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></>,
  speed: <><path d="M5 17a9 9 0 1 1 14 0"/><path d="m12 12 4-4"/><path d="M9 18h6"/></>,
  camera: <><rect x="3" y="6" width="18" height="14" rx="2"/><circle cx="12" cy="13" r="4"/><path d="m8 6 1-2h6l1 2"/></>,
}
export default function Icon({ name, size = 20, ...props }: Props) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{shapes[name]}</svg>
}
