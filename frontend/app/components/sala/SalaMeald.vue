<template>
  <!-- Las cuatro cosas que resuelve Meald, con sus pantallas (meald-app). -->
  <SalaCosa app="meald" caso="family" forma="ancho" sobre="llegada" class="de-noche">
    <!-- El plan en cuaderno: un día por línea, con su tiempo de cocina. -->
    <div class="cuaderno">
      <div v-for="d in SEMANA" :key="d.dia" class="dia" :class="{ hoy: d.dia === 0 }">
        <p class="nombre"><b>{{ weekdayShort(d.dia) }}</b><span v-if="d.dia === 0">{{ t('sala.meald.semana.hoy') }}</span></p>
        <p class="tiempo">{{ d.minutos }} min {{ t('sala.meald.semana.cocina') }}<i :style="{ width: `${d.minutos / 60 * 100}%` }" /></p>
        <p v-for="(plato, i) in d.platos" :key="i" class="plato" :class="{ sobras: plato.sobras }">
          <span class="aro" :class="plato.tono" aria-hidden="true">{{ t(`sala.meald.platos.${plato.id}`)[0] }}</span>
          <span><b>{{ t(`sala.meald.platos.${plato.id}`) }}</b><small>{{ plato.sobras ? t('sala.meald.semana.sobras') : t(i ? 'sala.meald.semana.cena' : 'sala.meald.semana.comida') }}</small></span>
        </p>
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="meald" caso="socialRecipes" sobre="banda">
    <div class="pegado">
      <span>{{ t('sala.meald.receta.enlace') }}</span><b>{{ t('sala.meald.receta.importar') }}</b>
    </div>
    <div class="receta">
      <img :src="plato" alt="" width="1000" height="1000" loading="lazy">
      <div>
        <p class="titulo">{{ t('sala.meald.platos.crema') }}</p>
        <p class="datos"><b>35 min</b> {{ t('sala.meald.receta.raciones') }}</p>
        <dl><div v-for="n in 4" :key="n"><dt>{{ t(`sala.meald.receta.c${n}`) }}</dt><dd>{{ t(`sala.meald.receta.i${n}`) }}</dd></div></dl>
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="meald" caso="saving" forma="reves" sobre="papel">
    <!-- La lista, como un tique. Se marca lo que va al carro. -->
    <div class="tique">
      <p class="titulo">{{ t('sala.meald.compra.titulo') }}</p>
      <p class="carro"><b>{{ t('sala.meald.compra.carro') }}</b> <span aria-live="polite"><strong>{{ marcados.size }}</strong> {{ t('sala.meald.compra.de', { total: COMPRA.length }) }}</span></p>
      <ul>
        <li v-for="c in COMPRA" :key="c.id">
          <button type="button" :aria-pressed="marcados.has(c.id)" @click="marca(c.id)">
            <span class="casilla" aria-hidden="true">{{ marcados.has(c.id) ? '✓' : '' }}</span>
            <span class="que"><b>{{ t(`sala.meald.compra.${c.id}`) }}</b> <small>{{ c.cantidad }}</small></span>
            <i aria-hidden="true" /><span class="precio">{{ money(c.precio) }}</span>
          </button>
        </li>
      </ul>
      <p class="total"><span>{{ t('sala.meald.compra.total') }}</span><b>~{{ money(COMPRA.reduce((s, c) => s + c.precio, 0)) }}</b></p>
      <p v-if="marcados.size === COMPRA.length" class="sello">{{ t('sala.meald.compra.hecha') }}</p>
    </div>
  </SalaCosa>

  <!-- El modo cocina: un color por paso, a todo el ancho. -->
  <SalaCosa app="meald" caso="mealPrep" forma="ancho" sobre="noche" class="cocina" :style="{ '--papel': PASOS[paso] }">
    <div class="paso" aria-live="polite">
      <p class="cual">{{ paso < 3 ? t('sala.meald.cocina.paso', { n: paso + 1, total: 3 }) : t('sala.meald.cocina.listo') }}</p>
      <p class="hacer">{{ t(`sala.meald.cocina.t${paso + 1}`) }}</p>
      <p class="como">{{ t(`sala.meald.cocina.p${paso + 1}`) }}</p>
    </div>
    <div class="mandos">
      <button type="button" class="atras" :aria-label="t('sala.meald.cocina.anterior')" :disabled="paso === 0" @click="paso--">
        <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><path d="M14 3L6 11L14 19" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      <span v-if="paso === 1" class="reloj">20:00</span>
      <button type="button" class="sigue" @click="paso = (paso + 1) % 4">{{ t(paso < 2 ? 'sala.meald.cocina.siguiente' : paso === 2 ? 'sala.meald.cocina.terminar' : 'sala.meald.cocina.otra') }}</button>
    </div>
  </SalaCosa>
