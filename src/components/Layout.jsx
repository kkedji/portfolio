import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Header from './Header';
import Footer from './Footer';

const titleKeys = {
  '/': 'meta.home',
  '/applications': 'header.apps',
  '/projets': 'header.projects',
  '/realisations': 'header.realisations',
  '/about': 'header.profile_about',
  '/parcours': 'header.profile_journey',
  '/ai-governance': 'header.governance',
  '/contact': 'footer.contact',
};

const Layout = ({ children }) => {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const lang = i18n.language.startsWith('en') ? 'en' : 'fr';

  // Chaque nouvelle page s'ouvre en haut.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // Titre, description et langue du document suivent la page affichée.
  useEffect(() => {
    const path = pathname.replace(/(.)\/+$/, '$1');
    document.documentElement.lang = lang;
    document.title = `SKK Analytics - ${t(titleKeys[path] || 'notFound.title')}`;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.desc'));
  }, [pathname, lang, t]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <a
        href="#contenu"
        className="sr-only z-[60] rounded-full bg-blue-600 px-5 py-3 font-bold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        {t('a11y.skip')}
      </a>
      <Header />
      <main id="contenu" className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
