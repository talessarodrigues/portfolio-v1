import type { DetailBlockShape } from './conecta360Structure'

// Case conceitual da landing do cartão Serasa (serasa-conceito.vercel.app).
// m01 é a capa e m02 o texto do case, desenhados para o portfólio; de m03 em
// diante são as seções do site fotografadas a 1400 de largura, com as animações
// no estado final, mais um módulo com as telas no celular (m10) e o rodapé (m11).
const modules = import.meta.glob('../assets/projetos/detalhe-serasa/m*.webp', { eager: true, import: 'default' }) as Record<string, string>

export const serasaModules: string[] = Object.keys(modules)
  .sort()
  .map(path => modules[path])

// Altura de cada quadro (todos com 1400 de largura), para reservar o espaço.
export const serasaModuleHeights: number[] = [788, 760, 900, 792, 900, 1164, 1210, 1118, 915, 930, 700]

// Abertura: a tela de splash do celular, o título e o menu, com o cadeado
// trancando no hover. Depois do texto do case entra a rolagem pelo site todo.
export const serasaCoverVideo = {
  src: '/videos/serasa-abertura.mp4',
  poster: '/videos/serasa-abertura-poster.webp',
  width: 1280,
  height: 800,
}

export const serasaVideos = [
  {
    after: 2,
    src: '/videos/serasa-scroll.mp4',
    poster: '/videos/serasa-scroll-poster.webp',
    width: 1280,
    height: 800,
  },
]

export const serasaHeaderImages = null
export const serasaGallery: string[] = []
export const serasaBlockShapes: DetailBlockShape[] = []
