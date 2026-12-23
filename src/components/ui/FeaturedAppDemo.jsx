import React, { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Reveal } from './Reveal';
import { SmartImage } from './SmartImage';

export default function FeaturedAppDemo({ app }) {
  const { t } = useTranslation();
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <article className="py-16 first:pt-0 last:pb-0 sm:py-20">
      <Reveal>
        <header className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <h2 className="max-w-3xl text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl">{app.title}</h2>
          <a
            href={app.demoLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[2.75rem] shrink-0 items-center gap-2 self-start rounded-full bg-blue-50 px-5 text-sm font-bold text-blue-700 transition-colors hover:bg-blue-100"
          >
            {app.siteLabel}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </header>
        <p className="mt-5 max-w-4xl text-pretty text-lg leading-relaxed text-gray-600">{app.description}</p>
      </Reveal>

      <Reveal delay={0.08} className="mt-10 grid gap-6 lg:grid-cols-3">
        <div className="relative aspect-video overflow-hidden rounded-[2rem] border border-gray-200 bg-gray-100 lg:col-span-2 lg:aspect-auto lg:min-h-[27rem]">
          {isPlaying ? (
            <iframe
              className="absolute inset-0 h-full w-full bg-black"
              src={`${app.videoUrl}?autoplay=1`}
              title={app.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label={`${t('apps.play')} : ${app.title}`}
              className="group absolute inset-0 h-full w-full"
            >
              <SmartImage src={app.thumbnail} alt="" className="h-full w-full object-cover" />
              <span className="absolute bottom-4 right-4 inline-flex min-h-[3rem] min-w-[3rem] items-center justify-center gap-2.5 rounded-full bg-blue-600 sm:pl-4 sm:pr-6 font-bold text-white shadow-lg shadow-blue-900/30 transition-colors group-hover:bg-blue-700 sm:bottom-auto sm:right-6 sm:top-6">
                <Play className="h-5 w-5 fill-current" aria-hidden="true" />
                <span className="hidden sm:inline">{t('apps.watch')}</span>
              </span>
            </button>
          )}
        </div>

        <div className="flex flex-col rounded-[2rem] bg-gray-100 p-7 sm:p-8">
          <h3 className="text-xl font-bold">{t('apps.features')}</h3>
          <ol className="mt-2 flex flex-1 flex-col divide-y divide-gray-200">
            {app.features.map((feature, i) => (
              <li key={feature} className="flex flex-1 items-center gap-4 py-5 last:pb-0">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-100 text-sm font-bold text-blue-700" aria-hidden="true">
                  {i + 1}
                </span>
                <span className="min-w-0 text-pretty leading-relaxed text-gray-700">{feature}</span>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      <div className="mt-6 flex flex-wrap items-center gap-2.5">
        <h3 className="mr-2 text-sm font-bold text-gray-900">{t('apps.tech_label')}</h3>
        {app.tags.map((tag) => (
          <span key={tag} className="rounded-full border border-gray-200 px-4 py-1.5 text-sm font-medium text-gray-700">
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
