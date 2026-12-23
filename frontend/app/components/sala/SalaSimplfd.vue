<template>
  <!-- Las cuatro cosas que resuelve Simplfd, con sus pantallas (simplfd-app). -->
  <SalaCosa app="simplfd" caso="flat" sobre="llegada">
    <!-- Un espacio compartido: la deuda como titular sobre la banda y el recibo que cae encima. -->
    <div class="espacio">
      <div class="franja">
        <p class="nombre">{{ t('sala.simplfd.piso.nombre') }} <small>{{ t('sala.simplfd.piso.con') }}</small></p>
        <p class="deuda" aria-live="polite"><template v-if="!pagado">{{ t('sala.simplfd.piso.deben') }} <SalaImporte :valor="36.6" /></template><template v-else>{{ t('sala.simplfd.piso.paz') }}</template></p>
        <button type="button" class="boton-app" @click="pagado = !pagado">{{ t(pagado ? 'sala.simplfd.piso.deshacer' : 'sala.simplfd.piso.pagado') }}</button>
      </div>
      <div class="recibo">
        <p class="titulo">{{ t('sala.simplfd.mes') }}</p>
        <div class="piezas" aria-hidden="true"><i v-for="p in PISO" :key="p.nombre" :style="{ flex: p.pago }">{{ p.nombre || t('sala.simplfd.tu') }}</i></div>
        <ul>
          <li v-for="p in PISO" :key="p.nombre"><b>{{ p.nombre || t('sala.simplfd.tu') }}</b><span><SalaImporte :valor="p.pago" /><small>{{ pagado ? t('sala.simplfd.piso.enPaz') : p.nombre ? t('sala.simplfd.piso.debe', { value: money(55.4 - p.pago) }) : t('sala.simplfd.piso.teDeben', { value: money(36.6) }) }}</small></span></li>
        </ul>
        <p class="total"><span>{{ t('sala.simplfd.total') }}</span><SalaImporte :valor="166.2" /></p>
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="simplfd" caso="couple" forma="ancho" sobre="fuerte">
    <!-- La firma: un importe partido en piezas. El separador se arrastra y la suma no cambia. -->
    <div class="reparto">
      <p class="gasto"><b>{{ t('sala.simplfd.pareja.alquiler') }}</b><SalaImporte :valor="900" /></p>
      <div class="barra" :style="{ '--parte': parte }">
        <span class="pieza a"><b>{{ t('sala.simplfd.tu') }}</b><SalaImporte :valor="parte * 9" /><small>{{ parte }} %</small></span>
        <span class="pieza b"><b>Laura</b><SalaImporte :valor="(100 - parte) * 9" /><small>{{ 100 - parte }} %</small></span>
        <span class="tirador" aria-hidden="true" />
        <input v-model.number="parte" type="range" min="20" max="80" :aria-label="t('sala.simplfd.pareja.separador')" :aria-valuetext="`${t('sala.simplfd.tu')} ${parte} %, Laura ${100 - parte} %`">
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="simplfd" caso="trip" forma="reves" sobre="banda">
    <div class="recibo pagos">
      <p class="titulo">{{ t('sala.simplfd.viaje.nombre') }}</p>
      <p class="sub" aria-live="polite">{{ t(hechos.size < PAGOS.length ? 'sala.simplfd.viaje.paz' : 'sala.simplfd.viaje.nadie') }}</p>
      <ul>
        <li v-for="(p, i) in PAGOS" :key="i" :class="{ hecho: hechos.has(i) }">
          <span><b>{{ p.de }}</b> → <b>{{ p.a || t('sala.simplfd.tu') }}</b></span><SalaImporte :valor="p.valor" />
          <button type="button" :aria-pressed="hechos.has(i)" @click="hechos.delete(i) || hechos.add(i)">{{ hechos.has(i) ? '✓' : '' }} {{ t('sala.simplfd.viaje.hecho') }}</button>
        </li>
      </ul>
    </div>
  </SalaCosa>

  <SalaCosa app="simplfd" caso="personal" sobre="papel">
    <div class="espacio">
      <div class="franja">
        <p class="nombre">{{ t('sala.simplfd.tuyo.gastado') }}</p>
        <p class="deuda enorme"><SalaImporte :valor="684.3" /></p>
      </div>
      <div class="recibo">
        <ul class="lineas">
          <li v-for="a in APARTADOS" :key="a.id">
            <p><b>{{ t(`sala.simplfd.tuyo.${a.id}`) }}</b><i aria-hidden="true" /><SalaImporte :valor="a.valor" /></p>
            <template v-if="a.tope"><div class="tope"><i :style="{ width: `${a.valor / a.tope * 100}%` }" /></div><small>{{ t('sala.simplfd.tuyo.quedan', { value: money(a.tope - a.valor) }) }}</small></template>
          </li>
        </ul>
        <p class="total"><span>{{ t('sala.simplfd.total') }}</span><SalaImporte :valor="684.3" /></p>
      </div>
    </div>
  </SalaCosa>
</template>

<script setup lang="ts">
// Las cuentas cuadran: 92 + 44,20 + 30 = 166,20, a 55,40 cada uno; y los apartados suman 684,30.
const PISO = [{ nombre: '', pago: 92 }, { nombre: 'Marta', pago: 44.2 }, { nombre: 'Leo', pago: 30 }]
const pagado = ref(false)
const parte = ref(60)
const PAGOS = [{ de: 'Leo', a: '', valor: 48.2 }, { de: 'Marta', a: 'Nil', valor: 21.5 }, { de: 'Marta', a: '', valor: 12.75 }]
const hechos = ref(new Set([2]))
const APARTADOS = [{ id: 'casa', valor: 265 }, { id: 'super', valor: 248.6, tope: 300 }, { id: 'ocio', valor: 122.5, tope: 150 }, { id: 'cafes', valor: 48.2 }]
</script>

