import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';

const LINE = 'M0 285 C140 280 220 245 340 250 S560 280 700 245 S900 215 1000 225 S1160 200 1240 130 S1380 40 1440 20';

/** Courbe de données décorative, en fond du hero. */
function DataLine() {
  return (
    <svg
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
      className="absolute inset-x-0 bottom-0 h-2/3 w-full"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hero-area" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#60a5fa" stopOpacity="0.22" />
          <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={`${LINE} V300 H0 Z`}
        fill="url(#hero-area)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.4, delay: 0.8 }}
      />
      <motion.path
        d={LINE}
        fill="none"
        stroke="#60a5fa"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

const rise = (i) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay: 0.08 * i, ease: [0.22, 1, 0.36, 1] },
});

export function ShapeLandingHero({ badge, title1, title2, title2ClassName, description, children }) {
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden bg-primary pb-28 pt-16 sm:pb-36 sm:pt-24">
      <div className="absolute inset-0 bg-gradient-to-t from-background via-[#0b1120]/60 to-transparent" aria-hidden="true" />
      <div className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" aria-hidden="true" />
      <DataLine />

      <div className="relative mx-auto w-full max-w-4xl px-5 text-center sm:px-6">
        {badge && (
          <motion.p
            {...rise(0)}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400" aria-hidden="true" />
            {badge}
          </motion.p>
        )}

        <motion.h1
          {...rise(1)}
          className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
        >
          <span className="block">{title1}</span>
          {title2 && (
            <span className={cn('block pb-1', title2ClassName && 'bg-clip-text text-transparent', title2ClassName)}>
              {title2}
            </span>
          )}
        </motion.h1>

        {description && (
          <motion.p
            {...rise(2)}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-200 sm:text-lg"
          >
            {description}
          </motion.p>
        )}

        {children && <motion.div {...rise(3)}>{children}</motion.div>}
      </div>
    </div>
  );
}
