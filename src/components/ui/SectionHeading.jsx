import React from 'react';
import { Reveal } from './Reveal';

/** Titre de section centré, avec le trait bleu du site. */
export function SectionHeading({ title, accent, description }) {
  return (
    <Reveal className="text-center">
      <h2 className="text-balance text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl lg:text-5xl">
        {title}
        {accent && <span className="block pb-1 text-blue-600">{accent}</span>}
      </h2>
      {description && (
        <p className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-gray-600">{description}</p>
      )}
      <div className="mx-auto mt-7 h-1 w-16 rounded-full bg-blue-600" aria-hidden="true" />
    </Reveal>
  );
}
