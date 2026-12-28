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
}