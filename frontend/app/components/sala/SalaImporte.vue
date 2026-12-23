<template>
  <!-- Un importe de Simplfd, con los céntimos pequeños. -->
  <span class="importe" :aria-label="money(valor)" role="text"><template v-for="(p, i) in partes" :key="i"><small v-if="p.chica" aria-hidden="true">{{ p.texto }}</small><span v-else aria-hidden="true">{{ p.texto }}</span></template></span>
</template>

<script setup lang="ts">
const props = defineProps<{ valor: number }>()

/** Enteros en grande; coma, céntimos y símbolo, en pequeño y en el orden de cada idioma. */
const partes = computed(() => new Intl.NumberFormat(intlTag.value, { style: 'currency', currency: 'EUR' }).formatToParts(props.valor)
  .map(p => ({ texto: p.value, chica: !['integer', 'group'].includes(p.type) })))
</script>

<style scoped>
.importe { display: inline-block; font-weight: 600; font-variant-numeric: tabular-nums; white-space: nowrap; }
.importe small { display: inline !important; color: inherit; font-size: .5em; }
</style>
