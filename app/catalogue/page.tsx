'use client';

import { useState, useMemo } from 'react';
import { ProductCard } from '@/components/products';
import { Button } from '@/components/ui';
import { products } from '@/lib/data';
import { ProductCategory } from '@/lib/types';

const categories: { value: ProductCategory | 'all'; label: string; icon: string }[] = [
  { value: 'all', label: 'Tout', icon: '✨' },
  { value: 'cafe', label: 'Cafés', icon: '☕' },
  { value: 'boisson-chaude', label: 'Chaud', icon: '🍵' },
  { value: 'boisson-fraiche', label: 'Frais', icon: '🧊' },
  { value: 'smoothie', label: 'Smoothies', icon: '🥤' },
  { value: 'patisserie', label: 'Sucré', icon: '🍪' },
  { value: 'merch', label: 'Goodies', icon: '👕' },
];

export default function CataloguePage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = activeCategory === 'all' || product.category === activeCategory;
      const matchesSearch = searchQuery === '' || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="pb-4">
      {/* Header */}
      <section className="px-4 pt-4 pb-2">
        <h1 className="text-[34px] font-bold tracking-tight text-sapin">La Carte</h1>
        <p className="text-[15px] text-warm-brown/70 mt-1">
          {filteredProducts.length} produit{filteredProducts.length > 1 ? 's' : ''}
        </p>
      </section>

      {/* Search */}
      <section className="px-4 py-2">
        <div className="relative">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-warm-brown/40" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            placeholder="Rechercher..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-cream rounded-xl text-[17px] placeholder:text-warm-brown/40 border border-warm-brown/10 focus:outline-none focus:ring-2 focus:ring-sapin/30 focus:border-sapin/30"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 bg-warm-brown/40 rounded-full flex items-center justify-center"
            >
              <svg className="w-3 h-3 text-cream" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </section>

      {/* Category Pills */}
      <section className="px-4 py-2 overflow-x-auto">
        <div className="flex gap-2">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setActiveCategory(cat.value)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-[15px] font-medium whitespace-nowrap transition-all active:scale-95 ${
                activeCategory === cat.value
                  ? 'bg-sapin text-cream shadow-md shadow-sapin/20'
                  : 'bg-cream-dark text-warm-brown hover:bg-kraft/30 border border-warm-brown/10'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Note sur les laits */}
      <section className="px-4 py-2">
        <p className="text-[13px] text-warm-brown/60 italic">
          * Supplément lait d'avoine, coco ou amande : +0,50€
        </p>
      </section>

      {/* Products Grid */}
      <section className="px-4 mt-2">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-cream rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">
              🔍
            </div>
            <p className="text-warm-brown/60 text-[17px]">Aucun produit trouvé</p>
            <Button
              variant="text"
              className="mt-4"
              onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
            >
              Réinitialiser
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
