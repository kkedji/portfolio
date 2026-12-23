import React, { useState } from 'react';
import { Filter, ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { projectsData } from '../data/projects';
import { Tabs } from '../components/ui/VercelTabs';
import { ShapeLandingHero } from '../components/ui/ShapeLandingHero';
import { PageBody } from '../components/ui/PageBody';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SmartImage } from '../components/ui/SmartImage';
import { CtaPanel } from '../components/ui/CtaPanel';
import { Reveal } from '../components/ui/Reveal';

const countOf = (category) => projectsData.filter((p) => p.category === category).length;

const Projects = () => {
  const { t } = useTranslation();
  const [category, setCategory] = useState('all');

  const tabs = [
    { id: 'all', label: t('projects.tab_all') },
    { id: 'Power BI', label: 'Power BI' },
    { id: 'Python', label: 'Python' },
    { id: 'SQL', label: 'SQL' },
  ];
  const stats = [
    { value: countOf('Power BI'), label: t('projects.stats_powerbi') },
    { value: countOf('Python'), label: t('projects.stats_python') },
    { value: countOf('SQL'), label: t('projects.stats_sql') },
  ];
  const projects = category === 'all' ? projectsData : projectsData.filter((p) => p.category === category);

  return (
    <>
      <ShapeLandingHero badge={t('projects.badge')} title1={t('header.projects')} title2={t('projects.title2')} />

      <PageBody>
        <SectionHeading
          title={t('projects.recent_heading')}
          accent={category === 'all' ? t('projects.featured_sub') : category}
          description={t('projects.desc_short')}
        />

        <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-[2rem] bg-gray-100 p-3 md:flex-row md:rounded-full md:pl-7">
          <p className="flex items-center gap-3 pt-2 font-bold md:pt-0" aria-live="polite">
            <Filter className="h-5 w-5 text-blue-600" aria-hidden="true" />
            {t('projects.filter_by')}
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-sm text-blue-700">{projects.length}</span>
          </p>
          <Tabs tabs={tabs} activeTab={category} onTabChange={setCategory} label={t('projects.filter_by')} />
        </div>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {projects.map((project, index) => (
            <Reveal as="li" key={project.id} delay={(index % 3) * 0.06}>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl hover:shadow-blue-900/10"
              >
                <div className="overflow-hidden border-b border-gray-200 bg-gray-100">
                  <SmartImage
                    src={project.image}
                    alt=""
                    className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="text-sm font-bold text-blue-600">{project.category}</p>
                  <h3 className="mt-2 text-balance text-xl font-bold leading-snug tracking-tight transition-colors group-hover:text-blue-700">
                    {t(`projects.items.${project.id}.title`)}
                  </h3>
                  <p className="mt-3 line-clamp-3 leading-relaxed text-gray-600">{t(`projects.items.${project.id}.desc`)}</p>
                  <span className="mt-auto inline-flex items-center gap-1.5 pt-6 font-bold text-blue-600">
                    {t('casestudies.viewMore')}
                    <ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>

        <Reveal className="my-20 sm:my-24">
          <dl className="grid divide-y divide-gray-200 border-y border-gray-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col px-6 py-8 text-center">
                <dt className="order-2 mt-1 font-semibold text-gray-600">{label}</dt>
                <dd className="text-5xl font-extrabold tracking-tight text-blue-600 sm:text-6xl">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <CtaPanel tone="dark" title={t('projects.cta_title')} description={t('projects.cta_desc')} button={t('footer.contact')} />
      </PageBody>
    </>
  );
};

export default Projects;
