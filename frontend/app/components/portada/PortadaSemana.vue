<template>
  <div class="semana">
    <header class="panel">
      <div class="panel-dentro">
        <div class="barra">
          <p class="marca"><PortadaGlifo :glyph="HEAVND_GLYPH" />Heavnd</p>
          <div class="botones">
            <LanguageMenu button-class="ficha"><span class="uppercase">{{ locale }}</span></LanguageMenu>
            <button type="button" class="ficha" :aria-label="t('portada.tema')" @click="toggle">
              <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" stroke-width="2.4" /><path d="M11 2A9 9 0 0 1 11 20Z" fill="currentColor" /></svg>
            </button>
          </div>
        </div>
        <h1>{{ t('portada.titulo') }}</h1>
        <p class="entradilla">
          <span class="solo-ancho">{{ t('portada.entradilla') }}</span>
          <span class="solo-estrecho">{{ t('portada.entradillaMovil') }}</span>
        </p>
        <div class="accion">
          <a href="#casa" class="ver-casa" :aria-label="t('portada.cta')" @click="$emit('casa', $event)">
            <span class="solo-ancho">{{ t('portada.cta') }}</span>
            <svg width="20" height="24" viewBox="0 0 20 24" aria-hidden="true"><path d="M10 2V21M2 13L10 21L18 13" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </a>
          <p class="nota solo-ancho">{{ t('portada.nota') }}</p>
        </div>
      </div>
    </header>
    <DiaFranja v-for="d in DIAS" :key="d.id" :dia="d.id" :app="d.app" :abierta="abierto === d.id" @abre="abierto = d.id">
      <component :is="ESCENAS[d.id]" />
    </DiaFranja>
  </div>
</template>

<script setup lang="ts">
import EscenaChoosd from './escenas/EscenaChoosd.vue'
import EscenaLibre from './escenas/EscenaLibre.vue'
import EscenaMeald from './escenas/EscenaMeald.vue'
import EscenaProgrsd from './escenas/EscenaProgrsd.vue'
import EscenaRepasd from './escenas/EscenaRepasd.vue'
import EscenaSimplfd from './escenas/EscenaSimplfd.vue'
import EscenaTogethrd from './escenas/EscenaTogethrd.vue'

/** El día abierto. Siempre hay uno y solo uno. */
const abierto = defineModel<Dia>({ required: true })
defineEmits<{ casa: [event: MouseEvent] }>()

const ESCENAS: Record<Dia, Component> = {
  lun: EscenaRepasd, mar: EscenaMeald, mie: EscenaProgrsd, jue: EscenaChoosd, vie: EscenaLibre, sab: EscenaTogethrd, dom: EscenaSimplfd,
}

const { toggle } = useTheme()
</script>

<style scoped>
.semana { display: flex; height: calc(900 * var(--u)); overflow: hidden; font-family: var(--font-hv); }
.panel { flex: none; width: calc(440 * var(--u)); padding: calc(32 * var(--u)) 0 calc(32 * var(--u)) calc(32 * var(--u)); background: var(--color-hv); color: var(--color-hv-t); transition: background .5s; }
.panel-dentro { display: flex; flex-direction: column; width: calc(376 * var(--u)); height: 100%; }
.barra { display: flex; align-items: center; justify-content: space-between; margin-bottom: auto; }
.marca { display: flex; align-items: center; gap: calc(12 * var(--u)); font-size: calc(26 * var(--u)); font-weight: 700; letter-spacing: -0.02em; }
.marca svg { width: calc(34 * var(--u)); height: calc(34 * var(--u)); }
.botones { display: flex; gap: 8px; }
.botones :deep(.ficha) { display: grid; place-items: center; min-width: 46px; height: 46px; border-radius: 14px; background: rgb(255 255 255 / .22); font-size: 16px; font-weight: 700; cursor: pointer; }
h1 { font-size: calc(86 * var(--u)); line-height: .9; letter-spacing: -0.055em; font-weight: 700; }
.entradilla { margin-top: calc(28 * var(--u)); max-width: calc(350 * var(--u)); font-size: max(14px, calc(20 * var(--u))); line-height: 1.4; }
.accion { display: flex; align-items: center; gap: calc(20 * var(--u)); margin-top: calc(28 * var(--u)); }
.ver-casa { display: inline-flex; align-items: center; gap: calc(14 * var(--u)); min-height: max(44px, calc(56 * var(--u))); padding: 0 calc(28 * var(--u)); border-radius: calc(16 * var(--u)); background: var(--color-hv-t); color: var(--color-hv); font-size: max(14px, calc(18 * var(--u))); font-weight: 600; white-space: nowrap; }
.ver-casa:focus-visible { outline-color: var(--color-hv-t); }
.ver-casa svg { flex: none; animation: baja 1.8s ease-in-out infinite; }
.nota { font-size: max(14px, calc(16 * var(--u))); line-height: 1.3; white-space: pre-line; }
.solo-estrecho { display: none; }
@keyframes baja { 0%, 100% { transform: translateY(-2px); } 50% { transform: translateY(4px); } }
@media (prefers-reduced-motion: reduce) { .ver-casa svg { animation: none; } }

