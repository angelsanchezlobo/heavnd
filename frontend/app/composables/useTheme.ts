/** Misma clave que lee el script inline de nuxt.config para pintar el tema antes de montar Vue. */
export const THEME_STORAGE_KEY = 'heavnd-theme'

export type ThemePreference = 'SYSTEM' | 'LIGHT' | 'DARK'

const DARK_QUERY = '(prefers-color-scheme: dark)'

function readStored(): ThemePreference {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY)
    return value === 'LIGHT' || value === 'DARK' ? value : 'SYSTEM'
  } catch {
    return 'SYSTEM'
  }
}

/**
 * Preferencia de tema. Sin cuentas en la landing, solo se guarda en localStorage.
 * Empieza en SYSTEM para que el HTML prerenderizado y la hidratación coincidan; restore() lee la
 * preferencia guardada al montar (el script inline ya ha pintado el tema correcto antes).
 */
export function useTheme() {
  const preference = useState<ThemePreference>('theme:preference', () => 'SYSTEM')
  /** Lo que se ve. app.vue saca de aquí el color de la barra del navegador. */
  const dark = useState('theme:dark', () => false)

  function apply(value: ThemePreference) {
    dark.value = value === 'DARK' || (value === 'SYSTEM' && window.matchMedia(DARK_QUERY).matches)
    document.documentElement.classList.toggle('dark', dark.value)
  }

  function restore() {
    preference.value = readStored()
    apply(preference.value)
    window.matchMedia(DARK_QUERY).addEventListener('change', () => {
      if (preference.value === 'SYSTEM') apply('SYSTEM')
    })
  }

  function setPreference(value: ThemePreference) {
    preference.value = value
    try {
      localStorage.setItem(THEME_STORAGE_KEY, value)
    } catch {
      // Sin almacenamiento (modo privado): se aplica igual, solo que no se recuerda en este navegador.
    }
    apply(value)
  }

  /** Alterna claro y oscuro partiendo de lo que se ve, también si viene del sistema. */
  function toggle() {
    setPreference(dark.value ? 'LIGHT' : 'DARK')
  }

  return { preference, dark, restore, setPreference, toggle }
}
