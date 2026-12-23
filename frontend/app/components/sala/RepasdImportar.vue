<template>
  <!-- Revisar lo leído antes de guardar (pages/import.vue). Rellenar la burbuja resuelve lo que la plantilla no decía. -->
  <div class="revision" role="group" :aria-label="t('sala.repasd.importar.titulo')">
    <p class="titulo">{{ t('sala.repasd.importar.titulo') }}</p>
    <p class="pista">{{ t('sala.repasd.importar.pista') }}</p>
    <div class="ficha tema">
      <p class="fichero">{{ t('sala.repasd.importar.fichero') }}</p>
      <p class="nombre">{{ t('sala.repasd.temas.uno') }}</p>
      <p class="listas">{{ t('sala.repasd.importar.listas', { ready: respuesta === undefined ? 19 : 20, total: 20 }) }}</p>
    </div>
    <div class="ficha">
      <p class="aviso"><span class="numero">7</span><span v-if="respuesta === undefined" class="marcado">{{ t('sala.repasd.importar.falta') }}</span><template v-else>{{ t('sala.repasd.importar.respuesta', { letter: 'abcd'[respuesta]! }) }}</template></p>
      <p class="enunciado">{{ t('sala.repasd.importar.p7') }}</p>
      <ul>
        <li v-for="(opcion, i) in t('sala.repasd.importar.o7').split(' ')" :key="opcion">
          <button type="button" :class="{ si: respuesta === i }" :aria-pressed="respuesta === i" :aria-label="t('sala.repasd.importar.marcar', { letter: 'abcd'[i]! })" @click="respuesta = i"><span aria-hidden="true">{{ 'abcd'[i] }}</span></button>
          <span :class="{ marcado: respuesta === i }">{{ opcion }}</span>
        </li>
      </ul>
    </div>
    <div class="ficha">
      <p class="aviso"><span class="numero">8</span>{{ t('sala.repasd.importar.respuesta', { letter: 'b' }) }}</p>
      <p class="enunciado">{{ t('sala.repasd.importar.p8') }}</p>
      <ul>
        <li v-for="(opcion, i) in t('sala.repasd.importar.o8').split(' ')" :key="opcion">
          <span class="burbuja" :class="{ si: i === 1 }" aria-hidden="true"><span>{{ 'abcd'[i] }}</span></span>
          <span :class="{ marcado: i === 1 }">{{ opcion }}</span>
        </li>
      </ul>
    </div>
    <p class="guardar" aria-live="polite">
      <b>{{ t(respuesta === undefined ? 'sala.repasd.importar.pendiente' : 'sala.repasd.importar.todo') }}</b>
      <span class="falso" :class="{ lista: respuesta !== undefined }" aria-hidden="true">{{ t('sala.repasd.importar.guardar', { count: respuesta === undefined ? 19 : 20 }) }}</span>
    </p>
  </div>
</template>

<script setup lang="ts">
const respuesta = ref<number>()
</script>

<style scoped>
.revision { padding: clamp(18px, 2.2vw, 32px); border-radius: 14px; background: var(--papel); color: var(--tinta); font-size: 16px; }
.titulo { font-family: var(--titular); font-size: 26px; font-weight: 800; letter-spacing: -0.025em; }
.pista { margin-top: 2px; line-height: 1.4; }
.ficha { margin-top: 12px; padding: 18px 20px; border: 1.5px solid var(--filo); border-radius: 14px; background: var(--hoja); }
.tema { margin-top: 18px; }
.fichero { color: var(--suave); font-family: var(--mono); font-size: 14px; }
.nombre { margin-top: 4px; font-family: var(--titular); font-size: 19px; font-weight: 700; }
.listas { color: var(--suave); font-size: 15px; font-variant-numeric: tabular-nums; }
.aviso { color: var(--suave); }
.numero { margin-right: 10px; color: var(--suave); font-family: var(--mono); font-size: 14px; }
.marcado { padding: 0 4px; border-radius: 3px; background: var(--marca); color: var(--marca-t); }
.aviso .marcado { font-weight: 700; }
.enunciado { margin-top: 8px; font-size: 17px; font-weight: 700; line-height: 1.3; }
ul { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 2px 20px; margin: 8px 0 -6px -6px; }
li { display: flex; align-items: center; gap: 6px; }
li button, .burbuja { display: grid; flex: none; place-items: center; width: 44px; height: 44px; border-radius: 50%; }
li button { cursor: pointer; }
li button > span, .burbuja > span { display: grid; place-items: center; width: 32px; height: 32px; border: 1.5px solid var(--tinta); border-radius: 50%; font-family: var(--mono); font-size: 15px; font-weight: 700; transition: background .12s, color .12s; }
.si > span { background: var(--tinta); color: var(--hoja); }
.guardar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 20px; margin-top: 18px; }
.falso { display: grid; place-items: center; min-height: 48px; padding: 0 20px; border: 1.5px solid var(--canto); border-radius: 10px; background: var(--hoja); color: var(--suave); font-weight: 700; }
.falso.lista { background: var(--accion); color: #1b2233; }
@media (hover: hover) and (pointer: fine) { li button:hover:not(.si) > span { background: color-mix(in oklab, var(--tinta) 15%, transparent); } }
</style>
