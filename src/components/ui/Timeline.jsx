import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, Circle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { cn } from '../../lib/utils';
import { Reveal } from './Reveal';

const statuses = {
  completed: { Icon: CheckCircle, icon: 'bg-emerald-50 text-emerald-600', badge: 'bg-emerald-50 text-emerald-700' },
  current: { Icon: Clock, icon: 'bg-blue-600 text-white', badge: 'bg-blue-600 text-white' },
  upcoming: { Icon: Circle, icon: 'bg-gray-100 text-gray-500', badge: 'bg-gray-100 text-gray-600' },
};

export function Timeline({ items = [], className }) {
  const { t } = useTranslation();

  if (items.length === 0) {
    return <p className={cn('text-center text-gray-500', className)}>{t('timeline.empty')}</p>;
  }

  return (
    <div className={cn('relative mx-auto max-w-4xl', className)}>
      <div className="absolute bottom-6 left-6 top-6 w-px bg-gray-200" aria-hidden="true" />
      <motion.div
        className="absolute bottom-6 left-6 top-6 w-px origin-top bg-blue-600"
        initial={{ scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: 'easeOut' }}
        aria-hidden="true"
      />

      <ol className="relative space-y-6">
        {items.map((item, index) => {
          const { Icon, icon, badge } = statuses[item.status] || statuses.upcoming;
          return (
            <Reveal as="li" key={item.title} delay={index * 0.06} className="flex items-start gap-4 sm:gap-7">
              <span className={cn('grid h-12 w-12 shrink-0 place-items-center rounded-full ring-8 ring-white', icon)}>
                <Icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="min-w-0 flex-1 rounded-3xl border border-gray-200 bg-white p-6 transition-colors hover:border-blue-300 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-lg font-extrabold tracking-tight text-blue-600">{item.date}</p>
                  <span className={cn('rounded-full px-3 py-1 text-sm font-semibold', badge)}>
                    {t(`timeline.status_${item.status}`)}
                  </span>
                </div>
                <h3 className="mt-2 text-balance text-xl font-bold tracking-tight sm:text-2xl">{item.title}</h3>
                <p className="mt-1 text-sm font-semibold text-gray-500">{item.category}</p>
                <p className="mt-4 text-pretty leading-relaxed text-gray-600">{item.description}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </div>
  );
}
