<template>
  <div class="recibo">
    <div class="detalle">
      <p class="cabecera">{{ t('portada.dias.dom.recibo') }}</p>
      <dl>
        <div v-for="(linea, i) in LINEAS" :key="linea"><dt>{{ t(`portada.dias.dom.${linea}`) }}</dt><dd>{{ importes[i] }}</dd></div>
      </dl>
    </div>
    <p class="reparto"><span>{{ t('portada.dias.dom.entre') }}</span> <strong><small>{{ t('portada.dias.dom.antes') }}</small>{{ t('portada.dias.dom.total') }}<small>{{ t('portada.dias.dom.despues') }}</small></strong></p>
    <div class="partes" aria-hidden="true"><i /><i /><i /><i /></div>
  </div>
  <div class="mesa">
    <img class="taza" :src="taza" alt="" loading="lazy" width="748" height="620">
    <img class="monedas" :src="monedas" alt="" loading="lazy" width="908" height="257">
  </div>
</template>

<script setup lang="ts">
import monedas from '~/assets/portada/monedas.webp'
import taza from '~/assets/portada/taza.webp'

const LINEAS = ['uno', 'dos', 'tres']
const importes = computed(() => t('portada.dias.dom.importes').split(' '))
</script>

<style scoped>
.recibo { width: calc(380 * var(--u)); margin: calc(36 * var(--u)) auto 0; padding: calc(30 * var(--u)) calc(30 * var(--u)) calc(44 * var(--u)); background: #fffdf7; color: #14211f; font-size: max(14px, calc(23 * var(--u))); clip-path: polygon(0 0, 100% 0, 100% 97%, 95% 100%, 90% 97%, 85% 100%, 80% 97%, 75% 100%, 70% 97%, 65% 100%, 60% 97%, 55% 100%, 50% 97%, 45% 100%, 40% 97%, 35% 100%, 30% 97%, 25% 100%, 20% 97%, 15% 100%, 10% 97%, 5% 100%, 0 97%); }
.cabecera { font-size: calc(30 * var(--u)); line-height: 1.2; font-weight: 800; }
dl { display: flex; flex-direction: column; gap: calc(12 * var(--u)); margin-top: calc(20 * var(--u)); line-height: 1.2; font-variant-numeric: tabular-nums; }
dl div { display: flex; align-items: baseline; }
dt { display: flex; flex: 1; align-items: baseline; }
dt::after { content: ""; flex: 1; margin: 0 calc(8 * var(--u)); border-bottom: 2px dotted #14211f; }
.reparto { display: flex; align-items: baseline; justify-content: space-between; margin-top: calc(24 * var(--u)); padding-top: calc(16 * var(--u)); border-top: 2px dashed #14211f; }
strong { font-size: calc(64 * var(--u)); line-height: 1; font-weight: 800; letter-spacing: -0.03em; white-space: nowrap; }
small { font-size: calc(30 * var(--u)); }
.partes { display: flex; height: calc(30 * var(--u)); margin-top: calc(20 * var(--u)); overflow: hidden; border: 2px solid #14211f; border-radius: calc(15 * var(--u)); }
.partes i { flex: 1; background: #85cece; }
.partes i + i { border-left: 2px solid #14211f; }
.partes i:nth-child(2) { background: #ffcfae; }
.partes i:nth-child(3) { background: #fffdf7; }
.mesa { display: flex; align-items: flex-end; justify-content: space-between; width: 100%; max-width: calc(560 * var(--u)); margin: auto auto 0; padding-top: calc(24 * var(--u)); }
.taza { width: 33%; height: auto; }
.monedas { width: 53%; height: auto; }

@media (max-width: 820px), (scripting: none) {
  .mesa { position: absolute; right: calc(20 * var(--u)); top: calc(206 * var(--u)); width: calc(150 * var(--u)); margin: 0; padding: 0; }
  .taza { display: none; }
  .monedas { width: 100%; }
  .recibo { position: absolute; right: calc(20 * var(--u)); top: calc(58 * var(--u)); width: calc(150 * var(--u)); margin: 0; padding: calc(16 * var(--u)) calc(16 * var(--u)) calc(28 * var(--u)); font-size: calc(16 * var(--u)); clip-path: polygon(0 0, 100% 0, 100% 95%, 92.9% 100%, 85.7% 95%, 78.6% 100%, 71.4% 95%, 64.3% 100%, 57.1% 95%, 50% 100%, 42.9% 95%, 35.7% 100%, 28.6% 95%, 21.4% 100%, 14.3% 95%, 7.1% 100%, 0 95%); }
  .detalle, .partes { display: none; }
  .reparto { display: block; margin: 0; padding: 0; border: 0; }
  .reparto span { display: block; margin-bottom: calc(8 * var(--u)); padding-bottom: calc(10 * var(--u)); border-bottom: 2px dashed #14211f; }
  strong { font-size: calc(50 * var(--u)); }
  small { font-size: calc(22 * var(--u)); }
}
/* No caben debajo del recibo. */
@media (max-width: 820px) and (max-height: 815px) { .mesa { display: none; } }
</style>
