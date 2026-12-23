import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

/** Filtres avec indicateur animé. */
export function Tabs({ tabs, activeTab, onTabChange, className, label }) {
  return (
    <div role="group" aria-label={label} className={cn('flex flex-wrap justify-center gap-1', className)}>
      {tabs.map((tab) => {
        const active = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={active}
            onClick={() => onTabChange?.(tab.id)}
            className={cn(
              'relative min-h-[2.75rem] whitespace-nowrap rounded-full px-4 text-sm font-semibold transition-colors sm:px-5',
              active ? 'text-white' : 'text-gray-600 hover:text-blue-700'
            )}
          >
            {active && (
              <motion.span
                layoutId="tab-actif"
                className="absolute inset-0 rounded-full bg-blue-600"
                transition={{ type: 'spring', stiffness: 420, damping: 36 }}
              />
            )}
            <span className="relative">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
