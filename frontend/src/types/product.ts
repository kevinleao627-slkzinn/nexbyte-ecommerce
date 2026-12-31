export type SpecRow = { label: string; value: string }

export type Product = {
  id: number
  slug: string
  sku: string
  name: string
  category: string
  price: number
  oldPrice?: number
  specs: string[]
  description: string
  image?: string
  stock: number
  images?: string[]
  overviewTitle?: string
  overview?: string
  specTable?: SpecRow[]
}