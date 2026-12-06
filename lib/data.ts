export const STORE = {
  name: 'Nordestes Tintas',
  fullName: 'Nordestes Tintas e Acessórios',
  whatsapp: '5511999999999',
  hours: 'Seg à Sex das 07:30 às 18:00',
  specialist: 'Luana Silva',
}

export type CategoryId = 'tintas' | 'esmaltes' | 'impermeabilizantes' | 'acessorios' | 'preparacao'

export type Category = {
  id: CategoryId
  icon: string
  name: string
  description: string
}

export const CATEGORIES: Category[] = [
  { id: 'tintas', icon: 'format_paint', name: 'Tintas', description: 'Parede Interior/Ext' },
  { id: 'esmaltes', icon: 'door_front', name: 'Esmaltes', description: 'Metais/Madeira' },
  { id: 'impermeabilizantes', icon: 'water_drop', name: 'Impermeabilizantes', description: 'Lajes e paredes' },
  { id: 'acessorios', icon: 'brush', name: 'Rolos, Pincéis & Fitas', description: 'Ferramentas' },
  { id: 'preparacao', icon: 'layers', name: 'Massas & Seladores', description: 'Preparação' },
]

export type Product = {
  id: string
  name: string
  subtitle: string
  category: CategoryId
  price: number
  oldPrice?: number
  priceLabel: string
  size: string
  badge: string
  features: { icon: string; text: string }[]
  image?: string
  icon: string
  featured?: boolean
}

