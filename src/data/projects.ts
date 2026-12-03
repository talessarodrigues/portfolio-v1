import imgRedesignNatva from '../assets/projetos/figma/redesign-natva.webp'
import imgRedesignNatvaHome from '../assets/projetos/figma/redesign-natva-home.webp'
import imgResidentEvil from '../assets/projetos/figma/resident-evil.webp'
import imgResidentEvilPersonagens from '../assets/projetos/figma/resident-evil-personagens.webp'
import imgDrakorysArcane from '../assets/projetos/figma/drakorys-arcane.webp'
import imgDrakorysArcanePersonagens from '../assets/projetos/figma/drakorys-arcane-personagens.webp'
import imgAsteraDataBank from '../assets/projetos/figma/astera-data-bank.webp'
import imgAsteraDataBankBestiario from '../assets/projetos/figma/astera-data-bank-bestiario.webp'
import imgIronBank from '../assets/projetos/figma/iron-bank.webp'
import imgIronBankHome from '../assets/projetos/figma/iron-bank-home.webp'
import imgGestaoEasyCar from '../assets/projetos/figma/gestao-easy-car.webp'
import imgGestaoConecta360 from '../assets/projetos/figma/gestao-conecta-360.webp'
import imgGestaoConecta360Detalhe from '../assets/projetos/figma/gestao-conecta-360-detalhe.webp'
import imgJornadaJunior from '../assets/projetos/figma/jornada-junior.webp'
import imgJornadaJuniorDS from '../assets/projetos/figma/jornada-junior-design-system.webp'
import imgCertify from '../assets/projetos/figma/certify.webp'
import imgCertifyModelos from '../assets/projetos/figma/certify-modelos.webp'
import imgLeanLearn from '../assets/projetos/figma/lean-learn.webp'
import imgAtelieDiane from '../assets/projetos/figma/atelie-diane-almeida.webp'
import imgMarionIa from '../assets/projetos/figma/marion-ia.webp'
import imgUsfit from '../assets/projetos/figma/usfit.webp'
import imgEssencialPerfumaria from '../assets/projetos/figma/essencial-perfumaria.webp'
import imgEssencialPerfumariaPainel from '../assets/projetos/figma/essencial-perfumaria-painel.webp'
import imgMeuCaixa from '../assets/projetos/figma/meu-caixa.webp'
import imgMeuCaixaInicio from '../assets/projetos/figma/meu-caixa-inicio.webp'
import imgPixConfere from '../assets/projetos/figma/pix-confere.webp'
import imgPixConfereAlerta from '../assets/projetos/figma/pix-confere-alerta.webp'
import imgSerasa from '../assets/projetos/figma/serasa-conceito.webp'
import imgSerasaSite from '../assets/projetos/figma/serasa-conceito-site.webp'
import imgRhdpeople from '../assets/projetos/figma/rhdpeople.webp'
import imgRhdpeopleLanding from '../assets/projetos/figma/rhdpeople-landing.webp'
import imgNexo from '../assets/projetos/figma/nexo.webp'
import imgNexoSolicitacoes from '../assets/projetos/figma/nexo-solicitacoes.webp'
import imgVertice from '../assets/projetos/figma/vertice.webp'
import imgVerticeSimulador from '../assets/projetos/figma/vertice-simulador.webp'
import imgOrbit from '../assets/projetos/figma/orbit-creators.webp'
import imgOrbitCalendario from '../assets/projetos/figma/orbit-creators-calendario.webp'
import imgAura from '../assets/projetos/figma/aura.webp'
import imgAuraHome from '../assets/projetos/figma/aura-home.webp'
import imgCatalogoThaysa from '../assets/projetos/externos/catalogo-thaysa.webp'
import imgCatalogoThaysaInicio from '../assets/projetos/externos/catalogo-thaysa-inicio.webp'
import imgRhRecruiter from '../assets/projetos/externos/rhrecruiter.webp'
import imgRhRecruiterSite from '../assets/projetos/externos/rhrecruiter-site.webp'
import imgCrimson from '../assets/projetos/externos/crimson-mind-tech.webp'
import imgCrimsonExperiencia from '../assets/projetos/externos/crimson-mind-tech-experiencia.webp'

// Desde 2026-10-08 o portfólio só tem cases de UX/UI (os de branding saíram).
export type CategoryKey = 'ux-ui-design'

