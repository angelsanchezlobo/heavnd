<template>
  <!-- Las cuatro cosas que resuelve Progrsd, con sus pantallas (progrsd-app). -->
  <SalaCosa app="progrsd" caso="memory" sobre="llegada" class="de-noche">
    <!-- Entrenar: la serie que toca, en grande y ya rellena. -->
    <div class="carta ejercicio">
      <span class="fondo" aria-hidden="true">1</span>
      <p class="titulo">{{ t('sala.progrsd.serie.nombre') }}</p>
      <p class="pauta">4 × 6 <span>{{ t('sala.progrsd.serie.sube') }}</span></p>
      <div v-for="(s, i) in series" :key="i">
        <div v-if="i === activa" class="abierta">
          <p class="cual">{{ t('sala.progrsd.serie.de', { n: i + 1, total: 4 }) }}</p>
          <div class="campos">
            <div v-for="c in CAMPOS" :key="c.id">
              <p class="cifra" aria-live="polite">{{ n(s[c.id]) }}</p>
              <p class="unidad">{{ c.id === 'kg' ? 'kg' : 'reps' }}</p>
              <div class="pasos">
                <button type="button" :aria-label="t('sala.progrsd.serie.bajar', { field: c.id })" @click="s[c.id] = Math.max(c.paso, s[c.id] - c.paso)">− {{ n(c.paso) }}</button>
                <button type="button" :aria-label="t('sala.progrsd.serie.subir', { field: c.id })" @click="s[c.id] += c.paso">+ {{ n(c.paso) }}</button>
              </div>
            </div>
          </div>
          <button type="button" class="hecha" @click="activa++">{{ t('sala.progrsd.serie.hecha') }}</button>
        </div>
        <p v-else class="linea" :class="{ lista: i < activa }">
          <span class="bola" aria-hidden="true">{{ i < activa ? '✓' : i + 1 }}</span><b>{{ n(s.kg) }} kg × {{ s.reps }}</b><small>{{ t(i < activa ? 'sala.progrsd.serie.hecha' : 'sala.progrsd.serie.propuesta') }}</small>
        </p>
      </div>
      <p class="porque">{{ t('sala.progrsd.serie.porque') }}</p>
      <button v-if="activa > 3" type="button" class="otra" @click="activa = 1">{{ t('sala.progrsd.serie.corregir') }}</button>
    </div>
  </SalaCosa>

  <SalaCosa app="progrsd" caso="coach" forma="ancho" sobre="banda">
    <div class="plan">
      <div class="texto">
        <p class="rotulo">{{ t('sala.progrsd.plan.tuyo') }}</p>
        <pre>{{ t('sala.progrsd.plan.texto') }}</pre>
      </div>
      <div class="carta">
        <p class="rotulo">{{ t('sala.progrsd.plan.entendido') }}</p>
        <p class="titulo">{{ t('sala.progrsd.plan.dia') }}</p>
        <ul>
          <li v-for="k in 3" :key="k"><b>{{ t(`sala.progrsd.plan.e${k}`) }}</b><span>{{ t(`sala.progrsd.plan.s${k}`) }}</span><small>{{ t(`sala.progrsd.plan.n${k}`) }}</small></li>
        </ul>
        <p class="boton-app">{{ t('sala.progrsd.plan.crear') }}</p>
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="progrsd" caso="exam" forma="reves" sobre="papel">
    <div class="metas">
      <div v-for="g in METAS" :key="g.id" class="carta">
        <p class="titulo">{{ t(`sala.progrsd.metas.${g.id}`) }}</p>
        <p class="cuando">{{ t('sala.progrsd.metas.para') }}</p>
        <p class="marca"><b>{{ n(g.marca) }}</b> {{ t(`sala.progrsd.metas.${g.id}U`) }} <small>{{ t('sala.progrsd.metas.ultima') }}</small></p>
        <div class="barra"><i :style="{ width: `${(g.marca - g.desde) / (g.meta - g.desde) * 100}%` }" /></div>
        <p class="falta">{{ t('sala.progrsd.metas.faltan', { value: n(g.meta - g.marca), unit: t(`sala.progrsd.metas.${g.id}U`) }) }}. {{ t('sala.progrsd.metas.meta') }} {{ n(g.meta) }}</p>
      </div>
    </div>
  </SalaCosa>

  <!-- La escalera: un peldaño por sesión, también las que vienen de otra app. -->
  <SalaCosa app="progrsd" caso="switch" forma="ancho" sobre="fuerte">
    <p class="origen"><b>strong.csv</b> {{ t('sala.progrsd.escalera.nombre') }}</p>
    <ol class="escalera">
      <li v-for="(p, i) in ESCALERA" :key="i" :class="{ ahora: i === ESCALERA.length - 1 }">
        <b>{{ n(p.kg) }}</b><i :style="{ height: `${(p.kg - 44) * 1.05}vw` }" /><span>{{ p.cuando || t('sala.progrsd.escalera.hoy') }}</span>
      </li>
    </ol>
  </SalaCosa>
</template>

<script setup lang="ts">
const n = (v: number) => new Intl.NumberFormat(intlTag.value, { maximumFractionDigits: 1 }).format(v)

