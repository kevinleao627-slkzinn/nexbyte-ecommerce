import type { Product } from '../../types/product'

export const products: Product[] = [
  {
    id: 1, slug: 'placa-de-video-rtx', sku: 'NB-GPU-0001', name: 'Placa de Vídeo RTX',
    category: 'Placas de vídeo', price: 3499.9, oldPrice: 3899.9, stock: 8,
    specs: ['12GB', 'GDDR6', 'Dual Fan'],
    description: 'Placa de vídeo com duas ventoinhas para jogos em alta performance.',
    image: '/images/products/Placa de Vídeo(NB-GPU-0001).jpeg',
  },
  {
    id: 2, slug: 'teclado-mecanico', sku: 'NB-KEY-0002', name: 'Teclado Mecânico 60%',
    category: 'Periféricos', price: 299.9, oldPrice: 349.9, stock: 15,
    specs: ['60%', 'Switch Red', 'RGB'],
    description: 'Teclado mecânico compacto com iluminação.',
    image: '/images/products/Teclado Mecânico.jpeg',
  },
  {
    id: 3, slug: 'ssd-nvme-1tb', sku: 'NB-SSD-0003', name: 'SSD NVMe 1TB',
    category: 'Armazenamento', price: 349.9, oldPrice: 399.9, stock: 20,
    specs: ['1TB', 'NVMe', 'M.2'],
    description: 'SSD NVMe de alta velocidade para o seu setup.',
    image: '/images/products/Nvme SSD module.jpeg',
  },
  {
    id: 4, slug: 'headset-gamer', sku: 'NB-AUD-0004', name: 'Headset Gamer Sem Fio',
    category: 'Áudio', price: 499.9, oldPrice: 599.9, stock: 0,
    specs: ['Wireless', 'Microfone', '7.1'],
    description: 'Headset sem fio com microfone e som surround.',
    image: '/images/products/Headset.jpeg',
  },
  {
    id: 5, slug: 'mouse-gamer-leve', sku: 'NB-MOU-0005', name: 'Mouse Gamer Leve',
    category: 'Periféricos', price: 189.9, stock: 12,
    specs: ['58g', '26000 DPI', 'Wireless'],
    description: 'Mouse leve e preciso, com conexão sem fio.',
  },
  {
    id: 6, slug: 'monitor-gamer-27', sku: 'NB-MON-0006', name: 'Monitor Gamer 27"',
    category: 'Monitores', price: 1599.9, oldPrice: 1799.9, stock: 0,
    specs: ['27"', '165Hz', 'QHD'],
    description: 'Monitor QHD de 165Hz para jogos e produtividade.',
  },
]