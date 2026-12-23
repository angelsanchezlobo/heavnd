<template>
  <!-- Las cuatro cosas que resuelve Choosd, con sus pantallas (choosd-app). El torneo funciona. -->
  <SalaCosa app="choosd" caso="sneakers" forma="ancho" sobre="llegada">
    <div v-if="ganadora === undefined" class="duelo">
      <p class="ronda" aria-live="polite">{{ t('sala.choosd.duelo.titulo', { round: t(jugados < 2 ? 'sala.choosd.duelo.semifinal' : 'sala.choosd.duelo.final') }) }}</p>
      <div class="rivales">
        <button v-for="i in duelo" :key="`${jugados}-${i}`" type="button" @click="elige(i)">
          <span class="foto" :class="PARES[i]!.fondo"><img :src="zapatilla" alt="" width="1200" height="660" loading="lazy" :style="{ filter: PARES[i]!.filtro }"></span>
          <span class="dato"><b>{{ t(`sala.choosd.duelo.z${i + 1}`) }}</b><span>{{ money(PARES[i]!.precio) }}</span></span>
        </button>
      </div>
    </div>
    <div v-else class="campeona">
      <span class="uno" aria-hidden="true">1</span>
      <img :src="zapatilla" alt="" width="1200" height="660" :style="{ filter: PARES[ganadora]!.filtro }">
      <div aria-live="polite">
        <p class="nombre">{{ t('sala.choosd.duelo.quedas', { name: t(`sala.choosd.duelo.z${ganadora + 1}`) }) }}</p>
        <p>{{ t('sala.choosd.duelo.record') }}</p>
        <p class="precio">{{ money(PARES[ganadora]!.precio) }}</p>
        <button type="button" class="pieza" @click="empieza">{{ t('sala.choosd.duelo.repetir') }}</button>
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="choosd" caso="moving" forma="reves" sobre="papel">
    <div class="proyecto">
      <p class="nombre">{{ t('sala.choosd.piso.nombre') }}</p>
      <div class="marcador">
        <dl><div v-for="c in CUENTA" :key="c.id"><dt>{{ t(`sala.choosd.piso.${c.id}`) }}</dt><dd>{{ entero(c.importe) }}</dd></div></dl>
        <div class="presupuesto"><i class="comprado" /><i class="favorito" /></div>
      </div>
      <ul>
        <li v-for="(c, i) in ['sofa', 'mesa', 'lampara', 'sillas']" :key="c" :class="`tono${i}`"><b>{{ t(`sala.choosd.piso.${c}`) }}</b><span>{{ t(`sala.choosd.piso.${c}Va`) }}</span></li>
      </ul>
    </div>
  </SalaCosa>

  <SalaCosa app="choosd" caso="couple" sobre="banda">
    <div class="grupo">
      <p class="nombre">{{ t('sala.choosd.grupo.va') }}</p>
      <div class="votos"><span /><span class="quien">{{ t('sala.choosd.grupo.tu') }}</span><span class="quien">Laura</span></div>
      <div v-for="(s, i) in SOFAS" :key="s.nombre" class="fila" :class="{ primera: i === 0 }">
        <span class="puesto">{{ i + 1 }}</span><span class="sofa"><b>{{ s.nombre }}</b><small>{{ entero(s.precio) }}</small></span>
        <span v-for="(v, k) in s.votos" :key="k" class="voto" :class="{ oro: v === 1 }">{{ v }}</span>
      </div>
    </div>
  </SalaCosa>

  <SalaCosa app="choosd" caso="gifts" forma="ancho" sobre="papel">
    <div class="lista">
      <p class="nombre">{{ t('sala.choosd.regalos.de') }}</p>
      <p class="quedan" aria-live="polite">{{ t('sala.choosd.regalos.quedan', { count: mio === undefined ? 2 : 1, total: 3 }) }}</p>
      <ul>
        <li v-for="(r, i) in REGALOS" :key="r.id" :class="{ cogido: i === 1 }">
          <span class="foto" :class="r.fondo"><img :src="r.imagen" alt="" :width="r.ancho" :height="r.alto" loading="lazy"></span>
          <b>{{ t(`sala.choosd.regalos.${r.id}`) }}</b><span>{{ money(r.precio) }}</span>
          <p v-if="i === 1" class="nota">{{ t('sala.choosd.regalos.marta') }}</p>
          <template v-else-if="mio === i"><p class="nota tuyo">{{ t('sala.choosd.regalos.tuyo') }}</p><button type="button" class="anular" @click="mio = undefined">{{ t('sala.choosd.regalos.anular') }}</button></template>
          <button v-else type="button" class="pieza" :disabled="mio !== undefined" @click="mio = i">{{ t('sala.choosd.regalos.regalo') }}</button>
        </li>
      </ul>
    </div>
  </SalaCosa>
