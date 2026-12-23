<template>
  <!-- La ilustración de una habitación. Donde el dibujo sale por arriba (el foco del podio, el cable de la lámpara), lo que falta sigue en CSS sobre la pared. -->
  <div class="foto" :class="`de-${id}`">
    <img
      :src="principal ? sala.imagen.grande : sala.imagen.media" :srcset="srcsetDe(sala)" :sizes="sizes" :width="sala.medidas[0]" :height="sala.medidas[1]"
      alt="" :loading="principal ? undefined : 'lazy'" :fetchpriority="principal ? 'high' : undefined"
    >
  </div>
</template>

<script setup lang="ts">
import type { HeavndApp } from '~/utils/apps'

const props = defineProps<{ id: HeavndApp['id'], sizes: string, principal?: boolean }>()
const sala = HABITACIONES[props.id]
</script>

<style scoped>
.foto { position: absolute; }
img { display: block; width: 100%; max-width: none; height: auto; }
.de-choosd::before { content: ""; position: absolute; left: 0; right: 0; bottom: calc(100% - 1px); aspect-ratio: 800 / 161; background: #fff1dd; clip-path: polygon(64.9% 100%, 84.2% 100%, 93.6% 0); }
.de-simplfd::before { content: ""; position: absolute; left: 66.1%; bottom: calc(100% - 1px); width: .75%; height: 100vh; background: #1c1d22; }
</style>
