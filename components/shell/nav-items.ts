export const NAV_ITEMS = [
  { href: '/', icon: 'roofing', label: 'Início', subtitle: 'Tintas & Acessórios' },
  { href: '/catalogo', icon: 'format_paint', label: 'Catálogo', subtitle: 'Catálogo de Produtos' },
  { href: '/calculadora', icon: 'calculate', label: 'Calculadora', subtitle: 'Calculadora' },
  { href: '/ajuda', icon: 'help_center', label: 'Ajuda', subtitle: 'Central de Soluções' },
  { href: '/suporte', icon: 'support_agent', label: 'Suporte', subtitle: 'Guia & Suporte' },
] as const

export function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href)
}

export function subtitleFor(pathname: string) {
  if (pathname.startsWith('/orcamento')) return 'Meu Orçamento'
  return NAV_ITEMS.find((i) => isActive(pathname, i.href))?.subtitle ?? 'Tintas & Acessórios'
}