export const PRODUCTS: Product[] = [
  {
    id: 'acrilica-18l',
    name: 'Nordestes Super Acrílica 18L',
    subtitle: 'Branco Neve • Uso interno e externo',
    category: 'tintas',
    price: 289.9,
    oldPrice: 329,
    priceLabel: 'Preço Balcão',
    size: '18L',
    badge: 'Fosco Nobre',
    features: [
      { icon: 'check_circle', text: 'Lavável' },
      { icon: 'square_foot', text: 'Rendimento: até 380m²' },
    ],
    image: '/images/produtos/acrilica-18l.webp',
    icon: 'format_paint',
    featured: true,
  },
  {
    id: 'acrilica-36l',
    name: 'Nordestes Super Acrílica 3,6L',
    subtitle: 'Branco Neve • Galão',
    category: 'tintas',
    price: 89.9,
    priceLabel: 'Preço Balcão',
    size: '3,6L',
    badge: 'Fosco Nobre',
    features: [
      { icon: 'check_circle', text: 'Lavável' },
      { icon: 'square_foot', text: 'Rendimento: até 76m²' },
    ],
    image: '/images/produtos/acrilica-18l.webp',
    icon: 'format_paint',
  },
  {
    id: 'acrilica-900ml',
    name: 'Nordestes Super Acrílica 900ml',
    subtitle: 'Quarto • Ideal para retoques',
    category: 'tintas',
    price: 32.9,
    priceLabel: 'Preço Balcão',
    size: '900ml',
    badge: 'Retoque',
    features: [{ icon: 'square_foot', text: 'Rendimento: até 19m²' }],
    image: '/images/produtos/acrilica-18l.webp',
    icon: 'format_paint',
  },
  {
    id: 'esmalte-36l',
    name: 'Nordestes Esmalte Sintético 3,6L',
    subtitle: 'Metais e Madeiras • Seca em 30 min',
    category: 'esmaltes',
    price: 119.5,
    priceLabel: 'À vista no PIX',
    size: '3,6L',
    badge: 'Brilhante',
    features: [
      { icon: 'water_drop', text: 'Base Água' },
      { icon: 'eco', text: 'Sem cheiro forte' },
    ],
    image: '/images/produtos/esmalte.webp',
    icon: 'door_front',
    featured: true,
  },
  {
    id: 'rolo-23cm',
    name: 'Rolo Microfibra Antigota 23cm',
    subtitle: 'Acompanha garfo ergonômico reforçado',
    category: 'acessorios',
    price: 34.9,
    priceLabel: 'Preço unitário',
    size: '23cm',
    badge: 'Acessório Pro',
    features: [{ icon: 'format_paint', text: 'Acabamento liso sem respingos' }],
    image: '/images/produtos/rolo.webp',
    icon: 'brush',
    featured: true,
  },
  {
    id: 'selador-18l',
    name: 'Selador Acrílico Pigmentado 18L',
    subtitle: 'Uniformiza a absorção da parede',
    category: 'preparacao',
    price: 145,
    priceLabel: 'Super rendimento',
    size: '18L',
    badge: 'Preparação',
    features: [{ icon: 'savings', text: 'Economiza demãos de tinta' }],
    image: '/images/produtos/selador.webp',
    icon: 'layers',
    featured: true,
  },
  {
    id: 'fundo-preparador',
    name: 'Fundo Preparador de Paredes 3,6L',
    subtitle: 'Para gesso, reboco poroso e superfícies calcinadas',
    category: 'preparacao',
    price: 64.9,
    priceLabel: 'Preço Balcão',
    size: '3,6L',
    badge: 'Preparação',
    features: [{ icon: 'verified', text: 'Aglutina partículas soltas' }],
    image: '/images/produtos/selador.webp',
    icon: 'layers',
  },
  {
    id: 'massa-corrida-18l',
    name: 'Massa Corrida PVA 18L',
    subtitle: 'Nivela e corrige imperfeições internas',
    category: 'preparacao',
    price: 98.9,
    priceLabel: 'Preço Balcão',
    size: '18L',
    badge: 'Interior',
    features: [{ icon: 'auto_fix_high', text: 'Fácil de lixar' }],
    image: '/images/produtos/massa.webp',
    icon: 'layers',
  },
  {
    id: 'impermeabilizante-18l',
    name: 'Manta Líquida Impermeabilizante 18L',
    subtitle: 'Lajes, telhados e paredes externas',
    category: 'impermeabilizantes',
    price: 389,
    oldPrice: 429,
    priceLabel: 'À vista no PIX',
    size: '18L',
    badge: 'Alta Proteção',
    features: [
      { icon: 'water_drop', text: 'Barreira contra infiltração' },
      { icon: 'wb_sunny', text: 'Resistente a UV' },
    ],
    image: '/images/produtos/impermeabilizante.webp',
    icon: 'water_drop',
  },
  {
    id: 'antimofo',
    name: 'Aditivo Antimofo 900ml',
    subtitle: 'Misture na tinta para áreas úmidas',
    category: 'impermeabilizantes',
    price: 27.9,
    priceLabel: 'Preço unitário',
    size: '900ml',
    badge: 'Tratamento',
    features: [{ icon: 'shield', text: 'Previne fungos e bolor' }],
    icon: 'sanitizer',
  },
  {
    id: 'fita-crepe-24mm',
    name: 'Fita Crepe 24mm x 50m',
    subtitle: 'Recortes retos em rodapés e batentes',
    category: 'acessorios',
    price: 9.9,
    priceLabel: 'Preço unitário',
    size: '24mm',
    badge: 'Acessório',
    features: [{ icon: 'straighten', text: 'Remoção sem resíduo' }],
    icon: 'straighten',
  },
  {
    id: 'lixa-150',
    name: 'Lixa para Parede nº 150',
    subtitle: 'Folha 225 x 275mm',
    category: 'acessorios',
    price: 1.9,
    priceLabel: 'Preço unitário',
    size: 'nº 150',
    badge: 'Acessório',
    features: [{ icon: 'grain', text: 'Alisa ondulações' }],
    icon: 'grain',
  },
  {
    id: 'trincha-2',
    name: 'Trincha Profissional 2"',
    subtitle: 'Cerdas gris para cantos e recortes',
    category: 'acessorios',
    price: 14.9,
    priceLabel: 'Preço unitário',
    size: '2"',
    badge: 'Acessório',
    features: [{ icon: 'brush', text: 'Não solta cerdas' }],
    icon: 'brush',
  },
  {
    id: 'bandeja-23cm',
    name: 'Bandeja para Pintura 23cm',
    subtitle: 'Com rampa escorredora',
    category: 'acessorios',
    price: 12.9,
    priceLabel: 'Preço unitário',
    size: '23cm',
    badge: 'Acessório',
    features: [{ icon: 'roller_shades', text: 'Carga uniforme no rolo' }],
    icon: 'inventory_2',
  },
]

export const PRODUCT_MAP: Record<string, Product> = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]))

export const FAQS = [
  {
    q: 'Qual a diferença entre selador e fundo preparador?',
    a: 'O Selador é indicado para reboco novo e seco, preenchendo os poros e uniformizando a absorção. Já o Fundo Preparador é utilizado em paredes esfareladas, antigas, gesso ou superfícies calcinadas para aglutinar partículas soltas.',
  },
  {
    q: 'Posso aplicar tinta acrílica sobre esmalte sintético?',
    a: 'Não diretamente. A base de esmalte sintético é brilhante e oleosa, o que causa descascamento da tinta acrílica à base de água. É necessário lixar intensamente até remover o brilho total e aplicar um promotor de aderência (primer multiuso) antes da pintura final.',
  },
  {
    q: 'Como limpar rolos e pincéis após o término?',
    a: 'Para tintas à base de água (látex/acrílicas), lave imediatamente sob água corrente com detergente neutro e seque à sombra na vertical. Para esmaltes à base de solvente, lave primeiro em solvente/aguarrás Nordestes e depois com água morna e sabão.',
  },
  {
    q: 'Qual o prazo de entrega dos pedidos na cidade?',
    a: 'Pedidos realizados até às 13:00 contam com Entrega Expressa no Mesmo Dia para todo o perímetro urbano. Para cores personalizadas afinadas na máquina tintométrica, o tempo médio de faturamento e entrega é de apenas 3 a 5 horas.',
  },
]

