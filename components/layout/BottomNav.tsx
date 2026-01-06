'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/lib/cart-context';
import { ReactNode } from 'react';

export function BottomNav() {
  const pathname = usePathname();
  const { items } = useCart();
  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const links = [
    { href: '/', label: 'Accueil', icon: 'home' },
    { href: '/catalogue', label: 'Boutique', icon: 'bag' },
    { href: '/commander', label: 'Panier', icon: 'cart' },
    { href: '/evenements', label: 'Agenda', icon: 'calendar' },
  ];

  const getIcon = (icon: string, isActive: boolean): ReactNode => {
    const size = "w-[24px] h-[24px]";
    const color = isActive ? "#F8F4E3" : "currentColor";
    
    switch (icon) {
      case 'home':
        return isActive ? (
          <svg className={size} viewBox="0 0 24 24" fill={color}>
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6a1 1 0 00-1-1h-4a1 1 0 00-1 1v6H4a1 1 0 01-1-1v-9.5z"/>
          </svg>
        ) : (
          <svg className={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6a1 1 0 00-1-1h-4a1 1 0 00-1 1v6H4a1 1 0 01-1-1v-9.5z"/>
          </svg>
        );
      case 'bag':
        return isActive ? (
          <svg className={size} viewBox="0 0 24 24" fill={color}>
            <path d="M6 6h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z"/>
            <path d="M16 6V5a4 4 0 00-8 0v1" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg className={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 6h12a2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V8a2 2 0 012-2z"/>
            <path d="M16 6V5a4 4 0 00-8 0v1"/>
          </svg>
        );
      case 'cart':
        return isActive ? (
          <svg className={size} viewBox="0 0 24 24" fill={color}>
            <path d="M3 3h2l.5 2H20l-3 10H7L4 5H3a1 1 0 010-2z"/>
            <circle cx="8" cy="20" r="2"/>
            <circle cx="17" cy="20" r="2"/>
          </svg>
        ) : (
          <svg className={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 3h2l.5 2H20l-3 10H7L4 5"/>
            <circle cx="8" cy="20" r="1.5"/>
            <circle cx="17" cy="20" r="1.5"/>
          </svg>
        );
      case 'calendar':
        return isActive ? (
          <svg className={size} viewBox="0 0 24 24" fill={color}>
            <rect x="3" y="4" width="18" height="17" rx="2"/>
            <path d="M3 9h18" stroke="#004D3C" strokeWidth="1.5"/>
            <path d="M8 2v4M16 2v4" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="8" cy="14" r="1.5" fill="#004D3C"/>
            <circle cx="12" cy="14" r="1.5" fill="#004D3C"/>
            <circle cx="16" cy="14" r="1.5" fill="#004D3C"/>
          </svg>
        ) : (
          <svg className={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="17" rx="2"/>
            <path d="M3 9h18"/>
            <path d="M8 2v4M16 2v4"/>
            <circle cx="8" cy="14" r="1" fill={color}/>
            <circle cx="12" cy="14" r="1" fill={color}/>
            <circle cx="16" cy="14" r="1" fill={color}/>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50" style={{ backgroundColor: '#EDE9D8' }}>
      {/* Ombre vers le haut */}
      <div className="absolute inset-x-0 -top-4 h-4 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
      
      {/* Bordure supérieure */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-brown/30 to-transparent" />
      
      {/* Contenu */}
      <div className="relative flex items-center justify-around h-[70px] pb-[env(safe-area-inset-bottom)]">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex flex-col items-center justify-center flex-1 h-full relative group"
            >
              {/* Carré de sélection avec icône à l'intérieur */}
              <div 
                className={`flex items-center justify-center w-[44px] h-[44px] rounded-lg transition-all duration-300 ${
                  isActive 
                    ? '' 
                    : 'group-hover:bg-kraft/20 group-active:scale-95'
                }`}
                style={{ 
                  backgroundColor: isActive ? '#004D3C' : 'transparent',
                  boxShadow: isActive ? '0 2px 8px rgba(0, 77, 60, 0.25)' : 'none'
                }}
              >
                <div className={`relative ${isActive ? '' : 'text-warm-brown'}`}>
                  {getIcon(link.icon, isActive)}
                  
                  {/* Badge panier */}
                  {link.icon === 'cart' && cartCount > 0 && (
                    <span 
                      className="absolute -top-2 -right-2 text-[10px] rounded-full min-w-[18px] h-[18px] flex items-center justify-center font-bold px-1 border-2 shadow-sm"
                      style={{
                        backgroundColor: isActive ? '#F8F4E3' : '#DC2626',
                        color: isActive ? '#004D3C' : '#FFFFFF',
                        borderColor: isActive ? '#004D3C' : '#EDE9D8'
                      }}
                    >
                      {cartCount > 99 ? '99+' : cartCount}
                    </span>
                  )}
                </div>
              </div>
              
              {/* Label */}
              <span 
                className="text-[10px] mt-0.5 font-medium transition-all duration-300"
                style={{ 
                  color: isActive ? '#004D3C' : '#7C5C40',
                  fontWeight: isActive ? 600 : 500
                }}
              >
                {link.label}
              </span>
            </Link>
          );
        })}
      </div>
      
      {/* Safe area pour iPhone */}
      <div className="h-[env(safe-area-inset-bottom)]" style={{ backgroundColor: '#EDE9D8' }} />
    </nav>
  );
}
