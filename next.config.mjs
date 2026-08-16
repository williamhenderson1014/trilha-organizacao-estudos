/** @type {import('next').NextConfig} */

// PAGES=1 gera a versao estatica publicada no GitHub Pages, que roda dentro de um
// subdiretorio. Sem essa variavel o build fica identico ao de antes, que e o que a
// Vercel usa, entao um deploy nao interfere no outro.
const base = process.env.PAGES ? '/trilha-organizacao-estudos' : ''

const nextConfig = {
  output: 'export',
  basePath: base,
  assetPrefix: base || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
}

export default nextConfig
