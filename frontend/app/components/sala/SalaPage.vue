<template>
  <!-- La página de una app: su habitación a pantalla completa y, debajo, lo que hace con su propia interfaz. -->
  <div class="sala" :class="`sala-${app.id}`" :style="{ '--pared': sala.pared, '--r': sala.medidas[1] / sala.medidas[0], '--cx': sala.foco[0], '--cy': sala.foco[1], '--centro': sala.centro }">
    <div class="entrada">
      <section class="cuarto">
        <SalaFoto :id="app.id" class="foto" :sizes="SIZES" principal />
        <div class="fundido" aria-hidden="true" />
        <div class="cartel">
          <div class="barra">
            <NuxtLink :to="localePath('/')" class="marca"><PortadaGlifo :glyph="HEAVND_GLYPH" />Heavnd</NuxtLink>
            <div class="fichas">
              <LanguageMenu button-class="ficha"><span class="uppercase">{{ locale }}</span></LanguageMenu>
              <button type="button" class="ficha" :aria-label="t('portada.tema')" @click="toggle">
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" stroke-width="2.4" /><path d="M11 2A9 9 0 0 1 11 20Z" fill="currentColor" /></svg>
              </button>
            </div>
          </div>
          <h1><PortadaGlifo :glyph="app.glyph" />{{ app.name }}</h1>
          <p class="pregunta">{{ t(`portada.dias.${sala.dia}.titulo`) }}</p>
          <p class="promesa">{{ t(`product.${app.id}.headline`) }}</p>
          <div class="acciones">
            <a :href="withRef(app.page.signupUrl, app.id)" class="boton">{{ t('product.start') }}</a>
            <a :href="withRef(app.page.loginUrl, app.id)" class="enlace">{{ t('product.login') }}</a>
          </div>
        </div>
      </section>
    </div>

    <div class="dentro">
      <p class="problema">{{ t(`apps.${app.id}.problem`) }}</p>

      <!-- Lo que resuelve, con las pantallas de la app. -->
      <slot />

      <section class="resto" aria-labelledby="resto">
        <h2 id="resto">{{ t('product.featuresTitle') }}</h2>
        <dl class="funciones">
          <div v-for="f in app.page.features" :key="f">
            <dt>{{ t(`product.${app.id}.features.${f}.title`) }}</dt>
            <dd>{{ t(`product.${app.id}.features.${f}.text`) }}</dd>
          </div>
        </dl>
      </section>

      <section id="faq" class="resto preguntas" aria-labelledby="preguntas">
        <h2 id="preguntas">{{ t('product.faqTitle') }}</h2>
        <div>
          <details v-for="q in app.page.faq" :key="q">
            <summary>{{ t(`product.${app.id}.faq.${q}.q`) }}<span class="mas" aria-hidden="true" /></summary>
            <p>{{ t(`product.${app.id}.faq.${q}.a`) }}</p>
          </details>
        </div>
      </section>

      <!-- Casos de uso, guías y plantillas de la app: enlazado interno desde la página principal. -->
      <section v-if="guias.length" class="resto preguntas" aria-labelledby="guias">
        <h2 id="guias">{{ t('sub.more', { app: app.name }) }}</h2>
        <ul class="guias">
          <li v-for="guia in guias" :key="guia.id">
            <NuxtLink :to="pageLink(guia.id)"><strong>{{ guia.copy[locale].h1 }}</strong><span>{{ guia.copy[locale].description }}</span></NuxtLink>
          </li>
        </ul>
      </section>

      <section class="cierre">
        <h2>{{ t(`apps.${app.id}.quote`) }}</h2>
        <!-- Gratis con límites generosos y Pro, o gratis del todo. -->
        <div v-if="app.page.pro" class="planes">
          <div v-for="plan in (['free', 'pro'] as const)" :key="plan">
            <h3>{{ plan === 'free' ? `${t('product.freemium.freeName')}, 0 €` : `Pro, ${t('product.freemium.proPrice')}` }}</h3>
            <p v-if="plan === 'pro'">{{ t('product.freemium.soon') }}, {{ t('product.freemium.proYearly') }}</p>
            <ul><li v-for="k in app.page.freemium[plan]" :key="k">{{ t(`product.${app.id}.freemium.${plan}.${k}`) }}</li></ul>
          </div>
        </div>
        <div class="cierre-pie">
          <p v-if="app.page.pro"><strong>{{ t('product.freemium.headline') }}</strong> {{ t('product.freemium.promise') }}</p>
          <p v-else><strong>{{ t('product.pricingHeadline') }}</strong> {{ t('product.pricing.promise.text') }}</p>
          <div class="acciones">
            <a :href="withRef(app.page.signupUrl, app.id)" class="boton">{{ t('product.start') }}</a>
            <a :href="withRef(app.page.loginUrl, app.id)" class="enlace">{{ t('product.login') }}</a>
          </div>
        </div>
      </section>

      <SalaSiguiente :id="sala.siguiente" />
    </div>
  </div>
