'use client';

import React, { useState } from 'react';
import { Share2, Check, MessageCircle } from 'lucide-react';

interface ShareOfferButtonProps {
  title: string;
  priceBRL: string;
  savings: number;
  gameID: string;
}

export function ShareOfferButton({ title, priceBRL, savings, gameID }: ShareOfferButtonProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/game/${gameID}`
      : `https://promocraft.netlify.app/game/${gameID}`;

  const text =
    savings > 0
      ? `🔥 ${title} por R$ ${priceBRL} (-${savings}% OFF) no PromoCraft!`
      : `🎮 Confira o menor preço de ${title} (R$ ${priceBRL}) no PromoCraft!`;

  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`${text} ${shareUrl}`)}`;

  function handleCopy() {
    navigator.clipboard.writeText(`${text} ${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  return (
    <div className="flex items-center gap-2">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-400 transition hover:bg-emerald-500 hover:text-zinc-950"
      >
        <MessageCircle className="h-3.5 w-3.5" />
        <span>WhatsApp</span>
      </a>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-800/80 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:border-emerald-500 hover:text-emerald-400"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
        <span>{copied ? 'Copiado!' : 'Copiar Link'}</span>
      </button>
    </div>
  );
}
