<template>
  <div class="escalera">
    <span v-for="(kg, i) in cargas" :key="kg" :class="`p${i + 1}`"><span class="cifra">{{ kg }}<small v-if="i === cargas.length - 1"> kg</small></span></span>
  </div>
</template>

<script setup lang="ts">
const cargas = computed(() => t('portada.dias.mie.cargas').split(' '))
</script>

<style scoped>
.escalera { position: absolute; inset: auto 0 0; display: flex; align-items: flex-end; font-size: max(14px, calc(22 * var(--u))); font-weight: 700; letter-spacing: -0.02em; }
.escalera > span { flex: 1; min-width: 0; height: calc(var(--alto) * var(--u)); padding: calc(18 * var(--u)) 0 0 calc(18 * var(--u)); color: #fff; white-space: nowrap; }
.p1 { --alto: 150; background: #f39a63; }
.p2 { --alto: 240; background: #ec8447; }
.p3 { --alto: 330; background: #d96a2b; }
.escalera > .p1, .escalera > .p2, .escalera > .p3 { color: #241b14; }
.p4 { --alto: 420; background: #8c3d12; }
.escalera > .p5 { --alto: 510; flex: 1.3; background: #241b14; font-size: calc(34 * var(--u)); }
small { font-size: max(14px, calc(20 * var(--u))); }

@media (max-width: 820px), (scripting: none) {
  .escalera { left: auto; width: calc(190 * var(--u)); }
  .cifra, .escalera > .p2 { display: none; }
  .p1 { --alto: 50; }
  .p3 { --alto: 95; }
  .p4 { --alto: 140; }
  .escalera > .p5 { --alto: 190; flex: 1; }
}
@media (max-width: 820px) and (max-height: 770px) { .escalera > .p5 { --alto: 170; } }
</style>
