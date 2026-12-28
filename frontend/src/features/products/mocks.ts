import type { Product } from '../../types/product'

export const products: Product[] = [

  // Destaques da NextByte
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

  // Produtos
  {
    id: 5, slug: 'mouse-gamer-leve', sku: 'NB-MOU-0005', name: 'Mouse Gamer Leve',
    category: 'Periféricos', price: 189.9, stock: 12,
    specs: ['58g', '26000 DPI', 'Wireless'],
    description: 'Mouse leve e preciso, com conexão sem fio.',
    image: '/images/products/Mouse gamer leve.jpeg',
  },
  {
    id: 6, slug: 'monitor-gamer-27', sku: 'NB-MON-0006', name: 'Monitor Gamer 27"',
    category: 'Monitores', price: 1599.9, oldPrice: 1799.9, stock: 0,
    specs: ['27"', '165Hz', 'QHD'],
    description: 'Monitor QHD de 165Hz para jogos e produtividade.',
    image: '/images/products/Monitor gamer.jpeg',
  
  },
    // Hardware
  {
    id: 7, slug: 'processador-8-nucleos', sku: 'NB-CPU-0007', name: 'Processador 8 Núcleos',
    category: 'Hardware', price: 1299.9, oldPrice: 1499.9, stock: 10,
    specs: ['8 núcleos', '16 threads', 'AM5'],
    description: 'Processador de 8 núcleos para jogos e multitarefa pesada.',
    image: '/images/products/Processador 8 nucleos.jpeg',
  },
  {
    id: 8, slug: 'memoria-ddr5-32gb', sku: 'NB-RAM-0008', name: 'Memória DDR5 32GB (2x16GB)',
    category: 'Hardware', price: 649.9, oldPrice: 749.9, stock: 25,
    specs: ['32GB', 'DDR5', '6000MHz'],
    description: 'Kit de memória DDR5 em dual channel com alto desempenho.',
    image: '/images/products/Memoria Ddr5.jpeg',
  },
  {
    id: 9, slug: 'placa-mae-atx-wifi', sku: 'NB-MOB-0009', name: 'Placa-Mãe ATX Wi-Fi',
    category: 'Hardware', price: 1099.9, stock: 6,
    specs: ['ATX', 'DDR5', 'Wi-Fi'],
    description: 'Placa-mãe ATX com Wi-Fi integrado e slots M.2.',
    image: '/images/products/Placa mãe atx wifi.jpeg',
  },
  {
    id: 10, slug: 'fonte-750w-gold', sku: 'NB-PSU-0010', name: 'Fonte 750W 80 Plus Gold',
    category: 'Hardware', price: 579.9, oldPrice: 649.9, stock: 14,
    specs: ['750W', '80 Plus Gold', 'Modular'],
    description: 'Fonte modular com alta eficiência energética.',
    image: '/images/products/Fonte.jpeg',
  },
  {
    id: 11, slug: 'water-cooler-240mm', sku: 'NB-COO-0011', name: 'Water Cooler 240mm ARGB',
    category: 'Hardware', price: 449.9, stock: 9,
    specs: ['240mm', 'ARGB', 'AM5/LGA1700'],
    description: 'Refrigeração líquida com iluminação ARGB.',
    image: '/images/products/Water Cooler.jpeg',
  },
  {
    id: 12, slug: 'gabinete-mid-tower-vidro', sku: 'NB-CAS-0012', name: 'Gabinete Mid Tower Vidro',
    category: 'Hardware', price: 399.9, oldPrice: 479.9, stock: 0,
    specs: ['Mid Tower', 'Vidro temperado', '4 fans'],
    description: 'Gabinete com painel de vidro e quatro ventoinhas incluídas.',
    image: '/images/products/Gabinete.jpeg',
  },

  // Placas de vídeo
  {
    id: 13, slug: 'placa-de-video-8gb', sku: 'NB-GPU-0013', name: 'Placa de Vídeo 8GB',
    category: 'Placas de vídeo', price: 2199.9, oldPrice: 2399.9, stock: 11,
    specs: ['8GB', 'GDDR6', 'Dual Fan'],
    description: 'Placa de vídeo para jogar em Full HD e QHD com folga.',
    image: '/images/products/Placa de video 8g.jpeg',
  },
  {
    id: 14, slug: 'placa-de-video-16gb', sku: 'NB-GPU-0014', name: 'Placa de Vídeo 16GB',
    category: 'Placas de vídeo', price: 5899.9, stock: 3,
    specs: ['16GB', 'GDDR7', 'Triple Fan'],
    description: 'Placa de vídeo de alto desempenho para 4K e criação de conteúdo.',
    image: '/images/products/Placa de video 16g.jpeg',
  },

  // Periféricos
  {
    id: 15, slug: 'mousepad-xl', sku: 'NB-PAD-0015', name: 'Mousepad XL 90x40',
    category: 'Periféricos', price: 79.9, stock: 40,
    specs: ['90x40cm', 'Antiderrapante', 'Costurado'],
    description: 'Mousepad grande que cobre mouse e teclado.',
    image: '/images/products/Mousepad.jpeg',
  },
  {
    id: 16, slug: 'webcam-full-hd', sku: 'NB-CAM-0016', name: 'Webcam Full HD 60fps',
    category: 'Periféricos', price: 229.9, oldPrice: 269.9, stock: 18,
    specs: ['1080p', '60fps', 'Microfone'],
    description: 'Webcam com microfone embutido para reuniões e transmissões.',
    image: '/images/products/WebCam.jpeg',
  },
  {
    id: 17, slug: 'teclado-tkl-hot-swap', sku: 'NB-KEY-0017', name: 'Teclado TKL Hot-Swap',
    category: 'Periféricos', price: 379.9, oldPrice: 429.9, stock: 7,
    specs: ['TKL', 'Switch Brown', 'Hot-swap'],
    description: 'Teclado sem numérico com troca de switches sem solda.',
    image: '/images/products/Teclado tkl.jpeg',
  },

  // Armazenamento
  {
    id: 18, slug: 'ssd-nvme-2tb', sku: 'NB-SSD-0018', name: 'SSD NVMe 2TB Gen4',
    category: 'Armazenamento', price: 689.9, oldPrice: 799.9, stock: 13,
    specs: ['2TB', 'NVMe Gen4', 'M.2'],
    description: 'SSD NVMe Gen4 de alta capacidade e velocidade.',
    image: '/images/products/ssd nvme 2tb.jpeg',
  },
  {
    id: 19, slug: 'ssd-sata-480gb', sku: 'NB-SSD-0019', name: 'SSD SATA 480GB',
    category: 'Armazenamento', price: 179.9, stock: 30,
    specs: ['480GB', 'SATA III', '2.5"'],
    description: 'SSD SATA para dar uma segunda vida a computadores mais antigos.',
    image: '/images/products/ssd sata 480gb.jpeg',
  },
  {
    id: 20, slug: 'hd-externo-2tb', sku: 'NB-HDD-0020', name: 'HD Externo 2TB',
    category: 'Armazenamento', price: 459.9, oldPrice: 509.9, stock: 0,
    specs: ['2TB', 'USB 3.0', 'Portátil'],
    description: 'HD externo portátil para backups e arquivos grandes.',
    image: '/images/products/hd externo 2tb.jpeg',
  },

  // Áudio
  {
    id: 21, slug: 'fone-over-ear-com-fio', sku: 'NB-AUD-0021', name: 'Fone Over-Ear com Fio',
    category: 'Áudio', price: 249.9, stock: 22,
    specs: ['Over-ear', 'P2', 'Microfone'],
    description: 'Fone confortável com microfone, plug and play.',
    image: '/images/products/Fone over com fio.jpeg',
  },
  {
    id: 22, slug: 'microfone-usb-condensador', sku: 'NB-MIC-0022', name: 'Microfone USB Condensador',
    category: 'Áudio', price: 329.9, oldPrice: 389.9, stock: 12,
    specs: ['USB', 'Cardioide', 'Tripé'],
    description: 'Microfone para streaming, podcasts e chamadas.',
    image: '/images/products/Microfone usb.jpeg',
  },
  {
    id: 23, slug: 'soundbar-gamer-rgb', sku: 'NB-SPK-0023', name: 'Soundbar Gamer RGB',
    category: 'Áudio', price: 299.9, oldPrice: 349.9, stock: 8,
    specs: ['2.0', 'Bluetooth', 'RGB'],
    description: 'Soundbar compacta com iluminação e conexão Bluetooth.',
    image: '/images/products/soundbar.jpeg',
  },

  // Monitores
  {
    id: 24, slug: 'monitor-24-144hz', sku: 'NB-MON-0024', name: 'Monitor 24" 144Hz',
    category: 'Monitores', price: 899.9, oldPrice: 999.9, stock: 16,
    specs: ['24"', '144Hz', 'Full HD'],
    description: 'Monitor Full HD com taxa de atualização alta para jogos.',
    image: '/images/products/Monitor 144hz.jpeg',
  },
  {
    id: 25, slug: 'monitor-ultrawide-34', sku: 'NB-MON-0025', name: 'Monitor Ultrawide 34"',
    category: 'Monitores', price: 2799.9, stock: 4,
    specs: ['34"', 'Ultrawide', '165Hz'],
    description: 'Monitor ultrawide curvo para imersão e produtividade.',
    image: '/images/products/Monitor Ultrawide.jpeg',
  },
  {
    id: 26, slug: 'monitor-32-4k', sku: 'NB-MON-0026', name: 'Monitor 32" 4K',
    category: 'Monitores', price: 2299.9, oldPrice: 2599.9, stock: 5,
    specs: ['32"', '4K', '60Hz'],
    description: 'Monitor 4K com ótima reprodução de cores para criação.',
    image: '/images/products/Monitor 4K.jpeg',
  },
]