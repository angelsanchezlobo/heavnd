<template>
  <!-- La pantalla de test de la app (pages/test.vue), y funciona: empieza con un fallo corregido y se puede seguir. -->
  <div class="test" role="group" :aria-label="t('sala.repasd.test.nombre')">
    <p class="cuenta"><b>T4</b> {{ t('sala.repasd.test.pregunta', { n: 14 + actual, total: 20 }) }}</p>
    <ol class="burbujas" aria-hidden="true">
      <li v-for="(estado, i) in hechas" :key="i" :class="estado"><span>{{ { bien: '✓', mal: '×' }[estado] ?? i + 1 }}</span></li>
    </ol>
    <p class="enunciado" aria-live="polite">{{ pregunta.enunciado }}</p>
    <ul>
      <li v-for="(opcion, i) in pregunta.opciones" :key="opcion">
        <button type="button" :class="clase(i)" :aria-pressed="elegida === i" :disabled="corregida" @click="elegida = elegida === i ? undefined : i">
          <span class="letra" aria-hidden="true">{{ 'abcd'[i] }}</span>
          <span>
            <span class="opcion">{{ opcion }}</span>
            <span v-if="corregida && i === pregunta.buena" class="nota">{{ t(elegida === i ? 'sala.repasd.test.correctaTuya' : 'sala.repasd.test.correcta') }}</span>
            <span v-else-if="corregida && i === elegida" class="nota">{{ t('sala.repasd.test.tuya') }}</span>
          </span>
        </button>
      </li>
    </ul>
    <p class="veredicto" :class="{ bien: acierto }" aria-live="polite">{{ corregida ? veredicto : '' }}</p>
    <div class="abajo">
      <button type="button" class="duda" :class="{ si: duda }" :aria-pressed="duda" :disabled="corregida" @click="duda = !duda">{{ t('sala.repasd.test.duda') }}</button>
      <button type="button" class="sigue" :class="{ lista: corregida || elegida !== undefined }" @click="corregida ? siguiente() : corregida = true">
        {{ t(corregida ? 'sala.repasd.test.siguiente' : elegida === undefined ? 'sala.repasd.test.blanco' : 'sala.repasd.test.corregir') }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
// Las mismas preguntas que la hoja del lunes en la portada, sin su número.
const PREGUNTAS = [{ id: 14, buena: 1 }, { id: 15, buena: 2 }]
const ANTES = ['bien', 'bien', 'mal', 'bien', 'bien', 'bien', 'mal', 'bien', 'bien', 'bien', 'bien', 'mal', 'bien']

const actual = ref(0)
const elegida = ref<number | undefined>(2)
const corregida = ref(true)
const duda = ref(false)

const pregunta = computed(() => {
  const { id, buena } = PREGUNTAS[actual.value]!
  return { buena, enunciado: t(`portada.dias.lun.p${id}`).replace(/^\d+\.\s*/, ''), opciones: t(`portada.dias.lun.o${id}`).split(' ') }
})
const acierto = computed(() => corregida.value && elegida.value === pregunta.value.buena)
const veredicto = computed(() => {
  if (acierto.value) return t('sala.repasd.test.acierto')
  return t(elegida.value === undefined ? 'sala.repasd.test.enBlanco' : 'sala.repasd.test.fallo', { letter: 'abcd'[pregunta.value.buena]! })
})
const hechas = computed(() => Array.from({ length: 20 }, (_, i) => {
  if (i < 13) return ANTES[i]!
  if (i < 13 + actual.value) return 'mal'
  if (i > 13 + actual.value) return 'falta'
  return !corregida.value ? 'ahora' : acierto.value ? 'bien' : 'mal'
}))

function clase(i: number) {
  if (!corregida.value) return { elegida: elegida.value === i }
  return { buena: i === pregunta.value.buena, mala: i === elegida.value && i !== pregunta.value.buena }
}

/** Hay dos preguntas: después de la segunda se vuelve a la primera, sin responder. */
function siguiente() {
  actual.value = (actual.value + 1) % PREGUNTAS.length
  elegida.value = undefined
  corregida.value = duda.value = false
}
</script>

<style scoped>
.cuenta { color: var(--suave); font-size: 17px; font-variant-numeric: tabular-nums; }
.cuenta b, .letra, .burbujas { font-family: var(--mono); font-weight: 700; }
.cuenta b { color: var(--tinta); }
.burbujas { display: flex; flex-wrap: wrap; gap: 7px; margin-top: 12px; font-size: 13px; }
.burbujas li { display: grid; place-items: center; width: 28px; height: 28px; border: 1.5px solid var(--filo2); border-radius: 50%; color: var(--suave); }
.burbujas .bien { border-color: var(--bien); background: var(--bien); color: var(--hoja); }
.burbujas .mal { border-color: var(--mal); background: var(--mal); color: var(--hoja); }
.burbujas .ahora { border: 2.5px solid var(--tinta); color: var(--tinta); }
.enunciado { margin-top: 30px; min-height: 2.5em; font-size: clamp(22px, 2vw, 29px); font-weight: 600; line-height: 1.25; }
ul { display: flex; flex-direction: column; gap: 10px; margin-top: 18px; }
ul button { display: flex; align-items: flex-start; gap: 14px; width: 100%; min-height: 60px; padding: 13px 14px; border: 1.5px solid var(--canto); border-radius: 10px; background: var(--hoja); color: var(--tinta); font-size: 19px; text-align: left; cursor: pointer; transition: transform .1s; }
ul button:active:enabled { transform: translateY(2px); }
button:disabled { cursor: default; }
.letra { display: grid; flex: none; place-items: center; width: 32px; height: 32px; border: 1.5px solid var(--tinta); border-radius: 50%; font-size: 15px; transition: background .12s, color .12s; }
.opcion { display: inline-block; padding-top: 2px; }
.elegida .letra { background: var(--tinta); color: var(--hoja); }
.buena { border-color: var(--bien); }
.buena .letra { border-color: var(--bien); background: var(--bien); color: var(--hoja); }
.buena .opcion { margin-left: -4px; padding: 2px 4px 0; border-radius: 3px; background: var(--marca); color: var(--marca-t); font-weight: 600; }
.mala { border-color: var(--mal); }
.mala .letra { border-color: var(--mal); background: var(--mal); color: var(--hoja); }
.nota { display: block; margin-top: 2px; font-size: 15px; font-weight: 700; }
.buena .nota { color: var(--bien); }
.mala .nota { color: var(--mal); }
.veredicto { min-height: 1.3em; margin-top: 20px; color: var(--mal); font-family: var(--titular); font-size: 22px; font-weight: 700; }
.veredicto.bien { color: var(--bien); }
.abajo { display: flex; gap: 10px; margin-top: 10px; }
.abajo button { min-height: 54px; padding: 0 22px; border: 1.5px solid var(--canto); border-radius: 10px; background: var(--hoja); font-size: 17px; font-weight: 700; cursor: pointer; transition: transform .1s; }
.abajo button:active:enabled { transform: translateY(2px); }
.abajo .duda.si { background: var(--marca); color: var(--marca-t); }
.abajo .sigue { flex: 1; }
.abajo .sigue.lista { background: var(--accion); color: #1b2233; }
@media (hover: hover) and (pointer: fine) { ul button:enabled:hover { background: color-mix(in oklab, var(--tinta) 5%, var(--hoja)); } }
</style>