</template>

<script setup lang="ts">
import type { HeavndApp } from '~/utils/apps'

const props = defineProps<{ app: HeavndApp }>()
const sala = HABITACIONES[props.app.id]
const guias = computed(() => subpagesOf(props.app.id))
/** El mismo en la imagen y en su precarga: tienen que pedir el mismo archivo. */
const SIZES = props.app.id === 'togethrd' ? '(max-width: 820px) 260vw, 150vw' : '(max-width: 820px) 185vw, 100vw'
const { toggle } = useTheme()

useHead({
  htmlAttrs: { class: 'portada' },
  link: [{ rel: 'preload', as: 'image', type: 'image/webp', href: sala.imagen.grande, imagesrcset: srcsetDe(sala), imagesizes: SIZES, fetchpriority: 'high' }],
})
</script>

<style scoped>
.sala { background: var(--llegada); color: var(--tinta); font-family: var(--texto); transition: background .5s; }

/*
 * La habitación. La imagen se apoya abajo y la pared sigue por encima en su color, así que sirve para cualquier
 * proporción. --cx y --cy, el punto de la imagen al que entra la cámara (utils/salas.ts): en Repasd, el cuaderno abierto.
 */
.cuarto {
  --s: min(100vw / 1440, 100svh / 900);
  --w: max(100vw, 150svh);
  --h: calc(var(--w) * var(--r));
  --baja: calc(var(--h) * .1 + max(0px, var(--h) - 100svh) * .6);
  --izq: calc((100vw - var(--w)) / 2);
  position: relative; height: 100svh; min-height: 560px; overflow: clip; background: var(--pared); color: var(--pared-t);
}
.foto { left: var(--izq); bottom: calc(var(--baja) * -1); width: var(--w); transform-origin: calc(var(--cx) * 100%) calc(var(--cy) * 100%); }
.fundido { position: absolute; inset: 0; background: var(--llegada); opacity: 0; }
.cartel { position: relative; padding: calc(28 * var(--s)) max(24px, calc(48 * var(--s))); font-family: var(--titular); }
.barra { display: flex; align-items: center; justify-content: space-between; }
.marca { display: flex; align-items: center; gap: 10px; min-height: 46px; font-family: var(--font-hv); font-size: 24px; font-weight: 700; letter-spacing: -0.02em; }
.marca svg { width: 30px; height: 30px; }
.fichas { display: flex; gap: 8px; }
.fichas :deep(.ficha) { display: grid; place-items: center; min-width: 46px; height: 46px; border-radius: 14px; background: rgb(255 255 255 / .5); color: var(--pared-t); font-family: var(--font-hv); font-size: 16px; font-weight: 700; cursor: pointer; }
h1 { display: flex; align-items: center; gap: calc(12 * var(--s)); margin-top: calc(30 * var(--s)); font-size: max(24px, calc(34 * var(--s))); font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
h1 svg { width: 1.1em; height: 1.1em; }
.pregunta { margin-top: calc(20 * var(--s)); max-width: 8em; font-size: calc(118 * var(--s) * var(--k, 1)); line-height: var(--alto, .88); font-weight: var(--peso, 800); font-stretch: var(--estira, 100%); letter-spacing: var(--junta, -.055em); text-wrap: balance; }
.promesa { margin-top: calc(26 * var(--s)); max-width: 21em; font-family: var(--texto); font-size: max(18px, calc(25 * var(--s))); line-height: 1.3; text-wrap: balance; }
.acciones { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 28px; margin-top: calc(26 * var(--s, 1px)); font-family: var(--texto); font-size: 18px; }
.cuarto .boton { --boton: var(--pared-t); --boton-t: var(--pared); min-height: max(48px, calc(60 * var(--s))); }

.dentro { position: relative; }
.problema { padding: clamp(72px, 9vw, 130px) max(24px, 3.4vw); max-width: 1180px; color: var(--llegada-t); font-family: var(--titular); font-size: calc(clamp(24px, 2.9vw, 42px) * var(--k-texto, 1)); font-weight: 600; font-stretch: var(--estira, 100%); line-height: 1.22; letter-spacing: var(--junta-texto, -.025em); text-wrap: pretty; }

.resto { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 8fr); gap: 40px 48px; padding: clamp(64px, 7vw, 110px) max(24px, 3.4vw); background: var(--papel); }
.resto h2 { font-family: var(--titular); font-size: calc(clamp(32px, 3.4vw, 50px) * var(--k, 1)); font-weight: var(--peso, 800); font-stretch: var(--estira, 100%); letter-spacing: var(--junta, -.04em); line-height: 1.02; }
.funciones { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px 48px; }
dt { font-size: 18px; font-weight: 700; }
dd { margin-top: 2px; color: var(--suave); font-size: 17px; line-height: 1.4; text-wrap: pretty; }
.preguntas { padding-top: 0; }
details { border-top: 1.5px solid var(--filo); }
details:last-child { border-bottom: 1.5px solid var(--filo); }
summary { display: flex; align-items: center; justify-content: space-between; gap: 24px; min-height: 60px; padding: 14px 0; font-size: 19px; font-weight: 700; line-height: 1.25; list-style: none; cursor: pointer; }
summary::-webkit-details-marker { display: none; }
/* La burbuja de la hoja de respuestas: abierta, rellena. */
.mas { flex: none; width: 20px; height: 20px; border: 2px solid var(--tinta); border-radius: 50%; transition: background .15s; }
details[open] .mas { background: var(--tinta); }
details p { max-width: 40em; padding: 0 44px 22px 0; color: var(--suave); font-size: 17px; line-height: 1.5; }

