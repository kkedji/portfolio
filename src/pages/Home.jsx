import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';
import { PageBody } from '../components/ui/PageBody';
import { CtaPanel } from '../components/ui/CtaPanel';
import { PositioningSection } from '../components/home/PositioningSection';
import { HowItWorks } from '../components/home/HowItWorks';
import { AssessmentOffer } from '../components/home/AssessmentOffer';
import { LINKEDIN_URL } from '../lib/links';

// "+30 % optimisation des revenus (analyse financière)" -> chiffre, libellé, précision
const splitMetric = (metric) => {
  const [, value, label, detail] = metric.match(/^([^ ]+) (.*?)(?: \((.*)\))?$/) || [null, metric, '', ''];
  return { value, label, detail };
};

const Home = () => {
  const { t } = useTranslation();
  const [title1, title2] = t('home.intro_title').split('&');
  const metrics = Object.values(t('home.hero_metrics', { returnObjects: true })).map(splitMetric);

  return (
    <>
      <ShapeLandingHero
        badge={t('home.welcome')}
        title1={title2 ? `${title1.trim()}\u00a0&` : title1}
        title2={title2}
        title2ClassName="bg-gradient-to-r from-rose-400 via-pink-500 to-orange-400"
        description={t('home.intro_subtitle')}
      >
        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex min-h-[3.25rem] w-full max-w-xs items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-6 sm:px-8 font-bold text-primary transition-colors hover:bg-blue-50 sm:w-auto"
          >
            {t('home.cta_book')}
            <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </a>
          <Link
            to="/realisations"
            className="inline-flex min-h-[3.25rem] w-full max-w-xs items-center justify-center rounded-full border border-white/30 bg-[#1a2b4b] px-8 font-bold text-white transition-colors hover:bg-primary sm:w-auto"
          >
            {t('home.cta_cases')}
          </Link>
        </div>

        <dl className="mt-14 grid gap-px overflow-hidden rounded-3xl border border-white/15 bg-white/15 sm:grid-cols-3">
          {metrics.map(({ value, label, detail }) => (
            <div key={value} className="flex flex-col bg-[#111b33] px-5 py-6">
              <dt className="order-2 mt-1 text-sm text-slate-200">
                <span className="block font-semibold first-letter:uppercase">{label}</span>
                <span className="mt-0.5 block text-slate-400 first-letter:uppercase">{detail}</span>
              </dt>
              <dd className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{value}</dd>
            </div>
          ))}
        </dl>
      </ShapeLandingHero>

      <PageBody className="space-y-24 sm:space-y-32">
        <PositioningSection />
        <HowItWorks />
        <AssessmentOffer />
        <CtaPanel title={t('home.final_cta_text')} button={t('home.final_cta_btn')} />
      </PageBody>
    </>
  );
};

export default Home;
