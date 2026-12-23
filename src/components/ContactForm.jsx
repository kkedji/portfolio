import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';
import { EMAIL } from '../lib/links';

// Formulaire reçu par Netlify Forms. Il est déclaré dans public/__forms.html :
// tout champ ajouté ici doit aussi y être ajouté.
const FORM_NAME = 'contact';
const FORM_ENDPOINT = '/__forms.html';
const EMPTY = { nom: '', email: '', organisation: '', telephone: '', besoin: '', message: '' };
const REQUIRED = ['nom', 'email', 'message'];

const validate = (values) => {
  const errors = {};
  REQUIRED.forEach((name) => {
    if (!values[name].trim()) errors[name] = `contact.errors.${name}`;
  });
  if (!errors.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'contact.errors.email_format';
  }
  return errors;
};

const inputClass = (error) =>
  cn(
    'block w-full scroll-mt-32 rounded-xl border bg-white px-4 py-3 text-base text-gray-900 transition-colors',
    'focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/25',
    error ? 'border-red-600' : 'border-gray-400 hover:border-gray-500'
  );

export function ContactForm() {
  const { t, i18n } = useTranslation();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | failed
  const formRef = useRef(null);
  const sentRef = useRef(null);
  const honeypotRef = useRef(null);

  useEffect(() => {
    if (status === 'sent') sentRef.current?.focus();
  }, [status]);

  const onChange = ({ target: { name, value } }) => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors(({ [name]: _, ...rest }) => rest);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    const found = validate(values);
    setErrors(found);
    const [firstInvalid] = Object.keys(found);
    if (firstInvalid) {
      formRef.current.elements[firstInvalid].focus();
      return;
    }

    setStatus('sending');
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({
          'form-name': FORM_NAME,
          ...values,
          email: values.email.trim(),
          besoin: values.besoin && t(`contact.needs.${values.besoin}`),
          langue: i18n.language.startsWith('en') ? 'Anglais' : 'Français',
          'bot-field': honeypotRef.current.value,
        }).toString(),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      setValues(EMPTY);
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  if (status === 'sent') {
    return (
      <div className="flex h-full flex-col items-start justify-center rounded-[2rem] bg-blue-50 p-7 sm:p-12">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-blue-600 text-white">
          <Check className="h-7 w-7" strokeWidth={3} aria-hidden="true" />
        </span>
        <h2 ref={sentRef} tabIndex={-1} className="mt-6 text-3xl font-bold tracking-tight focus:outline-none">
          {t('contact.sent_title')}
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-gray-600">{t('contact.sent_desc')}</p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-8 inline-flex min-h-[3.25rem] items-center rounded-full bg-blue-600 px-8 font-bold text-white transition-colors hover:bg-blue-700"
        >
          {t('contact.again')}
        </button>
      </div>
    );
  }

  const field = (name) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    required: REQUIRED.includes(name),
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `contact-${name}-error` : undefined,
    className: inputClass(errors[name]),
  });
  const wrapper = (name) => ({
    name,
    label: t(`contact.fields.${name}`),
    optional: !REQUIRED.includes(name) && t('contact.optional'),
    error: errors[name] && t(errors[name]),
  });

  // Si l'envoi échoue, le message déjà écrit peut partir par e-mail.
  const mailBody = [values.message, '', values.nom, values.organisation, values.telephone].join('\n').trim();
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent('SKK Analytics')}&body=${encodeURIComponent(mailBody)}`;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="rounded-[2rem] bg-blue-50 p-6 sm:p-10">
      <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">{t('contact.form_title')}</h2>
      <div className="mt-7 grid gap-x-5 gap-y-6 sm:grid-cols-2">
        <Field {...wrapper('nom')}>
          <input type="text" autoComplete="name" {...field('nom')} />
        </Field>
        <Field {...wrapper('email')}>
          <input type="email" autoComplete="email" {...field('email')} />
        </Field>
        <Field {...wrapper('organisation')}>
          <input type="text" autoComplete="organization" {...field('organisation')} />
        </Field>
        <Field {...wrapper('telephone')}>
          <input type="tel" autoComplete="tel" {...field('telephone')} />
        </Field>
        <Field {...wrapper('besoin')} className="sm:col-span-2">
          <div className="relative">
            <select {...field('besoin')} className={cn(inputClass(), 'appearance-none pr-12')}>
              <option value="">{t('contact.needs_placeholder')}</option>
              {Object.entries(t('contact.needs', { returnObjects: true })).map(([key, label]) => (
                <option key={key} value={key}>{label}</option>
              ))}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-600" aria-hidden="true" />
          </div>
        </Field>
        <Field {...wrapper('message')} className="sm:col-span-2">
          <textarea rows={6} {...field('message')} />
        </Field>
      </div>

      {/* Piège à robots : invisible pour les visiteurs. */}
      <div className="hidden" aria-hidden="true">
        <input ref={honeypotRef} type="text" name="bot-field" tabIndex={-1} autoComplete="off" />
      </div>

      <div role="alert">
        {status === 'failed' && (
          <p className="mt-6 rounded-xl border border-red-600 bg-white px-4 py-3 text-red-700">
            {t('contact.failed')}{' '}
            <a href={mailto} className="font-bold underline underline-offset-2">{t('contact.failed_link')}</a>
          </p>
        )}
      </div>

      <button
        type="submit"
        aria-disabled={status === 'sending'}
        className="group mt-8 inline-flex min-h-[3.25rem] w-full items-center justify-center gap-3 rounded-full bg-blue-600 px-8 font-bold text-white transition-colors hover:bg-blue-700 aria-disabled:cursor-wait aria-disabled:opacity-70 sm:w-auto"
      >
        {t(status === 'sending' ? 'contact.sending' : 'contact.send')}
        <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </button>
    </form>
  );
}

function Field({ name, label, optional, error, className, children }) {
  return (
    <div className={className}>
      <label htmlFor={`contact-${name}`} className="mb-2 block font-semibold text-gray-900">
        {label}
        {optional && <span className="font-normal text-gray-600"> {optional}</span>}
      </label>
      {children}
      {error && <p id={`contact-${name}-error`} className="mt-2 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}
