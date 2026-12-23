import React from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle2, Workflow } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';

export const MicrofinanceHighlight = () => {
  const { t } = useTranslation();
  const points = Object.values(t('casestudies.featured.impact_points', { returnObjects: true }));

  return (
    <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <p className="mb-4 flex items-center gap-2.5 font-bold text-blue-600">
          <Workflow className="h-5 w-5" aria-hidden="true" />
          {t('realisationsPage.microfinance_badge')}
        </p>
        <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {t('casestudies.featured.title')}
        </h2>

        <div className="mt-8 space-y-4">
          <div className="rounded-3xl bg-gray-100 p-6">
            <h3 className="font-bold text-blue-700">{t('casestudies.featured.problem_label')}</h3>
            <p className="mt-1.5 text-pretty text-lg leading-relaxed text-gray-700">{t('casestudies.featured.problem_desc')}</p>
          </div>
          <div className="rounded-3xl bg-emerald-50 p-6">
            <h3 className="font-bold text-emerald-700">{t('casestudies.featured.solution_label')}</h3>
            <p className="mt-1.5 text-pretty text-lg leading-relaxed text-gray-700">{t('casestudies.featured.solution_desc')}</p>
          </div>
        </div>

        <h3 className="mt-8 font-bold text-blue-700">{t('casestudies.featured.impact_label')}</h3>
        <ul className="mt-3 space-y-3">
          {points.map((point) => (
            <li key={point} className="flex items-start gap-3 text-lg text-gray-700">
              <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
              {point}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal delay={0.1} className="overflow-hidden rounded-[2rem]">
        <SmartImage
          src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&auto=format&fit=crop"
          alt={t('casestudies.featured.title')}
          className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
        />
      </Reveal>
    </section>
  );
};
