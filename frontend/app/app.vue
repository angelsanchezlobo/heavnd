<template>
  <div id="top" class="min-h-dvh overflow-x-clip">
    <a href="#main" class="btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50">{{ t('nav.skip') }}</a>
    <SiteHeader v-if="!home && !sala" />

    <main id="main">
      <NuxtPage />
    </main>

    <PortadaPie v-if="home || sala" />
    <footer v-else class="mx-auto max-w-6xl px-4 pb-10 sm:px-6">
      <div class="grid gap-10 border-t border-ink/15 pt-10 md:grid-cols-12">
        <div class="md:col-span-5">
          <div class="flex items-center gap-3">
            <AppIcon :glyph="HEAVND_GLYPH" size-class="size-10" />
            <p class="display text-5xl">Heavnd</p>
          </div>
          <ul class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <li v-for="app in APPS" :key="app.id">
              <NuxtLink :to="localePath(`/${app.id}`)" class="flex items-center gap-2 text-muted hover:text-ink">
                <span class="size-2 rounded-full" :class="app.accent.bg" aria-hidden="true" />
                {{ app.name }}
              </NuxtLink>
            </li>
          </ul>
        </div>
        <div class="md:col-span-7">
          <p class="display text-3xl italic leading-snug text-balance">{{ t('colophon.tagline') }}</p>
          <p class="mt-3 text-sm text-muted">{{ t('colophon.languages') }}</p>
          <ul class="mt-6 space-y-1 text-sm text-muted">
            <li v-for="c in CONTACTS" :key="c.key">
              {{ t(`colophon.${c.key}`) }}
              <a :href="`mailto:${c.email}`" class="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{{ c.email }}</a>
            </li>
            <li>
              <NuxtLink :to="pageLink('contact')" class="text-ink underline decoration-ink/30 underline-offset-4 hover:decoration-ink">{{ t('colophon.form') }}</NuxtLink>
            </li>
          </ul>
        </div>
      </div>
      <div class="meta mt-12 flex items-center justify-between border-t border-ink/10 pt-4">
        <span>{{ t('colophon.rights', { year }) }}</span>
        <a href="#top" class="hover:text-ink">{{ t('colophon.top') }} <FontAwesomeIcon :icon="faArrowUp" class="ml-1" /></a>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { faArrowUp } from '@fortawesome/free-solid-svg-icons'
import frauncesItalic from '@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2?url'
import frauncesNormal from '@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2?url'
import type { HeavndApp } from '~/utils/apps'
import archivoSala from '~/assets/fonts/archivo-sala.woff2?url'
import bricolageChoosd from '~/assets/fonts/bricolage-choosd.woff2?url'
import bricolageProgrsd from '~/assets/fonts/bricolage-progrsd.woff2?url'
import figtreeSala from '~/assets/fonts/figtree-sala.woff2?url'
import gabaritoSala from '~/assets/fonts/gabarito-sala.woff2?url'
import geistSala from '~/assets/fonts/geist-sala.woff2?url'
import instrumentProgrsd from '~/assets/fonts/instrument-progrsd.woff2?url'
import instrumentTogethrd from '~/assets/fonts/instrument-togethrd.woff2?url'
import unboundedSala from '~/assets/fonts/unbounded-sala.woff2?url'
import atkinsonSala from '~/assets/fonts/atkinson-sala.woff2?url'
import familjen from '~/assets/fonts/familjen-grotesk.woff2?url'
import frauncesPortada from '~/assets/fonts/fraunces.woff2?url'
import schibstedSala from '~/assets/fonts/schibsted-sala.woff2?url'

// Las del primer pantallazo de cada habitación: titular y texto.
const FUENTES_SALA: Record<HeavndApp['id'], string[]> = {
  repasd: [schibstedSala, atkinsonSala],
  meald: [gabaritoSala, figtreeSala],
  progrsd: [bricolageProgrsd, instrumentProgrsd],
  choosd: [bricolageChoosd],
  togethrd: [unboundedSala, instrumentTogethrd],
  simplfd: [archivoSala, geistSala],
}

const { restore, dark } = useTheme()
const route = useRoute()

// La portada tiene su propia cabecera (el panel de la semana), su pie y sus fuentes.
const home = computed(() => stripLocale(route.path) === '/')
// Las páginas de las apps, igual: cabecera propia y el pie de la portada.
const sala = computed(() => salaDe(stripLocale(route.path)))

// El HTML llega con tema SYSTEM; al montar se aplica el tema guardado. El idioma ya viene de la URL.
onMounted(restore)

// <html lang> según el idioma de la URL: buscadores, lectores de pantalla y separación de palabras.
useHead({
  htmlAttrs: { lang: locale },
  // La barra del navegador, del color de lo que tiene debajo: el papel o, en la portada, el lila de su panel.
  meta: [{ name: 'theme-color', content: () => sala.value ? HABITACIONES[sala.value].pared : home.value ? (dark.value ? '#201542' : '#a988f9') : (dark.value ? '#101012' : '#f6f5f2') }],
  // Los titulares (el LCP de cada página) van en Fraunces: precargar el subconjunto latino, redonda y
  // cursiva, evita el cambio de fuente tardío. Son los mismos ficheros con hash que referencia el CSS.
  // En la portada, las dos del primer pantallazo: el panel y el martes. En una habitación, las de su app.
  link: () => (sala.value ? FUENTES_SALA[sala.value] : home.value ? [familjen, frauncesPortada] : [frauncesNormal, frauncesItalic]).map(href => ({ rel: 'preload', as: 'font', type: 'font/woff2', href, crossorigin: 'anonymous' as const })),
})

const year = new Date().getFullYear()

/** Buzones de Heavnd: el general, el de datos personales (derechos RGPD) y el de avisos de seguridad (security.txt). */
const CONTACTS = [
  { key: 'contact', email: 'contact@heavnd.com' },
  { key: 'privacy', email: 'privacy@heavnd.com' },
  { key: 'security', email: 'security@heavnd.com' },
] as const

</script>
