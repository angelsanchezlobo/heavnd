<template>
  <!-- Miniatura decorativa del inicio de Repasd: el repaso de hoy y los temas que tocan, cada uno con su porqué. -->
  <div class="card w-full p-4" aria-hidden="true">
    <div class="flex items-center gap-3 rounded-xl bg-repasd/40 px-3 py-2.5 dark:bg-repasd/15">
      <p class="flex-1 text-xs"><span class="text-base font-semibold">24</span> {{ t('mock.repasdDue') }}</p>
      <span class="rounded-full bg-repasd px-3 py-1 text-[11px] font-semibold text-on-repasd">{{ t('mock.repasdReview') }}</span>
    </div>
    <p class="meta mt-4">{{ t('mock.repasdNextTitle') }}</p>
    <ul class="mt-1 divide-y divide-ink/5 text-xs">
      <li v-for="s in suggestions" :key="s.key" class="py-2">
        <div class="flex items-baseline justify-between gap-2">
          <span class="truncate font-medium">{{ t(`mock.repasdTopics.${s.key}`) }}</span>
          <span class="font-semibold tabular-nums">{{ s.score }} %</span>
        </div>
        <div class="mt-1 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
          <span class="block h-full rounded-full bg-repasd-strong" :style="{ width: `${s.score}%` }" />
        </div>
        <p class="mt-1 text-[11px] text-muted">{{ t(`mock.repasdWhy.${s.key}`) }}</p>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
// Acierto de cada tema y el motivo que da Repasd para sugerirlo.
const suggestions = [
  { key: 'admin', score: 48 },
  { key: 'constitution', score: 71 },
  { key: 'geography', score: 63 },
]
</script>
