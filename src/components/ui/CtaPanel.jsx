import React from 'react';
import { MoveRight } from 'lucide-react';
import { cn } from '../../lib/utils';
import { LINKEDIN_URL } from '../../lib/links';
import { Reveal } from './Reveal';

const tones = {
  blue: {
    panel: 'bg-blue-600 text-white',
    text: 'text-blue-50',
    button: 'bg-white text-blue-700 hover:bg-blue-50',
    grid: 'grid-lines',
  },
  dark: {
    panel: 'bg-background text-white',
    text: 'text-slate-300',
    button: 'bg-blue-600 text-white hover:bg-blue-700',
    grid: 'grid-lines',
  },
  light: {
    panel: 'bg-blue-50 text-gray-900',
    text: 'text-gray-600',
    button: 'bg-blue-600 text-white hover:bg-blue-700',
    grid: '',
  },
};

/** Bloc d'appel à l'action en bas de page. */
export function CtaPanel({ title, description, button, tone = 'blue' }) {
  const c = tones[tone];
  return (
    <Reveal>
      <section className={cn('relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:px-12 sm:py-20', c.panel)}>
        <div className={cn('absolute inset-0 opacity-70', c.grid)} aria-hidden="true" />
        <div className="relative mx-auto max-w-3xl">
          <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
          {description && (
            <p className={cn('mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed', c.text)}>{description}</p>
          )}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn('group mt-9 inline-flex min-h-[3.25rem] items-center gap-3 rounded-full px-8 py-3 text-base font-bold transition-colors', c.button)}
          >
            {button}
            <MoveRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
      </section>
    </Reveal>
  );
}
