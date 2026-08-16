// Icones desenhados a mao em SVG, sem biblioteca externa e sem chamada de rede.
type P = { tamanho?: number }

const base = (t: number) => ({
  width: t,
  height: t,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
})

export function Marca({ tamanho = 18 }: P) {
  return (
    <svg width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M4 19V7a2 2 0 0 1 2-2h5v14H6a2 2 0 0 0-2 2Z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M20 19V7a2 2 0 0 0-2-2h-5" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" opacity="0.55" />
      <path d="M15 10.5 17 12.5 21 8.5" stroke="#fff" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function Relogio({ tamanho = 16 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 1.8" />
    </svg>
  )
}

export function Check({ tamanho = 16 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <path d="M4.5 12.5 9.5 17.5 19.5 6.5" />
    </svg>
  )
}

export function Chama({ tamanho = 16 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <path d="M12 3.5c.6 3 3 3.7 4.4 5.9a6.5 6.5 0 1 1-11 4.6c0-2.4 1.3-3.7 2.4-5 .3 1 .9 1.6 1.7 1.9C9 8.4 9.9 5.7 12 3.5Z" />
    </svg>
  )
}

export function Alvo({ tamanho = 16 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export function Livro({ tamanho = 16 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v14.5H5.5A1.5 1.5 0 0 0 4 20V5.5Z" />
      <path d="M8 4v14.5" />
    </svg>
  )
}

export function Raio({ tamanho = 16 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <path d="M13.5 3 5.5 13.5H11l-.5 7.5 8-10.5H13l.5-7.5Z" />
    </svg>
  )
}

export function Alerta({ tamanho = 16 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <path d="M12 4.5 21 19.5H3L12 4.5Z" />
      <path d="M12 10v4" />
      <path d="M12 17h.01" />
    </svg>
  )
}

export function Seta({ tamanho = 14 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <path d="M5 12h13" />
      <path d="M13 6.5 18.5 12 13 17.5" />
    </svg>
  )
}

export function Grafico({ tamanho = 16 }: P) {
  return (
    <svg {...base(tamanho)} aria-hidden>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <path d="M8 16v-4" />
      <path d="M12.5 16V7.5" />
      <path d="M17 16v-6" />
    </svg>
  )
}
