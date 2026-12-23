<template>
  <SalaPage :app="app"><SalaProgrsd /></SalaPage>
</template>

<script setup lang="ts">
const app = APPS.find(a => a.id === 'progrsd')!

// Es la página que se comparte y la que indexan los buscadores, no la app (que es una SPA).
useAppPageSeo(app)
</script>