// Tipo de produto, para os filtros da home. Um projeto pode ter vários
// (a Essencial é site, painel e e-commerce ao mesmo tempo).
export type ProjectKind = 'website' | 'app' | 'dashboard' | 'ecommerce'
export const PROJECT_KINDS: ProjectKind[] = ['website', 'app', 'dashboard', 'ecommerce']

// Mercado do produto, também filtro da home. Só entra o que dá pra afirmar pelo
// projeto; quem não tem segmento claro (jogos, portfólio, comunidade) fica sem.
export type ProjectSegment = 'b2b' | 'b2c' | 'saas' | 'fintech'
export const PROJECT_SEGMENTS: ProjectSegment[] = ['b2b', 'b2c', 'saas', 'fintech']

// Título fica igual nos 3 idiomas (nome do projeto) — é a chave usada
// pra buscar description/tags traduzidos em t.projects[title].
export interface Project {
  image: string
  /** Segunda imagem do card da grade: aparece no hover e some ao tirar o mouse. */
  hoverImage?: string
  /**
   * Vídeo de motion curto que toca no card enquanto o mouse está em cima
   * (carrega só nessa hora). `hoverImage` fica como a imagem de espera dele.
   */
  hoverVideo?: string
  // Cor das faixas de cima e de baixo quando o vídeo (16:9) é menor que o card (4:3).
  hoverVideoBg?: string
  title: string
  categoryKey: CategoryKey
  kinds: ProjectKind[]
  segments?: ProjectSegment[]
  detailSlug?: string
  /**
   * Projetos que estão no ar: o card leva direto pro site em vez de
   * abrir um case study. Quem tem `externalUrl` não tem `detailSlug`.
   */
  externalUrl?: string
  /** Sites feitos só pra celular — o card avisa antes de abrir. */
  mobileOnly?: boolean
  /** Escondido das listas (grade, "explore mais", celular); a página do case continua existindo. */
  hidden?: boolean
}

