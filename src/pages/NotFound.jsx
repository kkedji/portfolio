import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';

const NotFound = () => {
  const { t } = useTranslation();
  return (
    <ShapeLandingHero badge={t('notFound.badge')} title1={t('notFound.title')} description={t('notFound.desc')}>
      <Link
        to="/"
        className="mt-9 inline-flex min-h-[3rem] items-center gap-2 rounded-full bg-white px-7 font-bold text-primary transition-colors hover:bg-blue-50"
      >
        {t('notFound.btn')}
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Link>
    </ShapeLandingHero>
  );
};

export default NotFound;
