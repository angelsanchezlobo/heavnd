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
import plato from '~/assets/portada/plato.webp'
import platoGrande from '~/assets/portada/plato-grande.webp'
import type { HeavndApp } from './apps'

/** El plato del martes, la imagen del primer pantallazo. Lo usan la escena y su precarga: tienen que pedir el mismo archivo. */
export const PLATO = { src: plato, srcset: `${plato} 1000w, ${platoGrande} 1600w`, sizes: '(max-width: 820px) 74vw, 39vw' }

/** Los siete días de la portada, con la app de cada uno. El viernes es libre. */
export const DIAS = [
  { id: 'lun', app: 'repasd' },
  { id: 'mar', app: 'meald' },
  { id: 'mie', app: 'progrsd' },
  { id: 'jue', app: 'choosd' },
  { id: 'vie', app: undefined },
  { id: 'sab', app: 'togethrd' },
  { id: 'dom', app: 'simplfd' },
] as const satisfies readonly { id: string, app: HeavndApp['id'] | undefined }[]

export type Dia = (typeof DIAS)[number]['id']
/** x, y, ancho y alto en unidades del SVG de la casa. */
export type Caja = readonly [number, number, number, number]

/** Al empezar el viaje, una habitación llena la pantalla: la grande es para las de más de 1700 píxeles físicos de ancho. */
export interface Imagen { media: string, grande: string }

export interface Sala {
  app: HeavndApp['id']
  caja: Caja
  imagen: Imagen
  /** Color de la pared, el mismo que en la imagen: se ve mientras carga la imagen. La azotea no tiene pared. */
  pared?: string
  /** Lo que baja la imagen dentro de la sala, para que el dibujo no toque la etiqueta. */
  baja?: number
}

export interface Plano {
  ancho: number
  alto: number
  salas: Sala[]
  /** Encuadre del que sale la cámara según el día abierto. */
  encuadre: Record<Dia, Caja>
}

/** La casa en horizontal (más de 820 px de ancho): seis habitaciones en tres alturas. */
export const CASA_ANCHA: Plano = {
  ancho: 1440,
  alto: 900,
  salas: [
    { app: 'togethrd', caja: [920, 80.3, 520, 299.7], imagen: { media: azotea, grande: azoteaGrande } },
    { app: 'progrsd', caja: [560, 392, 354, 236], imagen: { media: gimnasio, grande: gimnasioGrande }, pared: '#feb184', baja: 24 },
    { app: 'choosd', caja: [926, 392, 514, 236], imagen: { media: podio, grande: podioGrande }, pared: '#90a7fb' },
    { app: 'repasd', caja: [0, 640, 394, 248], imagen: { media: estudio, grande: estudioGrande }, pared: '#fee698' },
    { app: 'meald', caja: [406, 640, 508, 248], imagen: { media: cocina, grande: cocinaGrande }, pared: '#b6df98' },
    { app: 'simplfd', caja: [926, 640, 514, 248], imagen: { media: comedor, grande: comedorGrande }, pared: '#7bcace' },
  ],
  encuadre: {
    lun: [0, 640, 394, 248],
    mar: [406, 640, 508, 248],
    mie: [560, 392, 354, 236],
    jue: [926, 392, 514, 236],
    vie: [500, 262, 320, 215],
    sab: [920, 66, 520, 314],
    dom: [926, 640, 514, 248],
  },
}

/** La casa en vertical: una torre con un piso por app, de la azotea a la planta baja. */
export const CASA_TORRE: Plano = {
  ancho: 500,
  alto: 2116,
  salas: [
    { app: 'togethrd', caja: [0, 445.9, 500, 288.1], imagen: { media: azotea, grande: azoteaGrande } },
    { app: 'choosd', caja: [0, 746, 500, 236], imagen: { media: podio, grande: podioGrande }, pared: '#90a7fb' },
    { app: 'meald', caja: [0, 994, 500, 248], imagen: { media: cocina, grande: cocinaGrande }, pared: '#b6df98' },
    { app: 'progrsd', caja: [0, 1254, 500, 282], imagen: { media: gimnasio, grande: gimnasioGrande }, pared: '#feb184' },
    { app: 'simplfd', caja: [0, 1548, 500, 262], imagen: { media: comedor, grande: comedorGrande }, pared: '#7bcace' },
    { app: 'repasd', caja: [0, 1822, 500, 282], imagen: { media: estudio, grande: estudioGrande }, pared: '#fee698' },
  ],
  encuadre: {
    lun: [0, 1822, 500, 282],
    mar: [0, 994, 500, 248],
    mie: [0, 1254, 500, 282],
    jue: [0, 746, 500, 236],
    vie: [0, 600, 84, 140],
    sab: [0, 430, 500, 304],
    dom: [0, 1548, 500, 262],
  },
}
