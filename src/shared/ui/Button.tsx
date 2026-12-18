import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  withArrow?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  withArrow = false,
  className,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-medium transition-all duration-300 ease-cinematic select-none focus:outline-none focus:ring-2 focus:ring-brand-crimson/50 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 rounded-lg gap-1.5',
    md: 'text-sm px-5 py-2.5 rounded-xl gap-2 tracking-wide',
    lg: 'text-base px-7 py-3 rounded-2xl gap-2.5 tracking-wider',
  };

  const variantStyles = {
    primary:
      'bg-brand-crimson text-[#F9F4E9] shadow-md hover:bg-brand-crimson-bright hover:shadow-crimson-glow border border-brand-crimson/40',
    secondary:
      'bg-transparent text-current border border-current/20 hover:border-brand-crimson hover:text-brand-crimson hover:bg-brand-crimson/5',
    ghost:
      'bg-transparent text-current hover:bg-current/10 border-transparent',
  };

  return (
    <button
      className={cn(baseStyles, sizeStyles[size], variantStyles[variant], className)}
      {...props}
    >
      <span className="inline-flex items-center justify-center gap-2">{children}</span>
      {withArrow && (
        <span className="transition-transform duration-300 ease-cinematic group-hover:translate-x-1 font-serif">
          &rarr;
        </span>
      )}
    </button>
  );
};
