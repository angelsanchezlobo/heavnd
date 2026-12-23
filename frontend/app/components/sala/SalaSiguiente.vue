<template>
  <!-- La puerta a la habitación de al lado: el siguiente día de la semana, con su color, su letra y su dibujo. -->
  <NuxtLink :to="localePath(`/${app.id}`)" class="siguiente" :class="`a-${id}`" :style="{ '--pared': sala.pared, '--letra': sala.letra }">
    <SalaFoto :id="id" class="dibujo" sizes="(max-width: 820px) 170vw, 100vw" />
    <span class="texto">
      <span class="etiqueta">{{ t('sala.siguiente') }}</span>
      <span class="titulo"><span>{{ t(`portada.dias.${sala.dia}.titulo`) }}</span></span>
      <span class="app"><PortadaGlifo :glyph="app.glyph" />{{ app.name }}</span>
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
import type { HeavndApp } from '~/utils/apps'

const props = defineProps<{ id: HeavndApp['id'] }>()
const app = APPS.find(a => a.id === props.id)!
const sala = HABITACIONES[props.id]
</script>

<style scoped>
.siguiente { position: relative; display: block; height: max(560px, 62vw); max-height: 100svh; overflow: clip; background: var(--pared); color: #141019; }
.dibujo { left: 0; bottom: 0; width: 100%; transform-origin: 50% 100%; transition: transform .6s cubic-bezier(.2, 0, .1, 1); }
.texto { position: relative; display: flex; flex-direction: column; align-items: flex-start; padding: clamp(28px, 3.4vw, 52px) max(24px, 3.4vw); }
.etiqueta { font-family: var(--font-casa); font-size: 20px; font-weight: 600; }
.titulo { margin-top: 10px; font-size: clamp(44px, 6.2vw, 96px); line-height: .95; letter-spacing: -0.045em; }
.titulo > span { font: var(--letra); font-stretch: 72%; line-height: inherit; }
.app { display: flex; align-items: center; gap: 10px; margin-top: 16px; font-family: var(--font-casa); font-size: 26px; font-weight: 800; }
.app svg { width: 28px; height: 28px; }
/* En la azotea, entre las bombillas y el muro. */
.a-togethrd { height: 57.6vw; max-height: none; }
.a-togethrd .texto { align-items: center; padding-top: 12.5vw; }
.siguiente:focus-visible { outline-offset: -8px; }
@media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) { .siguiente:hover .dibujo { transform: scale(1.03); } }
@media (max-width: 820px) {
  .siguiente { height: max(520px, 118vw); }
  .dibujo { left: -35vw; width: 170vw; }
  .a-togethrd { height: max(520px, 150vw); }
  .a-togethrd .texto { padding-top: 34px; }
}
</style>
