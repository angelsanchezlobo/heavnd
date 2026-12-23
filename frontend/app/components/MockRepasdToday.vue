<template>
  <!-- Miniatura decorativa del inicio de Repasd: lo que toca hoy y el tema que lleva más tiempo parado. -->
  <div class="card w-full p-4" aria-hidden="true">
    <p class="text-sm font-semibold">{{ t('mock.repasdToday') }}</p>
    <dl class="mt-3 grid grid-cols-2 gap-2 text-xs">
      <div v-for="box in BOXES" :key="box.key" class="rounded-xl bg-ink/[0.04] px-3 py-2">
        <dt class="text-muted">{{ t(`mock.${box.key}`) }}</dt>
        <dd class="mt-0.5 text-xl font-semibold">{{ box.count }}</dd>
      </div>
    </dl>
    <div class="mt-3 flex items-center justify-between gap-3 border-t border-ink/10 pt-3 text-xs">
      <span class="text-muted">{{ t('mock.repasdCold') }}</span>
      <span class="shrink-0 rounded-lg bg-repasd px-3 py-1 font-semibold text-on-repasd">{{ t('mock.repasdStart') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const BOXES = [{ key: 'repasdReview', count: 18 }, { key: 'repasdMistakes', count: 7 }]
</script>
