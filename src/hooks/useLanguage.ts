import { useCallback, useEffect, useState } from 'react';
import type { Language } from '../data/types';

const LANGUAGE_STORAGE_KEY = 'blueprint-cv-lang';

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'en' || stored === 'id') {
      return stored;
    }
  } catch {
    // Ignore storage access errors in restricted browsing contexts
  }
  return 'en';
}

/**
 * Manages active EN | ID language state with safe `localStorage` persistence
 * and updates `<html lang="...">` whenever the selected language changes.
 */
export function useLanguage(): readonly [Language, (next: Language) => void] {
  const [language, setLanguageState] = useState<Language>(readInitialLanguage);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
    } catch {
      // Ignore storage write errors in private/restricted modes
    }
  }, []);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = language;
    }
  }, [language]);

  return [language, setLanguage] as const;
}
