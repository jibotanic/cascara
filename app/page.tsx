import Link from 'next/link';
import { Button } from '@/components/ui';
import { ProductCard } from '@/components/products';
import { PartnerCard } from '@/components/partners';
import { EventCard } from '@/components/events';
import { getFeaturedProducts, partners, getUpcomingEvents, getFeaturedGallery, siteInfo } from '@/lib/data';

export default function HomePage() {
  const featuredProducts = getFeaturedProducts();
  const upcomingEvents = getUpcomingEvents(3);
  const galleryImages = getFeaturedGallery(6);

  return (
    <div className="pb-4">
      {/* Hero Section */}
      <section className="bg-[#004D3C] text-white px-4 pt-8 pb-10">
        <div className="max-w-7xl mx-auto">
          <p className="text-[13px] text-white/60 uppercase tracking-wide mb-2">Aix-en-Provence</p>
          <h1 className="text-[34px] font-bold leading-tight tracking-tight">
            {siteInfo.tagline.replace('☕️ ', '')}
          </h1>
          <p className="mt-4 text-[17px] text-white/80 leading-relaxed max-w-md">
            {siteInfo.hours.display} • {siteInfo.location.street}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/commander">
              <Button variant="secondary" className="bg-white text-[#004D3C]">
                Commander
              </Button>
            </Link>
            <Link href="/catalogue">
              <Button variant="secondary" className="bg-white/20 text-white">
                Découvrir
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="mt-6 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[22px] font-bold tracking-tight">Nos best-sellers</h2>
            <Link href="/catalogue" className="text-[15px] text-[#007AFF] font-medium">
              Voir tout
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="mt-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[22px] font-bold tracking-tight mb-2">Nos partenaires</h2>
          <p className="text-[15px] text-[rgba(60,60,67,0.6)] mb-4">
            Artisans passionnés de la région
          </p>
          <div className="space-y-3">
            {partners.slice(0, 4).map((partner) => (
              <PartnerCard key={partner.id} partner={partner} compact />
            ))}
          </div>
          <Link href="/notre-histoire#partenaires" className="block mt-3 text-center text-[15px] text-[#007AFF] font-medium">
            Voir tous les partenaires
          </Link>
        </div>
      </section>

      {/* Press Mentions */}
      <section className="mt-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[22px] font-bold tracking-tight mb-3">Dans les petits papiers</h2>
          <div className="bg-white rounded-xl overflow-hidden">
            {siteInfo.pressMentions.map((mention, i, arr) => (
              <a
                key={mention.id}
                href={mention.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center px-4 py-3 active:bg-[rgba(60,60,67,0.08)] ${i < arr.length - 1 ? 'border-b border-[rgba(60,60,67,0.12)]' : ''}`}
              >
                <div className="flex-1">
                  <p className="text-[15px] font-medium">{mention.source}</p>
                  {mention.quote && (
                    <p className="text-[13px] text-[rgba(60,60,67,0.6)] mt-1 line-clamp-2 italic">
                      &ldquo;{mention.quote}&rdquo;
                    </p>
                  )}
                </div>
                <svg className="w-5 h-5 text-[rgba(60,60,67,0.3)] flex-shrink-0 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="mt-8 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[22px] font-bold tracking-tight">Événements</h2>
            <Link href="/evenements" className="text-[15px] text-[#007AFF] font-medium">
              Voir tout
            </Link>
          </div>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="mt-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[22px] font-bold tracking-tight mb-3">L&apos;univers Cascara</h2>
          <div className="grid grid-cols-3 gap-1 rounded-xl overflow-hidden">
            {galleryImages.map((img) => (
              <div key={img.id} className="aspect-square bg-white flex items-center justify-center text-3xl">
                📷
              </div>
            ))}
          </div>
          <Link href="/galerie" className="block mt-3 text-center text-[15px] text-[#007AFF] font-medium">
            Voir la galerie
          </Link>
        </div>
      </section>

      {/* Info Cards */}
      <section className="mt-8 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[22px] font-bold tracking-tight mb-3">Nous retrouver</h2>
          <div className="bg-white rounded-xl overflow-hidden">
            <a href={siteInfo.location.googleMapsUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-4 py-3 border-b border-[rgba(60,60,67,0.12)] active:bg-[rgba(60,60,67,0.08)]">
              <span className="text-2xl">📍</span>
              <div className="flex-1">
                <p className="text-[13px] text-[rgba(60,60,67,0.6)]">Adresse</p>
                <p className="text-[15px] text-black">{siteInfo.location.full}</p>
              </div>
              <span className="text-[15px] text-[#007AFF] font-medium">Itinéraire</span>
            </a>
            <div className="flex items-center gap-3 px-4 py-3 border-b border-[rgba(60,60,67,0.12)]">
              <span className="text-2xl">🕐</span>
              <div className="flex-1">
                <p className="text-[13px] text-[rgba(60,60,67,0.6)]">Horaires</p>
                <p className="text-[15px] text-black">{siteInfo.hours.display}</p>
              </div>
            </div>
            <Link href="/contact" className="flex items-center gap-3 px-4 py-3 active:bg-[rgba(60,60,67,0.08)]">
              <span className="text-2xl">💬</span>
              <div className="flex-1">
                <p className="text-[15px] text-black">Nous contacter</p>
              </div>
              <svg className="w-5 h-5 text-[rgba(60,60,67,0.3)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Avis */}
      <section className="mt-8 mx-4">
        <a 
          href={siteInfo.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-[#004D3C] rounded-2xl p-5 text-center active:scale-[0.98] transition-transform"
        >
          <p className="text-[22px] font-bold text-white">Laissez-nous votre avis ;)</p>
          <p className="text-[15px] text-white/80 mt-1">Votre retour nous aide à nous améliorer</p>
          <span className="inline-block mt-4 bg-white text-[#004D3C] px-5 py-2.5 rounded-xl font-semibold text-[15px]">
            Donner mon avis ⭐
          </span>
        </a>
      </section>
    </div>
  );
}
