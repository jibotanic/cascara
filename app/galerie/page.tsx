'use client';

import { useState } from 'react';
import { galleryImages, getGalleryByCategory } from '@/lib/data';

const categories = [
  { value: 'all', label: 'Tout' },
  { value: 'lieu', label: 'Le lieu' },
  { value: 'produits', label: 'Produits' },
  { value: 'communaute', label: 'Communauté' },
  { value: 'evenements', label: 'Events' },
];

export default function GaleriePage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const images = getGalleryByCategory(activeCategory);

  return (
    <div className="pb-4">
      {/* Header */}
      <section className="px-4 pt-4 pb-2">
        <h1 className="text-[34px] font-bold tracking-tight">Galerie</h1>
        <p className="text-[15px] text-[rgba(60,60,67,0.6)] mt-1">
          L&apos;univers Cascara en images
        </p>
      </section>

      {/* Filter Pills */}
      <section className="px-4 py-3 overflow-x-auto">
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`px-4 py-2 rounded-full text-[15px] font-medium whitespace-nowrap transition-all active:scale-95 ${
                activeCategory === cat.value
                  ? 'bg-[#004D3C] text-white'
                  : 'bg-white text-black'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid - iOS Photos style */}
      <section className="px-4">
        <div className="grid grid-cols-3 gap-0.5 rounded-xl overflow-hidden">
          {images.map((img) => (
            <div
              key={img.id}
              className="aspect-square bg-white flex items-center justify-center text-3xl active:opacity-80 transition-opacity cursor-pointer"
            >
              📷
            </div>
          ))}
        </div>
        {images.length === 0 && (
          <p className="text-center py-16 text-[rgba(60,60,67,0.6)] text-[17px]">
            Aucune image
          </p>
        )}
      </section>
    </div>
  );
}
