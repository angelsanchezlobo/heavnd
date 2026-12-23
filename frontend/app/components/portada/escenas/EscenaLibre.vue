<template>
  <img :src="gato" width="622" height="1400" :alt="t('portada.dias.vie.alt')" loading="lazy">
</template>

<script setup lang="ts">
import gato from '~/assets/portada/gato-frente.webp'
</script>

<style scoped>
img { position: absolute; right: calc(40 * var(--u)); bottom: 0; width: auto; max-width: none; height: 58%; }
@media (max-width: 820px), (scripting: none) { img { right: calc(20 * var(--u)); height: 78%; } }
</style>
