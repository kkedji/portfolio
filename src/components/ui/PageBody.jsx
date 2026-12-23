import React from 'react';
import { cn } from '../../lib/utils';

/** Zone de contenu blanche qui remonte sur le hero, commune à toutes les pages. */
export function PageBody({ children, className }) {
  return (
    <div className="relative z-20 -mt-12 rounded-t-[2rem] bg-white text-gray-900 sm:rounded-t-[3rem]">
      <div className={cn('mx-auto max-w-7xl px-5 py-16 sm:px-6 sm:py-24 lg:px-8', className)}>{children}</div>
    </div>
  );
}
