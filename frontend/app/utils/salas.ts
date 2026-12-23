import azotea from '~/assets/portada/azotea.webp'
import azoteaGrande from '~/assets/portada/azotea-grande.webp'
import cocina from '~/assets/portada/cocina.webp'
import cocinaGrande from '~/assets/portada/cocina-grande.webp'
import comedor from '~/assets/portada/comedor.webp'
import comedorGrande from '~/assets/portada/comedor-grande.webp'
import estudio from '~/assets/portada/estudio.webp'
import estudioGrande from '~/assets/portada/estudio-grande.webp'
import gimnasio from '~/assets/portada/gimnasio.webp'
import gimnasioGrande from '~/assets/portada/gimnasio-grande.webp'
import podio from '~/assets/portada/podio.webp'
import podioGrande from '~/assets/portada/podio-grande.webp'
import type { HeavndApp } from './apps'
import type { Dia, Imagen } from './portada'

/** Lo que cambia de una habitación a otra. Los colores y las letras van en assets/css/sala.css, en .sala-<app>. */
export interface Habitacion {
  dia: Dia
  imagen: Imagen
  /** Tamaño de la imagen grande y ancho de la mediana. */
  medidas: [number, number]
  media: number
  /** Color de la pared en la imagen: sigue por encima de ella y es el de la barra del navegador. */
  pared: string
  /** Punto de la imagen (0 a 1) en el que entra la cámara: su color es el que recibe la página (--llegada). */
  foco: [number, number]
  /** En vertical, qué parte del ancho de la imagen queda en el centro. */
  centro: number
  /** Letra del título al anunciarla desde otra habitación: tiene que estar entre las de la portada. */
  letra: string
  /** La habitación a la que se pasa al acabar: el siguiente día de la semana. */
  siguiente: HeavndApp['id']
}

export const HABITACIONES: Record<HeavndApp['id'], Habitacion> = {
  repasd: { dia: 'lun', imagen: { media: estudio, grande: estudioGrande }, medidas: [2880, 1618], media: 1672, pared: '#ffe799', foco: [.455, .705], centro: .62, letra: '800 1em var(--font-lun)', siguiente: 'meald' },
  meald: { dia: 'mar', imagen: { media: cocina, grande: cocinaGrande }, medidas: [2880, 1518], media: 1672, pared: '#b7e099', foco: [.462, .497], centro: .56, letra: '800 1em var(--font-casa)', siguiente: 'progrsd' },
  progrsd: { dia: 'mie', imagen: { media: gimnasio, grande: gimnasioGrande }, medidas: [2880, 1616], media: 1672, pared: '#ffb283', foco: [.485, .5], centro: .66, letra: '700 1em var(--font-mie)', siguiente: 'choosd' },
  choosd: { dia: 'jue', imagen: { media: podio, grande: podioGrande }, medidas: [2880, 1449], media: 1672, pared: '#92a8fc', foco: [.47, .76], centro: .5, letra: '800 1em var(--font-mie)', siguiente: 'togethrd' },
  togethrd: { dia: 'sab', imagen: { media: azotea, grande: azoteaGrande }, medidas: [2880, 1660], media: 1619, pared: '#c4b0ff', foco: [.66, .6], centro: .5, letra: '600 .62em var(--font-sab)', siguiente: 'simplfd' },
  simplfd: { dia: 'dom', imagen: { media: comedor, grande: comedorGrande }, medidas: [2880, 1458], media: 1672, pared: '#7bcacd', foco: [.587, .81], centro: .47, letra: '800 1.15em var(--font-dom)', siguiente: 'repasd' },
}

/** La habitación de una ruta sin idioma («/meald»), si lo es. */
export function salaDe(path: string) {
  const id = path.replace(/^\/|\/$/g, '')
  return id in HABITACIONES ? id as HeavndApp['id'] : undefined
}

export function srcsetDe({ imagen: { media, grande }, media: ancho }: Habitacion) {
  return `${media} ${ancho}w, ${grande} 2880w`
}
