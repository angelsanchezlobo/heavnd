<template>
  <!-- Las cuatro cosas que resuelve Togethrd, con sus pantallas (togethrd-app). Sorpréndeme funciona. -->
  <SalaCosa app="togethrd" caso="couple" sobre="llegada">
    <div class="carta plan">
      <p class="titulo">{{ t('sala.togethrd.plan.titulo') }}</p>
      <ol aria-live="polite">
        <li v-for="(p, i) in PARADAS" :key="i" :class="{ fija: fijas[i] }">
          <span class="hora">{{ p.hora }}</span><span class="punto">{{ i + 1 }}</span>
          <span class="que"><b>{{ t(`sala.togethrd.plan.p${i + 1}${'abc'[sale[i]!]}`) }}</b><small>{{ precio(p.precios[sale[i]!]!) }} <em>{{ t(`sala.togethrd.plan.m${i + 1}`) }}</em></small></span>
          <button type="button" :aria-pressed="fijas[i]" @click="fijas[i] = !fijas[i]">{{ t(fijas[i] ? 'sala.togethrd.plan.fijada' : 'sala.togethrd.plan.fijar') }}</button>
        </li>
      </ol>
      <div class="abajo">
        <p>{{ t('sala.togethrd.plan.total') }} <b>{{ precio(total) }}</b> {{ t('sala.togethrd.plan.persona') }}</p>
        <button type="button" class="principal" :disabled="fijas.every(Boolean)" @click="tira">{{ t('sala.togethrd.plan.tirar') }}</button>
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="togethrd" caso="tiktok" forma="ancho" sobre="papel">
    <div class="ideas">
      <div class="idea nueva" :class="TIPOS[tipo]">
        <span class="etiqueta">{{ t('sala.togethrd.ideas.revisar') }}</span>
        <p class="titulo">{{ t('sala.togethrd.ideas.nueva') }}</p>
        <p class="de">{{ t('sala.togethrd.ideas.enlace') }}</p>
        <div class="tipos" role="group" :aria-label="t('sala.togethrd.ideas.tipo')">
          <button v-for="(k, i) in TIPOS" :key="k" type="button" :aria-pressed="tipo === i" @click="tipo = i">{{ t(`sala.togethrd.ideas.${k}`) }}</button>
        </div>
      </div>
      <div v-for="i in 2" :key="i" class="idea" :class="TIPOS[i]">
        <span class="etiqueta">{{ t(`sala.togethrd.ideas.${TIPOS[i]}`) }}</span>
        <p class="titulo">{{ t(`sala.togethrd.ideas.i${i}`) }}</p>
        <p class="de">{{ t(`sala.togethrd.ideas.d${i}`) }}</p>
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="togethrd" caso="trip" forma="reves" sobre="banda">
    <div class="carta viaje">
      <p class="titulo">Lisboa</p>
      <p class="fechas">{{ t('sala.togethrd.viaje.fechas') }}</p>
      <dl>
        <div><dt>{{ t('sala.togethrd.viaje.vuelos') }}</dt><dd><b>BCN → LIS</b><span class="hora">08:40</span></dd><dd><b>LIS → BCN</b><span class="hora">21:15</span></dd></div>
        <div><dt>{{ t('sala.togethrd.viaje.alojamiento') }}</dt><dd><b>{{ t('sala.togethrd.viaje.hotel') }}</b><span class="hora">{{ t('sala.togethrd.viaje.noches') }}</span></dd></div>
        <div><dt>{{ t('sala.togethrd.viaje.documentos') }}</dt><dd><b>{{ t('sala.togethrd.viaje.tarjetas') }}</b><span class="hora">PDF</span></dd></div>
      </dl>
      <ol class="ruta"><li v-for="i in 3" :key="i"><span class="punto">{{ i }}</span>{{ t(`sala.togethrd.viaje.s${i}`) }}</li></ol>
    </div>
  </SalaCosa>

  <SalaCosa app="togethrd" caso="memory" forma="ancho" sobre="fuerte">
    <div class="recuerdos">
      <article v-for="i in 3" :key="i" class="carta">
        <p class="fecha"><b>{{ [14, 2, 27][i - 1] }}</b>{{ t(`sala.togethrd.recuerdos.f${i}`) }}</p>
        <p class="nombre">{{ t(`sala.togethrd.recuerdos.t${i}`) }}</p>
        <p class="estrellas" :aria-label="`${[5, 4, 5][i - 1]}/5`">{{ '★'.repeat([5, 4, 5][i - 1]!) }}</p>
        <p class="nota">{{ t(`sala.togethrd.recuerdos.n${i}`) }}</p>
      </article>
    </div>
  </SalaCosa>
</template>

<script setup lang="ts">
const PARADAS = [
  { hora: '11:30', precios: [8, 0, 5] },
  { hora: '14:00', precios: [16, 24, 14] },
  { hora: '18:00', precios: [12, 7, 28] },
]
const sale = ref([0, 0, 0])
const fijas = ref([false, true, false])
const total = computed(() => PARADAS.reduce((s, p, i) => s + p.precios[sale.value[i]!]!, 0))
const precio = (v: number) => v ? new Intl.NumberFormat(intlTag.value, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v) : t('sala.togethrd.plan.gratis')
/** Lo fijado se queda; lo demás pasa a la siguiente opción, así que nunca repite. */
function tira() {
  sale.value = sale.value.map((v, i) => fijas.value[i] ? v : (v + 1) % 3)
}

const TIPOS = ['actividad', 'restaurante', 'viaje'] as const
const tipo = ref(0)
</script>

