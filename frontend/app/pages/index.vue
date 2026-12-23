<template>
  <PortadaRecorrido />
</template>

<script setup lang="ts">
usePageSeo({
  id: 'home',
  title: () => t('seo.home.ogTitle'),
  ogTitle: () => t('seo.home.ogTitle'),
  description: () => t('seo.home.description'),
  image: 'heavnd',
  jsonLd: () => [appsItemList(APPS)],
})
</script>
