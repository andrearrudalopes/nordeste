export type Surface = 'repintura' | 'gesso' | 'rustica'
export type PaintLine = 'premium' | 'standard' | 'economica'

export type CalcInput = {
  height: number
  width: number
  walls: number
  doors: number
  windows: number
  coats: number
  surface: Surface
  line: PaintLine
}

export const PAINT_LINES: { id: PaintLine; name: string; short: string; desc: string; yieldLabel: string; yieldPerLiter: number }[] = [
  { id: 'premium', name: 'Linha Nordestes Premium', short: 'Nordestes Premium', desc: 'Altíssimo rendimento e cobertura', yieldLabel: '380m²/lata', yieldPerLiter: 11.5 },
  { id: 'standard', name: 'Linha Standard Profissional', short: 'Standard Pro', desc: 'Excelente custo-benefício', yieldLabel: '250m²/lata', yieldPerLiter: 8.5 },
  { id: 'economica', name: 'Linha Econômica', short: 'Econômica', desc: 'Ideal para áreas internas e retoques', yieldLabel: '150m²/lata', yieldPerLiter: 6 },
]

export const SURFACES: { id: Surface; label: string; tip: string; absorption: number }[] = [
  {
    id: 'repintura',
    label: 'Parede já pintada (Repintura Lisa)',
    tip: 'Para superfícies com repintura regular, lixe levemente com lixa 150 para remover poeira e assegurar aderência total.',
    absorption: 1,
  },
  {
    id: 'gesso',
    label: 'Gesso / Massa Corrida Nova (Exige Selador)',
    tip: 'Gesso novo absorve muita tinta! Aplicar Fundo Preparador para Gesso antes da pintura reduz em 40% o consumo de tinta.',
    absorption: 1.2,
  },
  {
    id: 'rustica',
    label: 'Alvenaria Rústica / Reboco Poroso',
    tip: 'Rebocos rústicos pedem diluição inicial de 20% na 1ª demão para penetrar nos poros da alvenaria uniformemente.',
    absorption: 1.3,
  },
]

const DOOR_AREA = 0.8 * 2.1
const WINDOW_AREA = 1.2 * 1.0

export function calculatePaint(input: CalcInput) {
  const line = PAINT_LINES.find((l) => l.id === input.line) ?? PAINT_LINES[0]
  const surface = SURFACES.find((s) => s.id === input.surface) ?? SURFACES[0]

  const grossArea = input.height * input.width * input.walls
  const netArea = Math.max(1, grossArea - input.doors * DOOR_AREA - input.windows * WINDOW_AREA)
  const totalArea = netArea * input.coats
  const liters = (totalArea / line.yieldPerLiter) * surface.absorption * 1.1

  let packs = { can18: 0, gallon: 0, quart: 0 }
  let title: string
  let desc: string

  if (liters <= 0.9) {
    packs.quart = 1
    title = `1 Quarto de 900ml ${line.short}`
    desc = 'Volume ideal para pequenos retoques sem desperdício de tinta.'
  } else if (liters <= 3.6) {
    packs.gallon = 1
    title = `1 Galão de 3,6 Litros ${line.short}`
    desc = 'Cobre toda a área com segurança e deixa uma pequena sobra para manutenção futura.'
  } else if (liters <= 7.2) {
    packs.gallon = 2
    title = `2 Galões de 3,6L (Total 7,2L) ${line.short}`
    desc = 'Melhor custo e praticidade de transporte para médias metragens.'
  } else if (liters <= 18) {
    packs.can18 = 1
    title = `1 Lata de 18 Litros ${line.short}`
    desc = 'Máxima economia por metro quadrado para o seu projeto.'
  } else {
    const cans = Math.floor(liters / 18)
    const remainder = liters - cans * 18
    if (remainder > 3.6) {
      packs = { can18: cans + 1, gallon: 0, quart: 0 }
      title = `${cans + 1} Latas de 18L ${line.short}`
    } else if (remainder > 0) {
      packs = { can18: cans, gallon: 1, quart: 0 }
      title = `${cans} Lata${cans > 1 ? 's' : ''} de 18L + 1 Galão de 3,6L ${line.short}`
    } else {
      packs = { can18: cans, gallon: 0, quart: 0 }
      title = `${cans} Latas de 18L ${line.short}`
    }
    desc = 'Quantidade calculada sob medida para pintura de grandes extensões.'
  }

  const needsPrimer = input.surface !== 'repintura'
  const accessories = ['1 Rolo Antigota 23cm', '1 Fita Crepe 24mm', '1 Lixa p/ Parede nº 150']
  if (needsPrimer) accessories.push('1 Fundo Preparador / Selador')

  const quoteItems = [
    { id: 'acrilica-18l', qty: packs.can18 },
    { id: 'acrilica-36l', qty: packs.gallon },
    { id: 'acrilica-900ml', qty: packs.quart },
    { id: 'rolo-23cm', qty: 1 },
    { id: 'fita-crepe-24mm', qty: 1 },
    { id: 'lixa-150', qty: 1 },
    { id: 'fundo-preparador', qty: needsPrimer ? 1 : 0 },
  ].filter((i) => i.qty > 0)

  return { netArea, totalArea, liters, title, desc, accessories, needsPrimer, line, surface, quoteItems }
}
