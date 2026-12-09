import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { fr } from './fr';
import { en } from './en';
import type { LanguageCode, TranslationDictionary } from './types';

const STORAGE_KEY = 'sibico_language';

interface LanguageContextValue {
  readonly language: LanguageCode;
  readonly setLanguage: (lang: LanguageCode) => void;
  readonly t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function resolveInitialLanguage(): LanguageCode {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'fr') {
      return saved;
    }
  } catch {
    // Stockage local indisponible : repli sur le français par défaut
  }
  return 'fr';
}

export function LanguageProvider({ children }: { readonly children: ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(resolveInitialLanguage);

  const setLanguage = (nextLang: LanguageCode) => {
    setLanguageState(nextLang);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignorer si l'environnement restreint localStorage
    }
  };

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'fr';
  }, [language]);

  const value = useMemo<LanguageContextValue>(() => {
    return {
      language,
      setLanguage,
      t: language === 'en' ? en : fr,
    };
  }, [language]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
