'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/lib/types';
import { Badge } from '@/components/ui';
import { useCart } from '@/lib/cart-context';
import { useState } from 'react';

interface ProductCardProps {
  product: Product;
  showAddToCart?: boolean;
}

export function ProductCard({ product, showAddToCart = true }: ProductCardProps) {
  const { addItem } = useCart();
  const [isAdding, setIsAdding] = useState(false);

  const badgeLabels: Record<string, string> = {
    nouveau: 'Nouveau',
    saisonnier: 'Saisonnier',
    partenaire: 'Partenaire',
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    setIsAdding(true);
    setTimeout(() => setIsAdding(false), 600);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden active:scale-[0.98] transition-transform">
      <Link href={`/catalogue/${product.slug}`}>
        <div className="relative aspect-square bg-gray-100">
          <Image 
            src={product.image} 
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
          {product.badges && product.badges.length > 0 && (
            <div className="absolute top-2 left-2 flex flex-wrap gap-1 z-10">
              {product.badges.map((badge) => (
                <Badge key={badge} variant={badge === 'nouveau' ? 'success' : 'primary'}>
                  {badgeLabels[badge]}
                </Badge>
              ))}
            </div>
          )}
        </div>
      </Link>
      <div className="p-3">
        <Link href={`/catalogue/${product.slug}`}>
          <h3 className="text-[15px] font-semibold text-black line-clamp-1">
            {product.name}
          </h3>
        </Link>
        <p className="text-[13px] text-[rgba(60,60,67,0.6)] mt-0.5 line-clamp-2">
          {product.description}
        </p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-[17px] font-semibold text-[#004D3C]">
            {product.price.toFixed(2)} €
          </span>
          {showAddToCart && product.available && (
            <button
              onClick={handleAddToCart}
              className={`w-8 h-8 rounded-full flex items-center justify-center active:scale-90 transition-all ${
                isAdding ? 'bg-[#34C759]' : 'bg-[#004D3C]'
              } text-white`}
              aria-label={`Ajouter ${product.name} au panier`}
            >
              {isAdding ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
