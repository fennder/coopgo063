import React, { useState, useEffect } from 'react';
import {
  Gift,
  Sparkles,
  PartyPopper,
  Sun,
  Flag,
  Palette,
  X,
  Leaf,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { ThemeId } from '../config/themes';

export function getThemeIcon(themeId: ThemeId, className = 'w-4 h-4') {
  switch (themeId) {
    case 'natal':
      return <Gift className={className} aria-hidden="true" />;
    case 'ano-novo':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'carnaval':
      return <PartyPopper className={className} aria-hidden="true" />;
    case 'semana-santa':
      return <Leaf className={className} aria-hidden="true" />;
    case 'tocantins':
      return <Sun className={className} aria-hidden="true" />;
    case 'proclamacao-republica':
      return <Flag className={className} aria-hidden="true" />;
    default:
      return <Palette className={className} aria-hidden="true" />;
  }
}

/**
 * Faixa fina temática aplicada na borda inferior do cabeçalho fixo.
 */
export function SeasonalRibbon() {
  const { activeThemeId } = useTheme();
  if (activeThemeId === 'default') return null;

  return (
    <div
      aria-hidden="true"
      className="seasonal-ribbon pointer-events-none absolute bottom-0 left-0 right-0 h-[3px]"
    />
  );
}

/**
 * Faixa comemorativa não-fixa no topo do conteúdo principal (não ocupa altura fixa no mobile).
 */
export function SeasonalGreetingBar() {
  const { activeThemeId, activeTheme, openModal, preference } = useTheme();
  const [dismissedFor, setDismissedFor] = useState<ThemeId | null>(null);

  useEffect(() => {
    setDismissedFor(null);
  }, [activeThemeId]);

  if (activeThemeId === 'default' || !activeTheme.greeting || dismissedFor === activeThemeId) {
    return null;
  }

  return (
    <div
      role="region"
      aria-label={`Mensagem temática: ${activeTheme.name}`}
      className="relative z-20 bg-brand-navy-light text-white border-b border-brand-green/25"
    >
      <div className="container mx-auto px-4 md:px-6 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-brand-green shrink-0">
            {getThemeIcon(activeThemeId, 'w-4 h-4')}
          </span>
          <p className="text-xs sm:text-sm text-gray-100 leading-snug truncate sm:whitespace-normal">
            <span className="font-bold text-brand-green">{activeTheme.name}</span>
            <span className="mx-1.5 text-white/40" aria-hidden="true">·</span>
            <span>{activeTheme.greeting}</span>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={openModal}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green hover:underline whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green rounded"
          >
            <span>{preference === 'auto' ? 'Tema automático' : 'Alterar tema'}</span>
          </button>
          <button
            type="button"
            onClick={() => setDismissedFor(activeThemeId)}
            aria-label="Fechar mensagem comemorativa"
            className="p-1.5 rounded-lg text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

const PARTICLE_INDICES = Array.from({ length: 14 }, (_, i) => i);

/**
 * Ambientação visual leve e não-bloqueante para cada data comemorativa.
 * Desabilitada automaticamente para usuários com prefers-reduced-motion.
 */
export function SeasonalAmbientOverlay() {
  const { activeThemeId } = useTheme();

  if (activeThemeId === 'default') return null;

  if (activeThemeId === 'natal') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {PARTICLE_INDICES.map((i) => (
          <span
            key={i}
            className={`seasonal-particle seasonal-particle-${i} ${
              i % 4 === 0 ? 'seasonal-snowflake-gold' : 'seasonal-snowflake'
            }`}
          />
        ))}
      </div>
    );
  }

  if (activeThemeId === 'ano-novo') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {PARTICLE_INDICES.map((i) => (
          <span
            key={i}
            className={`seasonal-sparkle seasonal-sparkle-${i}`}
          />
        ))}
      </div>
    );
  }

  if (activeThemeId === 'carnaval') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      >
        {PARTICLE_INDICES.map((i) => (
          <span
            key={i}
            className={`seasonal-particle seasonal-particle-${i} seasonal-confetti seasonal-confetti-${i % 4}`}
          />
        ))}
      </div>
    );
  }

  if (activeThemeId === 'semana-santa') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-48 z-20 seasonal-serenity-glow"
      />
    );
  }

  if (activeThemeId === 'tocantins') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-20 right-0 z-20 overflow-hidden w-40 h-40 sm:w-56 sm:h-56 opacity-20"
      >
        <svg viewBox="0 0 200 200" className="w-full h-full">
          <g transform="translate(160, 40)">
            {Array.from({ length: 16 }).map((_, idx) => (
              <polygon
                key={idx}
                points="0,-52 6,-22 -6,-22"
                fill="#FFC700"
                transform={`rotate(${idx * 22.5})`}
              />
            ))}
            <circle cx="0" cy="0" r="20" fill="#FFC700" />
          </g>
        </svg>
      </div>
    );
  }

  if (activeThemeId === 'proclamacao-republica') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed top-16 lg:top-20 right-0 z-20 w-28 h-28 overflow-hidden opacity-25"
      >
        <div className="seasonal-civic-corner w-44 h-4 -rotate-45 translate-x-6 translate-y-6" />
      </div>
    );
  }

  return null;
}
