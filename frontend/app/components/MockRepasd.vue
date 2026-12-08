<template>
  <!-- Miniatura decorativa de un test en Repasd: la pregunta corregida al momento, con la opción de marcarla con duda. -->
  <div class="card w-full p-4" aria-hidden="true">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2 text-sm font-semibold">
        <AppIcon :glyph="app.glyph" :fill-class="app.icon.fill" :bg="app.icon.bg" size-class="size-6" />
        {{ t('mock.repasdTopic') }}
      </div>
      <span class="text-[11px] font-medium text-muted tabular-nums">7 / 20</span>
    </div>
    <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-ink/[0.06]">
      <span class="block h-full rounded-full bg-repasd-strong" style="width: 35%" />
    </div>
    <p class="mt-3 text-sm font-semibold leading-snug">{{ t('mock.repasdQuestion') }}</p>
    <ul class="mt-2 space-y-1.5 text-xs">
      <li
        v-for="(o, i) in options" :key="o"
        class="flex items-center gap-2 rounded-lg border px-2.5 py-1.5"
        :class="i === correct ? 'border-repasd-strong bg-repasd/40 dark:bg-repasd/15' : i === picked ? 'border-ink/20 text-muted line-through' : 'border-ink/10'"
      >
        <span class="w-3 font-semibold">{{ LETTERS[i] }}</span>
        <span class="flex-1">{{ t(`mock.repasdOptions.${o}`) }}</span>
        <FontAwesomeIcon v-if="i === correct" :icon="faCheck" class="text-repasd-strong" />
      </li>
    </ul>
    <div class="mt-3 flex items-center justify-between gap-2">
      <span class="inline-flex items-center gap-1.5 rounded-full border border-ink/15 px-2.5 py-1 text-[11px] font-medium">
        <span class="size-2.5 rounded-sm border border-ink/40" />{{ t('mock.repasdDoubt') }}
      </span>
      <span class="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-paper">{{ t('mock.repasdNext') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { faCheck } from '@fortawesome/free-solid-svg-icons'
const app = APPS.find(a => a.id === 'repasd')!
const LETTERS = ['a', 'b', 'c', 'd']
// Fallada: se eligió la b y la buena es la c. La pregunta entra en el repaso.
const options = ['a', 'b', 'c', 'd']
const picked = 1
const correct = 2
</script>
