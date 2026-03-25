export type Product = {
  id: string
  name: string
  shortDescription: string
  description: string
  priceInCents: number
  images: string[]
  material?: string
}

/** Troque imagens e textos pelas suas peças reais. */
export const products: Product[] = [
  {
    id: '1',
    name: 'Colar delicado em banho de ouro',
    shortDescription: 'Corrente fina com pingente minimalista.',
    description:
      'Colar em semijoia com banho de ouro 18k, hipoalergênico. Fecho ajustável. Ideal para o dia a dia e combina com qualquer look.',
    priceInCents: 8990,
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    ],
    material: 'Banho de ouro 18k, níquel-free',
  },
  {
    id: '2',
    name: 'Brincos argola média',
    shortDescription: 'Argolas clássicas com acabamento acetinado.',
    description:
      'Par de brincos em formato argola, leves e confortáveis. Banho de ouro rosado. Fecho clicado seguro.',
    priceInCents: 6490,
    images: [
      'https://images.unsplash.com/photo-1630019852942-f692d188654c?w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    ],
    material: 'Banho de ouro rosado',
  },
  {
    id: '3',
    name: 'Pulseira corrente elo português',
    shortDescription: 'Elegância atemporal no pulso.',
    description:
      'Pulseira com elos trabalhados, fecho lagosta. Pode ser usada sozinha ou em conjunto com outras pulseiras.',
    priceInCents: 7290,
    images: [
      'https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    ],
    material: 'Banho de ouro branco',
  },
  {
    id: '4',
    name: 'Anel solitário cravejado',
    shortDescription: 'Estilo clássico com zircônias.',
    description:
      'Anel com zircônias em lapidação brilhante. Disponível em numeração padrão; consulte tamanhos disponíveis ao finalizar.',
    priceInCents: 5490,
    images: [
      'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    ],
    material: 'Banho de ouro 18k, zircônia',
  },
  {
    id: '5',
    name: 'Conjunto colar + brincos',
    shortDescription: 'Kit completo para presentear.',
    description:
      'Conjunto coordenado com design floral discreto. Embalagem para presente sob consulta. Peças vendidas em conjunto.',
    priceInCents: 13990,
    images: [
      'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    ],
    material: 'Banho de ouro 18k',
  },
  {
    id: '6',
    name: 'Tornozeleira corrente dupla',
    shortDescription: 'Leve e charmosa para o verão.',
    description:
      'Tornozeleira com duas correntes entrelaçadas e ajuste por extensor. Pode ser usada na praia (seque após o banho).',
    priceInCents: 4590,
    images: [
      'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&q=80',
      'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&q=80',
    ],
    material: 'Banho de ouro',
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}
