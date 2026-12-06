import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';

interface ButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  type?: 'button' | 'submit';
  variant?: Variant;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

const base =
  'group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-display text-sm font-semibold tracking-wide transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime disabled:cursor-not-allowed disabled:opacity-60';

const variants: Record<Variant, string> = {
  primary: 'bg-lime text-ink hover:-translate-y-0.5 hover:shadow-[0_0_0_1px_#C7FF5E,0_12px_32px_-8px_rgba(199,255,94,0.45)]',
  secondary: 'bg-paper text-ink hover:-translate-y-0.5 hover:bg-white',
  ghost:
    'bg-transparent text-paper ring-1 ring-white/25 hover:ring-lime hover:text-lime',
};

export function Button({
  children,
  to,
  href,
  type = 'button',
  variant = 'primary',
  disabled,
  onClick,
  className = '',
}: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
