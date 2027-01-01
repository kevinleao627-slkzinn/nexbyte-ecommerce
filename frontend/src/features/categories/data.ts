export type Category = {
  slug: string
  name: string 
  description: string
}

export const categories: Category[] = [
  {
    slug: 'placas-de-video',
    name: 'Placas de vídeo',
    description: 'Poder gráfico para jogar, criar e renderizar sem travar.',
  },
  {
    slug: 'hardware',
    name: 'Hardware',
    description: 'Processadores, memórias, placas-mãe, fontes e refrigeração para montar ou atualizar o seu PC.',
  },
  {
    slug: 'perifericos',
    name: 'Periféricos',
    description: 'Teclados, mouses, webcams e acessórios para o seu setup.',
  },
  {
    slug: 'armazenamento',
    name: 'Armazenamento',
    description: 'SSDs e HDs para guardar seus jogos, projetos e arquivos.',
  },
  {
    slug: 'audio',
    name: 'Áudio',
    description: 'Headsets, fones, microfones e caixas de som.',
  },
  {
    slug: 'monitores',
    name: 'Monitores',
    description: 'Telas para jogar, trabalhar e criar com mais qualidade.',
  },
]