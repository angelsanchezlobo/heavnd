// Genera las imágenes Open Graph (1200×630) de la portada y de cada app en public/og/.
// No forma parte del build: se ejecuta a mano cuando cambia un texto o un color, y las PNG se suben al repo.
//
//   node scripts/og-images.mjs
//
// Necesita Playwright con Chromium instalado en la máquina (no es dependencia del proyecto).
// Colores y glifos copiados de assets/css/main.css y utils/apps.ts: si cambian allí, cambian aquí.
// El subrayado del título es el acento (el pastel del icono) tal cual.
import { createRequire } from 'node:module'
import { mkdirSync, readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(import.meta.url)
const { chromium } = require('playwright')

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const fontDir = resolve(root, 'node_modules/@fontsource-variable/fraunces/files')
// En data URI, como las ilustraciones: Chromium no carga file:// en una página creada con setContent.
const woff2 = path => `data:font/woff2;base64,${readFileSync(path).toString('base64')}`
const font = name => woff2(resolve(fontDir, name))
// Ilustraciones del panel derecho (cuadradas, sin texto), una por tarjeta: scripts/og-art/<file>.webp.
// Van en data URI porque Chromium no carga imágenes file:// en una página creada con setContent.
const art = file => `data:image/webp;base64,${readFileSync(resolve(root, 'scripts/og-art', `${file}.webp`)).toString('base64')}`

const INK = '#111114'
const PAPER = '#f6f5f2'
const MUTED = '#6b6b73'
const BRAND = '#a988f9'
// Tinta de los glifos de los iconos (favicons de las apps y de Heavnd).
const ICON_INK = '#141019'

const APPS = {
  choosd: { name: 'Choosd', accent: '#93a9fc', icon: { bg: '#93a9fc', fill: ICON_INK }, glyph: 'M25.75 14.3A9.9 9.9 0 1 0 15.3 25.88V14.3ZM15.8 25.9V23.5C15.8 20.6 18.1 18.3 21.5 18.3H25.63A9.9 9.9 0 0 1 15.8 25.9Z' },
  meald: { name: 'Meald', accent: '#c1e5bc', icon: { bg: '#c1e5bc', fill: ICON_INK }, glyph: 'M5.7 6.6A10 8.7 0 0 1 15.7 15.3V25.4H5.7ZM26.3 6.6A10 8.7 0 0 0 16.3 15.3V25.4H26.3Z' },
  simplfd: { name: 'Simplfd', accent: '#85cece', icon: { bg: '#85cece', fill: ICON_INK }, glyph: 'M13.6 6.2H26C26 11.5 23.5 15.17 18.5 15.17H15.82V16.55L13.6 16.4A5.1 5.1 0 0 1 8.5 11.3A5.1 5.1 0 0 1 13.6 6.2ZM6.27 16.95H16.18V15.55H18.8A5.15 5.15 0 0 1 18.8 25.85H6.27Z' },
  progrsd: { name: 'Progrsd', accent: '#fcbb93', icon: { bg: '#fcbb93', fill: ICON_INK }, glyph: 'M7.64 6.31H19.4C23 6.31 25.37 9.1 25.37 11.7C25.37 15.1 23.6 18.63 20.6 18.63H12.89C9.61 18.63 8.01 20.02 7.64 21.66ZM7.64 25.63V23.69C8.01 21.45 10.01 19.76 12.89 19.76H18.17C17.61 23.05 15.45 25.63 12.25 25.63Z' },
  togethrd: { name: 'Togethrd', accent: '#fbbdd0', icon: { bg: '#fbbdd0', fill: ICON_INK }, glyph: 'M4.95 6.65H11.82A3.76 4 0 0 1 15.58 10.65V25.35H10.59V14.05A5.64 7.4 0 0 1 4.95 6.65ZM27.05 6.65H20.18A3.76 4 0 0 0 16.42 10.65V25.35H21.41V14.05A5.64 7.4 0 0 0 27.05 6.65Z' },
  repasd: { name: 'Repasd', accent: '#fbeba0', icon: { bg: '#fbeba0', fill: ICON_INK }, glyph: 'M7.22 6.04H18.93A5.86 5.86 0 0 1 18.93 17.77H14.51V25.96H7.22ZM15.22 18.36A9.56 7.6 0 0 1 24.78 25.96H15.22Z' },
}
const HEAVND_GLYPH = 'M6.9 6.75A8.5 8.5 0 0 1 15.4 15.25V25.25H6.9ZM25.1 6.75A9.25 9.25 0 0 0 25.1 25.25Z'

// Una tarjeta por página y por idioma: public/og/<file>.png en español y <file>-en.png / <file>-ca.png.
// Los textos son los de hero y tagline de cada locale, en versión corta para la tarjeta.
const CARDS = [
  {
    file: 'heavnd',
    week: true,
    label: 'Heavnd · heavnd.com',
    glyph: HEAVND_GLYPH,
    icon: { bg: '#a988f9', fill: ICON_INK },
    accent: BRAND,
    copy: {
      es: { title: 'Esta semana ya está decidida.', text: 'Seis apps gratis para qué comer, comprar, entrenar, estudiar y hacer.' },
      en: { title: 'This week is already decided.', text: 'Six free apps for what to eat, buy, train, study and do.' },
      ca: { title: 'Aquesta setmana ja està decidida.', text: 'Sis apps gratis per a què menjar, comprar, entrenar, estudiar i fer.' },
    },
  },
  {
    file: 'choosd',
    label: 'Choosd · heavnd.com',
    ...APPS.choosd,
    copy: {
      es: { title: 'Decide <em>qué comprar.</em>', text: 'Guarda productos de cualquier tienda, compáralos y elige sin pasarte del presupuesto.' },
      en: { title: 'Decide <em>what to buy.</em>', text: 'Save products from any shop, compare them and choose without going over budget.' },
      ca: { title: 'Decideix <em>què comprar.</em>', text: 'Desa productes de qualsevol botiga, compara’ls i tria sense passar-te del pressupost.' },
    },
  },
  {
    file: 'meald',
    label: 'Meald · heavnd.com',
    ...APPS.meald,
    copy: {
      es: { title: 'Planifica <em>qué comer.</em>', text: 'Tus recetas, tu plan semanal y tu lista de la compra con precios reales del súper.' },
      en: { title: 'Plan <em>what to eat.</em>', text: 'Your recipes, your weekly plan and your shopping list with real supermarket prices.' },
      ca: { title: 'Planifica <em>què menjar.</em>', text: 'Les teves receptes, el teu pla setmanal i la llista de la compra amb preus reals del súper.' },
    },
  },
  {
    file: 'togethrd',
    label: 'Togethrd · heavnd.com',
    ...APPS.togethrd,
    copy: {
      es: { title: 'Recuerda <em>qué hacer.</em>', text: 'Guarda restaurantes, planes y viajes, y no se os olvide ninguno.' },
      en: { title: 'Remember <em>what to do.</em>', text: 'Save restaurants, plans and trips, and never forget one.' },
      ca: { title: 'Recorda <em>què fer.</em>', text: 'Desa restaurants, plans i viatges, i que no se us n’oblidi cap.' },
    },
  },
  {
    file: 'simplfd',
    label: 'Simplfd · heavnd.com',
    ...APPS.simplfd,
    copy: {
      es: { title: 'Ordena <em>tu dinero.</em>', text: 'Tus gastos y los compartidos con el piso, la pareja o un viaje, sin conectar el banco.' },
      en: { title: 'Sort out <em>your money.</em>', text: 'Your spending and what you share with flatmates, a partner or a trip, without linking your bank.' },
      ca: { title: 'Endreça <em>els teus diners.</em>', text: 'Les teves despeses i les compartides amb el pis, la parella o un viatge, sense connectar el banc.' },
    },
  },
  {
    file: 'progrsd',
    label: 'Progrsd · heavnd.com',
    ...APPS.progrsd,
    copy: {
      es: { title: 'Entrena <em>hacia tu objetivo.</em>', text: 'Pega tu plan, entrena con cada serie ya rellena y mira cómo avanzas. Sin rachas ni ruido.' },
      en: { title: 'Train <em>toward your goal.</em>', text: 'Paste your plan, train with every set already filled in and see your progress. No streaks, no noise.' },
      ca: { title: 'Entrena <em>cap al teu objectiu.</em>', text: 'Enganxa el teu pla, entrena amb cada sèrie ja plena i mira com avances. Sense ratxes ni soroll.' },
    },
  },
  {
    file: 'repasd',
    label: 'Repasd · heavnd.com',
    ...APPS.repasd,
    copy: {
      es: { title: 'Repasa <em>lo que toca.</em>', text: 'Convierte tus tests en PDF, foto o Excel en práctica y repite lo que fallas.' },
      en: { title: 'Review <em>what’s due.</em>', text: 'Turn your tests in PDF, photo or Excel into practice and repeat what you get wrong.' },
      ca: { title: 'Repassa <em>el que toca.</em>', text: 'Converteix els teus tests en PDF, foto o Excel en pràctica i repeteix el que falles.' },
    },
  },
]

// El icono de cada app con los colores de su favicon (apps.ts → icon).
const icon = (glyph, { bg, fill }, size) =>
  `<svg viewBox="0 0 32 32" width="${size}" height="${size}"><rect width="32" height="32" rx="8" fill="${bg}"/><path d="${glyph}" fill="${fill}"/></svg>`

// La portada lleva su propia tarjeta: el panel lila y la semana en franjas, con el martes abierto (portada.css).
const DAYS = ['#fbeba0', '#bfe3a6', '#ffbb91', '#93a9fc', '#e2d8fe', '#fbbdd0', '#85cece']
const plate = `data:image/webp;base64,${readFileSync(resolve(root, 'app/assets/portada/plato.webp')).toString('base64')}`
const familjen = woff2(resolve(root, 'node_modules/@fontsource-variable/familjen-grotesk/files/familjen-grotesk-latin-wght-normal.woff2'))

function weekHtml(card) {
  const glyph = `<svg viewBox="5 5 22 22" width="38" height="38"><path d="${card.glyph}"/></svg>`
  const days = DAYS.map((color, i) => `<i style="background:${color};flex:${i === 1 ? 390 : 38}">${i === 1 ? `<img src="${plate}" alt="">` : ''}</i>`).join('')
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face { font-family: Familjen; src: url(${familjen}) format('woff2'); font-weight: 400 700; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 1200px; height: 630px; display: flex; background: ${BRAND}; color: ${ICON_INK}; font-family: Familjen, sans-serif; }
    .panel { width: 580px; padding: 52px 40px 52px 56px; display: flex; flex-direction: column; }
    .label { display: flex; align-items: center; gap: 14px; font-size: 32px; font-weight: 700; letter-spacing: -.02em; margin-bottom: auto; }
    h1 { font-size: 94px; line-height: .9; letter-spacing: -.055em; font-weight: 700; }
    p { margin-top: 28px; font-size: 27px; line-height: 1.3; }
    .week { flex: 1; display: flex; }
    i { position: relative; min-width: 0; overflow: hidden; }
    img { position: absolute; width: 370px; left: 50%; top: 50%; transform: translate(-50%, -50%); }
  </style></head><body><div class="panel"><div class="label">${glyph}Heavnd</div><h1>${card.title}</h1><p>${card.text}</p></div><div class="week">${days}</div></body></html>`
}

function html(card) {
  if (card.week) return weekHtml(card)
  const side = `<div class="panel"><img src="${art(card.file)}" alt=""></div>`
  return `<!doctype html><html><head><meta charset="utf-8"><style>
    @font-face { font-family: Fraunces; src: url(${font('fraunces-latin-opsz-normal.woff2')}) format('woff2'); font-weight: 100 900; }
    @font-face { font-family: Fraunces; font-style: italic; src: url(${font('fraunces-latin-opsz-italic.woff2')}) format('woff2'); font-weight: 100 900; }
    * { margin: 0; box-sizing: border-box; }
    body { width: 1200px; height: 630px; background: ${PAPER}; color: ${INK}; font-family: ui-sans-serif, system-ui, sans-serif;
      display: grid; grid-template-columns: 1fr 440px; gap: 56px; align-items: center; padding: 64px 72px; position: relative; }
    .label { display: flex; align-items: center; gap: 14px; font: 500 20px ui-monospace, Menlo, monospace; letter-spacing: .14em; text-transform: uppercase; color: ${MUTED}; }
    h1 { margin-top: 40px; font: 500 84px/0.98 Fraunces, serif; letter-spacing: -0.02em; }
    h1 em { font-style: italic; background: linear-gradient(transparent 68%, ${card.accent} 68%, ${card.accent} 88%, transparent 88%); }
    p { margin-top: 28px; font-size: 28px; line-height: 1.35; color: ${MUTED}; }
    /* Mismo lenguaje que la ilustración: contorno de tinta y sombra dura corta. */
    .panel { width: 440px; height: 440px; border: 4px solid ${INK}; border-radius: 36px; box-shadow: 10px 10px 0 ${INK}; overflow: hidden; }
    .panel img { width: 100%; height: 100%; object-fit: cover; }
    .bar { position: absolute; left: 0; right: 0; bottom: 0; height: 14px; background: ${card.accent}; }
  </style></head><body>
    <div>
      <div class="label">${icon(card.glyph, card.icon ?? { bg: INK, fill: card.accent }, 40)}${card.label}</div>
      <h1>${card.title}</h1>
      <p>${card.text}</p>
    </div>
    ${side}
    <div class="bar"></div>
  </body></html>`
}

const out = resolve(root, 'public/og')
mkdirSync(out, { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
for (const card of CARDS) {
  for (const [code, copy] of Object.entries(card.copy)) {
    const name = code === 'es' ? card.file : `${card.file}-${code}`
    await page.setContent(html({ ...card, ...copy }), { waitUntil: 'load' })
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: resolve(out, `${name}.png`) })
    console.log(`public/og/${name}.png`)
  }
}
await browser.close()
