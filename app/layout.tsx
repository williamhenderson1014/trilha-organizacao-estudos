import type { Metadata } from 'next'
import localFont from 'next/font/local'
import './globals.css'

// Poppins servida do proprio repositorio. O build nao faz nenhuma chamada de rede.
const poppins = localFont({
  src: [
    { path: './fonts/Poppins-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/Poppins-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/Poppins-600.woff2', weight: '600', style: 'normal' },
  ],
  display: 'swap',
  variable: '--fonte',
})

export const metadata: Metadata = {
  title: 'Trilha · organização de estudos',
  description:
    'Matérias, metas, cronograma semanal e progresso em um lugar só. A plataforma mostra onde o estudo está travando antes da prova, não depois.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={poppins.variable}>
      <body>{children}</body>
    </html>
  )
}
