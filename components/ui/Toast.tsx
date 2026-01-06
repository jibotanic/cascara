'use client';

import { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
  duration?: number;
  onClose: () => void;
}

export function Toast({ message, type = 'success', duration = 3000, onClose }: ToastProps) {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(onClose, 300);
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, onClose]);

  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
  };

  const colors = {
    success: 'bg-[#34C759]',
    error: 'bg-[#FF3B30]',
    info: 'bg-[#007AFF]',
  };

  return (
    <div
      className={`fixed bottom-24 left-4 right-4 z-[100] transition-all duration-300 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className={`${colors[type]} text-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-lg`}>
        <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center text-sm font-bold">
          {icons[type]}
        </span>
        <span className="text-[15px] font-medium flex-1">{message}</span>
      </div>
    </div>
  );
}
