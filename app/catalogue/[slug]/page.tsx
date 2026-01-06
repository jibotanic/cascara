'use client';

import { use } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProductBySlug, partners } from '@/lib/data';
import { Button, Badge, ProductImage } from '@/components/ui';
import { useCart } from '@/lib/cart-context';
import { useState } from 'react';

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);
  const { addItem } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<string | undefined>(product?.variants?.[0]?.name);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    notFound();
  }

  const partner = product.partner ? partners.find(p => p.id === product.partner) : null;

  const badgeLabels: Record<string, string> = {
    nouveau: 'Nouveau',
    saisonnier: 'Saisonnier',
    partenaire: 'Partenaire',
  };

  const handleAddToCart = () => {
    addItem(product, quantity, selectedVariant);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="pb-6">
      {/* Back button */}
      <div className="px-4 py-2">
        <Link href="/catalogue" className="inline-flex items-center gap-1 text-[#007AFF] text-[17px]">
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
          Catalogue
        </Link>
      </div>

      {/* Image */}
      <div className="mx-4 aspect-square rounded-2xl overflow-hidden">
        <ProductImage category={product.category} size="lg" className="w-full h-full" />
      </div>

      {/* Info */}
      <div className="px-4 mt-4">
        {/* Badges */}
        {product.badges && product.badges.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-2">
            {product.badges.map((badge) => (
              <Badge key={badge} variant={badge === 'nouveau' ? 'success' : 'primary'}>
                {badgeLabels[badge]}
              </Badge>
            ))}
          </div>
        )}

        <h1 className="text-[28px] font-bold tracking-tight">{product.name}</h1>
        <p className="text-[34px] font-bold text-[#004D3C] mt-1">{product.price.toFixed(2)} €</p>
        
        <p className="text-[15px] text-[rgba(60,60,67,0.6)] mt-3 leading-relaxed">
          {product.description}
        </p>

        {/* Partner */}
        {partner && (
          <div className="bg-[rgba(0,77,60,0.08)] rounded-xl p-3 mt-4 flex items-center gap-3">
            <div className="w-10 h-10 bg-[#004D3C] rounded-full flex items-center justify-center text-white font-bold">
              {partner.name.charAt(0)}
            </div>
            <div>
              <p className="text-[12px] text-[#004D3C] font-medium">En collaboration avec</p>
              <p className="text-[15px] font-semibold">{partner.name}</p>
            </div>
          </div>
        )}

        {/* Variants */}
        {product.variants && product.variants.length > 0 && (
          <div className="mt-6">
            <p className="text-[13px] text-[rgba(60,60,67,0.6)] uppercase tracking-wide mb-2">Format</p>
            <div className="flex flex-wrap gap-2">
              {product.variants.map((variant) => (
                <button
                  key={variant.name}
                  onClick={() => setSelectedVariant(variant.name)}
                  className={`px-4 py-2 rounded-xl text-[15px] font-medium transition-all active:scale-95 ${
                    selectedVariant === variant.name
                      ? 'bg-[#004D3C] text-white'
                      : 'bg-white text-black'
                  }`}
                >
                  {variant.name}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Quantity */}
        <div className="mt-6">
          <p className="text-[13px] text-[rgba(60,60,67,0.6)] uppercase tracking-wide mb-2">Quantité</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setQuantity(Math.max(1, quantity - 1))}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[22px] active:bg-[rgba(60,60,67,0.08)]"
            >
              −
            </button>
            <span className="text-[22px] font-semibold w-8 text-center">{quantity}</span>
            <button
              onClick={() => setQuantity(quantity + 1)}
              className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[22px] active:bg-[rgba(60,60,67,0.08)]"
            >
              +
            </button>
          </div>
        </div>

        {/* Add to cart */}
        <div className="mt-8">
          <Button 
            size="lg" 
            fullWidth 
            onClick={handleAddToCart} 
            disabled={!product.available}
            className={added ? 'bg-[#34C759]' : ''}
          >
            {added ? '✓ Ajouté au panier' : product.available ? 'Ajouter au panier' : 'Indisponible'}
          </Button>
        </div>

        {product.available && (
          <p className="mt-3 text-[13px] text-[rgba(60,60,67,0.6)] text-center">
            ⚡ Disponible en Click & Collect
          </p>
        )}
      </div>
    </div>
  );
}