<style scoped>
.titulo, .deuda, .total :deep(.importe), .reparto :deep(.importe), .nombre { font-family: var(--titular); font-stretch: 72%; letter-spacing: -.02em; }
.franja { padding: clamp(22px, 2.6vw, 38px) clamp(20px, 2.6vw, 40px) 110px; background: var(--lado); color: var(--lado-t); }
.nombre { font-size: 30px; font-weight: 750; line-height: 1.1; }
.nombre small { margin-left: 8px; color: var(--lado-suave); font-family: var(--texto); font-size: 17px; font-weight: 400; letter-spacing: 0; }
.deuda { min-height: 1em; margin-top: 14px; font-size: clamp(54px, 7.2vw, 108px); font-weight: 800; line-height: .95; }
.deuda :deep(.importe) { font-weight: inherit; }
.enorme { font-size: clamp(76px, 10vw, 150px); }
.boton-app { min-height: 54px; margin-top: 22px; padding: 0 26px; border-radius: 99px; background: var(--accion); color: var(--accion-t); font-size: 18px; font-weight: 600; cursor: pointer; }
/* El recibo, con el borde de abajo dentado. */
.recibo { --d: 14px; padding: clamp(20px, 2.4vw, 34px) clamp(18px, 2.4vw, 34px) calc(clamp(20px, 2.4vw, 34px) + var(--d)); background: var(--hoja); color: var(--tinta); font-size: 18px; filter: drop-shadow(0 1px 0 var(--filo)); mask: conic-gradient(from -45deg at bottom, #0000, #000 1deg 89deg, #0000 90deg) 50% / calc(2 * var(--d)) 100%; }
.espacio .recibo { position: relative; margin: -74px clamp(12px, 2.4vw, 36px) 0; }
.sobre-llegada .recibo { background: var(--papel); }
.titulo { font-size: 32px; font-weight: 750; line-height: 1.1; }
.piezas { display: flex; gap: 4px; margin: 14px 0 8px; color: #14211f; font-size: 15px; font-weight: 600; }
.piezas i { display: grid; place-items: center; min-width: 0; height: 46px; border: 1.5px solid var(--filo2); font-style: normal; }
.piezas i:nth-child(1) { border-radius: 14px 5px 5px 14px; background: var(--pieza-a); }
.piezas i:nth-child(2) { border-radius: 5px; background: var(--pieza-b); }
.piezas i:nth-child(3) { border-radius: 5px 14px 14px 5px; background: var(--pieza-c); }
.recibo li { display: flex; align-items: center; justify-content: space-between; gap: 14px; padding: 12px 0; border-top: 1.5px solid var(--filo); }
.recibo li:first-child { border: 0; }
.recibo li span:last-child { text-align: right; }
.recibo small { display: block; color: var(--suave); font-size: 16px; }
.total { display: flex; align-items: baseline; justify-content: space-between; padding-top: 14px; border-top: 2px dashed var(--filo2); font-weight: 600; }
.total :deep(.importe) { font-size: 50px; font-weight: 800; line-height: 1; }

.gasto { display: flex; align-items: baseline; justify-content: space-between; font-size: clamp(26px, 3vw, 44px); }
.barra { position: relative; display: flex; gap: 6px; margin-top: 16px; }
.pieza { display: flex; flex-direction: column; align-items: center; justify-content: center; min-width: 0; height: clamp(190px, 20vw, 300px); overflow: hidden; border: 2px solid #14211f; color: #14211f; font-size: 19px; }
.pieza :deep(.importe) { font-size: clamp(34px, 6vw, 92px); font-weight: 800; line-height: 1; }
.a { flex: var(--parte) 1 0; border-radius: 28px 8px 8px 28px; background: #fffdf8; }
.b { flex: calc(100 - var(--parte)) 1 0; border-radius: 8px 28px 28px 8px; background: #ffcfae; }
.tirador { position: absolute; left: calc(var(--parte) * 1%); top: 50%; width: 18px; height: 86px; border: 2px solid #14211f; border-radius: 99px; background: #fffdf8; transform: translate(-50%, -50%); pointer-events: none; }
/* El control es un deslizador del navegador, invisible encima: funciona con ratón, dedo y teclado. */
.barra input { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; touch-action: pan-y; }
.barra:has(input:focus-visible) .tirador { outline: 3px solid #14211f; outline-offset: 3px; }

.pagos { background: var(--hoja); }
.pagos .titulo { font-size: clamp(38px, 4vw, 60px); }
.sub { margin: 4px 0 14px; color: var(--suave); }
.pagos li { display: grid; grid-template-columns: 1fr auto auto; min-height: 76px; font-size: 20px; }
.pagos button { min-width: 116px; min-height: 48px; border: 1.5px solid var(--filo2); border-radius: 99px; font-size: 16px; font-weight: 600; cursor: pointer; }
.pagos [aria-pressed="true"] { border-color: transparent; background: var(--pieza-a); color: #14211f; }
.hecho > :not(button) { opacity: .5; text-decoration: line-through; }

.recibo .lineas li { display: block; padding: 13px 0; }
.lineas p { display: flex; align-items: baseline; gap: 10px; }
.lineas p i { flex: 1; border-bottom: 2px dotted var(--filo2); opacity: .5; }
.tope { height: 9px; margin: 9px 0 6px; overflow: hidden; border-radius: 9px; background: var(--pozo); }
.tope i { display: block; height: 100%; border-radius: 9px; background: var(--hondo); }
@media (max-width: 560px) {
  .pagos li { grid-template-columns: 1fr auto; }
  .pagos button { grid-column: 1 / -1; justify-self: start; }
}
</style>
