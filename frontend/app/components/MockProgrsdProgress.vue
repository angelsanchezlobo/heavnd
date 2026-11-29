<template>
  <!-- Miniatura decorativa de Progreso en Progrsd: un objetivo con su marca, el récord y el peso con su media. -->
  <div class="card w-full p-4" aria-hidden="true">
    <p class="meta">{{ t('mock.progrsdGoal') }} · {{ t('mock.progrsdGoalBy') }}</p>
    <div class="mt-1 flex items-baseline justify-between gap-2">
      <span class="text-sm font-semibold">{{ t('mock.progrsdGoalTitle') }}</span>
      <span class="text-sm"><span class="font-semibold">{{ kg(70) }}</span> <span class="text-muted">/ {{ kg(80) }}</span></span>
    </div>
    <div class="mt-2 h-2.5 overflow-hidden rounded-full border border-ink/70">
      <span class="block h-full bg-progrsd" style="width: 70%" />
    </div>
    <dl class="mt-3 grid grid-cols-2 gap-2 text-xs">
      <div class="rounded-xl bg-ink/[0.04] px-3 py-2">
        <dt class="text-muted">{{ t('mock.progrsdRecord') }}</dt>
        <dd class="mt-0.5 font-semibold">{{ kg(70) }} × 5</dd>
      </div>
      <div class="rounded-xl bg-ink/[0.04] px-3 py-2">
        <dt class="text-muted">{{ t('mock.progrsdE1rm') }}</dt>
        <dd class="mt-0.5 font-semibold">{{ kg(81.7) }}</dd>
      </div>
    </dl>
    <p class="mt-3 text-xs text-muted">{{ t('mock.progrsdWeight') }}</p>
    <svg viewBox="0 0 120 28" class="mt-1 h-8 w-full" preserveAspectRatio="none">
      <polyline :points="points(daily)" fill="none" stroke="currentColor" stroke-width="1" class="text-ink/25" vector-effect="non-scaling-stroke" />
      <polyline :points="points(average)" fill="none" stroke="currentColor" stroke-width="2" class="text-progrsd-strong" vector-effect="non-scaling-stroke" />
    </svg>
  </div>
</template>

<script setup lang="ts">
// Peso de cada día (con sus altibajos) y la media de 7 días, que es lo que enseña la app como tendencia.
const daily = [78.4, 78.9, 78.1, 78.6, 77.9, 78.3, 77.6, 78.0, 77.4, 77.8, 77.1, 77.5, 76.9, 77.2]
const average = daily.map((_, i) => {
  const week = daily.slice(Math.max(0, i - 6), i + 1)
  return week.reduce((a, b) => a + b, 0) / week.length
})
const points = (values: number[]) => values
  .map((v, i) => `${(i / (values.length - 1)) * 120},${((79.2 - v) / 2.6) * 28}`)
  .join(' ')
</script>
