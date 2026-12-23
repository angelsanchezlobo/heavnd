<template>
  <section class="franja" :class="[`dia-${dia}`, { abierta }]" :data-dia="dia">
    <button
      type="button" class="dia" :aria-label="nombre" :aria-expanded="abierta" :aria-disabled="abierta || undefined"
      :aria-controls="`escena-${dia}`" @click="$emit('abre')"
    >
      <span class="corto">{{ t(`portada.dias.${dia}.corto`) }}</span>
      <span class="largo">{{ t(`portada.dias.${dia}.largo`) }}</span>
      <PortadaGlifo v-if="datos" class="glifo" :glyph="datos.glyph" />
    </button>
    <div :id="`escena-${dia}`" class="escena">
      <h2 class="titulo">
        <template v-if="dia === 'vie'">
          <span class="solo-ancho">{{ t('portada.dias.vie.titulo') }}</span>
          <span class="solo-estrecho">{{ t('portada.dias.vie.tituloMovil') }}</span>
        </template>
        <template v-else>{{ t(`portada.dias.${dia}.titulo`) }}</template>
      </h2>
      <slot />
      <div class="pie">
        <p class="texto">
          <span v-if="dia !== 'vie'" :class="{ 'solo-ancho': MOVIL.includes(dia) }">{{ t(`portada.dias.${dia}.texto`) }}</span>
          <span v-if="MOVIL.includes(dia)" class="solo-estrecho">{{ t(`portada.dias.${dia}.textoMovil`) }}</span>
        </p>
        <a v-if="datos" :href="withRef(datos.url, 'home')" class="abrir">{{ t('portada.abrir', { app: datos.name }) }}</a>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const props = defineProps<{ dia: Dia, app?: HeavndApp['id'], abierta: boolean }>()
defineEmits<{ abre: [] }>()

/** Días cuyo texto cambia en pantallas estrechas. */
const MOVIL: Dia[] = ['mie', 'vie', 'sab']

const datos = computed(() => APPS.find(a => a.id === props.app))
const nombre = computed(() => `${t(`portada.dias.${props.dia}.largo`)}, ${datos.value?.name ?? t('portada.libre')}`)
</script>

<style scoped>
.franja { position: relative; flex: 72 1 0; min-width: 44px; overflow: hidden; background: var(--fondo); color: var(--tinta); transition: flex-grow .7s cubic-bezier(.7, 0, .15, 1), background .5s, color .5s; }
.abierta { flex-grow: 568; }
.dia-lun { --fondo: var(--color-lun); --tinta: var(--color-lun-t); --letra: var(--font-lun); }
.dia-mar { --fondo: var(--color-mar); --tinta: var(--color-mar-t); --letra: var(--font-mar); }
.dia-mie { --fondo: var(--color-mie); --tinta: var(--color-mie-t); --letra: var(--font-mie); }
.dia-jue { --fondo: var(--color-jue); --tinta: var(--color-jue-t); --letra: var(--font-mie); }
.dia-vie { --fondo: var(--color-vie); --tinta: var(--color-vie-t); --letra: var(--font-hv); }
.dia-sab { --fondo: var(--color-sab); --tinta: var(--color-sab-t); --letra: var(--font-sab); }
.dia-dom { --fondo: var(--color-dom); --tinta: var(--color-dom-t); --letra: var(--font-dom); font-stretch: 75%; }

/* Cerrada, el botón es la franja entera; abierta, se queda en el nombre del día, arriba a la izquierda. */
.dia { position: absolute; inset: 0; z-index: 1; width: 100%; cursor: pointer; font-size: max(14px, calc(19 * var(--u))); font-weight: 600; }
.dia:focus-visible { outline-offset: -6px; }
.corto { position: absolute; top: calc(36 * var(--u)); left: 0; right: 0; }
.largo { display: none; }
.glifo { position: absolute; bottom: calc(36 * var(--u)); left: 50%; width: calc(42 * var(--u)); height: calc(42 * var(--u)); margin-left: calc(-21 * var(--u)); transition: transform .25s; }
.dia:hover .glifo { transform: translateY(-10px); }
.abierta .dia { inset: calc(32 * var(--u)) auto auto calc(40 * var(--u)); width: auto; cursor: default; font-family: var(--letra); font-size: max(14px, calc(20 * var(--u))); line-height: 1.2; }
.abierta .corto, .abierta .glifo { display: none; }
.abierta .largo { display: inline; }
.abierta .dia:focus-visible { outline-offset: 3px; }