@media (max-width: 820px), (scripting: none) {
  .solo-ancho { display: none; }
  .solo-estrecho { display: inline; }
  .semana { flex-direction: column; height: auto; min-height: 100svh; }
  .panel { width: auto; padding: calc(12 * var(--u)) calc(24 * var(--u)) calc(22 * var(--u)); }
  .panel-dentro { display: grid; grid-template-columns: 1fr auto; align-items: center; width: auto; height: auto; column-gap: calc(16 * var(--u)); }
  .barra { grid-column: 1 / -1; margin-bottom: calc(16 * var(--u)); }
  .marca { gap: calc(9 * var(--u)); font-size: calc(21 * var(--u)); }
  .marca svg { width: calc(26 * var(--u)); height: calc(26 * var(--u)); }
  /* Topes en vw: el titular tiene que quedarse en dos líneas para que la semana quepa en la pantalla. */
  h1 { grid-column: 1 / -1; font-size: min(calc(50 * var(--u)), 12.4vw); line-height: .92; }
  h1:lang(ca) { font-size: min(calc(50 * var(--u)), 10.4vw); }
  .entradilla { margin-top: calc(14 * var(--u)); max-width: none; font-size: calc(17 * var(--u)); line-height: 1.35; }
  .accion { margin-top: calc(14 * var(--u)); }
  .ver-casa { justify-content: center; width: calc(56 * var(--u)); height: calc(56 * var(--u)); min-height: 0; padding: 0; border-radius: 50%; }
}
/* Móviles bajos: sin entradilla, el titular en dos líneas y la flecha arriba, junto a los botones. */
@media (max-width: 820px) and (max-height: 770px) {
  .panel { padding-top: 8px; padding-bottom: 12px; }
  .entradilla { display: none; }
  .barra { grid-column: 1; margin-bottom: 8px; }
  .accion { grid-column: 2; grid-row: 1; margin: 0 0 8px; }
  .panel-dentro { column-gap: 8px; }
  .ver-casa { width: 46px; height: 46px; }
  h1, h1:lang(ca) { font-size: min(calc(40 * var(--u)), 10.4vw); }
}

/* El viaje: el día abierto crece hasta ocupar la pantalla mientras lo demás se desvanece. */
.viaje .semana { position: absolute; inset: 0 0 auto; height: 100svh; min-height: 0; visibility: var(--semana, visible); }
.viajando .semana { height: calc(100svh + (100lvh - 100svh) * var(--fuera)); }
.viajando .panel { width: calc(440 * var(--u) * (1 - var(--crece))); padding-left: calc(32 * var(--u) * (1 - var(--crece))); overflow: hidden; }
.viajando .panel-dentro { opacity: calc(1 - var(--fuera)); }
@media (max-width: 820px) {
  .viajando .panel { width: auto; padding-left: calc(24 * var(--u)); margin-top: calc(var(--panel) * -1 * var(--crece)); }
}
</style>
