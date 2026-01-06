import { ReactNode } from 'react';

interface BadgeProps {
  variant?: 'primary' | 'secondary' | 'success' | 'warning';
  children: ReactNode;
  className?: string;
}

export function Badge({ variant = 'secondary', children, className = '' }: BadgeProps) {
  const variants = {
    primary: 'bg-[#004D3C] text-white',
    secondary: 'bg-[rgba(60,60,67,0.12)] text-[rgba(60,60,67,0.6)]',
    success: 'bg-[rgba(52,199,89,0.12)] text-[#34C759]',
    warning: 'bg-[rgba(255,149,0,0.12)] text-[#FF9500]',
  };

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[12px] font-medium ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
}