.cierre { padding: clamp(80px, 10vw, 160px) max(24px, 3.4vw) clamp(56px, 6vw, 90px); background: var(--fuerte); color: var(--fuerte-t); transition: background .5s; }
.cierre h2 { max-width: 9.5em; font-family: var(--titular); font-size: calc(clamp(48px, 9vw, 150px) * var(--k, 1)); font-weight: var(--peso, 800); font-stretch: var(--estira, 100%); line-height: var(--alto, .9); letter-spacing: var(--junta, -.055em); text-wrap: balance; }
.cierre-pie { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 32px 64px; margin-top: clamp(40px, 6vw, 96px); }
.cierre-pie p { max-width: 34em; font-size: 18px; line-height: 1.45; }
.cierre-pie strong { display: block; font-family: var(--titular); font-size: calc(26px * var(--k-texto, 1)); font-weight: var(--peso, 800); font-stretch: var(--estira, 100%); letter-spacing: -.02em; }
.planes { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 40px 64px; margin-top: clamp(40px, 6vw, 90px); font-size: 17px; line-height: 1.4; }
.planes h3 { font-family: var(--titular); font-size: 30px; font-weight: 800; letter-spacing: -.03em; }
.planes ul { margin-top: 12px; }
.planes li { padding: 9px 0; border-top: 1.5px solid color-mix(in oklab, currentColor 22%, transparent); }
.guias { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 26px 48px; }
.guias strong { display: block; font-size: 20px; line-height: 1.25; text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1.5px; }
.guias span { display: block; margin-top: 6px; color: var(--suave); font-size: 17px; line-height: 1.4; }
.cierre .boton { --boton: var(--fuerte-t); --boton-t: var(--fuerte); }
.cierre .acciones { margin: 0; }

