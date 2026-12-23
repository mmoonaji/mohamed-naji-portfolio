import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, type Variants } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const headerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
};

const avatarVariants: Variants = {
  hidden: { opacity: 0, y: 12, scale: 0.92 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 320, damping: 28 },
  },
};

const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE_OUT },
  },
};

const pillsContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.045,
    },
  },
};

const listContainerVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.36,
      ease: EASE_OUT,
      when: 'beforeChildren',
      staggerChildren: 0.055,
    },
  },
};

const listItemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: EASE_OUT },
  },
};

const sectionViewport = { once: true, amount: 0.15 } as const;

export function Home() {
  const location = useLocation();
  const { t, i18n } = useTranslation();
  const isRtl = i18n.language === 'ar';

  useEffect(() => {
    if (location.hash) {
      const element = document.getElementById(location.hash.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        window.history.replaceState(null, '', location.pathname + location.search);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const projects = Object.entries(
    t('projects.items', { returnObjects: true }) as Record<string, any>
  ).map(([id, project]) => ({
    id,
    ...project,
  }));

  const socialLinks = [
    { href: 'https://github.com/mmoonaji', label: 'GitHub' },
    {
      href: t('hero.whatsappUrl'),
      label: isRtl ? 'واتساب' : 'WhatsApp',
    },
    { href: 'mailto:mohanaje7@gmail.com', label: isRtl ? 'البريد' : 'Email' },
    { href: isRtl ? '/cv-ar.pdf' : '/cv.pdf', label: isRtl ? 'السيرة الذاتية' : 'CV' },
  ];

  const services = (t('services.items', { returnObjects: true }) as any[]) || [];
  const DisclosureChevron = isRtl ? ChevronLeft : ChevronRight;

  return (
    <main className="max-w-[640px] mx-auto px-4 py-8 sm:px-6 sm:py-14 min-h-[calc(100svh-4rem)] flex flex-col gap-9 pb-28 sm:pb-32">
      {/* iOS Centered Profile Header */}
      <motion.header
        variants={headerContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-center text-center space-y-4 pt-2"
      >
        <motion.div
          variants={avatarVariants}
          className="size-24 sm:size-28 rounded-full overflow-hidden bg-app-card border border-app-border shadow-sm ring-2 ring-app-bg"
        >
          <img
            src="/image.webp"
            alt={t('hero.name')}
            fetchPriority="high"
            className="w-full h-full object-cover object-[50%_22%] scale-110"
          />
        </motion.div>

        <motion.div variants={fadeUpVariants} className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-semibold text-app-text tracking-tight leading-tight">
            {t('hero.name')}
          </h1>
          <p className="text-sm sm:text-base text-app-muted font-normal max-w-md">
            {t('hero.title')}
          </p>
        </motion.div>

        <motion.div
          variants={fadeUpVariants}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-app-card border border-app-border text-xs text-app-muted"
        >
          <span className="relative flex size-2 shrink-0" aria-hidden="true">
            <motion.span
              animate={{ scale: [1, 1.9, 1], opacity: [0.65, 0, 0.65] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inline-flex h-full w-full rounded-full bg-app-green"
            />
            <span className="relative inline-flex size-2 rounded-full bg-app-green" />
          </span>
          <span>{t('hero.status')}</span>
        </motion.div>

        {/* Quick Pill Links */}
        <motion.nav
          variants={pillsContainerVariants}
          className="flex flex-wrap items-center justify-center gap-2 pt-1"
          aria-label="Social and direct links"
        >
          {socialLinks.map((link, idx) => (
            <motion.a
              key={idx}
              variants={fadeUpVariants}
              whileHover={{ y: -1.5 }}
              whileTap={{ scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[40px] px-3.5 py-1.5 rounded-full bg-app-card border border-app-border text-xs sm:text-sm font-medium text-app-text hover:border-app-accent hover:text-app-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-app-accent"
            >
              <span>{link.label}</span>
              <ArrowUpRight className="size-3.5 opacity-60" aria-hidden="true" />
            </motion.a>
          ))}
        </motion.nav>
      </motion.header>

      {/* About Inset Card */}
      <motion.section
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="space-y-2.5 text-center"
      >
        <h2 className="px-3 text-xs font-semibold uppercase tracking-wider text-app-muted">
          {t('about.title')}
        </h2>
        <div className="rounded-2xl bg-app-card border border-app-border p-4 sm:p-5 space-y-2.5 text-sm sm:text-base text-app-muted leading-relaxed text-pretty">
          {['p1', 'p2'].map((p) => (
            <p key={p}>{t(`about.${p}`)}</p>
          ))}
        </div>
      </motion.section>

      {/* Projects Section: iOS Inset Grouped List */}
      <motion.section
        variants={listContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="space-y-2.5"
        id="projects"
      >
        <motion.div variants={listItemVariants} className="flex items-baseline justify-between px-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-app-muted">
            {t('projects.title')}
          </h2>
          <span className="text-xs text-app-muted">{t('projects.count')}</span>
        </motion.div>

        <div className="rounded-2xl bg-app-card border border-app-border divide-y divide-app-border overflow-hidden">
          {projects.map((project) => (
            <motion.div key={project.id} variants={listItemVariants}>
              <Link
                to={`/case-study/${project.id}`}
                className="group flex items-center justify-between gap-3 px-4 py-4 sm:px-5 hover:bg-app-tertiary/40 active:bg-app-tertiary/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-app-accent"
              >
                <div className="flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <h3 className="text-base font-semibold text-app-text group-hover:text-app-accent transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-xs text-app-muted">{project.category}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-app-muted leading-relaxed line-clamp-2 text-pretty">
                    {project.description}
                  </p>
                </div>
                <DisclosureChevron
                  className={`size-4 text-app-muted/70 group-hover:text-app-accent shrink-0 transition-transform duration-200 ${
                    isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                  }`}
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Services Section: iOS Inset Grouped List + Tinted Pricing Action Row */}
      <motion.section
        variants={listContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="space-y-2.5"
      >
        <motion.h2
          variants={listItemVariants}
          className="px-3 text-xs font-semibold uppercase tracking-wider text-app-muted"
        >
          {t('services.title')}
        </motion.h2>

        <div className="rounded-2xl bg-app-card border border-app-border divide-y divide-app-border overflow-hidden">
          {services.map((service, idx) => (
            <motion.div key={idx} variants={listItemVariants} className="px-4 py-3.5 sm:px-5 space-y-1">
              <h3 className="text-sm sm:text-base font-medium text-app-text">{service.title}</h3>
              <p className="text-xs sm:text-sm text-app-muted leading-relaxed text-pretty">
                {service.description}
              </p>
            </motion.div>
          ))}

          <motion.div variants={listItemVariants}>
            <Link
              to="/pricing"
              className="group flex items-center justify-between gap-3 px-4 py-3.5 sm:px-5 min-h-[50px] text-sm font-medium text-app-accent hover:bg-app-tertiary/40 active:bg-app-tertiary/70 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-app-accent"
            >
              <span>{t('services.pricingLink')}</span>
              <DisclosureChevron
                className={`size-4 shrink-0 transition-transform duration-200 ${
                  isRtl ? 'group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                }`}
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </div>
      </motion.section>

      {/* Contact & Availability: iOS Action Card */}
      <motion.section
        variants={fadeUpVariants}
        initial="hidden"
        whileInView="visible"
        viewport={sectionViewport}
        className="space-y-2.5"
        id="contact"
      >
        <h2 className="px-3 text-xs font-semibold uppercase tracking-wider text-app-muted">
          {t('contact.title')}
        </h2>

        <div className="rounded-2xl bg-app-card border border-app-border p-4 sm:p-5 space-y-4">
          <p className="text-sm text-app-muted leading-relaxed text-pretty">
            {t('contact.subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
              href={t('hero.whatsappUrl')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] px-4 py-2.5 rounded-[14px] bg-app-accent-solid text-white text-sm font-semibold hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-app-accent"
            >
              <span>{t('contact.whatsappCta')}</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </motion.a>
            <motion.a
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 450, damping: 26 }}
              href="mailto:mohanaje7@gmail.com"
              className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-4 py-2.5 rounded-[14px] bg-app-tertiary/80 text-app-text text-sm font-medium hover:bg-app-tertiary transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-app-accent"
            >
              <span>{t('contact.emailCta')}</span>
            </motion.a>
          </div>

          <div className="pt-3 border-t border-app-border text-xs text-app-muted flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
            <span>{t('contact.timezone')}</span>
            <span>{t('contact.status')}</span>
          </div>
        </div>
      </motion.section>
    </main>
  );
}
