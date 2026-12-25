import React, { useEffect, useRef } from 'react';

export type FlagKind = 'brasil' | 'tocantins' | 'palmas';

interface WavingFlagProps {
  flag: FlagKind;
  label: string;
  className?: string;
}

const FLAG_W = 360;
const FLAG_H = 252; // Proporção oficial 10:7

function drawSunRays(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  innerR: number,
  longR: number,
  shortR: number,
  points: number,
  color: string
) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = color;

  for (let i = 0; i < points; i++) {
    const angle = (i * Math.PI * 2) / points - Math.PI / 2;
    const isMajor = i % 2 === 0;
    const outerR = isMajor ? longR : shortR;
    const spread = isMajor ? 0.12 : 0.08;

    ctx.beginPath();
    ctx.moveTo(Math.cos(angle - spread) * innerR, Math.sin(angle - spread) * innerR);
    ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
    ctx.lineTo(Math.cos(angle + spread) * innerR, Math.sin(angle + spread) * innerR);
    ctx.closePath();
    ctx.fill();
  }

  ctx.beginPath();
  ctx.arc(0, 0, innerR * 0.96, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawBrazilFlag(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Campo verde oficial
  ctx.fillStyle = '#009C3B';
  ctx.fillRect(0, 0, w, h);

  // Losango amarelo
  const marginX = w * 0.085;
  const marginY = h * 0.121;
  ctx.fillStyle = '#FFDF00';
  ctx.beginPath();
  ctx.moveTo(w / 2, marginY);
  ctx.lineTo(w - marginX, h / 2);
  ctx.lineTo(w / 2, h - marginY);
  ctx.lineTo(marginX, h / 2);
  ctx.closePath();
  ctx.fill();

  // Círculo azul celeste
  const cx = w / 2;
  const cy = h / 2;
  const r = h * 0.25;
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  ctx.fillStyle = '#002776';
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);

  // Faixa branca arqueada
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = r * 0.17;
  ctx.beginPath();
  ctx.arc(cx - r * 0.48, cy + r * 1.98, r * 2.1, Math.PI * 1.32, Math.PI * 1.82);
  ctx.stroke();

  // Estrelas brancas estilizadas
  ctx.fillStyle = '#FFFFFF';
  const stars: Array<[number, number, number]> = [
    [0.14, -0.34, 0.04],
    [-0.55, 0.12, 0.036],
    [-0.38, 0.28, 0.03],
    [-0.18, 0.18, 0.032],
    [0.0, 0.44, 0.038],
    [0.12, 0.56, 0.03],
    [-0.1, 0.56, 0.026],
    [0.06, 0.68, 0.025],
    [0.34, 0.24, 0.036],
    [0.48, 0.36, 0.032],
    [0.62, 0.22, 0.03],
    [0.26, 0.48, 0.028],
    [0.46, 0.58, 0.026],
    [-0.44, 0.46, 0.028],
    [0.0, 0.79, 0.022],
  ];
  for (const [sx, sy, sr] of stars) {
    ctx.beginPath();
    ctx.arc(cx + sx * r, cy + sy * r, sr * r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawTocantinsFlag(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Fundo branco (faixa diagonal central)
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  // Triângulo superior esquerdo azul
  ctx.fillStyle = '#0057B8';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(w * 0.72, 0);
  ctx.lineTo(0, h * 0.72);
  ctx.closePath();
  ctx.fill();

  // Triângulo inferior direito amarelo-ouro
  ctx.fillStyle = '#FFC700';
  ctx.beginPath();
  ctx.moveTo(w, h);
  ctx.lineTo(w * 0.28, h);
  ctx.lineTo(w, h * 0.28);
  ctx.closePath();
  ctx.fill();

  // Sol estilizado de 24 pontas (8 maiores + 16 menores alternadas) no centro
  ctx.save();
  ctx.translate(w / 2, h / 2);
  ctx.fillStyle = '#FFC700';
  const totalRays = 24;
  const innerR = h * 0.145;
  for (let i = 0; i < totalRays; i++) {
    const angle = (i * Math.PI * 2) / totalRays - Math.PI / 2;
    const isMajor = i % 3 === 0;
    const outerR = isMajor ? h * 0.295 : h * 0.22;
    const spread = isMajor ? 0.11 : 0.075;
    ctx.beginPath();
    ctx.moveTo(Math.cos(angle - spread) * innerR, Math.sin(angle - spread) * innerR);
    ctx.lineTo(Math.cos(angle) * outerR, Math.sin(angle) * outerR);
    ctx.lineTo(Math.cos(angle + spread) * innerR, Math.sin(angle + spread) * innerR);
    ctx.closePath();
    ctx.fill();
  }
  ctx.beginPath();
  ctx.arc(0, 0, innerR * 0.94, 0, Math.PI * 2);
  ctx.fill();

  // Contorno sutil branco interno para destacar sobre a diagonal
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, innerR * 0.68, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();
}

function drawPalmasFlag(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Campo branco oficial (Lei Municipal nº 1.972/2013)
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, w, h);

  // Borda sutil para definição sobre fundos claros
  ctx.strokeStyle = 'rgba(10, 46, 110, 0.12)';
  ctx.lineWidth = 2;
  ctx.strokeRect(1, 1, w - 2, h - 2);

  // Duas faixas estreitas paralelas azuis (Rios Tocantins e Araguaia)
  ctx.fillStyle = '#0057B8';
  ctx.fillRect(0, h * 0.72, w, h * 0.068);
  ctx.fillRect(0, h * 0.835, w, h * 0.068);

  // Sol amarelo-ouro centralizado acima das faixas azuis (sede do Poder Estadual)
  drawSunRays(ctx, w / 2, h * 0.4, h * 0.155, h * 0.305, h * 0.235, 16, '#FFC700');

  // Núcleo dourado suave
  ctx.fillStyle = '#FFD84D';
  ctx.beginPath();
  ctx.arc(w / 2, h * 0.4, h * 0.105, 0, Math.PI * 2);
  ctx.fill();
}

export function WavingFlag({ flag, label, className = '' }: WavingFlagProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Offscreen canvas contendo a bandeira plana em alta resolução
    const source = document.createElement('canvas');
    source.width = FLAG_W;
    source.height = FLAG_H;
    const sCtx = source.getContext('2d');
    if (!sCtx) return;

    if (flag === 'brasil') drawBrazilFlag(sCtx, FLAG_W, FLAG_H);
    else if (flag === 'tocantins') drawTocantinsFlag(sCtx, FLAG_W, FLAG_H);
    else drawPalmasFlag(sCtx, FLAG_W, FLAG_H);

    const poleX = 16;
    const padY = 26;
    const totalW = FLAG_W + poleX + 24;
    const totalH = FLAG_H + padY * 2 + 34;

    canvas.width = totalW;
    canvas.height = totalH;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animId = 0;

    const renderFrame = (timeMs: number) => {
      const t = timeMs / 1000;
      ctx.clearRect(0, 0, totalW, totalH);

      // Mastro metálico com brilho
      const poleGrad = ctx.createLinearGradient(poleX - 4, 0, poleX + 4, 0);
      poleGrad.addColorStop(0, '#64748B');
      poleGrad.addColorStop(0.45, '#F1F5F9');
      poleGrad.addColorStop(1, '#334155');
      ctx.fillStyle = poleGrad;
      ctx.fillRect(poleX - 3.5, padY - 12, 7, FLAG_H + padY + 32);

      // Ponteira dourada no topo do mastro
      const finialGrad = ctx.createRadialGradient(poleX - 2, padY - 18, 1, poleX, padY - 15, 8);
      finialGrad.addColorStop(0, '#FEF08A');
      finialGrad.addColorStop(0.6, '#EAB308');
      finialGrad.addColorStop(1, '#854D0E');
      ctx.fillStyle = finialGrad;
      ctx.beginPath();
      ctx.arc(poleX, padY - 15, 7.5, 0, Math.PI * 2);
      ctx.fill();

      // Desenha a bandeira em fatias verticais simulando ondas de tecido ao vento
      const sliceW = 2;
      const amp = prefersReduced ? 0 : 12.5;
      const freq = 0.022;
      const speed = 3.9;

      for (let x = 0; x < FLAG_W; x += sliceW) {
        const progress = x / FLAG_W;
        const envelope = Math.pow(progress, 0.88);
        const phase = x * freq - t * speed;
        const secondaryWave = Math.sin(x * freq * 1.9 - t * speed * 1.35 + 1.1) * 0.25;
        const dy = (Math.sin(phase) + secondaryWave) * amp * envelope;

        // Pequena variação de perspectiva horizontal nas dobras
        const destX = poleX + 2 + x;
        const destY = padY + dy;

        ctx.drawImage(source, x, 0, sliceW, FLAG_H, destX, destY, sliceW + 0.5, FLAG_H);

        // Sombreamento e brilho especular de tecido flamejante
        if (!prefersReduced) {
          const slope = Math.cos(phase);
          if (slope > 0) {
            ctx.fillStyle = `rgba(255, 255, 255, ${slope * 0.18 * envelope})`;
            ctx.fillRect(destX, destY, sliceW + 0.5, FLAG_H);
          } else {
            ctx.fillStyle = `rgba(0, 0, 0, ${Math.abs(slope) * 0.2 * envelope})`;
            ctx.fillRect(destX, destY, sliceW + 0.5, FLAG_H);
          }
        }
      }

      if (!prefersReduced) {
        animId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(0);
    return () => {
      if (animId) window.cancelAnimationFrame(animId);
    };
  }, [flag]);

  return (
    <div
      className={`pointer-events-none select-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.28)] ${className}`}
      aria-label={label}
    >
      <canvas ref={canvasRef} className="w-full h-auto block" />
    </div>
  );
}
