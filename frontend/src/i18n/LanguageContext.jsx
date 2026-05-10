import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translations } from './translations'

const DEFAULT_LANGUAGE = 'fr'
const STORAGE_KEY = 'predinajah_language'

const LanguageContext = createContext(null)

function resolveLanguage(value) {
  return value === 'en' ? 'en' : 'fr'
}

function setDocumentLanguage(language) {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = language
  }
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_LANGUAGE
    return resolveLanguage(window.localStorage.getItem(STORAGE_KEY) || DEFAULT_LANGUAGE)
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language)
    window.localStorage.setItem('predinajah_language', language)
    setDocumentLanguage(language)
  }, [language])

  const value = useMemo(() => {
    const setLanguage = (nextLanguage) => {
      setLanguageState(resolveLanguage(nextLanguage))
    }

    const t = (path) => {
      const segments = path.split('.')
      let current = translations[language]

      for (const segment of segments) {
        current = current?.[segment]
      }

      if (current === undefined) {
        let fallback = translations.fr
        for (const segment of segments) {
          fallback = fallback?.[segment]
        }
        return fallback ?? path
      }

      return current
    }

    return { language, setLanguage, t, translations: translations[language] }
  }, [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}