import React from 'react';
import { useTranslation } from 'react-i18next';
import { Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';
import { PageBody } from '../components/ui/PageBody';
import { ContactForm } from '../components/ContactForm';
import { LINKEDIN_URL, EMAIL, PHONE_LABEL, PHONE_HREF, ADDRESS } from '../lib/links';

const Contact = () => {
  const { t } = useTranslation();

  const channels = [
    { Icon: Mail, label: t('contact.fields.email'), value: EMAIL, href: `mailto:${EMAIL}` },
    { Icon: Phone, label: t('contact.fields.telephone'), value: PHONE_LABEL, href: PHONE_HREF },
    { Icon: Linkedin, label: 'LinkedIn', value: 'Sename Kudjo Kedji', href: LINKEDIN_URL, external: true },
    { Icon: MapPin, label: t('contact.address'), value: ADDRESS },
  ];

  return (
    <>
      <ShapeLandingHero
        badge={t('footer.contact')}
        title1={t('contact.title1')}
        title2={t('contact.title2')}
        description={t('contact.desc')}
      />
      <PageBody className="grid gap-12 lg:grid-cols-[1.7fr_1fr] lg:gap-16">
        <ContactForm />
        <aside className="lg:pt-10">
          <h2 className="text-2xl font-bold tracking-tight">{t('contact.direct_title')}</h2>
          <ul className="mt-6 divide-y divide-gray-200">
            {channels.map(({ Icon, label, value, href, external }) => (
              <li key={label} className="flex items-center gap-4 py-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-sm text-gray-600">{label}</span>
                  {href ? (
                    <a
                      href={href}
                      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
                      className="break-words font-bold text-gray-900 transition-colors hover:text-blue-600"
                    >
                      {value}
                    </a>
                  ) : (
                    <span className="font-bold text-gray-900">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </PageBody>
    </>
  );
};

export default Contact;
