<template>
  <img :src="plato" width="1000" height="1000" :alt="t('portada.dias.mar.alt')" class="plato" fetchpriority="high">
</template>

<script setup lang="ts">
import plato from '~/assets/portada/plato.webp'
</script>

<style scoped>
.plato { position: absolute; left: calc(6 * var(--u)); top: calc(184 * var(--u)); width: calc(560 * var(--u)); max-width: none; height: auto; }
@media (max-width: 1240px) { .plato { top: calc(190 * var(--u)); width: calc(488 * var(--u)); } }
@media (max-width: 820px), (scripting: none) { .plato { left: auto; right: calc(-70 * var(--u)); top: calc(76 * var(--u)); width: calc(290 * var(--u)); } }
@media (max-width: 820px) and (max-height: 770px) { .plato { top: 44px; } }
@media (max-width: 389px) { .plato { right: calc(-84 * var(--u)); } }
</style>
