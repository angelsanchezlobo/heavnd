<template>
  <div class="hoja">
    <div v-for="q in PREGUNTAS" :key="q.id" class="pregunta" :class="q.id">
      <p class="enunciado">{{ t(`portada.dias.lun.p${q.id.slice(1)}`) }}</p>
      <ul>
        <li v-for="(valor, i) in t(`portada.dias.lun.o${q.id.slice(1)}`).split(' ')" :key="valor" :class="{ elegida: i === q.buena }">
          <span class="burbuja">{{ 'abcd'[i] }}</span><span class="valor">{{ valor }}</span>
        </li>
      </ul>
    </div>
  </div>
  <img class="lapiz" :src="lapiz" alt="" loading="lazy" width="1367" height="860">
</template>

<script setup lang="ts">
import lapiz from '~/assets/portada/lapiz.webp'

// La respuesta correcta es la misma opción en los tres idiomas, aunque cambie la pregunta.
const PREGUNTAS = [{ id: 'p14', buena: 1 }, { id: 'p15', buena: 2 }]
</script>

<style scoped>
.hoja { position: absolute; left: calc(40 * var(--u)); right: calc(40 * var(--u)); top: calc(216 * var(--u)); display: flex; flex-direction: column; gap: calc(42 * var(--u)); height: calc(796 * var(--u)); padding: calc(40 * var(--u)) calc(36 * var(--u)); border-radius: calc(10 * var(--u)); background: #fffef8; color: #1b2233; transform: rotate(-3deg); }
.enunciado { font-size: max(14px, calc(25 * var(--u))); line-height: 1.25; font-weight: 700; letter-spacing: -0.015em; }
ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: calc(14 * var(--u)) calc(20 * var(--u)); margin-top: calc(20 * var(--u)); font-size: max(14px, calc(21 * var(--u))); }
li { display: flex; align-items: center; gap: calc(12 * var(--u)); }
.burbuja { display: grid; flex: none; place-items: center; width: calc(40 * var(--u)); height: calc(40 * var(--u)); border: 2px solid #1b2233; border-radius: 50%; font-size: max(14px, calc(18 * var(--u))); line-height: 1; }
.elegida .burbuja { background: #1b2233; color: #fff; }
.elegida .valor { margin-left: calc(-8 * var(--u)); padding: calc(2 * var(--u)) calc(8 * var(--u)); background: #ffd0a8; font-weight: 700; }
.lapiz { position: absolute; right: calc(24 * var(--u)); top: calc(607 * var(--u)); width: calc(300 * var(--u)); height: auto; transform: rotate(14deg); }

@media (max-width: 820px), (scripting: none) {
  .lapiz { right: calc(-46 * var(--u)); top: calc(128 * var(--u)); width: calc(130 * var(--u)); transform: rotate(-32deg); }
  .hoja { left: auto; right: calc(-14 * var(--u)); top: calc(72 * var(--u)); width: calc(178 * var(--u)); height: calc(240 * var(--u)); padding: calc(24 * var(--u)) calc(20 * var(--u)); border-radius: calc(8 * var(--u)); transform: rotate(-4deg); }
  .enunciado, .p15 { display: none; }
  ul { grid-template-columns: 1fr; gap: calc(12 * var(--u)); margin: 0; font-size: calc(18 * var(--u)); font-weight: 500; }
  li { gap: calc(10 * var(--u)); }
  .burbuja { width: calc(32 * var(--u)); height: calc(32 * var(--u)); font-size: calc(15 * var(--u)); }
  .elegida .valor { margin: 0; padding: 0 calc(6 * var(--u)); font-weight: 500; }
}
@media (max-width: 820px) and (max-height: 770px) { .hoja { top: 44px; } }
</style>
