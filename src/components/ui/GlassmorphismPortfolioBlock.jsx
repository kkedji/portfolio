import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Github, Linkedin, Twitter, Map, MoveRight, Database, Terminal, BarChart3, FileSpreadsheet } from 'lucide-react';
import { LINKEDIN_URL, TWITTER_URL, GITHUB_URL } from '../../lib/links';
import { Reveal } from './Reveal';

const socialLinks = [
  { label: 'LinkedIn', handle: 'Sename Kudjo Kedji', href: LINKEDIN_URL, Icon: Linkedin },
  { label: 'Twitter', handle: '@senameskk', href: TWITTER_URL, Icon: Twitter },
  { label: 'GitHub', handle: 'kkedji', href: GITHUB_URL, Icon: Github },
];

const tools = [
  { key: 'powerbi', Icon: BarChart3 },
  { key: 'python', Icon: Terminal },
  { key: 'sql', Icon: Database },
  { key: 'excel', Icon: FileSpreadsheet },
];

export function GlassmorphismPortfolioBlock() {
  const { t } = useTranslation();
  const [subtitle1, subtitle2] = t('glassmorphism.subtitle').split('&');

  return (
    <section className="grid gap-12 lg:grid-cols-2 lg:gap-16">
      <Reveal className="flex flex-col justify-center">
        <p className="self-start rounded-full bg-blue-50 px-4 py-1.5 text-sm font-bold text-blue-700">
          {t('glassmorphism.badge')}
        </p>
        <h2 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          SKK Analytics,
          <span className="block">{subtitle1.trim()}&nbsp;&amp;</span>
          <span className="block bg-gradient-to-r from-rose-400 to-pink-500 bg-clip-text pb-1 text-transparent">{subtitle2}</span>
        </h2>
        <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-gray-600">{t('glassmorphism.desc1')}</p>

        <h3 className="mt-10 text-lg font-bold">{t('glassmorphism.tools_title')}</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2">
          {tools.map(({ key, Icon }) => {
            // "SQL (extraction…)" -> nom + usage
            const [, name, usage] = t(`glassmorphism.tools_stack.${key}`).match(/^(.*?) \((.*)\)$/);
            return (
              <li key={key} className="rounded-3xl bg-gray-100 p-5">
                <Icon className="h-6 w-6 text-blue-600" strokeWidth={1.75} aria-hidden="true" />
                <p className="mt-3 font-bold">{name}</p>
                <p className="mt-0.5 text-sm leading-relaxed text-gray-600 first-letter:uppercase">{usage}</p>
              </li>
            );
          })}
        </ul>
      </Reveal>

      <Reveal delay={0.1} className="overflow-hidden rounded-[2rem] border border-gray-200">
        <div className="relative h-32 bg-primary">
          <div className="grid-lines absolute inset-0" aria-hidden="true" />
        </div>
        <div className="px-6 pb-7 text-center sm:px-8 sm:pb-8">
          <img
            src="/images/profile.webp"
            alt="Sename Kudjo Kedji"
            width="144"
            height="144"
            className="relative mx-auto -mt-[4.5rem] h-36 w-36 rounded-full border-4 border-white object-cover"
          />
          <h3 className="mt-4 text-2xl font-bold tracking-tight">Sename Kudjo Kedji</h3>
          <p className="mt-1 font-bold text-blue-600">{t('glassmorphism.cardSubtitle')}</p>
          <p className="mx-auto mt-3 max-w-sm text-pretty leading-relaxed text-gray-600">{t('glassmorphism.cardDesc')}</p>

          <Link
            to="/parcours"
            className="group mt-7 flex items-center gap-4 rounded-2xl bg-blue-600 p-4 text-left text-white transition-colors hover:bg-blue-700"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/15">
              <Map className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-bold">{t('header.profile_journey')}</span>
              <span className="block text-sm leading-snug text-blue-50">{t('header.profile_journey_desc')}</span>
            </span>
            <MoveRight className="h-5 w-5 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>

          <ul className="mt-3 divide-y divide-gray-200 text-left">
            {socialLinks.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl px-4 py-3.5 transition-colors hover:bg-blue-50"
                >
                  <Icon className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-bold">{label}</span>
                    <span className="block text-sm text-gray-600">{handle}</span>
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-gray-400 transition-colors group-hover:text-blue-600" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
