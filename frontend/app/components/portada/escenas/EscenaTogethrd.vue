<template>
  <div class="mapa solo-ancho">
    <svg class="calles" viewBox="0 0 590 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M380 900C330 760 470 690 440 560S560 380 590 330V900Z" fill="var(--color-mapa-2)" />
      <path d="M0 640L200 560L330 900H0ZM0 380L170 330L200 440L0 520ZM290 290L590 220V300L320 370Z" fill="var(--color-mapa-1)" />
    </svg>
    <svg class="ruta" viewBox="0 0 590 900" aria-hidden="true">
      <path d="M84 330C80 430 300 370 300 480S110 560 150 660S330 700 340 740" fill="none" stroke="var(--color-mapa-ruta)" stroke-width="7" stroke-linecap="round" stroke-dasharray="1 17" />
    </svg>
    <ol>
      <li v-for="(p, i) in PARADAS" :key="p.id" :style="{ '--x': p.x, '--y': p.y }">
        <span class="numero" aria-hidden="true">{{ i + 1 }}</span>
        <span>{{ t(`portada.dias.sab.${p.id}`) }} <time>{{ p.hora }}</time></span>
      </li>
    </ol>
  </div>
  <svg class="mapa-movil" viewBox="0 0 390 262" aria-hidden="true">
    <path d="M290 262C250 180 330 130 390 110L900 40H3000V262Z" fill="var(--color-mapa-2)" />
    <path d="M236 92C300 100 340 120 300 150S200 170 262 226" fill="none" stroke="var(--color-mapa-ruta)" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 12" />
    <g v-for="([x, y], i) in PUNTOS" :key="i"><circle :cx="x" :cy="y" r="17" fill="#9b3a51" /><text :x="x" :y="y + 5" fill="#fff" font-size="14" text-anchor="middle">{{ i + 1 }}</text></g>
  </svg>
</template>

<script setup lang="ts">
const PARADAS = [
  { id: 'uno', hora: '11:00', x: 56, y: 302 },
  { id: 'dos', hora: '14:00', x: 270, y: 452 },
  { id: 'tres', hora: '17:30', x: 122, y: 632 },
]
const PUNTOS = [[236, 92], [306, 146], [262, 226]] as [number, number][]
</script>

<style scoped>
.mapa { position: absolute; inset: 0; }
.calles { position: absolute; inset: 0; width: 100%; height: 100%; }
.ruta { position: absolute; left: calc(-11 * var(--u)); top: 0; width: calc(590 * var(--u)); height: calc(900 * var(--u)); }
li { position: absolute; left: calc(var(--x) * var(--u)); top: calc(var(--y) * var(--u)); display: flex; align-items: center; gap: calc(16 * var(--u)); font-size: max(14px, calc(19 * var(--u))); line-height: 1.4; }
.numero { display: grid; flex: none; place-items: center; width: calc(56 * var(--u)); height: calc(56 * var(--u)); border-radius: 50%; background: #9b3a51; color: #fff; font-size: calc(22 * var(--u)); }
time { display: block; font-size: max(14px, calc(15 * var(--u))); }
.mapa-movil { display: none; }

@media (max-width: 820px), (scripting: none) {
  .mapa { display: none; }
  .mapa-movil { position: absolute; left: 0; bottom: 0; display: block; width: calc(390 * var(--u)); max-width: none; overflow: visible; }
}
@media (max-width: 389px) { .mapa-movil { left: auto; right: 0; } }
@media (max-width: 820px) and (max-height: 770px) { .mapa-movil { left: auto; right: 0; width: calc(290 * var(--u)); } }
</style>