<style scoped>
.carta { padding: clamp(22px, 2.8vw, 42px); border-radius: 20px; background: var(--hoja); color: var(--tinta); }
.titulo, .fecha b, .abajo b { font-family: var(--titular); font-weight: 600; letter-spacing: -.045em; }
.titulo { font-size: clamp(24px, 2.4vw, 36px); line-height: 1.15; }
.hora { font-family: var(--mono); font-size: 16px; }
.punto { position: relative; display: grid; flex: none; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--rosa); color: var(--rosa-t); font-weight: 700; }

.plan ol { margin-top: 22px; }
.plan li { display: grid; grid-template-columns: 58px 34px 1fr auto; gap: 14px; align-items: center; min-height: 92px; }
.plan li .hora { color: var(--suave); }
/* La firma: la ruta de puntos. */
.plan li:not(:last-child) .punto::after { content: ""; position: absolute; top: 38px; left: calc(50% - 2px); height: 50px; border-left: 4px dotted var(--accion); }
.fija .punto { background: var(--accion); color: var(--accion-t); }
.que b { display: block; font-size: 20px; line-height: 1.2; }
.que small { display: block; margin-top: 5px; color: var(--suave); font-size: 16px; }
.que em { margin-left: 6px; padding: 2px 9px; border-radius: 99px; background: var(--rosa); color: var(--rosa-t); font-size: 14px; font-style: normal; font-weight: 600; white-space: nowrap; }
.plan button { min-height: 46px; padding: 0 16px; border-radius: 99px; box-shadow: inset 0 0 0 1.5px var(--filo2); font-size: 16px; font-weight: 600; cursor: pointer; }
.plan [aria-pressed="true"] { background: var(--rosa); box-shadow: none; color: var(--rosa-t); }
.abajo { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px; margin-top: 18px; padding-top: 20px; border-top: 1.5px solid var(--filo); color: var(--suave); font-size: 17px; }
.abajo b { margin: 0 4px; color: var(--tinta); font-size: 26px; }
.plan .principal { min-height: 56px; padding: 0 28px; background: var(--accion); box-shadow: none; color: var(--accion-t); font-size: 18px; }
.principal:disabled { opacity: .45; cursor: default; }

.ideas { display: grid; grid-template-columns: 1.35fr 1fr 1fr; gap: 16px; }
.idea { display: flex; flex-direction: column; justify-content: flex-end; min-height: clamp(280px, 29vw, 420px); padding: clamp(20px, 2vw, 30px); border-radius: 20px; color: #1f1a1c; transition: background .3s; }
.actividad { background: #f8d9a6; } .restaurante { background: #f4b9b0; } .viaje { background: #c8c6f3; }
.carta.viaje { background: var(--hoja); }
.idea .titulo { font-size: clamp(24px, 2.7vw, 42px); }
.etiqueta { margin-bottom: auto; padding: 5px 12px; align-self: flex-start; border-radius: 99px; background: rgb(255 255 255 / .55); font-size: 15px; font-weight: 600; }
.de { margin-top: 12px; font-size: 17px; }
.tipos { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 20px; }
.tipos button { min-height: 46px; padding: 0 17px; border-radius: 99px; background: rgb(255 255 255 / .55); font-size: 16px; font-weight: 600; cursor: pointer; }
.tipos [aria-pressed="true"] { background: #1f1a1c; color: #fff; }

.carta.viaje .titulo { font-size: clamp(38px, 4.6vw, 70px); line-height: 1; }
.fechas { margin-top: 8px; color: var(--suave); font-size: 18px; }
dl { margin-top: 20px; }
dl div { padding: 14px 0; border-top: 1.5px solid var(--filo); }
dt { color: var(--suave); font-size: 15px; }
dd { display: flex; justify-content: space-between; gap: 14px; margin-top: 4px; font-size: 19px; }
.ruta { display: flex; margin-top: 12px; font-size: 16px; line-height: 1.25; }
.ruta li { position: relative; flex: 1; padding-right: 12px; }
.ruta .punto { margin-bottom: 10px; }
.ruta li:not(:last-child)::before { content: ""; position: absolute; left: 40px; right: 6px; top: 15px; border-top: 4px dotted var(--accion); }

.recuerdos { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.fecha { display: grid; place-content: center; width: 78px; height: 78px; border-radius: 16px; background: var(--rosa); color: var(--rosa-t); font-size: 15px; font-weight: 600; text-align: center; }
.fecha b { font-size: 26px; line-height: 1.1; }
.nombre { margin-top: 20px; font-size: 24px; font-weight: 700; line-height: 1.15; }
.estrellas { margin-top: 6px; color: var(--accion); font-size: 20px; letter-spacing: .08em; }
.nota { margin-top: 14px; padding: 14px 16px; border-radius: 4px 16px 16px 16px; background: var(--papel); font-size: 17px; line-height: 1.45; }

@media (max-width: 900px) { .ideas, .recuerdos { grid-template-columns: minmax(0, 1fr); } .idea { min-height: 210px; } .nueva { min-height: 290px; } }
@media (max-width: 560px) {
  .plan li { grid-template-columns: 34px 1fr; gap: 4px 14px; min-height: 0; padding-bottom: 26px; align-items: start; }
  .plan li .hora { grid-column: 2; }
  .plan li .punto { grid-area: 1 / 1 / span 3; }
  .plan li:not(:last-child) .punto::after { height: 96px; }
  .plan li button { justify-self: start; margin-top: 6px; }
  .plan .principal { width: 100%; }
}
</style>