@media (max-width: 820px) {
  .cuarto { --s: 1px; --w: max(185vw, 74svh); --baja: calc(var(--h) * .06); --izq: calc(50vw - var(--w) * var(--centro)); min-height: 600px; }
  .cartel { padding: 12px 24px; }
  .marca { font-size: 21px; }
  .marca svg { width: 26px; height: 26px; }
  h1 { margin-top: clamp(14px, 4svh, 40px); font-size: 26px; }
  .pregunta { margin-top: 14px; font-size: calc(min(17vw, 9.4svh, 104px) * var(--k-movil, var(--k, 1))); }
  .promesa { margin-top: 16px; font-size: clamp(18px, 2.4svh, 26px); }
  .acciones { margin-top: 18px; gap: 4px 22px; }
  .boton { min-height: 54px; padding: 0 22px; font-size: 18px; }
  .resto { grid-template-columns: minmax(0, 1fr); gap: 28px; }
  .preguntas { padding-top: 0; }
}
@media (max-width: 700px) { .planes, .guias { grid-template-columns: minmax(0, 1fr); } }
@media (max-width: 560px) { .funciones { grid-template-columns: minmax(0, 1fr); gap: 20px; } }

/*
 * La azotea no tiene pared: el texto va en el cielo, entre las bombillas (acaban al 22 % de la imagen) y la jarra (empieza al 51 %).
 * Va atado a la imagen, y la imagen baja lo que haga falta para que quepa la barra.
 */
.sala-togethrd .cuarto { --alto-c: max(100svh, 560px); --w: max(150vw, 222svh); --baja: max(var(--h) * .165, var(--h) * .772 + 28 * var(--s) + 60px - var(--alto-c)); }
.sala-togethrd .cartel { text-align: center; }
.sala-togethrd h1, .sala-togethrd .cuarto .acciones { justify-content: center; }
.sala-togethrd h1 { margin-top: calc(var(--alto-c) + var(--baja) - var(--h) * .772 - 28 * var(--s) - 46px); }
.sala-togethrd .pregunta { margin-top: calc(16 * var(--s)); }
.sala-togethrd .promesa, .sala-togethrd .cuarto .acciones { margin-top: calc(20 * var(--s)); }
.sala-togethrd .pregunta, .sala-togethrd .promesa { max-width: none; margin-inline: auto; }
.sala-togethrd .promesa { max-width: 27em; }
@media (max-width: 820px) {
  .sala-togethrd .cuarto { --w: max(260vw, 104svh); --baja: max(var(--h) * .24, var(--h) + 258px - 100svh); }
  .sala-togethrd h1 { margin-top: clamp(10px, 3svh, 30px); }
  /* El cable de la lámpara baja por la derecha: el texto se queda a su izquierda. */
  .sala-simplfd .cartel > :is(.pregunta, .promesa, .acciones) { max-width: 74vw; }
}
@media (max-width: 380px) {
  .cuarto .acciones { gap: 4px 16px; font-size: 16px; }
  .cuarto .boton { padding: 0 16px; font-size: 16px; }
}

/*
 * Al bajar, la cámara entra en el cuaderno: la imagen crece hasta que su papel llena la pantalla y ese papel es ya el
 * fondo de la página. Solo CSS, atado al scroll: donde no hay animation-timeline, con movimiento reducido o en
 * pantallas muy bajas, la habitación se queda quieta y la página sigue debajo.
 */
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) and (min-height: 560px) {
    .entrada { height: 240svh; view-timeline: --entrada block; }
    .cuarto { position: sticky; top: 0; }
    .foto, .fundido, .cartel { animation-timeline: --entrada; animation-duration: auto; animation-timing-function: linear; animation-fill-mode: both; }
    .foto { animation-name: acerca; animation-range: contain 0% contain 100%; animation-timing-function: cubic-bezier(.55, 0, .85, .6); will-change: transform; }
    .cartel { animation-name: aparta; animation-range: contain 0% contain 26%; }
    .fundido { animation-name: funde; animation-range: contain 58% contain 80%; }
    /* El texto entra cuando el papel ya llena la pantalla, no después. */
    .dentro { margin-top: -45svh; }
  }
}
@keyframes acerca {
  to { transform: translate(calc(50vw - var(--izq) - var(--cx) * var(--w)), calc((1 - var(--cy)) * var(--h) - var(--baja) - 50svh)) scale(8); }
}
@keyframes aparta { 90% { opacity: 0; } to { opacity: 0; transform: translateY(-60px); visibility: hidden; } }
@keyframes funde { from { opacity: 0; } to { opacity: 1; } }
</style>
