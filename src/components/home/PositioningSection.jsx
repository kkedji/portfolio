import React from 'react';
import { useTranslation } from 'react-i18next';
import { Workflow, BarChart3, AppWindow, Database } from 'lucide-react';
import { Reveal } from '../ui/Reveal';

const icons = [Workflow, BarChart3, AppWindow, Database];

export const PositioningSection = () => {
  const { t } = useTranslation();
  const items = Object.values(t('home.what_i_do_items', { returnObjects: true }));

  return (
    <section className="grid gap-10 lg:grid-cols-5 lg:gap-14">
      <div className="lg:col-span-3">
        <Reveal>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t('home.what_i_do_title')}</h2>
          <p className="mt-4 max-w-xl text-pretty text-lg leading-relaxed text-gray-600">{t('home.what_i_do_desc')}</p>
        </Reveal>
        <ul className="mt-8 divide-y divide-gray-200 border-y border-gray-200">
          {items.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <Reveal as="li" key={item} delay={idx * 0.06} className="flex items-center gap-5 py-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="text-pretty text-lg leading-snug text-gray-800">{item}</span>
              </Reveal>
            );
          })}
        </ul>
      </div>

      <Reveal delay={0.1} className="relative flex overflow-hidden rounded-[2rem] bg-primary p-8 text-white sm:p-10 lg:col-span-2">
        <div className="grid-lines absolute inset-0" aria-hidden="true" />
        <p className="relative self-end text-pretty text-2xl font-bold leading-snug sm:text-[1.75rem]">
          {t('home.what_i_do_goal')}
        </p>
      </Reveal>
    </section>
  );
};
