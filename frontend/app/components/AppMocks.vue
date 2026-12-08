<template>
  <!-- Las dos pantallas de ejemplo de cada app, ligeramente giradas, para la historia y la página propia. -->
  <template v-if="id === 'choosd'">
    <div class="-rotate-1"><MockChoosdSave /></div>
    <div class="rotate-1"><MockChoosd /></div>
  </template>
  <template v-else-if="id === 'meald'">
    <div class="rotate-1"><MockMeald /></div>
    <div class="-rotate-1"><MockShopping /></div>
  </template>
  <template v-else-if="id === 'progrsd'">
    <div class="rotate-1"><MockProgrsd /></div>
    <div class="-rotate-1"><MockProgrsdProgress /></div>
  </template>
  <template v-else-if="id === 'repasd'">
    <div class="-rotate-1"><MockRepasd /></div>
    <div class="rotate-1"><MockRepasdReview /></div>
  </template>
  <template v-else-if="id === 'simplfd'">
    <div class="-rotate-1"><MockSimplfd /></div>
    <div class="rotate-1"><MockSimplfdSplit /></div>
  </template>
  <template v-else>
    <div class="-rotate-1"><MockTogethrd /></div>
    <div class="rotate-1"><MockTogethrdPlan /></div>
  </template>
</template>

<script setup lang="ts">
import type { HeavndApp } from '~/utils/apps'

defineProps<{ id: HeavndApp['id'] }>()
</script>
