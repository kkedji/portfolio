import React from 'react';
import { useTranslation } from 'react-i18next';
import { Timeline } from '../components/ui/Timeline';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';
import { PageBody } from '../components/ui/PageBody';
import { SectionHeading } from '../components/ui/SectionHeading';

const Journey = () => {
  const { t } = useTranslation();

  const items = [
    { key: 'banque', date: '2008 - 2015', status: 'completed' },
    { key: 'analyse', date: '2015 - 2019', status: 'completed' },
    { key: 'bi', date: '2019 - 2022', status: 'completed' },
    { key: 'solutions', date: t('home.timeline.solutions.date'), status: 'current' },
  ].map(({ key, ...item }) => ({
    ...item,
    title: t(`home.timeline.${key}.title`),
    description: t(`home.timeline.${key}.desc`),
    category: t(`home.timeline.${key}.category`),
  }));

  const words = t('home.timelineTitle').split(' ');

  return (
    <>
      <ShapeLandingHero
        badge={t('header.profile_journey')}
        title1={words.slice(0, 2).join(' ')}
        title2={words.slice(2).join(' ')}
        description={t('home.timelineDesc')}
      />
      <PageBody>
        <SectionHeading title={t('home.timelineTitle')} description={t('home.timelineDesc')} />
        <Timeline items={items} className="mt-14" />
        <p className="mx-auto mt-16 max-w-2xl text-balance text-center text-lg text-gray-600">
          {t('glassmorphism.cardDesc')}
        </p>
      </PageBody>
    </>
  );
};

export default Journey;
