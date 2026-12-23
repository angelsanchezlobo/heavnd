<template>
  <SalaPage :app="app"><SalaSimplfd /></SalaPage>
</template>

<script setup lang="ts">
const app = APPS.find(a => a.id === 'simplfd')!

// Es la página que se comparte y la que indexan los buscadores, no la app (que es una SPA).
useAppPageSeo(app)
</script>
