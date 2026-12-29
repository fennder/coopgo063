import { NewsCategory, NewsItem } from '../data/newsData';
import { trackEvent } from './analytics';

const PRODUCTION_ORIGIN = 'https://coop63.coop.br';

const CATEGORY_EMOJI: Record<NewsCategory, string> = {
  Comunicado: '📢',
  Motoristas: '🚘',
  Passageiros: '💚',
  Coop63: '🤝',
  Promoções: '🎁',
};

export type ShareCardVariant = 'og' | 'instagram_story' | 'instagram_feed';

export function getNewsCanonicalUrl(slug: string): string {
  return `${PRODUCTION_ORIGIN}/noticias/${slug}`;
}

export function getNewsOgImageUrl(slug: string): string {
  return `${PRODUCTION_ORIGIN}/og/noticias/${slug}.jpg`;
}

function getCategories(article: NewsItem): NewsCategory[] {
  return article.categories && article.categories.length > 0
    ? article.categories
    : [article.category];
}

export function buildWhatsAppShareText(article: NewsItem, includeSummary = true): string {
  const categories = getCategories(article);
  const emoji = CATEGORY_EMOJI[categories[0] ?? 'Coop63'] ?? '🚘';
  const catLabel = categories.join(' • ').toUpperCase();
  const url = getNewsCanonicalUrl(article.slug);

  const lines = [
    `${emoji} *${catLabel} | COOP63*`,
    '',
    `*${article.title}*`,
  ];

  if (includeSummary) {
    lines.push('', article.summary);
  }

  lines.push('', '👇 Confira na íntegra:', url);
  return lines.join('\n');
}

export function buildTelegramShareText(article: NewsItem, includeSummary = true): string {
  const categories = getCategories(article);
  const emoji = CATEGORY_EMOJI[categories[0] ?? 'Coop63'] ?? '🚘';
  const lines = [`${emoji} ${article.title}`];
  if (includeSummary) {
    lines.push('', article.summary);
  }
  return lines.join('\n');
}

export function buildInstagramCaption(article: NewsItem, includeSummary = true): string {
  const categories = getCategories(article);
  const emoji = CATEGORY_EMOJI[categories[0] ?? 'Coop63'] ?? '🚘';
  const url = getNewsCanonicalUrl(article.slug);

  const lines = [
    `${emoji} ${article.title}`,
  ];

  if (includeSummary) {
    lines.push('', article.summary);
  }

  lines.push(
    '',
    `📲 Leia a matéria completa em: ${url}`,
    '💬 Ou acesse pelo link na bio (@coop63.oficial)!',
    '',
    '#Coop63 #PalmasTO #Tocantins #MobilidadeCooperativa #Cooperativismo'
  );

  return lines.join('\n');
}

export function getWhatsAppShareUrl(article: NewsItem, includeSummary = true): string {
  return `https://wa.me/?text=${encodeURIComponent(buildWhatsAppShareText(article, includeSummary))}`;
}

export function getTelegramShareUrl(article: NewsItem, includeSummary = true): string {
  const url = getNewsCanonicalUrl(article.slug);
  const text = buildTelegramShareText(article, includeSummary);
  return `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
}

export function getFacebookShareUrl(article: NewsItem): string {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(getNewsCanonicalUrl(article.slug))}`;
}

export function getTwitterShareUrl(article: NewsItem): string {
  const url = getNewsCanonicalUrl(article.slug);
  return `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(article.title)}`;
}

export function getLinkedInShareUrl(article: NewsItem): string {
  return `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(getNewsCanonicalUrl(article.slug))}`;
}

export async function copyTextSafely(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback abaixo para ambientes restritos
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines: number
): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) {
        lines.push(current);
        current = word;
      } else {
        lines.push(word);
        current = '';
      }
      if (lines.length === maxLines) {
        let last = lines[maxLines - 1];
        while (last.length > 3 && ctx.measureText(`${last}…`).width > maxWidth) {
          last = last.slice(0, -1).trimEnd();
        }
        lines[maxLines - 1] = `${last}…`;
        return lines;
      }
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }
  return lines;
}

async function loadBitmap(src: string): Promise<ImageBitmap | null> {
  try {
    const response = await fetch(src);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await createImageBitmap(blob);
  } catch {
    return null;
  }
}

