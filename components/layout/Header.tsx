'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState } from 'react';
import { useCart } from '@/lib/cart-context';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const navLinks = [
    { href: '/', label: 'Accueil' },
    { href: '/notre-histoire', label: 'Notre Histoire' },
    { href: '/catalogue', label: 'Catalogue' },
    { href: '/galerie', label: 'Galerie' },
    { href: '/evenements', label: 'Événements' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-50">
      {/* Navigation bar with cream background */}
      <div className="bg-cream/95 backdrop-blur-xl border-b border-warm-brown/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-[52px]">
            {/* Logo with icon and text - visible on all screens */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 relative flex items-center justify-center">
                <Image 
                  src="/logo-icon.png" 
                  alt="Cascara" 
                  width={32} 
                  height={32}
                  className="object-contain"
                  style={{ filter: 'invert(19%) sepia(32%) saturate(1234%) hue-rotate(132deg) brightness(92%) contrast(101%)' }}
                />
              </div>
              <div className="relative h-5">
                <Image 
                  src="/logo-text.png" 
                  alt="Cascara" 
                  width={80} 
                  height={20}
                  className="object-contain h-full w-auto"
                  style={{ filter: 'invert(19%) sepia(32%) saturate(1234%) hue-rotate(132deg) brightness(92%) contrast(101%)' }}
                />
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="px-3 py-1.5 text-[15px] text-warm-brown hover:text-sapin rounded-lg hover:bg-sapin/10 transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <Link
                href="/commander"
                className="hidden sm:inline-flex items-center gap-1.5 bg-sapin text-cream px-4 py-1.5 rounded-full font-medium text-[15px] active:scale-95 transition-transform shadow-sm hover:bg-sapin-light"
              >
                Commander
                {cartCount > 0 && (
                  <span className="bg-cream/20 text-cream text-[12px] rounded-full min-w-[20px] h-[20px] flex items-center justify-center font-semibold">
                    {cartCount}
                  </span>
                )}
              </Link>

              {/* Mobile menu button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="lg:hidden w-[44px] h-[44px] flex items-center justify-center -mr-2 text-sapin active:bg-sapin/10 rounded-lg transition-colors"
                aria-label="Menu"
              >
                {isMenuOpen ? (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="lg:hidden border-t border-warm-brown/10 bg-cream">
            <nav className="py-2">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center px-4 py-3 text-[17px] text-warm-brown-dark active:bg-sapin/5 transition-colors"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {link.label}
                  <svg className="w-5 h-5 ml-auto text-warm-brown/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              ))}
              <div className="px-4 py-3">
                <Link
                  href="/commander"
                  className="flex items-center justify-center gap-2 bg-sapin text-cream py-3 rounded-xl font-semibold text-[17px] active:scale-[0.98] transition-transform"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Commander
                  {cartCount > 0 && (
                    <span className="bg-cream/20 px-2 py-0.5 rounded-full text-[13px]">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
