import React from 'react';
import { useTranslation } from 'react-i18next';
import { GlassmorphismPortfolioBlock } from '../components/ui/GlassmorphismPortfolioBlock';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';
import { PageBody } from '../components/ui/PageBody';

const About = () => {
  const { t } = useTranslation();

  return (
    <>
      <ShapeLandingHero
        badge={t('header.about')}
        title1={t('profile.hero_title1')}
        title2={t('profile.hero_title2')}
        description={t('home.intro_subtitle')}
      />
      <PageBody>
        <GlassmorphismPortfolioBlock />
      </PageBody>
    </>
  );
};

export default About;
