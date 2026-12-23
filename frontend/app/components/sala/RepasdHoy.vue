<template>
  <!-- El inicio de la app (pages/index.vue): lo que toca hoy y, después, los temas con su motivo. Es solo una imagen. -->
  <div class="inicio" aria-hidden="true">
    <div class="ficha">
      <div>
        <p class="toca">{{ t('sala.repasd.hoy.titulo') }}</p>
        <p class="son">{{ t('sala.repasd.hoy.son') }} <span class="marcado">{{ t('sala.repasd.temas.uno') }}</span>, <span class="marcado">{{ t('sala.repasd.temas.dos') }}</span> {{ t('sala.repasd.hoy.mas') }}</p>
        <span class="accion">{{ t('sala.repasd.hoy.empezar') }}</span>
      </div>
      <div class="hoja">
        <p v-for="n in 6" :key="n"><b>{{ n }}</b><span v-for="l in 'abcd'" :key="l">{{ l }}</span></p>
      </div>
    </div>
    <ul>
      <li v-for="s in SIGUE" :key="s.n" :class="s.tono">
        <span class="grande">{{ s.n }}</span>
        <b>T{{ s.n }}</b>
        <p class="tema">{{ t(`sala.repasd.temas.${s.tema}`) }}</p>
        <p>{{ t(`sala.repasd.hoy.${s.motivo}`) }}</p>
        <span class="accion">{{ t('sala.repasd.hoy.hacer') }}</span>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
// El color de cada tema es el que le toca en la app por su número (utils/study.ts, toneFor).
const SIGUE = [
  { n: 2, tema: 'tres', motivo: 'frio', tono: 'cielo' },
  { n: 5, tema: 'cuatro', motivo: 'flojo', tono: 'lila' },
  { n: 7, tema: 'cinco', motivo: 'nuevo', tono: 'rosa' },
]
</script>

<style scoped>
.inicio { color: var(--tinta); font-size: 17px; }
.ficha { display: flex; align-items: center; justify-content: space-between; gap: 40px; padding: clamp(24px, 3.4vw, 52px); border-radius: 14px; background: var(--hoja); }
.toca { font-family: var(--titular); font-size: clamp(34px, 4.4vw, 66px); font-weight: 800; line-height: 1; letter-spacing: -0.04em; }
.son { margin-top: 16px; font-size: clamp(17px, 1.4vw, 20px); line-height: 1.6; }
.marcado { padding: 0 4px; border-radius: 3px; background: var(--marca); color: var(--marca-t); }
.accion { display: inline-grid; place-items: center; min-height: 48px; margin-top: 24px; padding: 0 20px; border: 1.5px solid var(--canto); border-radius: 10px; background: var(--accion); color: #1b2233; font-weight: 700; }
.hoja { display: grid; flex: none; grid-template-columns: repeat(2, auto); gap: 14px 36px; font-family: var(--mono); }
.hoja p { display: flex; align-items: center; gap: 7px; }
.hoja b { width: 1.2em; }
.hoja span { display: grid; place-items: center; width: 30px; height: 30px; border: 1.5px solid var(--filo2); border-radius: 50%; color: var(--suave); font-size: 13px; }
ul { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: 16px; }
li { position: relative; display: flex; flex-direction: column; align-items: flex-start; min-height: 230px; padding: 22px; overflow: hidden; border-radius: 14px; background: var(--fondo); color: var(--letra); }
li b { font-family: var(--mono); }
li > * { position: relative; }
.tema { margin-top: 4px; padding-right: 60px; font-family: var(--titular); font-size: 23px; font-weight: 800; line-height: 1.15; letter-spacing: -0.025em; }
.tema + p { margin-top: 6px; padding-right: 60px; font-size: 16px; line-height: 1.35; }
li .accion { margin-top: auto; background: var(--hoja); color: var(--tinta); }
.grande { position: absolute; right: 12px; bottom: -28px; font-family: var(--titular); font-size: 190px; font-weight: 800; line-height: 1; opacity: .14; }
.cielo { --fondo: #d4e6f7; --letra: #183f66; }
.lila { --fondo: #e5dcf5; --letra: #43306b; }
.rosa { --fondo: #f6d9de; --letra: #6b2534; }
.dark .cielo { --fondo: #19324d; --letra: #c3dcf5; }
.dark .lila { --fondo: #33284d; --letra: #dccff5; }
.dark .rosa { --fondo: #4a2029; --letra: #f5c9d2; }
@media (max-width: 1000px) {
  .ficha { flex-direction: column; align-items: flex-start; }
  ul { grid-template-columns: minmax(0, 1fr); gap: 12px; }
  li { min-height: 0; }
  li .accion { margin-top: 18px; }
}
@media (max-width: 560px) {
  .hoja { gap: 10px 16px; }
  .hoja p { gap: 4px; }
  .hoja span { width: 26px; height: 26px; }
  li:last-child { display: none; }
}
</style>