// Os dois primeiros são os projetos mais recentes e completos (produto
// desenhado e construído de ponta a ponta), em destaque de propósito.
export const allProjects: Project[] = [
  { image: imgPixConfere, hoverImage: imgPixConfereAlerta, hoverVideo: '/videos/pix-confere-hover.mp4', hoverVideoBg: '#f3f4f9', title: 'Pix Confere', categoryKey: 'ux-ui-design', kinds: ['app'], segments: ['fintech', 'b2c'], detailSlug: 'pix-confere-ux' },
  { image: imgSerasa, hoverImage: imgSerasaSite, hoverVideo: '/videos/serasa-abertura.mp4', hoverVideoBg: '#e6007e', title: 'Serasa · Conceito', categoryKey: 'ux-ui-design', kinds: ['website'], segments: ['fintech', 'b2c'], externalUrl: 'https://serasa-conceito.vercel.app' },
  { image: imgRhdpeople, hoverImage: imgRhdpeopleLanding, title: 'RHDPeople', categoryKey: 'ux-ui-design', kinds: ['website'], segments: ['b2b', 'saas'], detailSlug: 'rhdpeople-ux' },
  { image: imgVertice, hoverImage: imgVerticeSimulador, hoverVideo: '/videos/vertice-deck.mp4', title: 'Vértice', categoryKey: 'ux-ui-design', kinds: ['app', 'dashboard'], segments: ['fintech', 'b2c'], detailSlug: 'vertice-ux' },
  { image: imgNexo, hoverImage: imgNexoSolicitacoes, title: 'Nexo', categoryKey: 'ux-ui-design', kinds: ['dashboard'], segments: ['fintech', 'b2b'], detailSlug: 'nexo-ux' },
  { image: imgEssencialPerfumaria, hoverImage: imgEssencialPerfumariaPainel, title: 'Essencial Perfumaria', categoryKey: 'ux-ui-design', kinds: ['website', 'dashboard', 'ecommerce'], segments: ['b2c'], externalUrl: 'https://essencial-perfumaria.vercel.app' },
  { image: imgMeuCaixa, hoverImage: imgMeuCaixaInicio, title: 'Meu Caixa', categoryKey: 'ux-ui-design', kinds: ['dashboard'], segments: ['b2b'], detailSlug: 'meu-caixa-ux' },
  { image: imgCatalogoThaysa, hoverImage: imgCatalogoThaysaInicio, title: 'Catálogo Thaysa Ribeiro', categoryKey: 'ux-ui-design', kinds: ['app'], segments: ['b2c'], externalUrl: 'https://catalogo-thaysa.vercel.app', mobileOnly: true },
  { image: imgAtelieDiane, title: 'Ateliê Diane Almeida', categoryKey: 'ux-ui-design', kinds: ['website', 'dashboard'], segments: ['b2c'], detailSlug: 'atelie-diane-almeida-ui', hidden: true },
  { image: imgGestaoConecta360, hoverImage: imgGestaoConecta360Detalhe, title: 'Gestão Conecta 360º', categoryKey: 'ux-ui-design', kinds: ['dashboard'], segments: ['b2b', 'saas'], detailSlug: 'conecta-360-ux' },
  { image: imgUsfit, title: 'USFit', categoryKey: 'ux-ui-design', kinds: ['app'], segments: ['b2c'], detailSlug: 'usfit-home-dieta-ux', hidden: true },
  { image: imgCertify, hoverImage: imgCertifyModelos, title: 'Certify', categoryKey: 'ux-ui-design', kinds: ['dashboard'], segments: ['b2b', 'saas'], detailSlug: 'certify-ux' },
  { image: imgJornadaJunior, hoverImage: imgJornadaJuniorDS, title: 'Jornada Júnior', categoryKey: 'ux-ui-design', kinds: ['website', 'dashboard'], detailSlug: 'jornada-junior-ux' },
  { image: imgLeanLearn, title: 'LeanLearn', categoryKey: 'ux-ui-design', kinds: ['website'], segments: ['b2b'], detailSlug: 'lean-learn-ui', hidden: true },
  { image: imgGestaoEasyCar, title: 'Gestão Easy Car', categoryKey: 'ux-ui-design', kinds: ['dashboard'], segments: ['b2b'], detailSlug: 'gestao-easy-car-ux', hidden: true },
  { image: imgRedesignNatva, hoverImage: imgRedesignNatvaHome, title: 'Redesign Natva', categoryKey: 'ux-ui-design', kinds: ['website', 'ecommerce'], segments: ['b2c'], detailSlug: 'redesign-natva-ui' },
  { image: imgMarionIa, title: 'Marion IA', categoryKey: 'ux-ui-design', kinds: ['app'], segments: ['b2b'], detailSlug: 'marion-ia-ui', hidden: true },
  { image: imgAsteraDataBank, hoverImage: imgAsteraDataBankBestiario, title: 'Astera Data Bank', categoryKey: 'ux-ui-design', kinds: ['website'], detailSlug: 'astera-data-bank-ui' },
  { image: imgResidentEvil, hoverImage: imgResidentEvilPersonagens, title: 'Resident Evil', categoryKey: 'ux-ui-design', kinds: ['website'], detailSlug: 'resident-evil-ui' },
  { image: imgDrakorysArcane, hoverImage: imgDrakorysArcanePersonagens, title: 'Drakorys Arcane', categoryKey: 'ux-ui-design', kinds: ['website'] },
  { image: imgIronBank, hoverImage: imgIronBankHome, title: 'Iron Bank', categoryKey: 'ux-ui-design', kinds: ['app'], segments: ['fintech', 'b2c'] },
  { image: imgRhRecruiter, hoverImage: imgRhRecruiterSite, title: 'RHRecruiter', categoryKey: 'ux-ui-design', kinds: ['website'], segments: ['b2b', 'saas'], externalUrl: 'https://rhrecruiter.com.br' },
  { image: imgCrimson, hoverImage: imgCrimsonExperiencia, title: 'Crimson Mind Tech', categoryKey: 'ux-ui-design', kinds: ['website'], externalUrl: 'https://felipe-s-oliver.vercel.app' },
  { image: imgAura, hoverImage: imgAuraHome, title: 'Aura', categoryKey: 'ux-ui-design', kinds: ['app', 'ecommerce'], segments: ['b2c'] },
  { image: imgOrbit, hoverImage: imgOrbitCalendario, title: 'Orbit Creators', categoryKey: 'ux-ui-design', kinds: ['dashboard'] },
]

// Lista que o site mostra: tira os projetos escondidos. `allProjects` segue
// completa (rotas dos cases, SEO e cor da moldura dependem dela).
export const visibleProjects: Project[] = allProjects.filter(p => !p.hidden)