const CAMPOS = [{ id: 'kg', paso: 2.5 }, { id: 'reps', paso: 1 }] as const
const series = reactive([{ kg: 65, reps: 6 }, { kg: 65, reps: 6 }, { kg: 65, reps: 6 }, { kg: 65, reps: 6 }])
const activa = ref(1)
const METAS = [{ id: 'navette', desde: 5, marca: 8.5, meta: 10 }, { id: 'press', desde: 22, marca: 34, meta: 40 }]
const ESCALERA = [{ kg: 50, cuando: '2024' }, { kg: 52.5, cuando: '2024' }, { kg: 55, cuando: '2025' }, { kg: 57.5, cuando: '2025' }, { kg: 60, cuando: '2026' }, { kg: 62.5, cuando: '2026' }, { kg: 65, cuando: '' }]
</script>

<style scoped>
.carta { position: relative; padding: clamp(22px, 2.6vw, 38px); overflow: hidden; border-radius: 28px; background: var(--hoja); color: var(--tinta); }
.titulo { font-family: var(--titular); font-size: clamp(30px, 3.2vw, 48px); font-weight: 700; line-height: 1.02; letter-spacing: -.03em; }
.cifra, .marca b, .linea b, .escalera b { font-variant-numeric: tabular-nums; }

.ejercicio > * { position: relative; }
.ejercicio .fondo { position: absolute; right: -8px; top: -58px; color: var(--hoja2); font-family: var(--titular); font-size: 300px; font-weight: 700; line-height: 1; }
.pauta { margin: 6px 0 14px; color: var(--suave); font-size: 20px; }
.pauta span { margin-left: 8px; padding: 3px 11px; border-radius: 99px; background: var(--accion2); color: var(--fuerza); font-size: 16px; font-weight: 600; }
.linea { display: flex; align-items: center; gap: 14px; min-height: 56px; color: var(--suave); }
.linea b { flex: 1; font-size: 21px; font-weight: 600; }
.linea small { font-size: 16px; }
.lista { color: var(--tinta); }
.bola { display: grid; place-items: center; width: 36px; height: 36px; border: 2px dashed var(--filo2); border-radius: 50%; font-weight: 600; }
.lista .bola { border-color: transparent; background: var(--hecho); color: var(--hecho-t); }
.abierta { margin: 6px -10px; padding: 14px 14px 16px; border-radius: 22px; background: var(--hoja2); }
.cual { font-size: 17px; font-weight: 600; }
.campos { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; text-align: center; }
.cifra { font-size: clamp(60px, 7vw, 104px); font-weight: 600; line-height: 1.05; letter-spacing: -.05em; }
.unidad { margin-bottom: 8px; color: var(--suave); font-size: 18px; }
.pasos { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.pasos button { min-height: 54px; border-radius: 99px; background: var(--hoja3); font-size: 18px; font-weight: 600; cursor: pointer; transition: transform .1s; }
.pasos button:active { transform: scale(.95); }
.hecha, .boton-app { width: 100%; min-height: 58px; margin-top: 14px; border-radius: 99px; background: var(--accion); color: #241b14; font-size: 19px; font-weight: 600; }
.hecha { cursor: pointer; }
.boton-app { display: grid; place-items: center; }
.porque { margin-top: 12px; color: var(--suave); font-size: 16px; }
.otra { min-height: 44px; margin-top: 6px; font-weight: 600; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; }

.plan { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 16px; }
.texto { padding: clamp(22px, 2.6vw, 38px); border: 2px dashed currentColor; border-radius: 28px; }
.rotulo { font-size: 17px; font-weight: 600; opacity: .8; }
pre { margin-top: 18px; font-family: var(--texto); font-size: clamp(19px, 2.1vw, 30px); line-height: 1.5; white-space: pre-wrap; }
.plan .titulo { margin-top: 14px; }
.plan ul { margin-top: 12px; }
.plan li { display: grid; grid-template-columns: 1fr auto; padding: 13px 0; border-top: 1.5px solid var(--filo); font-size: 19px; }
.plan li b { font-weight: 600; }
.plan li small { grid-column: 1 / -1; color: var(--suave); font-size: 16px; }

.metas { display: grid; gap: 16px; }
.metas .carta { background: var(--hoja); }
.cuando { margin-top: 4px; color: var(--suave); }
.marca { margin-top: 14px; font-size: 19px; font-weight: 600; line-height: 1; }
.marca b { font-size: clamp(64px, 6.4vw, 96px); font-weight: 600; letter-spacing: -.05em; margin-right: 6px; }
.marca small { margin-left: 8px; color: var(--suave); font-size: 16px; font-weight: 400; }
.barra { height: 16px; margin-top: 14px; overflow: hidden; border-radius: 8px; background: var(--hoja2); }
.barra i { display: block; height: 100%; border-radius: 8px; background: var(--hecho); }
.falta { margin-top: 8px; color: var(--suave); font-size: 17px; }

.origen { font-size: 19px; }
.origen b { margin-right: 10px; padding: 5px 13px; border-radius: 99px; background: color-mix(in oklab, currentColor 12%, transparent); font-weight: 600; }
.escalera { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); gap: 4px; align-items: end; margin-top: 24px; text-align: center; }
.escalera b { font-size: clamp(17px, 2.6vw, 38px); font-weight: 600; letter-spacing: -.03em; }
.escalera i { display: block; margin: 6px 0; border: 2px solid transparent; border-radius: 12px 12px 5px 5px; background: color-mix(in oklab, currentColor 26%, transparent); }
.escalera span { font-size: clamp(14px, 1.2vw, 18px); }
.ahora i { border: 3px dashed currentColor; background: none; }
@media (max-width: 760px) {
  .plan { grid-template-columns: minmax(0, 1fr); }
  .escalera i { scale: 1; min-height: 40px; }
}
</style>
