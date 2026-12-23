<template>
  <!--
    Semana, viaje y casa. Con la clase «viaje» en <html> (useRecorrido.ts), una pantalla fija dentro de un contenedor
    alto y todo colgando del scroll; sin ella, la semana y debajo la casa.
  -->
  <div ref="recorrido" class="recorrido">
    <div ref="escenario" class="escenario" :class="{ viajando }">
      <PortadaSemana v-model="dia" :inert="semanaInerte" @casa="verCasa" />
      <PortadaCasa :inert="casaInerte" :cargado="cargado" />
    </div>
    <!-- Destino de «Ver la casa»: fuera de la pantalla fija, donde termina el viaje. -->
    <span id="casa" class="ancla" aria-hidden="true" />
  </div>
</template>

<script setup lang="ts">
import cajones from '~/assets/portada/cajones.webp'
import gato from '~/assets/portada/gato-frente.webp'
import lapiz from '~/assets/portada/lapiz.webp'
import monedas from '~/assets/portada/monedas.webp'
import taza from '~/assets/portada/taza.webp'
import zapatilla from '~/assets/portada/zapatilla.webp'

// Martes a propósito y no el día de hoy: se prerenderiza abierto y no salta al hidratar.
const dia = ref<Dia>('mar')
const { recorrido, escenario, semanaInerte, casaInerte, viajando, cargado, verCasa } = useRecorrido(dia)

useHead({
  htmlAttrs: { class: 'portada' },
  link: [{ rel: 'preload', as: 'image', type: 'image/webp', href: PLATO.src, imagesrcset: PLATO.srcset, imagesizes: PLATO.sizes, fetchpriority: 'high' }],
})
// Solo en el HTML prerenderizado: al navegar hasta aquí, lo hace useRecorrido al montar.
if (import.meta.server) {
  useHead({
    script: [{
      tagPosition: 'head',
      innerHTML: `try{${DECIDE_VIAJE};if(document.documentElement.classList.contains('dark'))document.querySelector('meta[name="theme-color"]').setAttribute('content','#201542')}catch(e){}`,
    }],
  })
}

// Las fuentes y dibujos de los demás días, para que ya estén al abrirlos.
const FUENTES = ['700 20px Gabarito', '700 20px "Schibsted Grotesk"', '700 20px "Bricolage Grotesque"', '600 20px Unbounded', '700 condensed 20px Archivo']
watch(cargado, () => {
  document.documentElement.classList.add('cargado')
  for (const fuente of FUENTES) document.fonts?.load(fuente).catch(() => {})
  for (const src of [zapatilla, gato, lapiz, cajones, taza, monedas]) new Image().src = src
}, { once: true })
</script>

<style>
.recorrido, .escenario { position: relative; }
/* Sin viaje, al principio de la casa: su alto desde abajo, 900 / 1440 o 2116 / 500 del ancho. */
.ancla { position: absolute; bottom: 62.5vw; }
.viaje .ancla { top: max(1500px, 220svh); bottom: auto; }

.viaje .recorrido { height: calc(100lvh + max(1500px, 220svh)); background: var(--color-suelo); }
.viaje .escenario { position: sticky; top: 0; height: 100lvh; overflow: clip; background: var(--color-cielo); }
@media (max-width: 820px) {
  .ancla { bottom: 423.2vw; }
  /* Más lo que mida la torre (2116 de alto por 500 de ancho) por debajo de la pantalla. */
  .viaje .recorrido { height: calc(100lvh + max(1500px, 220svh) + max(0px, 423.2vw - 100lvh)); }
}
</style>