export type Problem = {
  id: string
  icon: string
  title: string
  symptom: string
  severity: 'Leve' | 'Moderado' | 'Grave'
  causes: string[]
  steps: string[]
  products: string[]
}

export const PROBLEMS: Problem[] = [
  {
    id: 'bolhas',
    icon: 'bubble_chart',
    title: 'Bolhas na pintura',
    symptom: 'Pequenas bolhas ou estufamento da película de tinta.',
    severity: 'Moderado',
    causes: [
      'Umidade presa na parede antes da pintura',
      'Massa corrida aplicada em área externa',
      'Tinta aplicada sobre superfície com poeira',
    ],
    steps: [
      'Raspe as bolhas e lixe a área com lixa nº 150 até ficar firme.',
      'Aguarde a parede secar completamente (mínimo 48h sem umidade).',
      'Aplique 1 demão de Fundo Preparador.',
      'Repinte com 2 demãos cruzadas, respeitando 4h entre elas.',
    ],
    products: ['lixa-150', 'fundo-preparador', 'acrilica-36l'],
  },
  {
    id: 'mofo',
    icon: 'coronavirus',
    title: 'Mofo e manchas escuras',
    symptom: 'Pontos pretos ou esverdeados em cantos, banheiros e tetos.',
    severity: 'Moderado',
    causes: ['Baixa ventilação do ambiente', 'Umidade constante ou infiltração', 'Tinta sem aditivo antifungo'],
    steps: [
      'Limpe a área com solução de água sanitária (1:1) e deixe agir 30 min.',
      'Enxágue com água limpa e aguarde secagem total.',
      'Misture o Aditivo Antimofo à tinta de acabamento.',
      'Aplique 2 demãos e mantenha o ambiente ventilado.',
    ],
    products: ['antimofo', 'acrilica-36l', 'rolo-23cm'],
  },
  {
    id: 'descascando',
    icon: 'layers_clear',
    title: 'Tinta descascando',
    symptom: 'Película se soltando em placas ou lascas.',
    severity: 'Grave',
    causes: [
      'Ausência de fundo preparador em superfície calcinada',
      'Tinta acrílica sobre esmalte sem lixamento',
      'Superfície com gordura ou sujeira',
    ],
    steps: [
      'Remova toda a tinta solta com espátula e lixe as bordas.',
      'Limpe com pano úmido para retirar o pó.',
      'Aplique Fundo Preparador para aglutinar a base.',
      'Finalize com 2 a 3 demãos da tinta de acabamento.',
    ],
    products: ['lixa-150', 'fundo-preparador', 'acrilica-18l'],
  },
  {
    id: 'salitre',
    icon: 'grain',
    title: 'Eflorescência (salitre)',
    symptom: 'Manchas brancas e esfareladas surgindo na superfície.',
    severity: 'Grave',
    causes: ['Reboco pintado antes dos 28 dias de cura', 'Umidade ascendente do solo', 'Infiltração constante'],
    steps: [
      'Escove a superfície a seco para remover os sais.',
      'Elimine a fonte de umidade com impermeabilizante.',
      'Aplique Selador Acrílico após secagem total.',
      'Repinte com tinta acrílica de alta resistência.',
    ],
    products: ['impermeabilizante-18l', 'selador-18l', 'acrilica-18l'],
  },
  {
    id: 'fissuras',
    icon: 'timeline',
    title: 'Trincas e fissuras',
    symptom: 'Linhas finas ou rachaduras visíveis na parede.',
    severity: 'Leve',
    causes: ['Movimentação natural da estrutura', 'Retração do reboco', 'Variação térmica em fachadas'],
    steps: [
      'Abra a fissura levemente em "V" com espátula.',
      'Preencha com massa (acrílica em áreas externas).',
      'Lixe após a secagem e aplique selador.',
      'Pinte com 2 demãos para uniformizar.',
    ],
    products: ['massa-corrida-18l', 'lixa-150', 'selador-18l'],
  },
  {
    id: 'manchas',
    icon: 'contrast',
    title: 'Manchas e cor desigual',
    symptom: 'Áreas mais claras/escuras ou marcas de rolo aparentes.',
    severity: 'Leve',
    causes: ['Absorção irregular por falta de selador', 'Diluição diferente entre latas', 'Rolo com carga desigual'],
    steps: [
      'Misture todas as latas em um recipiente maior antes de aplicar.',
      'Use a mesma diluição (10% a 20%) em todas as demãos.',
      'Descarregue o rolo 3 vezes na rampa da bandeja.',
      'Aplique em "W" e espalhe em faixas contínuas.',
    ],
    products: ['rolo-23cm', 'bandeja-23cm', 'selador-18l'],
  },
]