export async function renderBrandedCardBlob(
  article: NewsItem,
  variant: ShareCardVariant = 'instagram_story'
): Promise<{ blob: Blob; file: File; dataUrl: string } | null> {
  const width = variant === 'og' ? 1200 : 1080;
  const height = variant === 'og' ? 630 : variant === 'instagram_story' ? 1920 : 1350;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const [photoBitmap, logoBitmap] = await Promise.all([
    loadBitmap(article.image),
    loadBitmap('/logo-new-transparent.webp'),
  ]);

  // Fundo Navy Coop63 com brilho verde sutil
  ctx.fillStyle = '#0A0D14';
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(width * 0.85, height * 0.1, 40, width * 0.85, height * 0.1, width * 0.85);
  glow.addColorStop(0, 'rgba(110, 240, 0, 0.18)');
  glow.addColorStop(1, 'rgba(10, 13, 20, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const categories = getCategories(article);
  const categoryLabel = (categories[0] ?? 'COOP63').toUpperCase();

  if (variant === 'og') {
    // Card 1200x630
    if (logoBitmap) {
      const logoH = 34;
      const logoW = Math.round((logoBitmap.width / logoBitmap.height) * logoH);
      ctx.drawImage(logoBitmap, 52, 48, logoW, logoH);
    }

    ctx.font = '800 16px "Plus Jakarta Sans", system-ui, sans-serif';
    const catW = ctx.measureText(categoryLabel).width + 32;
    ctx.fillStyle = '#6EF000';
    drawRoundedRect(ctx, 258, 48, catW, 34, 17);
    ctx.fill();
    ctx.fillStyle = '#0A0D14';
    ctx.fillText(categoryLabel, 274, 71);

    ctx.fillStyle = '#1E293B';
    ctx.fillRect(52, 106, 574, 1);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 36px "Plus Jakarta Sans", system-ui, sans-serif';
    const titleLines = wrapCanvasText(ctx, article.title, 574, 4);
    titleLines.forEach((line, idx) => {
      ctx.fillText(line, 52, 166 + idx * 46);
    });

    const summaryY = Math.max(166 + titleLines.length * 46 + 24, 370);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = '500 20px "Plus Jakarta Sans", system-ui, sans-serif';
    const summaryLines = wrapCanvasText(ctx, article.summary, 574, 3);
    summaryLines.forEach((line, idx) => {
      ctx.fillText(line, 52, summaryY + idx * 28);
    });

    ctx.fillStyle = '#6EF000';
    drawRoundedRect(ctx, 52, 534, 246, 46, 23);
    ctx.fill();
    ctx.fillStyle = '#0A0D14';
    ctx.font = '800 17px "Plus Jakarta Sans", system-ui, sans-serif';
    ctx.fillText('Ler matéria completa →', 72, 563);

    if (photoBitmap) {
      const fx = 666;
      const fy = 44;
      const fw = 486;
      const fh = 542;
      ctx.save();
      drawRoundedRect(ctx, fx, fy, fw, fh, 24);
      ctx.clip();
      const isPortrait = photoBitmap.width / photoBitmap.height < 1.25;
      if (isPortrait) {
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(fx, fy, fw, fh);
        const scale = Math.min((fw - 24) / photoBitmap.width, (fh - 24) / photoBitmap.height);
        const dw = photoBitmap.width * scale;
        const dh = photoBitmap.height * scale;
        ctx.drawImage(photoBitmap, fx + (fw - dw) / 2, fy + (fh - dh) / 2, dw, dh);
      } else {
        const scale = Math.max(fw / photoBitmap.width, fh / photoBitmap.height);
        const dw = photoBitmap.width * scale;
        const dh = photoBitmap.height * scale;
        ctx.drawImage(photoBitmap, fx + (fw - dw) / 2, fy + (fh - dh) / 2, dw, dh);
      }
      ctx.restore();
      ctx.strokeStyle = 'rgba(110, 240, 0, 0.38)';
      ctx.lineWidth = 2;
      drawRoundedRect(ctx, fx, fy, fw, fh, 24);
      ctx.stroke();
    }

    ctx.fillStyle = '#6EF000';
    ctx.fillRect(0, height - 7, width, 7);
  } else {
    // Card Vertical para Instagram Story (1080x1920) ou Feed (1080x1350)
    const isStory = variant === 'instagram_story';
    const pad = 72;
    const contentW = width - pad * 2;
    const headerY = isStory ? 110 : 64;

    if (logoBitmap) {
      const logoH = 44;
      const logoW = Math.round((logoBitmap.width / logoBitmap.height) * logoH);
      ctx.drawImage(logoBitmap, pad, headerY, logoW, logoH);
    }

    ctx.font = '800 22px "Plus Jakarta Sans", system-ui, sans-serif';
    const catW = ctx.measureText(categoryLabel).width + 44;
    ctx.fillStyle = '#6EF000';
    drawRoundedRect(ctx, width - pad - catW, headerY, catW, 44, 22);
    ctx.fill();
    ctx.fillStyle = '#0A0D14';
    ctx.fillText(categoryLabel, width - pad - catW + 22, headerY + 30);

    // Quadro da imagem
    const imgY = headerY + 86;
    const imgH = isStory ? 840 : 540;
    if (photoBitmap) {
      ctx.save();
      drawRoundedRect(ctx, pad, imgY, contentW, imgH, 32);
      ctx.clip();

      ctx.fillStyle = '#0F172A';
      ctx.fillRect(pad, imgY, contentW, imgH);

      const isPortrait = photoBitmap.width / photoBitmap.height < 1.05;
      if (isPortrait) {
        // Fundo suave com a imagem + imagem principal inteira sem corte
        ctx.save();
        ctx.globalAlpha = 0.28;
        const bgScale = Math.max(contentW / photoBitmap.width, imgH / photoBitmap.height);
        const bw = photoBitmap.width * bgScale;
        const bh = photoBitmap.height * bgScale;
        ctx.drawImage(photoBitmap, pad + (contentW - bw) / 2, imgY + (imgH - bh) / 2, bw, bh);
        ctx.restore();

        const fgScale = Math.min((contentW - 36) / photoBitmap.width, (imgH - 36) / photoBitmap.height);
        const dw = photoBitmap.width * fgScale;
        const dh = photoBitmap.height * fgScale;
        ctx.drawImage(photoBitmap, pad + (contentW - dw) / 2, imgY + (imgH - dh) / 2, dw, dh);
      } else {
        const scale = Math.max(contentW / photoBitmap.width, imgH / photoBitmap.height);
        const dw = photoBitmap.width * scale;
        const dh = photoBitmap.height * scale;
        ctx.drawImage(photoBitmap, pad + (contentW - dw) / 2, imgY + (imgH - dh) / 2, dw, dh);
      }
      ctx.restore();

      ctx.strokeStyle = 'rgba(110, 240, 0, 0.45)';
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, pad, imgY, contentW, imgH, 32);
      ctx.stroke();
    }

    // Título em destaque
    const textStartY = imgY + imgH + (isStory ? 88 : 66);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = isStory
      ? '800 46px "Plus Jakarta Sans", system-ui, sans-serif'
      : '800 38px "Plus Jakarta Sans", system-ui, sans-serif';
    const titleLines = wrapCanvasText(ctx, article.title, contentW, isStory ? 4 : 3);
    const lineStep = isStory ? 60 : 48;
    titleLines.forEach((line, idx) => {
      ctx.fillText(line, pad, textStartY + idx * lineStep);
    });

    // Resumo
    const sumY = textStartY + titleLines.length * lineStep + (isStory ? 28 : 18);
    ctx.fillStyle = '#CBD5E1';
    ctx.font = isStory
      ? '500 28px "Plus Jakarta Sans", system-ui, sans-serif'
      : '500 24px "Plus Jakarta Sans", system-ui, sans-serif';
    const sumLines = wrapCanvasText(ctx, article.summary, contentW, isStory ? 4 : 3);
    const sumStep = isStory ? 40 : 34;
    sumLines.forEach((line, idx) => {
      ctx.fillText(line, pad, sumY + idx * sumStep);
    });

    // Faixa CTA inferior para Stories / Feed
    const footerY = height - (isStory ? 190 : 140);
    ctx.fillStyle = '#6EF000';
    drawRoundedRect(ctx, pad, footerY, contentW, 86, 43);
    ctx.fill();

    ctx.fillStyle = '#0A0D14';
    ctx.font = '800 26px "Plus Jakarta Sans", system-ui, sans-serif';
    const ctaMsg = 'Leia completa em coop63.coop.br  →';
    const ctaMsgW = ctx.measureText(ctaMsg).width;
    ctx.fillText(ctaMsg, pad + (contentW - ctaMsgW) / 2, footerY + 52);

    ctx.fillStyle = '#6EF000';
    ctx.fillRect(0, height - 10, width, 10);
  }

  photoBitmap?.close();
  logoBitmap?.close();

  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob((res) => resolve(res), 'image/jpeg', 0.9)
  );
  if (!blob) return null;

  const fileName =
    variant === 'og'
      ? `${article.slug}.jpg`
      : `${article.slug}-${variant === 'instagram_story' ? 'story' : 'feed'}.jpg`;
  const file = new File([blob], fileName, { type: 'image/jpeg' });
  const dataUrl = canvas.toDataURL('image/jpeg', 0.88);
  return { blob, file, dataUrl };
}

