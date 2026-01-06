import { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'text' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  children: ReactNode;
  fullWidth?: boolean;
}

export function Button({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  className = '',
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-150 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';
  
  const variants = {
    primary: 'bg-[#004D3C] text-white active:bg-[#003D30]',
    secondary: 'bg-[rgba(0,77,60,0.12)] text-[#004D3C] active:bg-[rgba(0,77,60,0.2)]',
    text: 'text-[#007AFF] active:opacity-60',
    destructive: 'bg-[#FF3B30] text-white active:bg-[#D63029]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-[15px]',
    md: 'px-5 py-3 text-[17px]',
    lg: 'px-6 py-4 text-[17px]',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
