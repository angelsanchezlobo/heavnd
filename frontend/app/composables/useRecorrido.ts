import type { Caja, Dia } from '~/utils/portada'

/** Lo que tarda la flecha «Ver la casa» en hacer el viaje sola. */
const VIAJE_MS = 3400

/**
 * Decide si hay viaje: pone la clase «viaje» en <html>, de la que cuelga el CSS de la pantalla fija. Sin ella (sin
 * JavaScript, con movimiento reducido o en pantallas demasiado bajas), la casa va debajo de la semana.
 * Corre en el <head>, antes de pintar, y otra vez si cambia el ancho. No mira los cambios de alto a propósito: en el
 * móvil, la barra del navegador se esconde al bajar y el modo no puede cambiar a mitad del viaje.
 */
const HAY_VIAJE = { alto: 560, altoEstrecho: 630 }
function decide() {
  document.documentElement.classList.toggle('viaje',
    !matchMedia('(prefers-reduced-motion: reduce)').matches && innerHeight >= (innerWidth > 820 ? HAY_VIAJE.alto : HAY_VIAJE.altoEstrecho))
}
/**
 * Lo mismo como script para el <head>. En texto y no con decide.toString(): el build de servidor cambia `document` por
 * undefined dentro de las funciones.
 */
export const DECIDE_VIAJE = `document.documentElement.classList.toggle('viaje',!matchMedia('(prefers-reduced-motion: reduce)').matches&&innerHeight>=(innerWidth>820?${HAY_VIAJE.alto}:${HAY_VIAJE.altoEstrecho}))`

const lim = (x: number) => Math.min(1, Math.max(0, x))
const tramo = (p: number, desde: number, hasta: number) => lim((p - desde) / (hasta - desde))
const suave = (x: number) => x * x * (3 - 2 * x)
const cubica = (x: number) => x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2

/**
 * El viaje de la semana a la casa. Todo sale del scroll, así que se puede parar y volver atrás: aquí se calcula el
 * progreso (0 a 1), se publica en variables CSS y se mueve la cámara, que es el viewBox del SVG de la casa.
 */
