import type { ReactNode } from 'react';
import { Reveal } from '@/components/Reveal';

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center mx-auto items-center' : 'text-left';

  return (
    <Reveal className={`flex flex-col gap-4 ${alignment}`}>
      {eyebrow && (
        <span
          className={`font-display text-xs font-semibold uppercase tracking-[0.25em] ${
            light ? 'text-ink/60' : 'text-lime'
          }`}
        >
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display font-bold tracking-tightest leading-[1.05] text-balance text-3xl sm:text-4xl lg:text-5xl ${
          light ? 'text-ink' : 'text-paper'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
            light ? 'text-ink/70' : 'text-muted'
          }`}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
