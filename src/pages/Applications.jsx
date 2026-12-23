import React from 'react';
import { useTranslation } from 'react-i18next';
import { applicationsData } from '../data/applications';
import FeaturedAppDemo from '../components/ui/FeaturedAppDemo';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';
import { PageBody } from '../components/ui/PageBody';
import { CtaPanel } from '../components/ui/CtaPanel';

const Applications = () => {
  const { t } = useTranslation();

  const apps = applicationsData.map((app) => ({
    ...app,
    title: t(`apps.items.${app.id}.title`),
    description: t(`apps.items.${app.id}.desc`),
    features: ['f1', 'f2', 'f3'].map((key) => t(`apps.items.${app.id}.${key}`)),
  }));

  return (
    <>
      <ShapeLandingHero badge={t('apps.badge')} title1={t('header.apps')} title2={t('apps.title2')} />
      <PageBody>
        <div className="mb-20 divide-y divide-gray-200 sm:mb-24">
          {apps.map((app) => (
            <FeaturedAppDemo key={app.id} app={app} />
          ))}
        </div>
        <CtaPanel tone="light" title={t('apps.custom_cta_title')} description={t('apps.custom_cta_desc')} button={t('footer.contact')} />
      </PageBody>
    </>
  );
};

export default Applications;
