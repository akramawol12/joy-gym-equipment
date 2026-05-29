/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect } from 'react';
import { TranslationDict, transEn, transAm } from './translations';

type Language = 'en' | 'am';

interface LanguageContextProps {
  language: Language;
  t: TranslationDict;
  setLanguage: (lang: Language) => void;
  showOverlay: boolean;
  setShowOverlay: (show: boolean) => void;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('joy_fitness_lang');
    return (saved === 'en' || saved === 'am') ? (saved as Language) : 'en';
  });

  const [showOverlay, setShowOverlay] = useState<boolean>(() => {
    const saved = localStorage.getItem('joy_fitness_lang');
    return !saved; // If no saved language, show the overlay splash screen
  });

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem('joy_fitness_lang', lang);
    setShowOverlay(false);
  };

  const t = language === 'am' ? transAm : transEn;

  return (
    <LanguageContext.Provider value={{ language, t, setLanguage, showOverlay, setShowOverlay }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
