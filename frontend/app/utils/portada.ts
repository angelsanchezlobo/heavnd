import azotea from '~/assets/portada/azotea.webp'
import cocina from '~/assets/portada/cocina.webp'
import comedor from '~/assets/portada/comedor.webp'
import estudio from '~/assets/portada/estudio.webp'
import gimnasio from '~/assets/portada/gimnasio.webp'
import podio from '~/assets/portada/podio.webp'
import type { HeavndApp } from './apps'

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

export interface Sala {
  app: HeavndApp['id']
  caja: Caja
  imagen: string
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
    { app: 'togethrd', caja: [920, 68.84, 520, 311.16], imagen: azotea },
    { app: 'progrsd', caja: [560, 392, 354, 236], imagen: gimnasio, pared: '#fdb285', baja: 24 },
    { app: 'choosd', caja: [926, 392, 514, 236], imagen: podio, pared: '#8ba6fc' },
    { app: 'repasd', caja: [0, 640, 394, 248], imagen: estudio, pared: '#fde89b' },
    { app: 'meald', caja: [406, 640, 508, 248], imagen: cocina, pared: '#b4df9e' },
    { app: 'simplfd', caja: [926, 640, 514, 248], imagen: comedor, pared: '#76ced1' },
  ],
  encuadre: {
    lun: [0, 640, 394, 248],
    mar: [406, 640, 508, 248],
    mie: [560, 392, 354, 236],
    jue: [926, 392, 514, 236],
    vie: [290, 488, 260, 140],
    sab: [920, 66, 520, 314],
    dom: [926, 640, 514, 248],
  },
}

/** La casa en vertical: una torre con un piso por app, de la azotea a la planta baja. */
export const CASA_TORRE: Plano = {
  ancho: 500,
  alto: 2116,
  salas: [
    { app: 'togethrd', caja: [0, 434.8, 500, 299.2], imagen: azotea },
    { app: 'choosd', caja: [0, 746, 500, 236], imagen: podio, pared: '#8ba6fc' },
    { app: 'meald', caja: [0, 994, 500, 248], imagen: cocina, pared: '#b4df9e' },
    { app: 'progrsd', caja: [0, 1254, 500, 282], imagen: gimnasio, pared: '#fdb285' },
    { app: 'simplfd', caja: [0, 1548, 500, 262], imagen: comedor, pared: '#76ced1' },
    { app: 'repasd', caja: [0, 1822, 500, 282], imagen: estudio, pared: '#fde89b' },
  ],
  encuadre: {
    lun: [0, 1822, 500, 282],
    mar: [0, 994, 500, 248],
    mie: [0, 1254, 500, 282],
    jue: [0, 746, 500, 236],
    vie: [236, 540, 196, 198],
    sab: [0, 430, 500, 304],
    dom: [0, 1548, 500, 262],
  },
}
