// Fuentes de la portada, recortadas a las letras que usa cada una en los tres idiomas.
//
// Son siete familias: enteras pesarían más que el resto de la página. Las letras salen de los textos de
// `portada` en app/locales/*.ts, así que al cambiar un texto basta con volver a ejecutarlo. Corre solo en
// `npm install` y en `npm run build`; en desarrollo, tras cambiar un texto: npm run fonts.
//
// Escribe app/assets/fonts/<familia>.woff2 (fuera de git). Los @font-face están en assets/css/portada.css.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import subsetFont from 'subset-font'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const out = resolve(root, 'app/assets/fonts')

/** Los locales son TypeScript sin dependencias en ejecución (solo importan tipos): se leen quitando los tipos. */
async function portada(code) {
  const js = stripTypeScriptTypes(readFileSync(resolve(root, `app/locales/${code}.ts`), 'utf8'))
  return (await import(`data:text/javascript;base64,${Buffer.from(js).toString('base64')}`)).default.portada
}
const texts = await Promise.all(['es', 'en', 'ca'].map(portada))
const letters = value => typeof value === 'string' ? value : Object.values(value).map(letters).join('')
const day = (...ids) => texts.map(p => letters(p.abrir) + ids.map(id => letters(p.dias[id])).join('')).join('')

/** Nombres de las apps (salen de apps.ts, no de los textos) y cifras: van en todas. */
const COMMON = 'HeavndChoosdMealdTogethrdSimplfdProgrsdRepasd 0123456789.,·€?¿!¡’'

const FONTS = [
  // Panel de Heavnd, nombres de los días y casa y pie: con todas las letras de la portada.
  { name: 'familjen-grotesk', file: 'latin-wght', text: letters(texts) },
  { name: 'gabarito', file: 'latin-wght', text: letters(texts) + 'EspañolEnglishCatalà' },
  { name: 'fraunces', file: 'latin-opsz', text: day('mar') },
  { name: 'schibsted-grotesk', file: 'latin-wght', text: day('lun') + 'abcd' },
  { name: 'bricolage-grotesque', file: 'latin-opsz', text: day('mie', 'jue') },
  { name: 'unbounded', file: 'latin-wght', text: day('sab') },
  { name: 'archivo', file: 'latin-wdth', text: day('dom'), axes: { wdth: { min: 70, max: 75 } } },
]

mkdirSync(out, { recursive: true })
let total = 0
for (const { name, file, text, axes } of FONTS) {
  const source = readFileSync(resolve(root, `node_modules/@fontsource-variable/${name}/files/${name}-${file}-normal.woff2`))
  const subset = await subsetFont(source, COMMON + text, { targetFormat: 'woff2', variationAxes: axes })
  writeFileSync(resolve(out, `${name}.woff2`), subset)
  total += subset.length
}
console.log(`Fuentes de la portada: ${FONTS.length} familias, ${Math.round(total / 1024)} KB`)
