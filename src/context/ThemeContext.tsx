import React, { createContext, useContext, useEffect, useState, useCallback, useMemo } from 'react';
import {
  ThemeId,
  ThemePreference,
  ThemeDefinition,
  THEME_MAP,
  OPEN_THEME_MODAL_EVENT,
  getStoredThemePreference,
  saveThemePreference,
  resolveAutoTheme,
} from '../config/themes';

interface ThemeContextValue {
  preference: ThemePreference;
  activeThemeId: ThemeId;
  autoThemeId: ThemeId;
  activeTheme: ThemeDefinition;
  setPreference: (pref: ThemePreference) => void;
  isModalOpen: boolean;
  openModal: () => void;
  closeModal: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [preference, setPreferenceState] = useState<ThemePreference>(() => getStoredThemePreference());
  const [autoThemeId, setAutoThemeId] = useState<ThemeId>(() => resolveAutoTheme(new Date()));
  const [isModalOpen, setIsModalOpen] = useState(false);

  const activeThemeId: ThemeId = preference === 'auto' ? autoThemeId : preference;
  const activeTheme = useMemo(() => THEME_MAP[activeThemeId], [activeThemeId]);

  const setPreference = useCallback((pref: ThemePreference) => {
    setPreferenceState(pref);
    saveThemePreference(pref);
  }, []);

  const openModal = useCallback(() => setIsModalOpen(true), []);
  const closeModal = useCallback(() => setIsModalOpen(false), []);

  // Aplica o data-theme no elemento raiz <html>
  useEffect(() => {
    const root = document.documentElement;
    if (activeThemeId === 'default') {
      root.removeAttribute('data-theme');
    } else {
      root.setAttribute('data-theme', activeThemeId);
    }

    // Atualiza meta theme-color para acompanhar a barra do navegador mobile
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', activeTheme.navyHex);
    }
  }, [activeThemeId, activeTheme.navyHex]);

  // Atualiza detecção automática caso a aba permaneça aberta na virada do dia
  useEffect(() => {
    const refreshAuto = () => {
      setAutoThemeId(resolveAutoTheme(new Date()));
    };

    const intervalId = window.setInterval(refreshAuto, 5 * 60 * 1000);
    window.addEventListener('focus', refreshAuto);
    document.addEventListener('visibilitychange', refreshAuto);

    return () => {
      window.clearInterval(intervalId);
      window.removeEventListener('focus', refreshAuto);
      document.removeEventListener('visibilitychange', refreshAuto);
    };
  }, []);

  // Permite abrir o seletor de temas via evento global (ex.: botão no rodapé)
  useEffect(() => {
    const handleOpen = () => setIsModalOpen(true);
    window.addEventListener(OPEN_THEME_MODAL_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_THEME_MODAL_EVENT, handleOpen);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      preference,
      activeThemeId,
      autoThemeId,
      activeTheme,
      setPreference,
      isModalOpen,
      openModal,
      closeModal,
    }),
    [preference, activeThemeId, autoThemeId, activeTheme, setPreference, isModalOpen, openModal, closeModal]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme deve ser usado dentro de ThemeProvider');
  }
  return ctx;
}
