import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { FolderOpen, Briefcase, User, Globe, Map, MoveRight, ShieldCheck } from 'lucide-react';
import { cn } from '../lib/utils';
import { MenuToggleIcon } from './ui/MenuToggleIcon';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from './ui/NavigationMenu';

const itemClass = (active) =>
  cn(
    'inline-flex h-10 items-center rounded-full px-4 text-sm font-semibold transition-colors',
    active ? 'bg-blue-50 text-blue-700' : 'bg-transparent text-gray-700 hover:bg-gray-100 hover:text-gray-900'
  );

export default function Header() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const scrolled = useScrolled(10);

  const isFrench = !i18n.language.startsWith('en');
  const solutions = [
    { title: t('header.projects'), href: '/projets', description: t('header.projects_desc'), Icon: FolderOpen },
    { title: t('header.apps'), href: '/applications', description: t('header.apps_desc'), Icon: Briefcase },
  ];
  const profile = [
    { title: t('header.profile_about'), href: '/about', description: t('header.profile_about_desc'), Icon: User },
    { title: t('header.profile_journey'), href: '/parcours', description: t('header.profile_journey_desc'), Icon: Map },
    { title: t('header.governance'), href: '/ai-governance', description: t('header.governance_desc'), Icon: ShieldCheck },
  ];
  const isIn = (links) => links.some(({ href }) => href === pathname);

  // Le menu mobile se ferme au changement de page, avec Échap, ou si l'écran s'élargit.
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const wide = window.matchMedia('(min-width: 768px)');
    const close = () => setOpen(false);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [open]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full border-b bg-white transition-shadow duration-300',
        scrolled ? 'border-gray-200 shadow-sm' : 'border-transparent'
      )}
    >
      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0" aria-label="SKK Analytics">
          <img src="/images/logo-skk-analytics.webp" alt="" width="480" height="245" className="h-12 w-auto" />
        </Link>

        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-1">
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link to="/" className={itemClass(pathname === '/')}>{t('header.home')}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <Dropdown label={t('header.solutions')} links={solutions} active={isIn(solutions)} />
            <NavigationMenuItem>
              <NavigationMenuLink asChild>
                <Link to="/realisations" className={itemClass(pathname === '/realisations')}>{t('header.realisations')}</Link>
              </NavigationMenuLink>
            </NavigationMenuItem>
            <Dropdown label={t('header.profile')} links={profile} active={isIn(profile)} />
          </NavigationMenuList>
        </NavigationMenu>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => i18n.changeLanguage(isFrench ? 'en' : 'fr')}
            aria-label={t('a11y.language')}
            className="inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-bold text-primary transition-colors hover:bg-gray-100"
          >
            <Globe className="h-4 w-4" aria-hidden="true" />
            {isFrench ? 'EN' : 'FR'}
          </button>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={t('a11y.menu')}
            className="grid h-11 w-11 place-items-center rounded-full text-gray-900 transition-colors hover:bg-gray-100 md:hidden"
          >
            <MenuToggleIcon open={open} className="h-6 w-6" duration={300} />
          </button>
        </div>
      </div>

      {open &&
        createPortal(
          <nav id="menu-mobile" className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-white px-5 pb-10 pt-4 text-gray-900 md:hidden">
            <Link to="/" onClick={() => setOpen(false)} className="flex min-h-[3.5rem] items-center border-b border-gray-200 text-xl font-bold">
              {t('header.home')}
            </Link>
            <MobileGroup label={t('header.solutions')} links={solutions} onNavigate={() => setOpen(false)} />
            <Link
              to="/realisations"
              onClick={() => setOpen(false)}
              className="flex min-h-[3.5rem] items-center justify-between border-y border-gray-200 text-xl font-bold"
            >
              {t('header.realisations')}
              <MoveRight className="h-5 w-5 text-blue-600" aria-hidden="true" />
            </Link>
            <MobileGroup label={t('header.profile')} links={profile} onNavigate={() => setOpen(false)} />
          </nav>,
          document.body
        )}
    </header>
  );
}

function Dropdown({ label, links, active }) {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className={itemClass(active)}>{label}</NavigationMenuTrigger>
      <NavigationMenuContent>
        <ul className="grid w-[34rem] grid-cols-2 gap-1 p-2">
          {links.map((item) => (
            <li key={item.href}>
              <NavigationMenuLink asChild>
                <ItemLink {...item} />
              </NavigationMenuLink>
            </li>
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}

function MobileGroup({ label, links, onNavigate }) {
  return (
    <div className="py-5">
      <p className="mb-2 text-sm font-bold text-gray-500">{label}</p>
      {links.map((item) => (
        <ItemLink key={item.href} {...item} onClick={onNavigate} className="-mx-3" />
      ))}
    </div>
  );
}

const ItemLink = React.forwardRef(({ title, description, Icon, href, className, ...props }, ref) => (
  <Link
    ref={ref}
    to={href}
    className={cn('flex items-center gap-4 rounded-2xl p-3 transition-colors hover:bg-blue-50 focus-visible:bg-blue-50', className)}
    {...props}
  >
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
      <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
    </span>
    <span>
      <span className="block font-bold text-gray-900">{title}</span>
      <span className="mt-0.5 block text-sm leading-snug text-gray-600">{description}</span>
    </span>
  </Link>
));
ItemLink.displayName = 'ItemLink';

function useScrolled(threshold) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);
  return scrolled;
}
