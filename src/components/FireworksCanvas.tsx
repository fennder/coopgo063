import React, { useEffect, useRef } from 'react';

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  alpha: number;
  decay: number;
  size: number;
  gravity: number;
}

const COLORS = [
  '#F2D06B', // Ouro champanhe
  '#FBBF24', // Âmbar dourado
  '#FFFFFF', // Prata brilhante
  '#F472B6', // Rosé festivo
  '#38BDF8', // Azul celeste
  '#6EF000', // Verde Coop63
];

export function FireworksCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    resize();
    window.addEventListener('resize', resize);

    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const launchRocket = () => {
      // Alterna lançamentos nas áreas superiores/laterais para manter o centro legível
      const lane = Math.random();
      const startX =
        lane < 0.42
          ? width * (0.08 + Math.random() * 0.25)
          : lane > 0.58
            ? width * (0.67 + Math.random() * 0.25)
            : width * (0.35 + Math.random() * 0.3);

      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      rockets.push({
        x: startX,
        y: height + 10,
        vx: (Math.random() - 0.5) * 2.2,
        vy: -(height * 0.0135 + Math.random() * 3.8),
        targetY: height * (0.14 + Math.random() * 0.26),
        color,
        trail: [],
      });
    };

    const explode = (x: number, y: number, primaryColor: string) => {
      const secondaryColor =
        Math.random() > 0.45
          ? COLORS[Math.floor(Math.random() * COLORS.length)]
          : primaryColor;
      const count = 46 + Math.floor(Math.random() * 24);
      const isRing = Math.random() > 0.72;

      for (let i = 0; i < count; i++) {
        const angle = isRing
          ? (i / count) * Math.PI * 2
          : Math.random() * Math.PI * 2;
        const speed = isRing
          ? 3.4 + Math.random() * 0.6
          : 1.2 + Math.random() * 4.4;

        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 3 === 0 ? secondaryColor : primaryColor,
          alpha: 0.95,
          decay: 0.012 + Math.random() * 0.012,
          size: 1.8 + Math.random() * 1.9,
          gravity: 0.045 + Math.random() * 0.025,
        });
      }

      // Clarão suave central
      sparks.push({
        x,
        y,
        vx: 0,
        vy: 0,
        color: '#FFFFFF',
        alpha: 0.75,
        decay: 0.06,
        size: 10,
        gravity: 0,
      });
    };

    // Salva inicial para efeito imediato ao abrir o tema Ano Novo
    const pendingTimeouts: number[] = [];
    const scheduleLaunch = (delayMs: number) => {
      const id = window.setTimeout(() => {
        const idx = pendingTimeouts.indexOf(id);
        if (idx !== -1) pendingTimeouts.splice(idx, 1);
        launchRocket();
      }, delayMs);
      pendingTimeouts.push(id);
    };

    launchRocket();
    scheduleLaunch(350);

    let lastLaunch = performance.now();
    let animId = 0;

    const tick = (now: number) => {
      // Apagamento suave mantendo transparência sobre o conteúdo da página
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.16)';
      ctx.fillRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'source-over';

      if (now - lastLaunch > 850 + Math.random() * 850) {
        launchRocket();
        if (Math.random() > 0.62) {
          scheduleLaunch(180);
        }
        lastLaunch = now;
      }

      // Atualiza foguetes subindo
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy *= 0.988;

        // Rastro luminoso do foguete
        for (let t = 0; t < r.trail.length; t++) {
          const p = r.trail[t];
          ctx.globalAlpha = (t / r.trail.length) * 0.55;
          ctx.fillStyle = '#FDE68A';
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.globalAlpha = 0.95;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.targetY || r.vy >= -0.8) {
          explode(r.x, r.y, r.color);
          rockets.splice(i, 1);
        }
      }

      // Atualiza faíscas das explosões
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + s.gravity;
        s.alpha -= s.decay;

        if (s.alpha <= 0) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = s.alpha * 0.85;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = window.requestAnimationFrame(tick);
    };

    animId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('resize', resize);
      window.cancelAnimationFrame(animId);
      pendingTimeouts.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 w-full h-full"
    />
  );
}
