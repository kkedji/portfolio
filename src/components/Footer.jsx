import React from 'react';
import { Linkedin, Github, Mail, MapPin, Phone, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LINKEDIN_URL, TWITTER_URL, GITHUB_URL, EMAIL, PHONE_LABEL, PHONE_HREF, ADDRESS } from '../lib/links';

const socialLinks = [
  { Icon: Linkedin, label: 'LinkedIn', href: LINKEDIN_URL },
  { Icon: Twitter, label: 'Twitter', href: TWITTER_URL },
  { Icon: Github, label: 'GitHub', href: GITHUB_URL },
];

const linkClass = 'inline-flex min-h-[2.25rem] items-center text-slate-300 transition-colors hover:text-white';

function LinkColumn({ title, links }) {
  return (
    <div>
      <h2 className="font-bold text-white">{title}</h2>
      <ul className="mt-4 space-y-1.5">
        {links.map(({ text, href }) => (
          <li key={href}>
            <Link className={linkClass} to={href}>{text}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { t } = useTranslation();

  return (

    <footer className="relative bg-background">
      <div className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-3">
          <div>
            <span className="inline-block rounded-2xl bg-white px-5 py-3">
              <img src="/images/logo-skk-analytics.webp" alt="SKK Analytics" width="480" height="245" className="h-14 w-auto" />
            </span>
            <p className="mt-6 max-w-sm text-pretty leading-relaxed text-slate-300">{t('footer.desc')}</p>
            <ul className="mt-7 flex gap-3">
              {socialLinks.map(({ Icon, label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-blue-600"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-2">
            <LinkColumn
              title={t('footer.about')}
              links={[
                { text: t('header.profile_about'), href: '/about' },
                { text: t('header.profile_journey'), href: '/parcours' },
                { text: t('header.governance'), href: '/ai-governance' },
              ]}
            />
            <LinkColumn
              title={t('header.solutions')}
              links={[
                { text: t('header.apps'), href: '/applications' },
                { text: t('header.projects'), href: '/projets' },
              ]}
            />
            <div>
              <h2 className="font-bold text-white">{t('footer.contact')}</h2>
              <address className="mt-4 space-y-1.5 not-italic">
                <a href={`mailto:${EMAIL}`} className={`${linkClass} gap-2.5`}>
                  <Mail className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                  {EMAIL}
                </a>
                <br />
                <a href={PHONE_HREF} className={`${linkClass} gap-2.5`}>
                  <Phone className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                  {PHONE_LABEL}
                </a>
                <p className="flex min-h-[2.25rem] items-center gap-2.5 text-slate-300">
                  <MapPin className="h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                  {ADDRESS}
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-7 text-sm text-slate-400 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} SKK Analytics. {t('footer.allRights')}</p>
          <p>{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  );
}
