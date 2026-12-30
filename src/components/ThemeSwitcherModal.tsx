import React, { useEffect, useMemo } from 'react';
import { X, Check, CalendarClock, Palette } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import {
  THEME_DEFINITIONS,
  THEME_MAP,
  ThemePreference,
  getThemeDateRangeLabel,
} from '../config/themes';
import { getThemeIcon } from './SeasonalDecorations';

export function ThemeSwitcherModal() {
  const {
    preference,
    activeThemeId,
    autoThemeId,
    activeTheme,
    setPreference,
    isModalOpen,
    openModal,
    closeModal,
  } = useTheme();

  const today = useMemo(() => new Date(), []);
  const currentYear = today.getFullYear();
  const autoTheme = THEME_MAP[autoThemeId];

  useEffect(() => {
    if (!isModalOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen, closeModal]);

  const handleSelect = (next: ThemePreference) => {
    setPreference(next);
  };

  return (
    <>
      {/* Botão flutuante compacto no canto inferior esquerdo */}
      <button
        type="button"
        onClick={openModal}
        aria-label={`Alterar tema do site (atual: ${activeTheme.shortName})`}
        title={`Tema: ${activeTheme.shortName}${preference === 'auto' ? ' (automático)' : ''}`}
        className="fixed bottom-5 left-4 z-30 inline-flex items-center gap-2 min-h-[44px] px-3.5 py-2 rounded-full bg-brand-navy text-white border border-brand-green/50 shadow-lg hover:bg-brand-navy-light transition-transform active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green focus-visible:ring-offset-2"
      >
        <Palette className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline text-xs font-semibold whitespace-nowrap">
          {activeTheme.shortName}
        </span>
      </button>

      {/* Modal seletor de temas */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="theme-modal-title"
        >
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
            onClick={closeModal}
            aria-hidden="true"
          />

          {/* Painel */}
          <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white text-gray-900 shadow-2xl border border-gray-200">
            {/* Cabeçalho */}
            <div className="sticky top-0 z-10 bg-brand-navy text-white px-6 py-5 flex items-center justify-between gap-4 border-b border-brand-green/30">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-xl bg-brand-green/15 border border-brand-green/40 flex items-center justify-center text-brand-green shrink-0">
                  <Palette className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 id="theme-modal-title" className="text-lg font-extrabold leading-tight">
                    Temas Sazonais
                  </h2>
                  <p className="text-xs text-gray-300 mt-0.5">
                    Ative o modo automático ou escolha uma data comemorativa.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Fechar seletor de temas"
                className="p-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* Opção Automática */}
              <button
                type="button"
                onClick={() => handleSelect('auto')}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                  preference === 'auto'
                    ? 'border-brand-navy bg-brand-navy text-white shadow-md'
                    : 'border-gray-200 bg-gray-50 text-gray-900 hover:border-gray-300 hover:bg-gray-100'
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                      preference === 'auto'
                        ? 'bg-brand-green text-brand-navy'
                        : 'bg-white border border-gray-200 text-gray-700'
                    }`}
                  >
                    <CalendarClock className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span className="font-extrabold text-sm sm:text-base">
                        Automático (pela data de hoje)
                      </span>
                      {preference === 'auto' && (
                        <span className="text-xs font-semibold text-brand-green">
                          Ativo
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs sm:text-sm mt-1 leading-relaxed ${
                        preference === 'auto' ? 'text-gray-300' : 'text-gray-600'
                      }`}
                    >
                      Muda sozinho nas datas comemorativas e calcula Carnaval e Semana Santa a cada ano.
                      Hoje: <strong className={preference === 'auto' ? 'text-white' : 'text-gray-900'}>{autoTheme.name}</strong>.
                    </p>
                  </div>
                </div>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                    preference === 'auto'
                      ? 'bg-brand-green text-brand-navy'
                      : 'border border-gray-300 bg-white text-transparent'
                  }`}
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                </div>
              </button>

              {/* Divisor */}
              <div className="flex items-center gap-3">
                <div className="h-px bg-gray-200 flex-1" />
                <span className="text-xs font-semibold text-gray-500 whitespace-nowrap">
                  Ou escolha um tema manualmente
                </span>
                <div className="h-px bg-gray-200 flex-1" />
              </div>

              {/* Lista de temas pré-definidos */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {THEME_DEFINITIONS.map((theme) => {
                  const isSelected = preference === theme.id;
                  const isCurrentlyRendered = activeThemeId === theme.id;
                  const dateRange = getThemeDateRangeLabel(theme.id, currentYear, today);

                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelect(theme.id)}
                      className={`text-left p-4 rounded-2xl border transition-all flex flex-col gap-2.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green ${
                        isSelected
                          ? 'border-brand-navy bg-gray-50 ring-2 ring-brand-navy/15 shadow-sm'
                          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          <span className="text-gray-700 shrink-0">
                            {getThemeIcon(theme.id, 'w-4 h-4')}
                          </span>
                          <span className="font-bold text-sm text-gray-900 truncate">
                            {theme.name}
                          </span>
                        </div>
                        {isSelected ? (
                          <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-navy text-brand-green shrink-0">
                            <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          </span>
                        ) : isCurrentlyRendered ? (
                          <span className="text-[11px] font-semibold text-gray-500 whitespace-nowrap shrink-0">
                            Em uso
                          </span>
                        ) : null}
                      </div>

                      {/* Prévia de cores do tema (SVG para evitar estilos inline) */}
                      <svg
                        viewBox="0 0 120 12"
                        className="w-full h-3 rounded-md overflow-hidden border border-gray-200"
                        aria-hidden="true"
                        preserveAspectRatio="none"
                      >
                        <rect x="0" y="0" width="44" height="12" fill={theme.swatches[0]} />
                        <rect x="44" y="0" width="44" height="12" fill={theme.swatches[1]} />
                        <rect x="88" y="0" width="32" height="12" fill={theme.swatches[2]} />
                      </svg>

                      <div className="text-xs text-gray-600 leading-relaxed">
                        <p>{theme.description}</p>
                        <p className="mt-1 font-medium text-gray-500 tabular-nums">
                          {dateRange}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between gap-3 border-t border-gray-100">
                <p className="text-xs text-gray-500">
                  Preferência salva neste dispositivo.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 min-h-[42px] rounded-xl bg-brand-navy hover:bg-brand-navy-light text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
                >
                  Concluir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