export function useRecorrido(dia: Ref<Dia>) {
  const recorrido = ref<HTMLElement>()
  const escenario = ref<HTMLElement>()
  const semanaInerte = ref(false)
  const casaInerte = ref(false)
  const viajando = ref(false)
  /** Fuentes e imágenes que no son del primer pantallazo: se piden en reposo o al primer scroll. */
  const cargado = ref(false)

  let activo = false
  let estrecho = false
  let ancho = 0
  let vw = 0
  let vh = 0
  let viaje = 1
  let pan = 0
  let final: [number, number, number] = [0, 0, 1]
  let cuadro = 0
  let anda = 0

  const plano = () => estrecho ? CASA_TORRE : CASA_ANCHA
  const svg = () => escenario.value?.querySelector(estrecho ? '.casa-torre' : '.casa-ancha')

  function mide() {
    if (!recorrido.value || !escenario.value) return
    if (window.innerWidth !== ancho) {
      ancho = window.innerWidth
      decide()
    }
    activo = document.documentElement.classList.contains('viaje')
    estrecho = window.matchMedia('(max-width: 820px)').matches
    vw = document.documentElement.clientWidth
    if (!activo) {
      quieto()
      return
    }
    vh = escenario.value.clientHeight
    // La torre no cabe entera: al terminar el viaje, la cámara baja por ella lo que falte.
    pan = estrecho ? Math.max(0, CASA_TORRE.alto * vw / CASA_TORRE.ancho - vh) : 0
    viaje = recorrido.value.offsetHeight - vh - pan
    if (estrecho) {
      final = [0, 0, CASA_TORRE.ancho]
      const panel = escenario.value.querySelector<HTMLElement>('.panel')!
      escenario.value.style.setProperty('--panel', `${panel.offsetHeight}px`)
    } else {
      const escala = Math.min(vw / 1440, vh / 850)
      const w = vw / escala
      final = [(1440 - w) / 2, 900 - vh / escala, w]
    }
    pinta()
  }

  /** Sin viaje: la casa entera, sin nada desactivado. */
  function quieto() {
    semanaInerte.value = casaInerte.value = viajando.value = false
    for (const [clase, p] of [['.casa-ancha', CASA_ANCHA], ['.casa-torre', CASA_TORRE]] as const) {
      escenario.value?.querySelector(clase)?.setAttribute('viewBox', `0 0 ${p.ancho} ${p.alto}`)
    }
  }

  /** Encuadre inicial: la habitación recortada a la proporción de la ventana y apoyada en su suelo. */
  function cuarto(): [number, number, number] {
    const [x, y, w, h]: Caja = plano().encuadre[dia.value]
    const proporcion = vw / vh
    const W = w / h > proporcion ? h * proporcion : w
    return [x + (w - W) * (dia.value === 'mar' && !estrecho ? 0.35 : 0.5), y + h - W / proporcion, W]
  }

  function pinta() {
    if (!activo || !escenario.value) return
    const y = window.scrollY
    const p = lim(y / viaje)
    const baja = lim((y - viaje) / Math.max(1, pan)) * pan
    viajando.value = p > 0
    semanaInerte.value = p > 0.3
    casaInerte.value = p < 0.9

    const variables = {
      '--crece': cubica(tramo(p, 0.02, 0.32)),
      '--fuera': suave(tramo(p, 0.02, 0.16)),
      '--sale': suave(tramo(p, 0.13, 0.29)),
      '--luz': suave(tramo(p, 0.27, 0.37)),
      '--titulo': suave(tramo(p, 0.84, 0.97)),
    }
    for (const [nombre, valor] of Object.entries(variables)) escenario.value.style.setProperty(nombre, valor.toFixed(4))
    escenario.value.style.setProperty('--baja', `${baja}px`)
    escenario.value.style.setProperty('--semana', p > 0.46 ? 'hidden' : 'visible')

    // El ancho del encuadre crece en exponencial y el desplazamiento sigue a ese ancho, no al tiempo: si no, la
    // cámara parece resbalar.
    const lejos = cubica(tramo(p, 0.46, 0.93))
    const [x0, y0, w0] = cuarto()
    const [x1, y1, w1] = final
    const cerca = w0 * (0.9 + 0.1 * suave(tramo(p, 0.3, 0.48)))
    const w = cerca * (w1 / cerca) ** lejos
    const u = Math.abs(w1 - w0) < 1 ? lejos : lim((w - w0) / (w1 - w0))
    const margen = Math.max(0, w0 - w)
    const x = x0 + margen / 2 + (x1 - x0) * u
    const arriba = y0 + margen * vh / vw + (y1 - y0) * u + baja * CASA_TORRE.ancho / vw
    svg()?.setAttribute('viewBox', `${x} ${arriba} ${w} ${w * vh / vw}`)
  }

  function alMover() {
    cargado.value = true
    cuadro ||= requestAnimationFrame(() => {
      cuadro = 0
      pinta()
    })
  }

  function para() {
    cancelAnimationFrame(anda)
    anda = 0
  }

  /** La flecha hace el recorrido sola. La rueda, un toque o una tecla la paran donde esté. */
  function verCasa(event?: MouseEvent) {
    // Sin viaje, #casa es un ancla normal. Con Ctrl o Cmd, que el navegador abra la pestaña.
    if (!activo || event?.ctrlKey || event?.metaKey || event?.shiftKey) return
    event?.preventDefault()
    para()
    cargado.value = true
    const desde = window.scrollY
    const inicio = performance.now()
    const paso = (ahora: number) => {
      const k = lim((ahora - inicio) / VIAJE_MS)
      const avance = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2
      window.scrollTo({ top: desde + (viaje - desde) * avance, behavior: 'instant' })
      anda = k < 1 ? requestAnimationFrame(paso) : 0
      if (!anda) llega()
    }
    anda = requestAnimationFrame(paso)
  }

  /** El foco pasa al titular de la casa: la semana, donde estaba, ha quedado inerte. */
  async function llega() {
    pinta()
    await nextTick()
    escenario.value?.querySelector<HTMLElement>('.casa h2')?.focus({ preventScroll: true })
  }

  function enReposo() {
    const pide = () => { cargado.value = true }
    if ('requestIdleCallback' in window) requestIdleCallback(pide, { timeout: 3000 })
    else setTimeout(pide, 1200)
  }

  const PARAN = ['wheel', 'touchstart', 'keydown'] as const
  let movimiento: MediaQueryList | undefined
  function cambiaMovimiento() {
    ancho = 0
    mide()
  }

  onMounted(() => {
    mide()
    movimiento = window.matchMedia('(prefers-reduced-motion: reduce)')
    movimiento.addEventListener('change', cambiaMovimiento)
    window.addEventListener('scroll', alMover, { passive: true })
    window.addEventListener('resize', mide)
    for (const tipo of PARAN) window.addEventListener(tipo, para, { passive: true })
    document.fonts?.ready.then(mide)
    if (document.readyState === 'complete') enReposo()
    else window.addEventListener('load', enReposo, { once: true })
  })

  onBeforeUnmount(() => {
    para()
    cancelAnimationFrame(cuadro)
    movimiento?.removeEventListener('change', cambiaMovimiento)
    window.removeEventListener('scroll', alMover)
    window.removeEventListener('resize', mide)
    window.removeEventListener('load', enReposo)
    for (const tipo of PARAN) window.removeEventListener(tipo, para)
    document.documentElement.classList.remove('viaje', 'cargado')
  })

  watch(dia, pinta)

  return { recorrido, escenario, semanaInerte, casaInerte, viajando, cargado, verCasa }
}
