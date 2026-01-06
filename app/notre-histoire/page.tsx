import { Metadata } from 'next';
import Image from 'next/image';
import { PartnerCard } from '@/components/partners';
import { partners, siteInfo } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Notre Histoire | Cascara Coffee Shop',
  description: 'Découvrez l\'histoire de Cascara, fondé par Sonia à Aix-en-Provence.',
};

export default function NotreHistoirePage() {
  return (
    <div className="pb-4">
      {/* Header */}
      <section className="px-4 pt-4 pb-6">
        <h1 className="text-[34px] font-bold tracking-tight text-sapin">Notre Histoire</h1>
        <p className="text-[15px] text-warm-brown/70 mt-1">
          De la passion à la tasse
        </p>
      </section>

      {/* Sonia's Story */}
      <section className="px-4">
        <div className="bg-cream rounded-xl p-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-14 h-14 bg-sapin rounded-full flex items-center justify-center p-2">
              <Image 
                src="/logo-icon.png" 
                alt="Cascara" 
                width={36} 
                height={36}
                className="object-contain"
                style={{ filter: 'brightness(0) invert(1)' }}
              />
            </div>
            <div>
              <h2 className="text-[17px] font-bold text-sapin">{siteInfo.founder}</h2>
              <p className="text-[13px] text-warm-brown">Fondatrice</p>
            </div>
          </div>
          <p className="text-[15px] text-warm-brown leading-relaxed">
            Rigueur, sélection et convivialité sont les maîtres mots de Cascara. 
            Dans une bâtisse historique du centre d&apos;Aix, {siteInfo.founder} a créé 
            un coffee-shop de poche où chaque détail compte : banc en bois, comptoir 
            en zelliges, et surtout un café de spécialité préparé avec passion.
          </p>
        </div>
      </section>

      {/* Cascara meaning */}
      <section className="px-4 mt-4">
        <div className="bg-sapin rounded-xl p-4 text-cream">
          <h2 className="text-[17px] font-semibold">Pourquoi &ldquo;Cascara&rdquo; ?</h2>
          <p className="text-[15px] text-cream/80 mt-2 leading-relaxed">
            La cascara, c&apos;est la pulpe séchée de la cerise de café — souvent 
            oubliée dans le processus. Ce nom symbolise notre philosophie : 
            valoriser ce qui est souvent négligé et chercher la beauté dans l&apos;inattendu.
          </p>
        </div>
      </section>

      {/* Press Quote */}
      <section className="px-4 mt-4">
        <div className="bg-cream rounded-xl p-4 border-l-4 border-sapin">
          <p className="text-[15px] italic text-warm-brown leading-relaxed">
            &ldquo;Tout est dans le nom : Cascara... bâtisse historique du centre d&apos;Aix... 
            coffee-shop de poche... banc en bois, comptoir en zelliges...&rdquo;
          </p>
          <a 
            href={siteInfo.pressMentions[2].url || '#'} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-[13px] text-sapin font-medium mt-2 inline-block"
          >
            — Love Spots
          </a>
        </div>
      </section>

      {/* Nos valeurs */}
      <section className="px-4 mt-6">
        <h2 className="text-[22px] font-bold mb-3 text-sapin">Nos valeurs</h2>
        <div className="bg-cream rounded-xl overflow-hidden">
          {[
            { icon: '☕', title: 'Café de spécialité', desc: 'Grains soigneusement sélectionnés et torréfiés' },
            { icon: '🥐', title: 'Gourmandises', desc: 'Sucrées & salées, faites maison' },
            { icon: '🤝', title: 'Convivialité', desc: 'Un lieu de rencontre chaleureux' },
            { icon: '📍', title: 'Local', desc: 'Partenaires artisans de la région' },
          ].map((item, i, arr) => (
            <div key={item.title} className={`flex items-center gap-3 px-4 py-3 ${i < arr.length - 1 ? 'border-b border-warm-brown/10' : ''}`}>
              <span className="text-2xl w-10 text-center">{item.icon}</span>
              <div>
                <p className="text-[15px] font-semibold text-sapin">{item.title}</p>
                <p className="text-[13px] text-warm-brown/70">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section id="partenaires" className="px-4 mt-6">
        <h2 className="text-[22px] font-bold mb-3 text-sapin">Nos partenaires</h2>
        <div className="space-y-2">
          {partners.map((partner) => (
            <PartnerCard key={partner.id} partner={partner} />
          ))}
        </div>
      </section>

      {/* Dans les petits papiers */}
      <section className="px-4 mt-6">
        <h2 className="text-[22px] font-bold mb-3 text-sapin">Dans les petits papiers</h2>
        <div className="bg-cream rounded-xl overflow-hidden">
          {siteInfo.pressMentions.map((mention, i, arr) => (
            <a
              key={mention.id}
              href={mention.url || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center justify-between px-4 py-3 active:bg-sapin/5 ${i < arr.length - 1 ? 'border-b border-warm-brown/10' : ''}`}
            >
              <span className="text-[15px] font-medium text-warm-brown">{mention.source}</span>
              <svg className="w-5 h-5 text-warm-brown/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 mt-6">
        <h2 className="text-[22px] font-bold mb-3 text-sapin">Questions fréquentes</h2>
        <div className="bg-cream rounded-xl overflow-hidden">
          {[
            { q: 'Où êtes-vous situés ?', a: `${siteInfo.location.full} — en plein centre historique d'Aix.` },
            { q: 'Quels sont vos horaires ?', a: `Nous sommes ouverts du mardi au samedi, de 9h à 17h.` },
            { q: 'Proposez vous le Click & Collect ?', a: 'Oui ! Commandez en ligne et récupérez votre commande au comptoir.' },
            { q: 'D\'où viennent vos cafés ?', a: 'Nos cafés de spécialité sont sourcés auprès de producteurs éthiques.' },
          ].map((faq, i, arr) => (
            <details key={faq.q} className={`group ${i < arr.length - 1 ? 'border-b border-warm-brown/10' : ''}`}>
              <summary className="flex items-center justify-between px-4 py-3 cursor-pointer list-none">
                <span className="text-[15px] font-medium pr-4 text-warm-brown">{faq.q}</span>
                <svg className="w-5 h-5 text-warm-brown/30 transition-transform group-open:rotate-180 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <p className="px-4 pb-3 text-[15px] text-warm-brown/70">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA Avis */}
      <section className="mx-4 mt-6">
        <a 
          href={siteInfo.reviewUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-sapin rounded-xl p-4 text-center active:scale-[0.98] transition-transform"
        >
          <p className="text-[17px] font-semibold text-cream">Vous êtes passé chez Cascara ?</p>
          <span className="inline-block mt-2 text-cream/80 text-[15px]">
            Laissez-nous votre avis ⭐
          </span>
        </a>
      </section>
    </div>
  );
}
