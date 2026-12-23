<template>
  <!-- Una de las cosas que resuelve la app: la situación, con sus palabras, y su pantalla. -->
  <section class="cosa" :class="[forma, `sobre-${sobre}`]">
    <div class="dicho">
      <h2>{{ t(`product.${app}.cases.${caso}.quote`) }}</h2>
      <p>{{ t(`product.${app}.cases.${caso}.text`) }}</p>
    </div>
    <div class="pantalla"><slot /></div>
  </section>
</template>

<script setup lang="ts">
import type { HeavndApp } from '~/utils/apps'

withDefaults(defineProps<{
  app: HeavndApp['id']
  caso: string
  /** lado: texto y pantalla; reves: pantalla y texto; ancho: la pantalla debajo, a todo lo ancho. */
  forma?: 'lado' | 'reves' | 'ancho'
  /** Color de la banda (assets/css/sala.css). llegada es el que trae la cámara: solo para la primera. */
  sobre?: 'llegada' | 'papel' | 'banda' | 'fuerte' | 'noche'
}>(), { forma: 'lado', sobre: 'papel' })
</script>

<style scoped>
.cosa { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: 48px clamp(40px, 6vw, 110px); align-items: center; padding: clamp(72px, 8.4vw, 130px) max(24px, 3.4vw); transition: background .5s; }
h2 { font-family: var(--titular); font-size: calc(clamp(38px, 4.7vw, 72px) * var(--k, 1)); font-weight: var(--peso, 800); font-stretch: var(--estira, 100%); line-height: var(--alto, .95); letter-spacing: var(--junta, -.05em); text-wrap: balance; }
.dicho p { margin-top: 22px; max-width: 27em; font-size: clamp(18px, 1.45vw, 21px); line-height: 1.45; text-wrap: pretty; }
.pantalla { min-width: 0; }
.reves { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
.reves .pantalla { order: -1; }
.ancho { grid-template-columns: minmax(0, 1fr); }
.ancho .dicho { display: grid; grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); gap: 24px clamp(40px, 6vw, 110px); align-items: end; }
.ancho .dicho p { margin: 0; }

.sobre-llegada { padding-top: 0; color: var(--llegada-t); }
.sobre-llegada.lado { align-items: start; }
.sobre-papel, .sobre-noche { background: var(--papel); color: var(--tinta); }
.sobre-banda { background: var(--banda); color: var(--banda-t); }
.sobre-fuerte { background: var(--fuerte); color: var(--fuerte-t); }

@media (max-width: 900px) {
  .cosa, .ancho .dicho { grid-template-columns: minmax(0, 1fr); gap: 36px; }
  .ancho .dicho { gap: 18px; }
  .dicho p { margin-top: 18px; }
  .reves .pantalla { order: 0; }
}
</style>