/* Cerrada no se pinta: ni sus imágenes ni sus fuentes se piden hasta abrirla (o hasta el reposo). */
.escena { position: absolute; inset: 0 auto 0 0; display: none; flex-direction: column; width: var(--esc); padding: calc(74 * var(--u)) calc(40 * var(--u)) calc(40 * var(--u)); font-family: var(--letra); opacity: 0; transition: opacity .35s, display .35s allow-discrete; }
.abierta .escena { display: flex; opacity: 1; }
@starting-style { .abierta .escena { opacity: 0; } }

.titulo { font-size: calc(72 * var(--u)); line-height: .92; letter-spacing: -0.05em; font-weight: 700; white-space: pre-line; }
.pie { position: relative; display: flex; align-items: flex-end; justify-content: space-between; gap: calc(20 * var(--u)); margin-top: auto; }
.texto { font-size: max(14px, calc(21 * var(--u))); line-height: 1.3; white-space: pre-line; }
.abrir { display: inline-flex; align-items: center; min-height: max(44px, calc(48 * var(--u))); font-size: max(14px, calc(20 * var(--u))); font-weight: 700; white-space: nowrap; text-decoration: underline; text-underline-offset: .15em; }
.solo-estrecho { display: none; }

.dia-lun .titulo { font-size: calc(66 * var(--u)); line-height: .95; letter-spacing: -0.045em; font-weight: 800; }
.dia-lun .pie { margin: auto calc(-40 * var(--u)) calc(-40 * var(--u)); padding: calc(22 * var(--u)) calc(40 * var(--u)) calc(34 * var(--u)); background: var(--fondo); transition: background .5s; }
.dia-mar .titulo { font-size: calc(74 * var(--u)); line-height: .95; letter-spacing: -0.045em; font-weight: 500; }
.dia-mar .texto { padding: calc(14 * var(--u)) calc(20 * var(--u)) calc(16 * var(--u)); background: #fffaf0; color: #23261f; font-size: max(14px, calc(23 * var(--u))); line-height: 1.25; font-weight: 500; }
.dia-mar .abrir { font-weight: 600; }
.dia-jue .titulo { font-weight: 800; }
.dia-sab .titulo { position: relative; font-size: calc(46 * var(--u)); line-height: 1.05; font-weight: 600; }
.dia-sab .texto { font-size: max(14px, calc(16 * var(--u))); line-height: 1.5; }
.dia-sab .abrir { font-size: max(14px, calc(15 * var(--u))); font-weight: 600; }
.dia-dom .titulo { font-size: calc(84 * var(--u)); line-height: .9; letter-spacing: -0.03em; font-weight: 800; font-stretch: 70%; }
.dia-dom .texto { font-size: max(14px, calc(23 * var(--u))); }
@media (max-width: 1240px) { .dia-mar .titulo { font-size: calc(62 * var(--u)); } }
/* «What’s for dinner?» es el más largo de los tres: a lo que dé la franja, para que no baje al plato. */
@media (min-width: 821px) { .dia-mar .titulo:lang(en) { font-size: min(74 * var(--u), (var(--esc) - 80 * var(--u)) / 8.1); white-space: nowrap; } }
/* El miércoles, el texto va bajo el título y el enlace, sobre el último peldaño. */
@media (min-width: 821px) and (scripting: enabled) {
  .dia-mie .pie { display: contents; }
  .dia-mie .texto { order: -1; margin-top: calc(26 * var(--u)); font-size: max(14px, calc(22 * var(--u))); }
  .dia-mie .titulo { order: -2; }
  .dia-mie .abrir { position: relative; align-self: flex-end; width: calc(var(--esc) * .2217); margin: auto calc(-40 * var(--u)) 0 0; padding-left: min(18 * var(--u), var(--esc) * .2217 - 58px); color: #fff; line-height: 1.2; white-space: normal; }
}

@media (max-width: 820px), (scripting: none) {
  .solo-ancho { display: none; }
  .solo-estrecho { display: inline; }
  .franja { display: flex; flex: 0 0 var(--fila); flex-direction: column; transition: flex-grow .5s cubic-bezier(.7, 0, .15, 1), min-height .5s cubic-bezier(.7, 0, .15, 1), background .5s, color .5s; min-height: var(--fila); }
  .abierta { flex-grow: 1; min-height: calc(var(--fila) + 200 * var(--u)); }
  .dia, .abierta .dia { position: relative; inset: auto; flex: none; display: flex; align-items: center; justify-content: space-between; width: 100%; height: var(--fila); padding: 0 calc(24 * var(--u)); font-family: var(--font-hv); font-size: calc(18 * var(--u)); font-stretch: normal; }
  .dia:focus-visible, .abierta .dia:focus-visible { outline-offset: -4px; }
  .corto { display: none; }
  .largo { display: inline; }
  .glifo, .abierta .glifo { position: static; display: block; width: calc(24 * var(--u)); height: calc(24 * var(--u)); margin: 0; }
  .dia:hover .glifo { transform: none; }

  .escena { position: relative; inset: auto; flex: 1 0 auto; width: auto; min-height: calc(200 * var(--u)); padding: calc(4 * var(--u)) calc(24 * var(--u)) calc(12 * var(--u)); }
  .franja .titulo { position: relative; z-index: 1; font-size: calc(32 * var(--u)); line-height: 1; letter-spacing: -0.045em; font-weight: 700; white-space: nowrap; }
  .franja .pie { display: block; width: calc(162 * var(--u)); margin: auto 0 0; padding: 0; background: none; }
  .franja .texto { margin: 0; padding: 0; background: none; color: inherit; font-size: calc(17 * var(--u)); line-height: 1.3; font-weight: 400; white-space: normal; }
  .franja .abrir { min-height: 46px; font-size: calc(16 * var(--u)); font-weight: 700; }
  .dia-mar .titulo { font-size: calc(40 * var(--u)); font-weight: 500; }
  .dia-mar .pie { width: calc(130 * var(--u)); }
  .dia-jue .titulo { font-size: calc(34 * var(--u)); }
  .dia-sab .titulo { font-size: calc(28 * var(--u)); }
  .dia-sab .texto, .dia-sab .abrir { font-size: calc(14 * var(--u)); }
  .dia-dom .titulo { font-size: calc(42 * var(--u)); font-stretch: 72%; }
}
@media (max-width: 820px) and (max-height: 770px) {
  .abierta { min-height: calc(var(--fila) + 180px); }
  .escena { min-height: 180px; padding-bottom: 4px; }
  .franja .abrir { min-height: 44px; }
}

/* Sin JavaScript no se puede abrir un día: van los siete abiertos, en lista. */
@media (scripting: none) {
  .franja { flex: none; }
  .escena { display: flex; opacity: 1; width: 100%; max-width: 560px; min-height: 274px; }
  .dia { cursor: default; }
}
@media (prefers-reduced-motion: reduce) {
  .franja, .escena, .glifo { transition: none; }
}

.viajando .franja, .viajando .escena { transition: none; }
.viajando .franja:not(.abierta) { flex-grow: calc(72 * (1 - var(--crece)) + .0001); min-width: calc(44px * (1 - var(--crece))); }
.viajando .dia { opacity: calc(1 - var(--fuera)); }
.viajando .abierta .escena { opacity: calc(1 - var(--sale)); transform: translate(calc(var(--crece) * (50vw - var(--esc) / 2)), calc(var(--sale) * 16svh)) scale(calc(1 - var(--sale) * .5)); }
@media (max-width: 820px) {
  .viajando .franja:not(.abierta) { flex: 0 0 calc(var(--fila) * (1 - var(--crece))); min-height: 0; }
  /* La escena conserva su alto mientras la franja crece. */
  .viajando .abierta .escena { flex: none; height: calc(100svh - var(--panel) - 7 * var(--fila)); transform: translateY(calc(var(--sale) * 16svh)) scale(calc(1 - var(--sale) * .5)); }
}
</style>
