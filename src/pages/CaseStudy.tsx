import { useParams, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Shield, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

type Item = string | { title: string; text?: string; points?: string[] };
type Compare = { label: string; before: string; after: string };
type Section = { title: string; text?: string; items?: Item[]; compare?: Compare[]; scroll?: boolean };

const groupCard = 'rounded-[14px] bg-white overflow-hidden';
const rowDivider = "relative not-first:before:content-[''] not-first:before:absolute not-first:before:top-0 not-first:before:start-4 not-first:before:end-0 not-first:before:h-[0.5px] not-first:before:bg-[#C6C6C8]";

export function CaseStudy() {
  const { id } = useParams();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Read study data from translation files
  const study = t(`caseStudiesData.${id}`, { returnObjects: true }) as any;

  if (!study || !study.title) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 text-center">
        <h2 className="text-2xl font-light text-app-text mb-6">{t('caseStudy.notFound')}</h2>
        <Link to="/#projects" className="text-lg font-light text-app-text link-underline pb-0.5">
          {isRtl ? '↖' : '↗'} {t('caseStudy.return')}
        </Link>
      </div>
    );
  }

  const image = study.image;
  const metrics = Array.isArray(study.metrics) ? study.metrics : null;
  const meta = Array.isArray(study.meta) ? study.meta : null;
  const liveLinks = Array.isArray(study.liveLinks) ? study.liveLinks : (study.url ? [{ label: t('caseStudy.visit'), url: study.url }] : []);
  const contactUrl = `https://wa.me/967770859270?text=${encodeURIComponent(isRtl ? `أهلاً محمد، اطلعت على دراسة حالة ${study.title} وأود مناقشة مشروع مشابه` : `Hi Mohamed, I read your case study for ${study.title} and would love to discuss a similar project`)}`;

  const sections: Section[] = Array.isArray(study.sections) ? study.sections : buildLegacySections(study, t);

  const BackChevron = isRtl ? ChevronRight : ChevronLeft;

  return (
    <article className="min-h-screen bg-[#F2F2F7] text-black pb-16 sm:pb-20">
      <nav
        className="sticky top-0 z-30 bg-[#F2F2F7]/80 backdrop-blur-[20px] border-b-[0.5px] border-[#C6C6C8] mb-6 sm:mb-8"
        aria-label="Case study navigation"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-0.5 min-h-[44px] text-[17px] font-normal text-[#007AFF] hover:opacity-70 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
          >
            <BackChevron className="size-5 shrink-0" aria-hidden="true" />
            <span>{t('caseStudy.back')}</span>
          </Link>

          {id === 'jouda-food' && (
            <Link
              to="/pricing"
              className="inline-flex items-center gap-1 min-h-[36px] px-3 rounded-full bg-[#007AFF]/10 text-[#007AFF] text-[13px] font-medium hover:bg-[#007AFF]/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
            >
              <span>{t('caseStudy.pricingCtaButton')}</span>
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          )}
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Header */}
        <header className="mb-8 flex flex-col items-center text-center">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-black mb-3 leading-tight"
          >
            {study.title}
          </motion.h1>

          {(study.category || study.period) && (
            <div className="mb-3 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[13px] text-[#6E6E73]">
              {study.category && <span>{study.category}</span>}
              {study.category && study.period && <span aria-hidden="true">•</span>}
              {study.period && <span>{study.period}</span>}
            </div>
          )}

          {study.tagline && (
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="text-base text-[#48484A] leading-[1.65] max-w-xl"
            >
              {study.tagline}
            </motion.p>
          )}
        </header>

        {/* Hero Visual */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="mb-6"
        >
          <div className="relative overflow-hidden rounded-[14px] bg-white shadow-sm">
            {image ? (
              <img
                src={image}
                alt={study.title}
                fetchPriority="high"
                className="w-full h-auto block touch-colorful hover:scale-[1.02] transition-transform duration-700 ease-out motion-reduce:transform-none"
                onError={(e) => { (e.target as HTMLElement).style.display = 'none'; }}
              />
            ) : (
              <div className="w-full aspect-[4/3] flex items-center justify-center">
                <Shield className="size-20 text-[#C6C6C8]" />
              </div>
            )}
          </div>
        </motion.div>

        {/* Live Links */}
        {liveLinks.length > 0 && (
          <div className="mb-8 flex flex-wrap justify-center gap-3">
            {liveLinks.map((link: { label: string; url: string }, idx: number) => (
              <a
                key={idx}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-white shadow-sm text-[15px] font-medium text-[#007AFF] hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
            ))}
          </div>
        )}

        {/* Project Meta */}
        {meta && (
          <dl className={`mb-8 ${groupCard}`}>
            {meta.map((m: { label: string; value: string }, idx: number) => (
              <div key={idx} className={`${rowDivider} px-4 py-3 flex items-start justify-between gap-4`}>
                <dt className="text-[16px] text-black shrink-0">{m.label}</dt>
                <dd className="text-[16px] text-[#48484A] text-start leading-[1.65]">{m.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {/* Key Numbers */}
        {metrics && metrics.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mb-10"
          >
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-[#C6C6C8] rounded-[14px] overflow-hidden">
              {metrics.map((metric: { value: string; label: string; sub?: string }, idx: number) => (
                <div key={idx} className="bg-white p-4 flex flex-col gap-1 text-start">
                  <div className="text-2xl font-bold tracking-tight tabular-nums text-black">
                    {metric.value}
                  </div>
                  <div className="text-[13px] text-[#6E6E73]">
                    {metric.label}
                  </div>
                  {metric.sub && (
                    <div className="text-[13px] text-[#6E6E73]">
                      {metric.sub}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {/* Content Sections */}
        <div className="flex flex-col gap-8 sm:gap-10">
          {sections.map((section, idx) => (
            <section key={idx} className="flex flex-col gap-2">
              <h2 className="px-4 text-[13px] text-[#6E6E73] mb-1.5">{section.title}</h2>

              {section.text && (
                <p className="px-4 text-base text-[#48484A] leading-[1.65] text-start">{section.text}</p>
              )}

              {section.items && !section.scroll && (
                <ul className={groupCard}>
                  {section.items.map((item, i) => {
                    const entry = typeof item === 'string' ? { title: item } : item;
                    return (
                      <li key={i} className={`${rowDivider} px-4 py-3.5 flex flex-col gap-1`}>
                        {entry.text || entry.points ? (
                          <>
                            <h3 className="text-[16px] font-medium text-black leading-[1.65]">{entry.title}</h3>
                            {entry.text && <p className="text-base text-[#48484A] leading-[1.65]">{entry.text}</p>}
                            {entry.points && (
                              <ul className="mt-1 flex flex-col gap-1.5">
                                {entry.points.map((point, j) => (
                                  <li key={j} className="flex items-start gap-2 text-base text-[#48484A] leading-[1.65]">
                                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#8E8E93]" />
                                    <span>{point}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </>
                        ) : (
                          <p className="text-[16px] text-black leading-[1.65]">{entry.title}</p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              )}

              {section.items && section.scroll && (
                <div className="-mx-4 px-4 pb-2 flex gap-3 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none]">
                  {section.items.map((item, i) => {
                    const entry = typeof item === 'string' ? { title: item } : item;
                    return (
                      <div key={i} className="snap-start shrink-0 w-[82%] sm:w-[calc(50%-0.375rem)] rounded-[14px] bg-white p-4 flex flex-col gap-2">
                        <h3 className="text-[16px] font-medium text-black leading-[1.65]">{entry.title}</h3>
                        {entry.text && <p className="text-base text-[#48484A] leading-[1.65]">{entry.text}</p>}
                      </div>
                    );
                  })}
                </div>
              )}

              {section.compare && (
                <ul className={groupCard}>
                  {section.compare.map((row, i) => (
                    <li key={i} className={`${rowDivider} px-4 py-3.5 flex flex-col gap-2`}>
                      <h3 className="text-[16px] font-medium text-black leading-[1.65]">{row.label}</h3>
                      <p className="flex items-start gap-2 text-[15px] text-[#48484A] leading-[1.65]">
                        <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[#FF3B30]" />
                        <span><span className="text-[#6E6E73]">{t('caseStudy.before')}: </span>{row.before}</span>
                      </p>
                      <p className="flex items-start gap-2 text-[15px] text-black leading-[1.65]">
                        <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-[#34C759]" />
                        <span><span className="text-[#6E6E73]">{t('caseStudy.after')}: </span>{row.after}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {/* Call to Action */}
        {study.cta && (
          <section className="mt-10 p-6 rounded-[14px] bg-white flex flex-col items-center text-center gap-4">
            <h2 className="text-xl font-bold text-black leading-tight max-w-xl">{study.cta.title}</h2>
            <p className="text-base text-[#48484A] leading-[1.65] max-w-xl">{study.cta.text}</p>
            <div className="mt-2 flex flex-wrap justify-center gap-3">
              <a
                href={contactUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-[14px] bg-[#007AFF] text-white text-[17px] font-semibold hover:opacity-90 active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
              >
                <span>{t('caseStudy.contactCta')}</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </a>
              {id === 'jouda-food' && (
                <Link
                  to="/pricing"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-[14px] bg-[#007AFF]/10 text-[#007AFF] text-[17px] font-medium hover:bg-[#007AFF]/15 active:scale-[0.99] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
                >
                  <span>{t('caseStudy.pricingCtaButton')}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Link>
              )}
            </div>
          </section>
        )}

        {/* Footer Navigation */}
        <footer className="mt-12 pt-6 border-t-[0.5px] border-[#C6C6C8] flex flex-wrap justify-between items-center gap-4">
          <Link
            to="/#projects"
            className="inline-flex items-center gap-1 min-h-[44px] text-[17px] font-normal text-[#007AFF] hover:opacity-70 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
          >
            <BackChevron className="size-5 shrink-0" aria-hidden="true" />
            <span>{t('caseStudy.return')}</span>
          </Link>
          {!study.cta && (
            <a
              href={contactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-[14px] bg-white text-[17px] font-medium text-[#007AFF] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007AFF]"
            >
              <span>{t('caseStudy.discussSimilar')}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
          )}
        </footer>

      </div>
    </article>
  );
}

// Projects without a `sections` field are rendered from their older fields.
function buildLegacySections(study: any, t: (key: string) => string): Section[] {
  const sections: Section[] = [];
  const ecosystem = Array.isArray(study.ecosystem) ? study.ecosystem : null;
  const features: string[] = Array.isArray(study.features) ? study.features : [];
  const workflow = Array.isArray(study.workflow) ? study.workflow : null;
  const lessons: string[] = Array.isArray(study.lessons) ? study.lessons : (study.lessons ? [study.lessons] : []);

  if (study.summary) sections.push({ title: t('caseStudy.summary'), text: study.summary });
  if (study.problem) {
    sections.push({
      title: t('caseStudy.problem'),
      text: study.goal ? `${study.problem} ${t('caseStudy.goal')}: ${study.goal}` : study.problem,
    });
  }
  if (study.role) sections.push({ title: t('caseStudy.role'), text: study.role });
  if (ecosystem) {
    sections.push({ title: t('caseStudy.theEcosystem'), items: ecosystem.map((e: { title: string; desc: string }) => ({ title: e.title, text: e.desc })) });
  } else if (features.length) {
    sections.push({ title: t('caseStudy.features'), items: features });
  }
  if (workflow) {
    sections.push({ title: t('caseStudy.howIBuiltIt'), items: workflow.map((w: { title: string; desc: string }) => ({ title: w.title, text: w.desc })) });
  }
  if (study.solution && !ecosystem) sections.push({ title: t('caseStudy.solution'), text: study.solution });
  if (study.designDecisions) sections.push({ title: t('caseStudy.designDecisions'), text: study.designDecisions });
  if (study.challenges) sections.push({ title: t('caseStudy.challenges'), text: study.challenges });
  if (study.outcome) sections.push({ title: t('caseStudy.outcome'), text: study.outcome });
  if (lessons.length) sections.push({ title: t('caseStudy.lessons'), items: lessons });
  if (Array.isArray(study.tech) && study.tech.length) {
    sections.push({ title: t('caseStudy.tech'), text: study.tech.join(' · ') });
  }
  return sections;
}
