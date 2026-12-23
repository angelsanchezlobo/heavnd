<template>
  <!-- El glifo suelto, sin su cuadrado y del color del texto. Recortado al dibujo: apps.ts lo define en 32 × 32. -->
  <svg viewBox="5 5 22 22" aria-hidden="true"><path fill="currentColor" :d="glyph" /></svg>
</template>

<script setup lang="ts">
defineProps<{ glyph: string }>()
</script>
