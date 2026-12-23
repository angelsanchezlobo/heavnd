// Fuentes de la portada y de las habitaciones de las apps, recortadas a las letras que usa cada una en los tres idiomas.
//
// Son siete familias: enteras pesarían más que el resto de la página. Las letras salen de los textos de
// `portada`, `sala`, `product` y `apps` en app/locales/*.ts, así que al cambiar un texto basta con volver a ejecutarlo. Corre solo en
// `npm install` y en `npm run build`; en desarrollo, tras cambiar un texto: npm run fonts.
//
// Escribe app/assets/fonts/<familia>.woff2 (fuera de git). Los @font-face están en assets/css/portada.css y sala.css.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import subsetFont from 'subset-font'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'app/assets/fonts')

/** Los locales son TypeScript sin dependencias en ejecución (solo importan tipos): se leen quitando los tipos. */
async function locale(code) {
  const js = stripTypeScriptTypes(readFileSync(resolve(root, `app/locales/${code}.ts`), 'utf8'))
  return (await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)).default
}
const locales = await Promise.all(['es', 'en', 'ca'].map(locale))
const texts = locales.map(l => l.portada)
const letters = value => typeof value === 'string' ? value : Object.values(value).map(letters).join('')
const day = (...ids) => texts.map(p => letters(p.abrir) + ids.map(id => letters(p.dias[id])).join('')).join('')

/** Por las guías que enlaza la página, que tienen sus textos en app/content. */
const ALPHABET = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZáéíóúüñçàèòïÁÉÍÓÚÑÇ()«»“”'

/** Todo lo que se lee en la habitación de una app: su página, sus pantallas y lo común a todas. */
const room = id => locales.map(({ product, apps, sala, portada, sub }) =>
  letters([product[id], apps[id], sala[id], portada.dias, product.start, product.login, product.featuresTitle, product.faqTitle, product.pricingHeadline, product.pricing, product.freemium, sub])).join('') + ALPHABET

/** Nombres de las apps (salen de apps.ts, no de los textos) y cifras: van en todas. */
const COMMON = 'HeavndChoosdMealdTogethrdSimplfdProgrsdRepasd 0123456789.,·€?¿!¡’~×−+–→★✓%/:\u00A0'

const FONTS = [
  // Panel de Heavnd, nombres de los días y casa y pie: con todas las letras de la portada.
  { name: 'familjen-grotesk', file: 'latin-wght', text: letters(texts) },
  { name: 'gabarito', file: 'latin-wght', text: letters(texts) + letters(locales.map(l => l.sala.siguiente)) + 'EspañolEnglishCatalà' },
  { name: 'fraunces', file: 'latin-opsz', text: day('mar') },
  { name: 'schibsted-grotesk', file: 'latin-wght', text: day('lun') + 'abcd' },
  { name: 'bricolage-grotesque', file: 'latin-opsz', text: day('mie', 'jue') },
  { name: 'unbounded', file: 'latin-wght', text: day('sab') },
  { name: 'archivo', file: 'latin-wdth', text: day('dom'), axes: { wdth: { min: 70, max: 75 } } },
  // Habitación de Repasd: las tres de la app. Aparte de la del lunes, que solo lleva las letras de su escena.
  { name: 'schibsted-grotesk', file: 'latin-wght', text: room('repasd'), out: 'schibsted-sala' },
  { name: 'atkinson-hyperlegible-next', file: 'latin-wght', text: room('repasd') + 'abcd✓×', out: 'atkinson-sala' },
  { name: 'atkinson-hyperlegible-mono', file: 'latin-wght', text: room('repasd') + 'abcd✓×:', out: 'atkinson-mono-sala' },
  // Las demás, igual: titular y texto de cada app.
  { name: 'gabarito', file: 'latin-wght', text: room('meald'), out: 'gabarito-sala' },
  { name: 'figtree', file: 'latin-wght', text: room('meald'), out: 'figtree-sala' },
  { name: 'bricolage-grotesque', file: 'latin-opsz', text: room('progrsd'), out: 'bricolage-progrsd' },
  { name: 'instrument-sans', file: 'latin-wght', text: room('progrsd'), out: 'instrument-progrsd' },
  { name: 'bricolage-grotesque', file: 'latin-opsz', text: room('choosd'), out: 'bricolage-choosd' },
  { name: 'unbounded', file: 'latin-wght', text: room('togethrd'), out: 'unbounded-sala' },
  { name: 'instrument-sans', file: 'latin-wght', text: room('togethrd'), out: 'instrument-togethrd' },
  { name: 'archivo', file: 'latin-wdth', text: room('simplfd'), axes: { wdth: { min: 70, max: 75 } }, out: 'archivo-sala' },
  { name: 'geist', file: 'latin-wght', text: room('simplfd'), out: 'geist-sala' },
]

// DM Mono (horas y precios de Togethrd) no tiene versión variable: un solo peso.
FONTS.push({ source: 'node_modules/@fontsource/dm-mono/files/dm-mono-latin-400-normal.woff2', text: '', out: 'dm-mono-sala' })

mkdirSync(out, { recursive: true })
let total = 0
for (const { name, file, source: path = `node_modules/@fontsource-variable/${name}/files/${name}-${file}-normal.woff2`, text, axes, out: as = name } of FONTS) {
  const source = readFileSync(resolve(root, path))
  const subset = await subsetFont(source, COMMON + text, { targetFormat: 'woff2', variationAxes: axes })
  writeFileSync(resolve(out, `${as}.woff2`), subset)
  total += subset.length
}
console.log(`Fuentes de la portada y las habitaciones: ${FONTS.length} ficheros, ${Math.round(total / 1024)} KB`)
