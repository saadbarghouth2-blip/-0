import type { FC } from 'react';

import { subServicesData, type SubServiceDetail } from '../data/subServicesData';
import { useLanguage } from '../hooks/useLanguage';
import { repairMojibake } from '../lib/repairText';

interface SubServiceCardProps {
  service: SubServiceDetail;
  onViewDetails: (slug: string) => void;
}

export const SubServiceCard: FC<SubServiceCardProps> = ({ service, onViewDetails }) => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const title = repairMojibake(isArabic ? service.title.ar : service.title.en);
  const description = repairMojibake(
    isArabic ? service.shortDescription.ar : service.shortDescription.en,
  );

  return (
    <div className="surface-card interactive-card flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[1.25rem] p-3.5 transition-all duration-300 sm:rounded-[1.5rem] sm:p-5">
      <div className="flex-1">
        <div className="mb-3 inline-flex w-fit rounded-xl border border-teal-500/20 bg-teal-500/10 p-2 text-teal-600 dark:text-cyan-300 sm:mb-4 sm:p-2.5">
          <service.icon className="h-5 w-5" />
        </div>
        <h3 className="mb-1.5 font-display text-sm font-bold text-white sm:text-lg">{title}</h3>
        <p className="text-xs leading-5 text-slate-300 sm:text-sm sm:leading-6">{description}</p>
      </div>

      <div className="mt-4 border-t border-white/10 pt-3 sm:mt-5 sm:pt-4">
        <button
          onClick={() => onViewDetails(service.slug)}
          className="btn-primary w-full justify-center py-2 text-xs sm:py-2.5 sm:text-sm"
        >
          {isArabic ? 'تفاصيل الخدمة' : 'Service details'}
        </button>
      </div>
    </div>
  );
};

export const SubServicesGrid: FC<{ onViewDetails: (slug: string) => void }> = ({ onViewDetails }) => {
  const services = Object.values(subServicesData);

  return <SubServicesList services={services} onViewDetails={onViewDetails} />;
};

export const SubServicesList: FC<{
  services: SubServiceDetail[];
  onViewDetails: (slug: string) => void;
}> = ({ services, onViewDetails }) => {
  return (
    <div className="mobile-2-cols grid grid-cols-2 gap-3 md:gap-5 lg:grid-cols-3 xl:grid-cols-4">
      {services.map((service) => (
        <SubServiceCard key={service.id} service={service} onViewDetails={onViewDetails} />
      ))}
    </div>
  );
};
