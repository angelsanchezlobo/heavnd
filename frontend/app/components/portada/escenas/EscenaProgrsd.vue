<template>
  <div class="escalera">
    <img :src="cajones" alt="" loading="lazy" width="1227" height="1113">
    <span v-for="(kg, i) in cargas" :key="kg" :class="`p${i + 1}`"><span class="cifra">{{ kg }}<small v-if="i === cargas.length - 1"> kg</small></span></span>
  </div>
</template>

<script setup lang="ts">
import cajones from '~/assets/portada/cajones.webp'

const cargas = computed(() => t('portada.dias.mie.cargas').split(' '))
</script>

<style scoped>
.escalera { position: absolute; inset: auto 0 0; aspect-ratio: 1227 / 1113; font-size: max(14px, calc(22 * var(--u))); font-weight: 700; letter-spacing: -0.02em; }
img { display: block; width: 100%; height: 100%; }
/* Dónde empieza cada cajón en el dibujo. */
span[class^="p"] { position: absolute; left: var(--x); top: var(--y); padding: calc(22 * var(--u)) 0 0 calc(18 * var(--u)); color: #241b14; white-space: nowrap; }
.p1 { --x: 0%; --y: 73.3%; }
.p2 { --x: 19.9%; --y: 60.7%; }
.p3 { --x: 39.3%; --y: 48.2%; }
.escalera > .p4 { --x: 58.6%; --y: 36.1%; color: #fff; }
.escalera > .p5 { --x: 77.8%; --y: 24.7%; color: #fff; font-size: calc(34 * var(--u)); }
small { font-size: max(14px, calc(20 * var(--u))); }

@media (max-width: 820px), (scripting: none) {
  .escalera { left: auto; width: calc(190 * var(--u)); }
  .cifra { display: none; }
}
@media (max-width: 820px) and (max-height: 770px) { .escalera { width: calc(165 * var(--u)); } }
</style>
