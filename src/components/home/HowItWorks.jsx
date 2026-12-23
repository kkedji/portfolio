import React from 'react';
import { useTranslation } from 'react-i18next';
import { Reveal } from '../ui/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export const HowItWorks = () => {
  const { t } = useTranslation();
  const steps = Object.values(t('home.how_it_works_steps', { returnObjects: true }));

  return (
    <section>
      <SectionHeading title={t('home.how_it_works_title')} />
      <ol className="relative mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <div className="absolute left-0 right-0 top-6 hidden h-px bg-blue-200 lg:block" aria-hidden="true" />
        {steps.map((step, idx) => {
          // "Étape 1 - Comprendre" -> repère + titre
          const [label, title] = step.title.split(' - ');
          return (
            <Reveal as="li" key={step.title} delay={idx * 0.08} className="relative">
              <span className="relative grid h-12 w-12 place-items-center rounded-2xl bg-blue-600 text-lg font-bold text-white ring-8 ring-white" aria-hidden="true">
                {idx + 1}
              </span>
              <h3 className="mt-6 text-xl font-bold">
                <span className="mb-1 block text-sm font-semibold text-blue-600">{label}</span>
                {title}
              </h3>
              <p className="mt-2 text-pretty leading-relaxed text-gray-600">{step.desc}</p>
            </Reveal>
          );
        })}
      </ol>
    </section>
  );
};
