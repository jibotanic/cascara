import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  grouped?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Card({ children, className = '', grouped = false, padding = 'md' }: CardProps) {
  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-5',
  };

  return (
    <div
      className={`bg-white rounded-xl ${grouped ? 'mx-4' : ''} ${paddings[padding]} ${className}`}
    >
      {children}
    </div>
  );
}