export type NativeShareResult = 'shared_with_image' | 'shared_native' | 'downloaded' | 'cancelled';

export async function shareWithImageOrFallback(
  article: NewsItem,
  variant: ShareCardVariant,
  captionText: string,
  placement: string
): Promise<NativeShareResult> {
  const rendered = await renderBrandedCardBlob(article, variant);
  const url = getNewsCanonicalUrl(article.slug);

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      if (
        rendered &&
        typeof navigator.canShare === 'function' &&
        navigator.canShare({ files: [rendered.file] })
      ) {
        await navigator.share({
          title: article.title,
          text: captionText,
          files: [rendered.file],
        });
        trackEvent('news_share', {
          method: `native_${variant}`,
          article_slug: article.slug,
          placement,
        });
        return 'shared_with_image';
      }

      await navigator.share({
        title: article.title,
        text: captionText,
        url,
      });
      trackEvent('news_share', {
        method: 'native',
        article_slug: article.slug,
        placement,
      });
      return 'shared_native';
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return 'cancelled';
      }
    }
  }

  if (rendered) {
    const a = document.createElement('a');
    a.href = rendered.dataUrl;
    a.download = rendered.file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    trackEvent('news_share', {
      method: `download_${variant}`,
      article_slug: article.slug,
      placement,
    });
    return 'downloaded';
  }

  return 'cancelled';
}
