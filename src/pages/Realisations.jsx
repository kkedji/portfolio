import React from 'react';
import { useTranslation } from 'react-i18next';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';
import { PageBody } from '../components/ui/PageBody';
import { MicrofinanceHighlight } from '../components/home/MicrofinanceHighlight';
import { UNHCRHighlight } from '../components/home/UNHCRHighlight';

const Realisations = () => {
  const { t } = useTranslation();

  return (
    <>
      <ShapeLandingHero
        badge={t('realisationsPage.badge')}
        title1={t('realisationsPage.title')}
        title2={t('realisationsPage.title2')}
        description={t('realisationsPage.description')}
      />
      <PageBody className="space-y-20 sm:space-y-28">
        <MicrofinanceHighlight />
        <hr className="border-gray-200" />
        <UNHCRHighlight />
        <p className="mx-auto max-w-2xl text-balance text-center text-lg text-gray-600">
          {t('casestudies.sectionDesc')}
        </p>
      </PageBody>
    </>
  );
};

export default Realisations;
