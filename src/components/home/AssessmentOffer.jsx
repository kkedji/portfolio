import React from 'react';
import { useTranslation } from 'react-i18next';
import { Check, ArrowRight } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';
import { LINKEDIN_URL } from '../../lib/links';

export const AssessmentOffer = () => {
  const { t } = useTranslation();
  const items = Object.values(t('home.assessment_items', { returnObjects: true }));

  return (
    <section className="grid items-stretch gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal className="relative min-h-[18rem] overflow-hidden rounded-[2rem]">
        <SmartImage
          src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1000&auto=format&fit=crop"
          alt={t('home.assessment_title')}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </Reveal>

      <Reveal delay={0.1} className="lg:py-6">
        <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {t('home.assessment_title')}
        </h2>
        <p className="mt-5 text-pretty text-lg leading-relaxed text-gray-600">{t('home.assessment_desc')}</p>

        <p className="mt-8 font-bold text-blue-600">{t('home.assessment_receive')}</p>
        <ul className="mt-4 space-y-4">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-4 text-lg leading-snug text-gray-800">
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-600 text-white">
                <Check className="h-4 w-4" strokeWidth={3} aria-hidden="true" />
              </span>
              {item}
            </li>
          ))}
        </ul>

        <a
          href={LINKEDIN_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-10 inline-flex min-h-[3.25rem] items-center gap-3 rounded-full bg-blue-600 px-8 font-bold text-white transition-colors hover:bg-blue-700"
        >
          {t('home.final_cta_btn')}
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </a>
      </Reveal>
    </section>
  );
};
