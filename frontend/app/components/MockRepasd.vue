<template>
  <!-- Miniatura decorativa de un test en Repasd: la burbuja elegida se rellena de tinta. -->
  <div class="card w-full p-4" aria-hidden="true">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2 text-sm font-semibold">
        <AppIcon :glyph="app.glyph" :fill-class="app.icon.fill" :bg="app.icon.bg" size-class="size-6" />
        {{ t('mock.repasdTopic') }}
      </div>
      <span class="text-[11px] font-medium text-muted">{{ t('mock.repasdProgress') }}</span>
    </div>
    <p class="mt-3 font-semibold leading-snug">{{ t('mock.repasdQuestion') }}</p>
    <ul class="mt-3 space-y-2 text-sm">
      <li v-for="(value, i) in OPTIONS" :key="value" class="flex items-center gap-3">
        <span class="grid size-6 place-items-center rounded-full border-[1.5px] border-ink text-[11px]" :class="i === 1 ? 'bg-ink text-paper' : ''">{{ 'abcd'[i] }}</span>
        <span :class="i === 1 ? 'bg-repasd px-1.5 font-semibold text-on-repasd' : ''">{{ value }}</span>
      </li>
    </ul>
    <div class="mt-4 flex items-center justify-between">
      <span class="text-xs text-muted">{{ t('mock.repasdDoubt') }}</span>
      <span class="rounded-lg bg-ink px-3 py-1 text-[11px] font-semibold text-paper">{{ t('mock.repasdNext') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
const app = APPS.find(a => a.id === 'repasd')!
const OPTIONS = [159, 169, 179, 186]
</script>
