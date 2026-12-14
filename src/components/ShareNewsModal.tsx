import React, { useEffect, useState } from 'react';
import {
  X,
  MessageCircle,
  Send,
  Instagram,
  Share2,
  Copy,
  Check,
  Download,
  ExternalLink,
  Link2,
  Sparkles,
} from 'lucide-react';
import { NewsItem } from '../data/newsData';
import { trackEvent } from '../utils/analytics';
import {
  buildInstagramCaption,
  buildTelegramShareText,
  buildWhatsAppShareText,
  copyTextSafely,
  getFacebookShareUrl,
  getLinkedInShareUrl,
  getNewsCanonicalUrl,
  getTelegramShareUrl,
  getTwitterShareUrl,
  getWhatsAppShareUrl,
  renderBrandedCardBlob,
  shareWithImageOrFallback,
} from '../utils/share';

type PlatformTab = 'whatsapp' | 'telegram' | 'instagram' | 'more';
type InstagramFormat = 'instagram_story' | 'instagram_feed';

interface ShareNewsModalProps {
  article: NewsItem;
  isOpen: boolean;
  onClose: () => void;
}

export function ShareNewsModal({ article, isOpen, onClose }: ShareNewsModalProps) {
  const [activeTab, setActiveTab] = useState<PlatformTab>('whatsapp');
  const [includeSummary, setIncludeSummary] = useState(true);
  const [instagramFormat, setInstagramFormat] = useState<InstagramFormat>('instagram_story');
  const [igPreviewUrl, setIgPreviewUrl] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const canonicalUrl = getNewsCanonicalUrl(article.slug);
  const categories = article.categories && article.categories.length > 0 ? article.categories : [article.category];
  const primaryCategory = (categories[0] ?? 'Coop63').toUpperCase();

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || activeTab !== 'instagram') return;

    let cancelled = false;
    setIsGenerating(true);

    renderBrandedCardBlob(article, instagramFormat).then((res) => {
      if (!cancelled) {
        setIgPreviewUrl(res?.dataUrl ?? null);
        setIsGenerating(false);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [isOpen, activeTab, instagramFormat, article]);

  if (!isOpen) return null;

  const markCopied = (key: string, label?: string) => {
    setCopiedKey(key);
    if (label) {
      setStatusMsg(label);
      window.setTimeout(() => setStatusMsg(null), 2600);
    }
    window.setTimeout(() => setCopiedKey((prev) => (prev === key ? null : prev)), 2400);
  };

  const handleCopy = async (text: string, key: string, method: string, feedback?: string) => {
    if (await copyTextSafely(text)) {
      trackEvent('news_share', {
        method,
        article_slug: article.slug,
        placement: 'share_modal',
      });
      markCopied(key, feedback);
    }
  };

  const handleDownloadInstagramCard = async () => {
    setIsGenerating(true);
    const rendered = await renderBrandedCardBlob(article, instagramFormat);
    setIsGenerating(false);
    if (!rendered) return;

    const a = document.createElement('a');
    a.href = rendered.dataUrl;
    a.download = rendered.file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    trackEvent('news_share', {
      method: `download_${instagramFormat}`,
      article_slug: article.slug,
      placement: 'share_modal',
    });
    setStatusMsg('Card baixado! Agora é só postar no Instagram.');
    window.setTimeout(() => setStatusMsg(null), 3000);
  };

  const handleShareNativeCard = async (variant: 'og' | InstagramFormat, caption: string) => {
    setIsGenerating(true);
    const result = await shareWithImageOrFallback(article, variant, caption, 'share_modal');
    setIsGenerating(false);
    if (result === 'downloaded') {
      setStatusMsg('Card salvo no dispositivo para você compartilhar!');
      window.setTimeout(() => setStatusMsg(null), 3000);
    } else if (result === 'shared_with_image' || result === 'shared_native') {
      setStatusMsg('Compartilhado com sucesso!');
      window.setTimeout(() => setStatusMsg(null), 2600);
    }
  };

  const renderEditorialLinkCardPreview = () => (
    <div className="rounded-xl overflow-hidden bg-brand-navy border border-brand-green/35 shadow-lg">
      <div className="grid grid-cols-12 gap-2.5 p-3 items-center bg-[radial-gradient(circle_at_top_right,rgba(110,240,0,0.16),transparent_60%)]">
        <div className="col-span-7 flex flex-col justify-between min-w-0">
          <div className="flex items-center gap-1.5 mb-2">
            <img src="/logo-new-transparent.webp" alt="Coop63" className="h-3.5 w-auto" />
            <span className="bg-brand-green text-brand-navy text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full">
              {primaryCategory}
            </span>
          </div>
          <h4 className="text-white font-extrabold text-xs sm:text-sm leading-snug line-clamp-2 mb-1">
            {article.title}
          </h4>
          <p className="text-slate-300 text-[10px] leading-relaxed line-clamp-2 mb-2">
            {article.summary}
          </p>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center bg-brand-green text-brand-navy text-[9px] font-black px-2.5 py-1 rounded-full">
              Ler matéria →
            </span>
            <span className="text-[9px] text-slate-400 truncate">coop63.coop.br</span>
          </div>
        </div>
        <div className="col-span-5">
          <div className="aspect-[4/4.3] rounded-lg overflow-hidden border border-brand-green/30 bg-slate-900">
            <img
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      <div className="h-1 bg-brand-green w-full" />
    </div>
  );

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="share-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[92vh]"
      >
        {/* Header */}
        <div className="bg-brand-navy px-5 sm:px-6 py-4 text-white flex items-center justify-between gap-4 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 rounded-2xl bg-brand-green/20 text-brand-green shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 id="share-modal-title" className="text-base sm:text-lg font-extrabold text-white">
                Compartilhar Notícia
              </h2>
              <p className="text-xs text-gray-300 truncate">
                Prévia interativa adaptada para cada rede social
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar janela de compartilhamento"
            className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Platform Tabs */}
        <div className="px-4 sm:px-6 pt-3 pb-2 bg-gray-50 border-b border-gray-200 flex gap-2 overflow-x-auto shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('whatsapp')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === 'whatsapp'
                ? 'bg-[#25D366] text-white shadow-sm'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-[#25D366]'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('telegram')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === 'telegram'
                ? 'bg-[#229ED9] text-white shadow-sm'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-[#229ED9]'
            }`}
          >
            <Send className="w-4 h-4" />
            <span>Telegram</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('instagram')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === 'instagram'
                ? 'bg-gradient-to-r from-[#E1306C] to-[#F77737] text-white shadow-sm'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-[#E1306C]'
            }`}
          >
            <Instagram className="w-4 h-4" />
            <span>Instagram</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('more')}
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
              activeTab === 'more'
                ? 'bg-brand-navy text-white shadow-sm'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-brand-navy'
            }`}
          >
            <Share2 className="w-4 h-4" />
            <span>Outras redes & Link</span>
          </button>
        </div>

        {/* Interactive Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {/* Option Toggle for Text Platforms */}
          {activeTab !== 'more' && (
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-600 bg-gray-50 px-3.5 py-2 rounded-xl border border-gray-200">
              <span className="font-semibold text-brand-navy">
                Personalizar conteúdo compartilhado:
              </span>
              <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={includeSummary}
                  onChange={(e) => setIncludeSummary(e.target.checked)}
                  className="rounded accent-brand-green w-4 h-4"
                />
                <span className="font-medium">Incluir resumo da matéria</span>
              </label>
            </div>
          )}

          {/* WHATSAPP TAB */}
          {activeTab === 'whatsapp' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#0B141A] p-4 sm:p-5 border border-gray-800 shadow-inner">
                <p className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-2.5">
                  Prévia no WhatsApp
                </p>
                <div className="ml-auto max-w-md rounded-2xl rounded-tr-sm bg-[#005C4B] p-2.5 text-white shadow-md space-y-2.5">
                  {renderEditorialLinkCardPreview()}
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-relaxed text-emerald-50">
                    {buildWhatsAppShareText(article, includeSummary)}
                  </pre>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={getWhatsAppShareUrl(article, includeSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('news_share', {
                      method: 'whatsapp',
                      article_slug: article.slug,
                      placement: 'share_modal',
                    })
                  }
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1EBE5D] text-white px-5 py-3 rounded-full font-extrabold text-sm shadow-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Enviar no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleShareNativeCard('og', buildWhatsAppShareText(article, includeSummary))
                  }
                  disabled={isGenerating}
                  className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-navy px-4 py-3 rounded-full font-extrabold text-sm shadow-sm transition-colors disabled:opacity-60"
                >
                  <Share2 className="w-4 h-4" />
                  <span>Enviar c/ Card</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      buildWhatsAppShareText(article, includeSummary),
                      'wa_msg',
                      'copy_whatsapp',
                      'Mensagem para WhatsApp copiada!'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-brand-navy px-4 py-3 rounded-full font-bold text-sm transition-colors"
                >
                  {copiedKey === 'wa_msg' ? (
                    <Check className="w-4 h-4 text-brand-green" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copiedKey === 'wa_msg' ? 'Copiado!' : 'Copiar texto'}</span>
                </button>
              </div>
            </div>
          )}

          {/* TELEGRAM TAB */}
          {activeTab === 'telegram' && (
            <div className="space-y-4">
              <div className="rounded-2xl bg-[#0F172A] p-4 sm:p-5 border border-slate-800 shadow-inner">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2.5">
                  Prévia no Telegram
                </p>
                <div className="max-w-md rounded-2xl bg-[#1E293B] p-3 text-white shadow-md space-y-2.5">
                  <pre className="whitespace-pre-wrap font-sans text-xs sm:text-[13px] leading-relaxed text-slate-100">
                    {buildTelegramShareText(article, includeSummary)}
                  </pre>
                  <p className="text-xs text-[#38BDF8] underline truncate">{canonicalUrl}</p>
                  <div className="border-l-2 border-brand-green pl-2.5 space-y-1.5">
                    <p className="text-[11px] font-bold text-brand-green">Coop63 Mobilidade Cooperativa</p>
                    {renderEditorialLinkCardPreview()}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <a
                  href={getTelegramShareUrl(article, includeSummary)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('news_share', {
                      method: 'telegram',
                      article_slug: article.slug,
                      placement: 'share_modal',
                    })
                  }
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-[#229ED9] hover:bg-[#1B8CC2] text-white px-5 py-3 rounded-full font-extrabold text-sm shadow-sm transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Enviar no Telegram</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `${buildTelegramShareText(article, includeSummary)}\n\n${canonicalUrl}`,
                      'tg_msg',
                      'copy_telegram',
                      'Texto para Telegram copiado!'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-brand-navy px-4 py-3 rounded-full font-bold text-sm transition-colors"
                >
                  {copiedKey === 'tg_msg' ? (
                    <Check className="w-4 h-4 text-brand-green" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copiedKey === 'tg_msg' ? 'Copiado!' : 'Copiar texto + link'}</span>
                </button>
              </div>
            </div>
          )}

          {/* INSTAGRAM TAB */}
          {activeTab === 'instagram' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-brand-navy">Formato do Card Visual:</span>
                <div className="inline-flex rounded-full bg-gray-100 p-1">
                  <button
                    type="button"
                    onClick={() => setInstagramFormat('instagram_story')}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      instagramFormat === 'instagram_story'
                        ? 'bg-brand-navy text-white'
                        : 'text-gray-600 hover:text-brand-navy'
                    }`}
                  >
                    Stories (9:16)
                  </button>
                  <button
                    type="button"
                    onClick={() => setInstagramFormat('instagram_feed')}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-colors ${
                      instagramFormat === 'instagram_feed'
                        ? 'bg-brand-navy text-white'
                        : 'text-gray-600 hover:text-brand-navy'
                    }`}
                  >
                    Feed / Direct (4:5)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-start">
                <div className="rounded-2xl bg-brand-navy p-3 flex items-center justify-center min-h-[240px] border border-gray-200">
                  {igPreviewUrl ? (
                    <img
                      src={igPreviewUrl}
                      alt="Prévia do card para Instagram"
                      className="max-h-72 w-auto rounded-xl shadow-lg object-contain"
                    />
                  ) : (
                    <span className="text-xs text-gray-300">Gerando card visual…</span>
                  )}
                </div>

                <div className="space-y-2.5">
                  <p className="text-xs font-bold text-brand-navy">
                    Legenda pronta para Instagram:
                  </p>
                  <pre className="whitespace-pre-wrap font-sans text-xs text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-200 max-h-52 overflow-y-auto leading-relaxed">
                    {buildInstagramCaption(article, includeSummary)}
                  </pre>
                  <p className="text-[11px] text-gray-500">
                    No Direct, cole o link direto para exibir a prévia clicável. Nos Stories, use o card + figurinha de Link!
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    handleShareNativeCard(
                      instagramFormat,
                      buildInstagramCaption(article, includeSummary)
                    )
                  }
                  disabled={isGenerating}
                  className="flex-1 min-w-[180px] inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#E1306C] to-[#F77737] hover:opacity-95 text-white px-5 py-3 rounded-full font-extrabold text-sm shadow-sm transition-opacity disabled:opacity-60"
                >
                  <Instagram className="w-4 h-4" />
                  <span>Compartilhar no Instagram</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadInstagramCard}
                  disabled={isGenerating}
                  className="inline-flex items-center justify-center gap-2 bg-brand-green hover:bg-brand-green-hover text-brand-navy px-4 py-3 rounded-full font-extrabold text-sm shadow-sm transition-colors disabled:opacity-60"
                >
                  <Download className="w-4 h-4" />
                  <span>Baixar Card</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      buildInstagramCaption(article, includeSummary),
                      'ig_caption',
                      'copy_instagram',
                      'Legenda + link para Instagram copiados!'
                    )
                  }
                  className="inline-flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-brand-navy px-4 py-3 rounded-full font-bold text-sm transition-colors"
                >
                  {copiedKey === 'ig_caption' ? (
                    <Check className="w-4 h-4 text-brand-green" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                  <span>{copiedKey === 'ig_caption' ? 'Copiada!' : 'Copiar legenda'}</span>
                </button>
              </div>
            </div>
          )}

          {/* MORE & DIRECT LINK TAB */}
          {activeTab === 'more' && (
            <div className="space-y-4">
              {renderEditorialLinkCardPreview()}

              <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-2xl p-2 pl-4">
                <Link2 className="w-4 h-4 text-brand-green shrink-0" />
                <input
                  type="text"
                  readOnly
                  value={canonicalUrl}
                  onFocus={(e) => e.currentTarget.select()}
                  className="w-full bg-transparent text-xs sm:text-sm font-medium text-brand-navy outline-none truncate"
                />
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(canonicalUrl, 'direct_url', 'copy_link', 'Link copiado!')
                  }
                  className="inline-flex items-center gap-1.5 bg-brand-green hover:bg-brand-green-hover text-brand-navy px-4 py-2 rounded-xl font-extrabold text-xs shrink-0 transition-colors"
                >
                  {copiedKey === 'direct_url' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'direct_url' ? 'Copiado!' : 'Copiar Link'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                <a
                  href={getFacebookShareUrl(article)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('news_share', {
                      method: 'facebook',
                      article_slug: article.slug,
                      placement: 'share_modal',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1877F2] hover:opacity-95 text-white font-bold text-xs sm:text-sm transition-opacity"
                >
                  <span>Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={getTwitterShareUrl(article)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('news_share', {
                      method: 'x_twitter',
                      article_slug: article.slug,
                      placement: 'share_modal',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-black hover:bg-neutral-800 text-white font-bold text-xs sm:text-sm transition-colors"
                >
                  <span>X / Twitter</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <a
                  href={getLinkedInShareUrl(article)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('news_share', {
                      method: 'linkedin',
                      article_slug: article.slug,
                      placement: 'share_modal',
                    })
                  }
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0A66C2] hover:opacity-95 text-white font-bold text-xs sm:text-sm transition-opacity"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {statusMsg && (
            <div className="text-center text-xs font-bold text-brand-navy bg-brand-green/15 border border-brand-green/40 rounded-xl py-2 px-3">
              {statusMsg}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
