'use client';

import { useState } from 'react';

interface ProductImageProps {
  category?: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const categoryGradients: Record<string, string> = {
  cafe: 'from-amber-800 via-amber-700 to-amber-900',
  the: 'from-emerald-700 via-emerald-600 to-emerald-800',
  patisserie: 'from-orange-400 via-amber-300 to-orange-500',
  sale: 'from-stone-500 via-stone-400 to-stone-600',
  merch: 'from-slate-700 via-slate-600 to-slate-800',
  default: 'from-[#004D3C] via-[#006B54] to-[#003D30]',
};

const categoryEmojis: Record<string, string> = {
  cafe: '☕',
  the: '🍵',
  patisserie: '🍰',
  sale: '🥐',
  merch: '👕',
  default: '✨',
};

export function ProductImage({ category = 'default', size = 'md', className = '' }: ProductImageProps) {
  const gradient = categoryGradients[category] || categoryGradients.default;
  const emoji = categoryEmojis[category] || categoryEmojis.default;

  const sizes = {
    sm: 'text-3xl',
    md: 'text-5xl',
    lg: 'text-7xl',
  };

  return (
    <div
      className={`bg-gradient-to-br ${gradient} flex items-center justify-center ${className}`}
    >
      <span className={`${sizes[size]} opacity-80 drop-shadow-lg`}>{emoji}</span>
    </div>
  );
}
