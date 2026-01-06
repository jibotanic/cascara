import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s/g, '-');

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-[13px] font-normal text-[rgba(60,60,67,0.6)] mb-1 uppercase tracking-wide">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={`w-full px-4 py-3 bg-white rounded-xl text-[17px] text-black placeholder:text-[rgba(60,60,67,0.3)] border-0 focus:outline-none focus:ring-2 focus:ring-[#007AFF] transition-shadow ${error ? 'ring-2 ring-[#FF3B30]' : ''} ${className}`}
          {...props}
        />
        {error && <p className="mt-1 text-[13px] text-[#FF3B30]">{error}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';
