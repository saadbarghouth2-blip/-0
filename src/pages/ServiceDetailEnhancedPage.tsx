import { motion } from 'framer-motion';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { ArrowUpLeft, ArrowLeft } from 'lucide-react';

import DetailPageEnhanced from '../components/DetailPageEnhanced';
import DetailPage from './DetailPage';
import { serviceDetailPages } from '../data/company';
import { enhancedServicePages } from '../data/enhancedServices';
import { serviceLibrary } from '../data/serviceLibrary';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { getPageSeoByPath } from '../lib/pageSeo';
import { clientFacingText } from '../lib/repairText';

const ServiceDetailEnhancedPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const { lang, localizePath } = useLanguage();
  const navigate = useNavigate();
  const isArabic = lang === 'ar';
  const text = (arabic: string, english: string) => clientFacingText(isArabic ? arabic : english, lang);

  const service = slug && enhancedServicePages[slug];

  usePageMetadata(getPageSeoByPath(`/services/${slug}`, lang));

  if (!service) {
    if (serviceDetailPages.some((page) => page.slug === slug)) return <DetailPage />;
    return (
      <section className="section-shell py-24">
        <div className="surface-card mx-auto max-w-3xl rounded-[2rem] p-8 text-center">
          <p className="section-kicker">404</p>
          <h1 className="mt-5 font-display text-3xl font-bold text-white">
            {text('الخدمة غير موجودة', 'Service not found')}
          </h1>
          <p className="mt-4 text-slate-300">
            {text('الخدمة التي تبحث عنها لا توجد. عد إلى الخدمات.', 'The service you\'re looking for doesn\'t exist. Go back to services.')}
          </p>
          <Link className="btn-primary mt-7 inline-flex items-center gap-2" to={localizePath('/services')}>
            <ArrowLeft className="w-4 h-4" />
            {text('الخدمات', 'Services')}
          </Link>
        </div>
      </section>
    );
  }

  const family = serviceLibrary.find((item) => item.slug === service.slug)?.familyId;
  const neighbors = new Set(serviceLibrary.filter((item) => item.familyId === family).map((item) => item.slug));
  const related = Object.entries(enhancedServicePages)
    .filter(([key, item]) => key === item.slug && item.slug !== service.slug)
    .sort(([a], [b]) => Number(neighbors.has(b)) - Number(neighbors.has(a)))
    .slice(0, 2);

  return (
    <motion.main
      initial={false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      {/* Breadcrumb */}
      <div className="pointer-events-none absolute inset-x-0 top-3 z-40 lg:top-4">
        <div className="mx-auto flex max-w-7xl items-center px-4 md:px-8">
          <div className="theme-on-media pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/75 px-3.5 py-1.5 text-xs text-white shadow-lg backdrop-blur-md">
          <button
            onClick={() => navigate(-1)}
            aria-label={text('رجوع', 'Go back')}
            className="flex items-center gap-1 text-slate-200 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <Link
            to={localizePath('/services')}
            className="text-slate-200 hover:text-white transition-colors"
          >
            {text('الخدمات', 'Services')}
          </Link>
          <span className="text-slate-500">/</span>
          <span className="font-semibold text-cyan-300">{service.eyebrow[lang]}</span>
          </div>
        </div>
      </div>

      {/* Main Detail Page */}
      <DetailPageEnhanced key={service.slug} page={service} />

      {/* Gallery - if we add images later */}
      {/* <section className="relative overflow-hidden py-16 md:py-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <DetailedGallery
              title={isArabic ? 'أعمالنا' : 'Our Work'}
              items={galleryItems}
              isArabic={isArabic}
            />
          </motion.div>
        </div>
      </section> */}

      {/* Related Services or CTA */}
      <section className="relative overflow-hidden py-16 md:py-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0.92, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="text-center">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                {text('هل تحتاج مساراً واضحاً لهذه الخدمة؟', 'Need a clear path for this service?')}
              </h2>
              <p className="text-slate-300 max-w-2xl mx-auto mb-8">
                {text(
                  'تحدث مع نُطق عن احتياج الشركة، وستقترح نُطق نطاقاً عملياً يساعد على اتخاذ قرار أوضح.',
                  'Talk to Notaq about the company need, and Notaq will suggest a practical scope that supports a clearer decision.',
                )}
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(localizePath('/contact'))}
                className="btn-primary inline-flex items-center gap-2"
              >
                {text('تواصل مع نُطق', 'Contact Notaq')}
                <ArrowUpLeft className="w-4 h-4" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Other Services Preview */}
      <section className="relative overflow-hidden py-16 md:py-24 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0.92, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h2 className="font-display text-3xl font-bold text-white mb-10">
              {text('الخدمات الأخرى', 'Other Services')}
            </h2>

            <div className="grid gap-4 md:grid-cols-2">
              {related
                .map(([key, otherService], idx) => (
                  <motion.div
                    key={key}
                    initial={{ opacity: 0.92, x: 8 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.5, delay: idx * 0.1 }}
                    className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 hover:border-cyan-500/30 transition-colors"
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-br from-cyan-500/10 to-transparent" />
                    <Link className="relative z-10 flex h-full items-start justify-between p-4 md:p-6" to={localizePath(`/services/${key}`)}>
                      <div className="flex-1">
                        <p className="text-cyan-300 text-sm font-bold uppercase tracking-[0.15em]">
                          {otherService.eyebrow[lang]}
                        </p>
                        <h3 className="font-display text-2xl font-bold text-white mt-3 mb-2">
                          {otherService.title[lang]}
                        </h3>
                        <p className="text-slate-300">{otherService.summary[lang]}</p>
                      </div>
                      <ArrowUpLeft className="w-6 h-6 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </motion.div>
                ))}
            </div>

            <motion.div
              initial={{ opacity: 0.92 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-10 text-center"
            >
              <Link
                to={localizePath('/services')}
                className="inline-flex items-center gap-2 text-cyan-300 hover:text-cyan-200 transition-colors font-medium"
              >
                {isArabic ? 'جميع الخدمات' : 'View all services'}
                <ArrowUpLeft className="w-4 h-4" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </motion.main>
  );
};

export default ServiceDetailEnhancedPage;
