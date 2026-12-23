<template>
  <section class="casa" aria-labelledby="casa-titulo">
    <div class="titular">
      <h2 id="casa-titulo" tabindex="-1">{{ t('portada.casa.titulo') }}</h2>
      <p>{{ t('portada.casa.texto') }}</p>
    </div>
    <div class="edificio">
      <!-- Las imágenes las pide el JavaScript cuando toca (<image> no admite lazy). Sin él, van estas, detrás del SVG. -->
      <!-- eslint-disable-next-line vue/no-v-html -->
      <noscript v-html="SIN_JS" />
      <svg class="casa-ancha" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" role="group" aria-labelledby="casa-titulo">
        <g class="estrellas" fill="#fffdf8"><circle v-for="[cx, cy, r] in ESTRELLAS" :key="cx" :cx="cx" :cy="cy" :r="r" /></g>
        <circle cx="840" cy="110" r="52" fill="var(--color-astro)" />
        <circle class="estrellas" cx="862" cy="96" r="46" fill="var(--color-cielo)" />
        <CasaHabitacion v-for="sala in CASA_ANCHA.salas" :key="sala.app" :sala="sala" :margen="62" :cargado="cargado" :detalle="detalle" />
        <rect x="-3000" y="900" width="8000" height="2000" fill="var(--color-suelo)" />
        <g fill="var(--color-muro)"><rect v-for="[x, y, w, h] in MUROS" :key="`${x} ${y}`" :x="x" :y="y" :width="w" :height="h" /></g>
        <!-- Tumbado en el tejado de Progrsd (y=380), con la cola por fuera de la esquina (x=548). -->
        <image v-if="cargado" :href="TUMBADO[detalle]" x="526.5" y="298" width="270" height="172.8" />
      </svg>
      <svg class="casa-torre" viewBox="0 0 500 2116" preserveAspectRatio="xMidYMax slice" role="group" aria-labelledby="casa-titulo">
        <circle cx="424" cy="330" r="38" fill="var(--color-astro)" />
        <circle class="estrellas" cx="409" cy="320" r="33" fill="var(--color-cielo)" />
        <g class="estrellas" fill="#fffdf8"><circle cx="60" cy="30" r="2.5" /><circle cx="250" cy="46" r="2" /><circle cx="470" cy="190" r="2.5" /><circle cx="330" cy="380" r="2" /></g>
        <CasaHabitacion v-for="sala in CASA_TORRE.salas" :key="sala.app" :sala="sala" :margen="64" :cargado="cargado" :detalle="detalle" />
        <image v-if="cargado" :href="gato" x="10" y="622" width="62" height="112" />
        <rect v-for="y in FORJADOS" :key="y" x="-20" :y="y" width="540" height="12" fill="var(--color-muro)" />
      </svg>
    </div>
  </section>
</template>

<script setup lang="ts">
import gato from '~/assets/portada/gato.webp'
import tumbado from '~/assets/portada/gato-tumbado.webp'
import tumbadoGrande from '~/assets/portada/gato-tumbado-grande.webp'

const props = defineProps<{ cargado: boolean }>()
const TUMBADO: Imagen = { media: tumbado, grande: tumbadoGrande }
// Se decide una vez, al pedir las imágenes: cambiarlas a mitad del viaje se notaría.
const detalle = ref<keyof Imagen>('media')
watch(() => props.cargado, () => {
  if (window.innerWidth * window.devicePixelRatio > 1700) detalle.value = 'grande'
}, { once: true })

const ESTRELLAS = [
  [70, 150, 2], [210, 96, 3], [420, 60, 2], [560, 84, 2.5], [690, 46, 2], [800, 150, 3], [890, 240, 2],
  [930, 60, 3], [1100, 60, 2], [1230, 130, 2.5], [1330, 50, 3], [1400, 160, 2], [880, 330, 2], [540, 330, 2],
] as const
/** Forjados y paredes. El de abajo sigue a los lados: es el suelo de la calle en ventanas muy anchas.
 * El de la derecha sube hasta la azotea: ahí la planta está cortada por el borde de la imagen. */
const MUROS: Caja[] = [
  [-3000, 888, 8000, 12], [-12, 628, 12, 272], [1440, 168, 12, 732], [560, 380, 880, 12], [548, 380, 12, 260],
  [914, 380, 12, 508], [0, 628, 1440, 12], [394, 628, 12, 260],
]
const FORJADOS = [734, 982, 1242, 1536, 1810, 2104]

function fotos(clase: string, { ancho, alto, salas }: Plano, animal: string, caja: Caja) {
  const foto = (src: string, x: number, y: number, w: number, h: number, extra = '') =>
    `<img src="${src}" alt="" style="left:${x / ancho * 100}%;top:${y / alto * 100}%;width:${w / ancho * 100}%;height:${h / alto * 100}%;${extra}">`
  return `<div class="fotos ${clase}">${salas.map(({ imagen, caja: [x, y, w, h], pared, baja = 0 }) =>
    foto(imagen.media, x, y, w, h, baja ? `padding-top:${baja / ancho * 100}%;background:${pared}` : '')).join('')}${foto(animal, ...caja)}</div>`
}
const SIN_JS = fotos('casa-ancha', CASA_ANCHA, tumbado, [526.5, 298, 270, 172.8]) + fotos('casa-torre', CASA_TORRE, gato, [10, 622, 62, 112])
</script>

<style scoped>
.casa { position: relative; background: var(--color-cielo); color: var(--color-casa-t); font-family: var(--font-casa); transition: background .5s; }
.edificio { position: relative; }
.edificio > svg { position: relative; display: block; width: 100%; height: auto; }
.edificio > .casa-torre { display: none; }
.estrellas { opacity: 0; transition: opacity .6s; }
.dark .estrellas { opacity: 1; }
.edificio :deep(.fotos) { position: absolute; inset: 0; }
.edificio :deep(.fotos.casa-torre) { display: none; }
.edificio :deep(.fotos img) { position: absolute; max-width: none; object-fit: cover; object-position: 50% 100%; }

.titular { position: absolute; z-index: 1; left: 3.3vw; top: 5.4vw; width: 52vw; pointer-events: none; }
h2 { font-size: min(7.2vw, 13vh); line-height: .88; letter-spacing: -0.045em; font-weight: 800; white-space: pre-line; }
h2:focus { outline: none; }
.titular p { width: 32vw; max-width: 27em; margin-top: 1.6vw; font-size: clamp(16px, 1.45vw, 24px); line-height: 1.35; }

@media (max-width: 820px) {
  .edificio > .casa-ancha, .edificio :deep(.fotos.casa-ancha) { display: none; }
  .edificio > .casa-torre, .edificio :deep(.fotos.casa-torre) { display: block; }
  .titular { left: 24px; right: 24px; top: 30px; width: auto; }
  h2 { font-size: min(56px, 14.2vw); line-height: .9; }
  .titular p { width: auto; margin-top: 16px; font-size: 17px; }
}
@media (min-width: 560px) and (max-width: 820px) {
  .titular { left: 40px; right: 40px; top: 44px; }
  h2 { font-size: 88px; }
  .titular p { max-width: none; font-size: 22px; }
}

.viaje .casa { position: absolute; inset: 0; opacity: var(--luz, 0); }
.viaje .casa[inert] { pointer-events: none; }
.viaje .edificio, .viaje .edificio > svg { height: 100%; }
.viaje .titular { opacity: var(--titulo, 0); transform: translateY(calc((1 - var(--titulo, 0)) * 24px - var(--baja, 0px))); }
</style>
