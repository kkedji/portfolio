import React from 'react';
import { useTranslation } from 'react-i18next';
import { Globe, Zap, Target, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../ui/Reveal';
import { SmartImage } from '../ui/SmartImage';

export const UNHCRHighlight = () => {
  const { t, i18n } = useTranslation();
  const points = Object.values(t('casestudies.unhcr.impact_points', { returnObjects: true }));
  const blocks = [
    { key: 'problem', Icon: Target, color: 'bg-red-50 text-red-600' },
    { key: 'solution', Icon: Zap, color: 'bg-blue-50 text-blue-600' },
  ];

  return (
    <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
      <Reveal>
        <p className="mb-4 flex items-center gap-2.5 font-bold text-blue-600">
          <Globe className="h-5 w-5" aria-hidden="true" />
          {t('casestudies.featured_impact_badge')}
        </p>
        <h2 className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {t('casestudies.unhcr.title')}
        </h2>

        <div className="mt-8 space-y-7">
          {blocks.map(({ key, Icon, color }) => (
            <div key={key} className="flex items-start gap-4">
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${color}`}>
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-bold">{t(`casestudies.unhcr.${key}_label`)}</h3>
                <p className="mt-1 text-pretty text-lg leading-relaxed text-gray-600">{t(`casestudies.unhcr.${key}_desc`)}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-9 rounded-[2rem] bg-gray-100 p-7 sm:p-8">
          <div className="flex items-baseline gap-4 text-emerald-700">
            <span className="text-5xl font-extrabold tracking-tight">
              {i18n.language.startsWith('en') ? '-50%' : '-50\u00a0%'}
            </span>
            <h3 className="text-xl font-bold">{t('casestudies.unhcr.impact_label').replace(/\s*:$/, '')}</h3>
          </div>
          <ul className="mt-5 space-y-3">
            {points.map((point) => (
              <li key={point} className="flex items-start gap-3 text-lg leading-snug text-gray-700">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="overflow-hidden rounded-[2rem]">
        <SmartImage
          src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1000&auto=format&fit=crop"
          alt={t('casestudies.unhcr.title')}
          className="aspect-[4/3] w-full object-cover lg:aspect-[4/5]"
        />
      </Reveal>
    </section>
  );
};
