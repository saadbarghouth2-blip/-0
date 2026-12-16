import NewImageStories from '../components/NewImageStories';
import { useState } from 'react';
import type { FC } from 'react';
import { ArrowRight, Search } from 'lucide-react';

import { SubServicesList } from '../components/SubServiceCard';
import { SubServiceDetailPage } from '../components/SubServiceDetailPage';
import { subServicesData } from '../data/subServicesData';
import { useLanguage } from '../hooks/useLanguage';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { getPageSeoByPath } from '../lib/pageSeo';
import { repairMojibake } from '../lib/repairText';

const SubServicesPage: FC = () => {
  const { lang } = useLanguage();
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const isArabic = lang === 'ar';
  const text = (arabic: string, english: string) => repairMojibake(isArabic ? arabic : english);

  usePageMetadata(getPageSeoByPath('/sub-services', lang));

  if (selectedService) {
    const service = subServicesData[selectedService];

    if (service) {
      return (
        <div>
          <button
            onClick={() => setSelectedService(null)}
            className="btn-secondary fixed right-4 top-20 z-50 flex items-center gap-2 rounded-full px-4 py-2 text-xs shadow-lg md:right-6 md:top-24"
          >
            <ArrowRight className="h-4 w-4" />
            {text('العودة للخدمات', 'Back to services')}
          </button>
          <SubServiceDetailPage service={service} />
          <NewImageStories />

        </div>
      );
    }
  }

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredServices = Object.values(subServicesData).filter((service) => {
    if (!normalizedQuery) return true;

    return (
      repairMojibake(service.title.ar).toLowerCase().includes(normalizedQuery) ||
      service.title.en.toLowerCase().includes(normalizedQuery) ||
      repairMojibake(service.shortDescription.ar).toLowerCase().includes(normalizedQuery) ||
      service.shortDescription.en.toLowerCase().includes(normalizedQuery) ||
      service.technologies.some((tech) => tech.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <div className="relative overflow-hidden pb-16 pt-6 md:pb-24 md:pt-10">
      <div className="pointer-events-none absolute inset-0 z-[-1] bg-[radial-gradient(circle_at_top_right,rgba(13,148,136,0.12),transparent_42%)]" />

      <div className="section-shell mb-8 md:mb-12">
        <div className="surface-card-strong mx-auto max-w-4xl rounded-[1.6rem] p-5 text-center md:rounded-[2.2rem] md:p-10">
          <span className="section-kicker mx-auto mb-3 inline-flex">
            {text('كتالوج الحلول التفصيلية', 'Specialized modules')}
          </span>
          <h1 className="mb-3 font-display text-[1.8rem] font-black leading-tight text-white sm:text-4xl md:mb-5 md:text-5xl">
            {text('خدمات نُطق المتخصصة', 'Notaq specialized services')}
          </h1>
          <p className="mx-auto mb-6 max-w-2xl text-sm leading-7 text-slate-300 md:mb-8 md:text-lg">
            {text(
              'اختر المسار الأقرب لاحتياج شركتك واستعرض تفاصيله من مكان واحد.',
              'Choose the track closest to your company need and review its details in one place.',
            )}
          </p>

          <div className="mx-auto max-w-xl">
            <div className="relative">
              <Search className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder={text('ابحث عن خدمة...', 'Search for a service...')}
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                className="w-full rounded-full border border-slate-300/70 bg-white/90 py-3 pl-4 pr-11 text-sm text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:border-teal-600 focus:outline-none dark:border-white/15 dark:bg-[#08131f] dark:text-white"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="section-shell">
        {filteredServices.length > 0 ? (
          <SubServicesList services={filteredServices} onViewDetails={setSelectedService} />
        ) : (
          <div className="surface-card mx-auto max-w-md rounded-2xl p-8 text-center">
            <p className="text-base text-slate-400">{text('لم نجد خدمات تطابق بحثك', 'No services match your search')}</p>
            <button
              onClick={() => setSearchQuery('')}
              className="btn-primary mt-4 text-xs"
            >
              {text('إعادة تعيين البحث', 'Reset search')}
            </button>
          </div>
        )}
      </div>
      <NewImageStories />

    </div>
  );
};

export default SubServicesPage;