</template>

<script setup lang="ts">
import plato from '~/assets/portada/plato.webp'

const SEMANA = [
  { dia: 0, minutos: 50, platos: [{ id: 'lentejas', tono: 'coral' }, { id: 'crema', tono: 'manteca' }] },
  { dia: 1, minutos: 20, platos: [{ id: 'lentejas', sobras: true }, { id: 'pasta', tono: 'verde' }] },
  { dia: 2, minutos: 15, platos: [{ id: 'crema', sobras: true }, { id: 'tortilla', tono: 'manteca' }] },
  { dia: 3, minutos: 60, platos: [{ id: 'pasta', sobras: true }, { id: 'pizza', tono: 'coral' }] },
] as { dia: number, minutos: number, platos: { id: string, tono?: string, sobras?: boolean }[] }[]

const COMPRA = [
  { id: 'calabaza', cantidad: '1 kg', precio: 1.95 },
  { id: 'puerros', cantidad: '2', precio: 1.4 },
  { id: 'lentejas', cantidad: '1 kg', precio: 2.15 },
  { id: 'espaguetis', cantidad: '500 g', precio: 0.95 },
  { id: 'albahaca', cantidad: '1', precio: 1.25 },
]
const marcados = ref(new Set(['calabaza', 'puerros']))
function marca(id: string) {
  if (!marcados.value.delete(id)) marcados.value.add(id)
}

/** Los pasteles del modo cocina de la app. */
const PASOS = ['#f6c4b3', '#f3e2a6', '#bcd6f0', '#bfe3a6']
const paso = ref(0)
</script>

<style scoped>
.titulo, .nombre b, .aro, .hacer, .total, .precio, .carro strong { font-family: var(--titular); }

