<template>
  <SalaPage :app="app"><SalaRepasd /></SalaPage>
</template>

<script setup lang="ts">
const app = APPS.find(a => a.id === 'repasd')!

// Es la página que se comparte y la que indexan los buscadores, no la app (que es una SPA).
useAppPageSeo(app)
</script>
