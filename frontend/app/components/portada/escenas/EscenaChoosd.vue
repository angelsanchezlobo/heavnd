<template>
  <div class="tarjeta">
    <span class="puesto" aria-hidden="true">1</span>
    <img :src="zapatilla" width="1000" height="449" :alt="t('portada.dias.jue.alt')" loading="lazy">
  </div>
</template>

<script setup lang="ts">
import zapatilla from '~/assets/portada/zapatilla.webp'
</script>

<style scoped>
/* El contorno de tinta con sombra dura es la firma de Choosd: la única sombra de la portada. */
.tarjeta { position: relative; flex: 1; min-height: 0; margin: calc(36 * var(--u)) 0 calc(34 * var(--u)); overflow: hidden; border: 2px solid var(--color-linea); border-radius: calc(28 * var(--u)); background: #f2e4bd; box-shadow: 0 8px 0 var(--color-linea); }
.puesto { position: absolute; left: calc(-6 * var(--u)); bottom: calc(-150 * var(--u)); color: #cfb873; font-size: calc(760 * var(--u)); line-height: 1; font-weight: 800; letter-spacing: -0.05em; }
img { position: absolute; right: calc(26 * var(--u)); bottom: calc(52 * var(--u)); width: 88%; max-width: none; height: auto; }

@media (max-width: 820px), (scripting: none) {
  .tarjeta { position: static; flex: none; margin: 0; border: 0; background: none; box-shadow: none; overflow: visible; }
  .puesto { display: none; }
  img { right: calc(-6 * var(--u)); bottom: calc(34 * var(--u)); width: min(52%, calc(260 * var(--u))); }
}
</style>
