<template>
  <!-- Miniatura decorativa de Hoy en Progrsd: la sesión que toca, con lo propuesto para cada ejercicio. -->
  <div class="card w-full p-4" aria-hidden="true">
    <div class="flex items-center justify-between gap-2">
      <div class="flex items-center gap-2 text-sm font-semibold">
        <AppIcon :glyph="app.glyph" :fill-class="app.icon.fill" :bg="app.icon.bg" size-class="size-6" />
        {{ t('mock.progrsdToday') }}
      </div>
      <span class="rounded-full bg-progrsd/40 px-2 py-0.5 text-[11px] font-medium text-progrsd-strong dark:bg-progrsd/15">{{ t('mock.progrsdWeek') }}</span>
    </div>
    <p class="mt-3 text-xl font-semibold tracking-tight">{{ t('mock.progrsdSession') }}</p>
    <ul class="mt-2 divide-y divide-ink/5 text-xs">
      <li v-for="e in exercises" :key="e.key" class="flex items-center gap-3 py-2">
        <span class="flex-1 truncate font-medium">{{ t(`mock.progrsdExercises.${e.key}`) }}</span>
        <span class="text-muted">{{ e.sets }}</span>
        <span class="w-16 text-right font-semibold">{{ e.load ? kg(e.load) : '—' }}</span>
        <span class="w-12 text-right">
          <span v-if="e.up" class="inline-flex items-center gap-0.5 rounded-full bg-progrsd px-1.5 py-0.5 text-[10px] font-semibold text-on-progrsd">
            <FontAwesomeIcon :icon="faArrowUp" class="text-[9px]" />{{ t('mock.progrsdUp') }}
          </span>
        </span>
      </li>
    </ul>
    <div class="mt-3 flex justify-end">
      <span class="rounded-full bg-ink px-3 py-1 text-[11px] font-semibold text-paper">{{ t('mock.progrsdStart') }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { faArrowUp } from '@fortawesome/free-solid-svg-icons'
const app = APPS.find(a => a.id === 'progrsd')!
// Lo que propone la doble progresión: el press sube porque la última vez todas las series llegaron arriba del rango.
const exercises = [
  { key: 'bench', sets: '4 × 6–8', load: 62.5, up: true },
  { key: 'row', sets: '4 × 8', load: 50, up: false },
  { key: 'pullup', sets: '3 × 6', load: 0, up: false },
]
</script>