.cuaderno { font-size: 17px; }
.dia { display: grid; grid-template-columns: 110px minmax(150px, 1fr) repeat(2, minmax(0, 2fr)); gap: 24px; align-items: center; padding: 18px 20px; border-bottom: 1px solid var(--filo); }
.hoy { border: 0; border-radius: 18px; outline: 1px solid color-mix(in oklab, var(--hierba) 40%, transparent); background: color-mix(in oklab, var(--hierba) 7%, transparent); }
.nombre { display: flex; align-items: center; gap: 10px; }
.nombre b { font-size: 34px; font-weight: 600; line-height: 1; text-transform: capitalize; }
.nombre span { padding: 2px 9px; border-radius: 99px; background: var(--accion); color: #14201a; font-size: 13px; font-weight: 700; text-transform: lowercase; }
.tiempo { color: var(--suave); font-size: 15px; font-weight: 600; }
.tiempo i { display: block; height: 4px; margin-top: 8px; border-radius: 4px; background: var(--hierba); }
.plato { display: flex; align-items: center; gap: 14px; padding: 10px; border-radius: 20px; background: var(--hoja); line-height: 1.25; }
.plato small { display: block; color: var(--suave); font-size: 15px; }
.aro { display: grid; flex: none; place-items: center; width: 54px; height: 54px; border-radius: 50%; color: #14201a; font-size: 24px; font-weight: 600; }
.coral { background: #f6c4b3; } .manteca { background: #f3e2a6; } .verde { background: #bfe3a6; }
.sobras { background: none; outline: 1.5px dashed var(--filo2); outline-offset: -1.5px; }
.sobras .aro { border: 2px dashed var(--suave); color: var(--suave); }

.pegado { display: flex; align-items: center; gap: 12px; padding: 8px 8px 8px 20px; border-radius: 16px; background: var(--hoja); color: var(--tinta); font-size: 17px; }
.pegado span { flex: 1; overflow: hidden; color: var(--suave); text-overflow: ellipsis; white-space: nowrap; }
.pegado b { padding: 12px 20px; border-radius: 12px; background: var(--accion); color: #14201a; }
.receta { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(20px, 3vw, 44px); align-items: center; margin-top: 14px; padding: clamp(22px, 2.6vw, 38px); border-radius: 28px; background: var(--hoja); color: var(--tinta); }
.receta img { width: 100%; height: auto; }
.titulo { font-size: clamp(30px, 2.9vw, 44px); font-weight: 700; line-height: 1; letter-spacing: -.03em; }
.datos { margin-top: 10px; color: var(--suave); font-size: 17px; }
.datos b { margin-right: 12px; color: var(--tinta); }
dl { margin-top: 20px; font-size: 17px; }
dl div { display: grid; grid-template-columns: 78px 1fr; padding: 8px 0; border-top: 1px solid var(--filo); }
dt { font-weight: 700; }

.tique { position: relative; padding: clamp(24px, 3vw, 44px); border-radius: 28px 28px 0 0; background: #fff; color: #14201a; box-shadow: 0 0 0 1px var(--filo); --filo: #dde6dc; --suave: #55655a; }
.carro { display: flex; justify-content: space-between; align-items: baseline; margin-top: 10px; color: var(--suave); font-size: 17px; }
.carro strong { color: #14201a; font-size: 26px; font-weight: 600; }
.tique ul { margin-top: 10px; }
.tique li button { display: flex; align-items: center; gap: 14px; width: 100%; min-height: 54px; text-align: left; cursor: pointer; }
.casilla { display: grid; flex: none; place-items: center; width: 28px; height: 28px; border: 2px solid #b3c0b3; border-radius: 50%; font-size: 14px; font-weight: 700; }
.que { font-size: 18px; }
.que small { margin-left: 6px; color: var(--suave); font-size: 15px; }
.tique i { flex: 1; border-bottom: 1.5px solid #c5d0c5; }
.precio { font-size: 18px; font-weight: 600; font-variant-numeric: tabular-nums; }
[aria-pressed="true"] .casilla { border-color: #2f5219; background: #2f5219; color: #fff; }
[aria-pressed="true"] .que { opacity: .55; text-decoration: line-through; }
.total { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; margin-top: 16px; padding-top: 18px; border-top: 1.5px solid #b3c0b3; font-size: 20px; font-weight: 600; }
.total b { font-size: clamp(38px, 3.6vw, 54px); font-weight: 800; line-height: 1; letter-spacing: -.03em; }
.sello { position: absolute; left: 50%; top: 44%; padding: 12px 26px; border: 4px solid #2f5219; border-radius: 14px; background: rgb(255 255 255 / .9); color: #2f5219; font-family: var(--titular); font-size: 38px; font-weight: 800; white-space: nowrap; transform: translate(-50%, -50%) rotate(-8deg); }

.cocina { --tinta: #14201a; transition: background .2s; }
.paso { min-height: min(27vw, 390px); }
.cual { font-size: 22px; font-weight: 700; }
.hacer { margin-top: 14px; font-size: clamp(50px, 9.4vw, 160px); font-weight: 800; line-height: .9; letter-spacing: -.045em; }
.como { margin-top: 24px; max-width: 30em; font-size: clamp(20px, 2vw, 30px); font-weight: 500; line-height: 1.35; }
.mandos { display: flex; flex-wrap: wrap; gap: 12px; }
.mandos button, .reloj { display: grid; place-items: center; min-height: 76px; border: 3px solid #14201a; border-radius: 18px; font-size: 20px; font-weight: 700; }
.mandos button { cursor: pointer; }
.mandos button:disabled { opacity: .35; cursor: default; }
.atras { width: 76px; }
.reloj { padding: 0 24px; font-family: var(--titular); font-size: 28px; font-variant-numeric: tabular-nums; }
.mandos .sigue { flex: 1; background: #14201a; color: #f4f7f1; }

@media (max-width: 900px) {
  .dia { grid-template-columns: auto 1fr; gap: 12px 16px; padding: 18px 0; }
  .hoy { padding: 18px 14px; }
  .plato { grid-column: 1 / -1; }
}
@media (max-width: 560px) {
  .receta { grid-template-columns: minmax(0, 1fr); }
  .receta img { width: 70%; margin: 0 auto; }
  .paso { min-height: 330px; }
  .sello { font-size: 30px; }
}
</style>
