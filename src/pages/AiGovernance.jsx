import React from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, ClipboardList, Database, Scale, UserCheck } from 'lucide-react';
import { articles } from '../data/articles';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';
import { PageBody } from '../components/ui/PageBody';
import { SectionHeading } from '../components/ui/SectionHeading';
import { CtaPanel } from '../components/ui/CtaPanel';
import { Reveal } from '../components/ui/Reveal';

const themes = [
  { key: 'inventory', Icon: ClipboardList },
  { key: 'risk', Icon: Scale },
  { key: 'data', Icon: Database },
  { key: 'human', Icon: UserCheck },
];

const frameworks = [
  { key: 'nist', name: 'NIST AI RMF', href: 'https://www.nist.gov/itl/ai-risk-management-framework' },
  { key: 'iso', name: 'ISO/IEC 42001', href: 'https://www.iso.org/standard/81230.html' },
  { key: 'euai', name: 'EU AI Act', href: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' },
];

const external = { target: '_blank', rel: 'noopener noreferrer' };

const AiGovernance = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language.startsWith('en') ? 'en' : 'fr';

  return (
    <>
      <ShapeLandingHero
        badge={t('governance.badge')}
        title1={t('governance.title1')}
        title2={t('governance.title2')}
        description={t('governance.desc')}
      />
      <PageBody className="space-y-24 sm:space-y-32">
        <section className="grid gap-10 lg:grid-cols-5 lg:gap-14">
          <Reveal className="lg:col-span-3">
            <h2 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{t('governance.why_title')}</h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-gray-600">{t('governance.why_1')}</p>
            <p className="mt-4 text-pretty text-lg leading-relaxed text-gray-600">{t('governance.why_2')}</p>
          </Reveal>
          <Reveal delay={0.1} className="relative flex overflow-hidden rounded-[2rem] bg-primary p-8 text-white sm:p-10 lg:col-span-2">
            <div className="grid-lines absolute inset-0" aria-hidden="true" />
            <p className="relative self-end text-pretty text-2xl font-bold leading-snug sm:text-[1.75rem]">
              {t('governance.why_goal')}
            </p>
          </Reveal>
        </section>

        <section>
          <SectionHeading title={t('governance.articles_title')} description={t('governance.articles_desc')} />
          <ul className="mx-auto mt-12 max-w-4xl divide-y divide-gray-200 border-y border-gray-200">
            {articles.map((article) => (
              <Reveal as="li" key={article.url}>
                <a href={article.url} {...external} className="group flex items-start justify-between gap-6 py-8">
                  <span>
                    <span className="block text-sm font-semibold text-blue-600">{t(`governance.article_${article.lang}`)}</span>
                    <span
                      lang={article.lang}
                      className="mt-2 block text-balance text-2xl font-bold leading-snug transition-colors group-hover:text-blue-600 sm:text-3xl"
                    >
                      {article.title}
                    </span>
                    {article.summary?.[lang] && (
                      <span className="mt-3 block text-pretty text-lg leading-relaxed text-gray-600">{article.summary[lang]}</span>
                    )}
                    <span className="mt-4 block font-bold text-blue-600">{t('governance.article_read')}</span>
                  </span>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </section>

        <section>
          <SectionHeading title={t('governance.themes_title')} description={t('governance.themes_desc')} />
          <ul className="mt-14 grid gap-x-14 gap-y-10 sm:grid-cols-2">
            {themes.map(({ key, Icon }, idx) => (
              <Reveal as="li" key={key} delay={idx * 0.06} className="flex items-start gap-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blue-50 text-blue-600">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{t(`governance.themes.${key}.title`)}</h3>
                  <p className="mt-2 text-pretty leading-relaxed text-gray-600">{t(`governance.themes.${key}.desc`)}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('governance.frameworks_title')}</h2>
          <dl className="mt-6 divide-y divide-gray-200 border-y border-gray-200">
            {frameworks.map(({ key, name, href }) => (
              <div key={key} className="grid gap-2 py-5 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <dt>
                  <a href={href} {...external} className="inline-flex items-center gap-1.5 text-lg font-bold text-blue-600 hover:text-blue-700">
                    {name}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </dt>
                <dd className="text-pretty leading-relaxed text-gray-600">{t(`governance.frameworks.${key}`)}</dd>
              </div>
            ))}
          </dl>
        </section>

        <CtaPanel title={t('governance.cta_title')} description={t('governance.cta_desc')} button={t('governance.cta_btn')} />
      </PageBody>
    </>
  );
};

export default AiGovernance;