</template>

<script setup lang="ts">
import plato from '~/assets/portada/plato.webp'
import taza from '~/assets/portada/taza.webp'
import zapatilla from '~/assets/portada/zapatilla.webp'

/** Cuatro pares con el mismo dibujo, teñido: el torneo es de verdad, las zapatillas no. */
const PARES = [
  { precio: 89, filtro: 'none', fondo: 'haze' },
  { precio: 110, filtro: 'grayscale(1) contrast(.62) brightness(1.75)', fondo: 'blush' },
  { precio: 75, filtro: 'hue-rotate(205deg) saturate(.75)', fondo: 'butter' },
  { precio: 129, filtro: 'hue-rotate(95deg) saturate(.55) brightness(.9)', fondo: 'sage' },
]
const jugados = ref(0)
const finalistas = ref<number[]>([])
const ganadora = ref<number>()
const duelo = computed(() => [[0, 1], [2, 3], finalistas.value][jugados.value]!)
function elige(i: number) {
  if (jugados.value === 2) ganadora.value = i
  else {
    finalistas.value.push(i)
    jugados.value++
  }
}
function empieza() {
  jugados.value = 0
  finalistas.value = []
  ganadora.value = undefined
}

const entero = (v: number) => new Intl.NumberFormat(intlTag.value, { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(v)
const CUENTA = [{ id: 'comprado', importe: 640 }, { id: 'favoritos', importe: 585 }, { id: 'disponible', importe: 575 }]
const SOFAS = [{ nombre: 'Nido', precio: 585, votos: [1, 2] }, { nombre: 'Duna', precio: 640, votos: [3, 1] }, { nombre: 'Bruma', precio: 499, votos: [2, 3] }]
const REGALOS = [
  { id: 'taza', precio: 14, imagen: taza, ancho: 900, alto: 800, fondo: 'butter' },
  { id: 'plato', precio: 22, imagen: plato, ancho: 1000, alto: 1000, fondo: 'sage' },
  { id: 'zapatillas', precio: 89, imagen: zapatilla, ancho: 1200, alto: 660, fondo: 'haze' },
]
const mio = ref<number>()
</script>

<style scoped>
.nombre { font-size: clamp(32px, 3.4vw, 52px); font-weight: 750; line-height: 1.02; letter-spacing: -.04em; }
.foto { display: grid; place-items: center; overflow: hidden; }
.haze { background: #d9e0f3; } .blush { background: #f6d8e0; } .butter { background: #f2e4bd; } .sage { background: #d7edd7; }
/* Lo que se pulsa: contorno y sombra dura; al pulsar se hunde. */
.pieza, .rivales button { border: 2px solid #1b1a2e; box-shadow: 3px 4px 0 #1b1a2e; cursor: pointer; transition: transform .12s, box-shadow .12s; }
.pieza { min-height: 52px; padding: 0 22px; border-radius: 16px; background: #93a9fc; color: #1b1a2e; font-size: 18px; font-weight: 650; }
.pieza:active:enabled, .rivales button:active { transform: translate(3px, 4px); box-shadow: 0 0 0 #1b1a2e; }
.pieza:disabled { opacity: .45; cursor: default; }

.ronda { font-size: clamp(24px, 2.4vw, 36px); font-weight: 700; letter-spacing: -.03em; }
.rivales { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(14px, 2vw, 30px); margin-top: 20px; }
.rivales button { overflow: hidden; border-radius: 30px; background: #fff; color: #1b1a2e; text-align: left; box-shadow: 6px 8px 0 #0d0d18; }
.rivales .foto { height: clamp(150px, 25vw, 380px); }
.rivales img { width: 74%; height: auto; transition: transform .25s; }
.dato { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 2px 14px; padding: 18px 22px; font-size: clamp(20px, 2.2vw, 32px); letter-spacing: -.03em; }
.campeona { position: relative; display: grid; grid-template-columns: 1.1fr 1fr; gap: 24px; align-items: center; min-height: clamp(380px, 38vw, 580px); padding: clamp(24px, 3.4vw, 54px); overflow: hidden; border: 2px solid #1b1a2e; border-radius: 30px; background: #f2e4bd; color: #1b1a2e; font-size: 20px; }
.uno { position: absolute; left: 26px; top: -4%; color: #cfb873; font-size: clamp(420px, 52vw, 800px); font-weight: 800; line-height: .9; letter-spacing: -.08em; animation: cae .5s cubic-bezier(.2, .8, .2, 1); }
.campeona img { position: relative; width: 100%; height: auto; rotate: -6deg; }
.campeona > div { position: relative; }
.campeona p + p { margin-top: 14px; }
.campeona .nombre { font-size: clamp(38px, 4.8vw, 76px); }
.precio { font-size: 34px; font-weight: 700; }
.campeona .pieza { margin-top: 24px; }
@keyframes cae { from { transform: scale(1.7); opacity: 0; } }

.marcador { margin-top: 20px; padding: clamp(20px, 2.4vw, 34px); border-radius: 22px; background: var(--hoja); }
.marcador dl { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.marcador dl div { display: flex; flex-direction: column-reverse; padding-left: clamp(10px, 2vw, 28px); border-left: 2px dashed var(--filo2); }
.marcador dl div:first-child { padding-left: 0; border: 0; }
.marcador dt { color: var(--suave); font-size: 16px; }
.marcador dd { font-size: clamp(24px, 3.2vw, 48px); font-weight: 750; line-height: 1.1; letter-spacing: -.04em; }
.presupuesto { display: flex; height: 24px; margin-top: 22px; overflow: hidden; border: 2px solid var(--canto); border-radius: 99px; background: var(--pozo); }
.comprado { width: 35.5%; background: var(--tinta); }
.favorito { width: 32.5%; border-right: 2px solid var(--canto); background: #f2e4bd; }
.proyecto ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-top: 14px; color: #1b1a2e; }
.proyecto li { display: flex; flex-direction: column; justify-content: flex-end; min-height: 132px; padding: 18px 20px; border-radius: 22px; }
.proyecto li b { font-size: 25px; font-weight: 700; letter-spacing: -.03em; }
.tono0 { background: #d9e0f3; } .tono1 { background: #d7edd7; } .tono2 { background: #f6d8e0; } .tono3 { background: #f2e4bd; }

.grupo { padding: clamp(22px, 2.8vw, 42px); border-radius: 26px; background: var(--hoja); color: var(--tinta); }
.votos, .fila { display: grid; grid-template-columns: 1fr 64px 64px; align-items: center; }
.votos { margin-top: 18px; color: var(--suave); font-size: 16px; text-align: center; }
.fila { grid-template-columns: 54px 1fr 64px 64px; padding: 14px 0; border-top: 1.5px solid var(--filo); }
.puesto { color: var(--suave); font-size: 32px; font-weight: 800; letter-spacing: -.04em; }
.primera .puesto { color: var(--tinta); font-size: 52px; line-height: 1; }
.sofa b { display: block; font-size: 23px; letter-spacing: -.02em; }
.sofa small { color: var(--suave); font-size: 17px; }
.voto { display: grid; place-items: center; justify-self: center; width: 44px; height: 44px; border: 2px solid var(--filo2); border-radius: 14px; font-size: 20px; font-weight: 700; }
.oro { border-color: #1b1a2e; background: #f2e4bd; color: #1b1a2e; }

.lista { text-align: center; }
.quedan { margin-top: 6px; color: var(--suave); font-size: 18px; }
.lista ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; margin-top: 26px; text-align: left; }
.lista li { display: flex; flex-direction: column; align-items: flex-start; padding: 0 20px 22px; overflow: hidden; border-radius: 26px; background: var(--hoja); font-size: 19px; }
.lista .foto { align-self: stretch; height: clamp(180px, 20vw, 300px); margin: 0 -20px 16px; }
.lista img { width: auto; max-width: 74%; height: auto; max-height: 76%; }
.lista li b { font-size: 23px; letter-spacing: -.02em; }
.lista .pieza { margin-top: 18px; }
.nota { margin-top: 18px; padding: 12px 0; color: var(--suave); font-size: 17px; }
.tuyo { padding-bottom: 0; color: var(--tinta); font-weight: 700; }
.anular { min-height: 44px; font-size: 16px; text-decoration: underline; text-underline-offset: 4px; cursor: pointer; }
.cogido .foto { opacity: .5; }

@media (hover: hover) and (pointer: fine) { .rivales button:hover img { transform: rotate(-5deg) scale(1.04); } }
@media (max-width: 700px) {
  .campeona { grid-template-columns: minmax(0, 1fr); }
  .lista ul { grid-template-columns: minmax(0, 1fr); }
  .lista .foto { height: 200px; }
  .dato { padding: 14px 16px; }
}
@media (prefers-reduced-motion: reduce) { .uno { animation: none; } }
</style>
