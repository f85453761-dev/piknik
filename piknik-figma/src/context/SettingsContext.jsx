import React, { createContext, useContext, useEffect, useState } from 'react';
import translations from '../i18n/translations';

const SettingsContext = createContext(null);

// Tilni va rejimni brauzerda eslab qolish uchun kalitlar
const LANG_KEY = 'piknik-lang';
const THEME_KEY = 'piknik-theme';

// localStorage dan xavfsiz o'qish
function read(key, fallback, allowed) {
  try {
    const v = localStorage.getItem(key);
    return allowed.includes(v) ? v : fallback;
  } catch {
    return fallback;
  }
}

export function SettingsProvider({ children }) {
  // lang: 'uz' | 'ru' | 'en'   (boshlang'ich til: o'zbekcha)
  const [lang, setLang] = useState(() => read(LANG_KEY, 'uz', ['uz', 'ru', 'en']));
  // theme: 'light' (kunduzgi) | 'dark' (tungi)
  const [theme, setTheme] = useState(() => read(THEME_KEY, 'light', ['light', 'dark']));

  // Til o'zgarsa saqlaymiz va <html lang="..."> ni yangilaymiz
  useEffect(() => {
    localStorage.setItem(LANG_KEY, lang);
    document.documentElement.lang = lang;
  }, [lang]);

  // Rejim o'zgarsa <html data-theme="dark|light"> qo'yiladi (theme.css shunga qaraydi)
  useEffect(() => {
    localStorage.setItem(THEME_KEY, theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  // Tarjima funksiyasi: t('navHome'), o'zgaruvchili: t('promoRow', { p: 10 })
  const t = (key, vars) => {
    let text = translations[lang]?.[key] ?? translations.uz[key] ?? key;
    if (vars) {
      Object.keys(vars).forEach((k) => {
        text = text.replace(`{${k}}`, vars[k]);
      });
    }
    return text;
  };

  return (
    <SettingsContext.Provider value={{ lang, setLang, theme, toggleTheme, t }}>
      {children}
    </SettingsContext.Provider>
  );
}

// Boshqa komponentlarda: const { t, lang, theme } = useSettings();
export function useSettings() {
  return useContext(SettingsContext);
}
