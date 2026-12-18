import type { Product } from '../../types/product'

export const products: Product[] = [
  {
    id: 1, slug: 'placa-de-video-rtx', sku: 'NB-GPU-0001', name: 'Placa de Vídeo RTX',
    category: 'Placas de vídeo', price: 3499.9, oldPrice: 3899.9,
    specs: ['12GB', 'GDDR6', 'Dual Fan'],
    image: '/images/Placa de Vídeo(NB-GPU-0001).jpeg',
    description: 'Placa de vídeo com duas ventoinhas para jogos em alta performance.',
  },
  {
    id: 2, slug: 'teclado-mecanico', sku: 'NB-KEY-0002', name: 'Teclado Mecânico 60%',
    category: 'Periféricos', price: 299.9, oldPrice: 349.9,
    specs: ['60%', 'Switch Red', 'RGB'],
    image: '/images/Teclado Mecânico.jpeg',
    description: 'Teclado mecânico compacto com iluminação.',
  },
  {
    id: 3, slug: 'ssd-nvme-1tb', sku: 'NB-SSD-0003', name: 'SSD NVMe 1TB',
    category: 'Armazenamento', price: 349.9, oldPrice: 399.9,
    specs: ['1TB', 'NVMe', 'M.2'],
    image: '/images/Nvme SSD module.jpeg',
    description: 'SSD NVMe de alta velocidade para o seu setup.',
  },
  {
    id: 4, slug: 'headset-gamer', sku: 'NB-AUD-0004', name: 'Headset Gamer Sem Fio',
    category: 'Áudio', price: 499.9, oldPrice: 599.9,
    specs: ['Wireless', 'Microfone', '7.1'],
    image: '/images/Headset.jpeg',
    description: 'Headset sem fio com microfone e som surround.',
  },
]