<template>
  <a :href="withRef(app.url, 'home')" :aria-label="`${app.name}, ${pregunta}`">
    <!-- svg anidado: recorta la imagen a la sala. -->
    <svg class="sala" :x="x" :y="y" :width="w" :height="h">
      <template v-if="cargado">
        <rect v-if="sala.pared" :width="w" :height="h" :fill="sala.pared" />
        <image :href="sala.imagen[detalle]" :y="baja" :width="w" :height="h - baja" preserveAspectRatio="xMidYMax slice" />
      </template>
      <g v-if="sala.pared" fill="#141019">
        <path :transform="`translate(${margen - 48.82} 7.18) scale(1.3636)`" :d="app.glyph" />
        <text :x="margen" y="29" font-size="24" font-weight="800">{{ app.name }}</text>
        <text :x="margen" y="50" font-size="18" font-weight="500">{{ pregunta }}</text>
      </g>
      <g v-else fill="var(--color-casa-t)" text-anchor="middle">
        <text :x="w / 2" :y="h * .34" font-size="26" font-weight="800">{{ app.name }}</text>
        <text :x="w / 2" :y="h * .34 + 22" font-size="18" font-weight="500">{{ pregunta }}</text>
      </g>
      <!-- El foco, dibujado: el contorno de CSS no se ve igual en todos los navegadores dentro de un SVG. -->
      <rect class="foco" x="4" y="4" :width="w - 8" :height="h - 8" fill="none" :stroke="sala.pared ? '#141019' : 'var(--color-casa-t)'" stroke-width="4" />
    </svg>
  </a>
</template>

<script setup lang="ts">
const props = defineProps<{ sala: Sala, margen: number, cargado: boolean, detalle: keyof Imagen }>()

const [x, y, w, h] = props.sala.caja
const baja = props.sala.baja ?? 0
const app = APPS.find(a => a.id === props.sala.app)!
const pregunta = computed(() => t(`portada.casa.${app.id}`))
</script>

<style scoped>
.sala { transition: filter .2s; }
a:hover .sala { filter: brightness(1.05) saturate(1.12); }
/* La azotea es transparente: sin esto, solo se podría pulsar en el dibujo. */
a { pointer-events: bounding-box; }
a:focus-visible { outline: none !important; }
.foco { visibility: hidden; }
a:focus-visible .foco { visibility: visible; }
</style>
