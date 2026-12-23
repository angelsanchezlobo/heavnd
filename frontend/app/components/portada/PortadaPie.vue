<template>
  <footer class="pie">
    <h2 class="sr-only">{{ t('portada.manifiesto.titulo') }}</h2>
    <ul class="fichas">
      <li v-for="regla in REGLAS" :key="regla">{{ t(`portada.manifiesto.${regla}`) }}</li>
    </ul>
    <!-- La portada enlaza a las apps; las páginas que las explican se alcanzan desde aquí. -->
    <nav class="enlaces apps" :aria-label="t('portada.pie.apps')">
      <NuxtLink v-for="app in APPS" :key="app.id" :to="localePath(`/${app.id}`)">{{ app.name }}</NuxtLink>
    </nav>
    <div class="abajo">
      <p class="marca"><PortadaGlifo :glyph="HEAVND_GLYPH" />Heavnd</p>
      <nav class="enlaces" aria-label="Heavnd">
        <NuxtLink :to="pageLink('contact')">{{ t('portada.pie.contacto') }}</NuxtLink>
        <NuxtLink :to="{ path: pageLink('contact'), query: { topic: 'PRIVACY' } }">{{ t('portada.pie.privacidad') }}</NuxtLink>
        <NuxtLink v-for="code in LOCALES" :key="code" :to="localePath('/', code)" :hreflang="code" :lang="code" :aria-current="code === locale ? 'true' : undefined">{{ LOCALE_NAMES[code] }}</NuxtLink>
      </nav>
    </div>
  </footer>
</template>

<script setup lang="ts">
const REGLAS = ['one', 'phone', 'home', 'short', 'finish']
</script>

<style scoped>
.pie { position: relative; padding: 40px 48px 36px; background: var(--color-suelo); color: var(--color-suelo-t); font-family: var(--font-casa); transition: background .5s; }
.fichas { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 10px; }
.fichas li { display: flex; align-items: flex-end; min-height: 104px; padding: 24px 22px; border-radius: 6px; background: var(--color-suelo-2); font-size: 25px; line-height: 1.1; font-weight: 700; transition: background .5s; }
.abajo { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 0 32px; }
.marca { display: flex; align-items: center; gap: 10px; font-size: 22px; font-weight: 700; }
.marca svg { width: 28px; height: 28px; color: #a988f9; }
.enlaces { display: flex; flex-wrap: wrap; gap: 0 30px; font-size: 17px; font-weight: 500; }
.enlaces a { display: inline-flex; align-items: center; min-height: 48px; white-space: nowrap; }
.enlaces a:hover, .enlaces a:focus-visible { text-decoration: underline; text-underline-offset: 4px; }
.enlaces a[aria-current="true"] { font-weight: 700; }
.apps { justify-content: flex-end; margin-top: 26px; }

@media (max-width: 1100px) { .fichas li { padding: 18px 16px; font-size: 21px; } }
@media (max-width: 820px) {
  .pie { padding: 24px 24px 30px; }
  .fichas { grid-template-columns: 1fr; gap: 8px; }
  .fichas li { min-height: 0; padding: 16px 18px; }
  .abajo { display: block; margin-top: 18px; }
  .marca { font-size: 21px; }
  .enlaces { gap: 0 24px; margin-top: 8px; }
  .apps { justify-content: flex-start; margin-top: 18px; }
}
</style>
