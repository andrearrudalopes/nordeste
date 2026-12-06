import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'Nordestes Tintas e Acessórios',
    short_name: 'Nordestes',
    description:
      'Calculadora de tinta, catálogo, guia do pintor e atendimento técnico da Nordestes Tintas.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    orientation: 'portrait',
    background_color: '#f7f9fd',
    theme_color: '#004d99',
    lang: 'pt-BR',
    categories: ['shopping', 'utilities', 'lifestyle'],
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: 'Calculadora de Tinta', url: '/calculadora', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Meu Orçamento', url: '/orcamento', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
      { name: 'Atendimento', url: '/suporte?tab=atendimento', icons: [{ src: '/icons/icon-192.png', sizes: '192x192' }] },
    ],
  }
}
