<template>
  <!-- El modo estudio (pages/study.vue) a tamaño de pared. El reloj corre mientras se ve. -->
  <div ref="raiz" class="sesion" aria-hidden="true">
    <ol class="fases">
      <li class="ahora">{{ t('sala.repasd.estudio.lectura') }}</li>
      <li>{{ t('sala.repasd.estudio.test') }}</li>
      <li>{{ t('sala.repasd.estudio.descanso') }}</li>
    </ol>
    <p class="reloj">{{ reloj }}</p>
    <ul class="burbujas">
      <li v-for="n in 12" :key="n" :style="{ '--lleno': `${llena(n - 1)}%` }" />
    </ul>
    <p class="pista">{{ t('sala.repasd.estudio.pista') }}</p>
  </div>
</template>

<script setup lang="ts">
/** Una hora de tema, el tiempo de fábrica de la app; la sesión se pilla empezada. */
const TOTAL = 60 * 60
const queda = ref(24 * 60 + 37)
const raiz = ref<HTMLElement>()

const dos = (n: number) => String(n).padStart(2, '0')
const reloj = computed(() => `${dos(Math.floor(queda.value / 60))}:${dos(queda.value % 60)}`)
/** Cada burbuja son 5 minutos, llenándose con lo leído. */
const llena = (i: number) => Math.min(100, Math.max(0, (TOTAL - queda.value - i * 300) / 3))

let cada: ReturnType<typeof setInterval> | undefined
let mira: IntersectionObserver | undefined
function para() {
  clearInterval(cada)
  cada = undefined
}
onMounted(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  mira = new IntersectionObserver(([entrada]) => {
    para()
    if (entrada?.isIntersecting) cada = setInterval(() => { if (queda.value > 0) queda.value-- }, 1000)
  })
  mira.observe(raiz.value!)
})
onBeforeUnmount(() => {
  mira?.disconnect()
  para()
})
</script>

<style scoped>
.sesion { display: flex; flex-direction: column; align-items: center; }
.fases { display: flex; gap: clamp(18px, 2.4vw, 36px); color: var(--suave); font-size: clamp(16px, 1.4vw, 20px); }
.fases li { display: flex; align-items: center; gap: 8px; }
.fases li::before { content: ""; width: 14px; height: 14px; border: 1.5px solid currentColor; border-radius: 50%; }
.fases .ahora { color: var(--tinta); font-weight: 700; }
.fases .ahora::before { background: currentColor; }
.reloj { margin-top: 12px; font-family: var(--mono); font-size: min(29vw, 460px); font-weight: 700; line-height: 1; letter-spacing: -0.05em; }
.burbujas { display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(8px, 1vw, 14px); margin-top: 12px; }
.burbujas li { width: clamp(28px, 3.4vw, 50px); aspect-ratio: 1; border: 2px solid var(--accion); border-radius: 50%; background: linear-gradient(to top, var(--accion) var(--lleno), transparent var(--lleno)); }
.pista { margin-top: 18px; color: var(--suave); font-size: 17px; }
@media (max-width: 560px) { .burbujas { max-width: 230px; } }
</style>
