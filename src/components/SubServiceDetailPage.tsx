import { useState } from 'react';
import type { FC } from 'react';
import { Check, X } from 'lucide-react';

import type { SubServiceCase, SubServiceDetail } from '../data/subServicesData';
import { useLanguage } from '../hooks/useLanguage';
import { repairMojibake } from '../lib/repairText';

interface SubServiceDetailPageProps {
  service: SubServiceDetail;
}

type DetailTab = 'overview' | 'cases' | 'team' | 'pricing' | 'faq';

const tabs: Array<{ id: DetailTab; ar: string; en: string }> = [
  { id: 'overview', ar: 'نظرة عامة', en: 'Overview' },
  { id: 'cases', ar: 'دراسات الحالة', en: 'Case studies' },
  { id: 'team', ar: 'الفريق', en: 'Team' },
  { id: 'pricing', ar: 'الأسعار', en: 'Pricing' },
  { id: 'faq', ar: 'أسئلة شائعة', en: 'FAQ' },
];

const useLocalizedCopy = () => {
  const { lang } = useLanguage();
  const isArabic = lang === 'ar';
  const pick = (value: { ar: string; en: string }) => repairMojibake(isArabic ? value.ar : value.en);
  const text = (arabic: string, english: string) => repairMojibake(isArabic ? arabic : english);

  return { isArabic, pick, text };
};

export const SubServiceDetailPage: FC<SubServiceDetailPageProps> = ({ service }) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const { pick, text } = useLocalizedCopy();

  return (
    <div className="relative overflow-hidden pb-16 pt-6 md:pb-24 md:pt-10">
      <div className="section-shell mb-8">
        <div className="surface-card-strong rounded-[1.5rem] p-5 sm:rounded-[2rem] sm:p-8 md:p-10">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:gap-6">
            <div className="inline-flex rounded-2xl border border-teal-500/25 bg-teal-500/10 p-3.5 text-teal-600 dark:text-cyan-300">
              <service.icon className="h-8 w-8 sm:h-10 sm:w-10" />
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="mb-3 font-display text-2xl font-black text-white sm:text-4xl md:text-5xl">{pick(service.title)}</h1>
              <p className="mb-5 text-sm leading-7 text-slate-300 sm:text-lg">{pick(service.shortDescription)}</p>
              <div className="mobile-2-cols grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:gap-3">
                <button className="btn-primary w-full justify-center px-3 py-2.5 text-xs sm:w-auto sm:px-6 sm:py-3 sm:text-sm">
                  {text('اطلب عرض سعر', 'Request a quote')}
                </button>
                <button className="btn-secondary w-full justify-center px-3 py-2.5 text-xs sm:w-auto sm:px-6 sm:py-3 sm:text-sm">
                  {text('ناقش احتياج شركتك', 'Discuss your company need')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="section-shell">
        <div className="mb-8 flex gap-2 overflow-x-auto border-b border-white/10 pb-2 md:mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-all sm:px-5 sm:text-sm ${
                activeTab === tab.id
                  ? 'bg-teal-600 text-white shadow-sm'
                  : 'surface-card text-slate-400 hover:border-teal-500/40'
              }`}
            >
              {text(tab.ar, tab.en)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-10 md:space-y-12">
            <div className="surface-card rounded-2xl p-5 sm:p-7">
              <h2 className="mb-3 font-display text-2xl font-bold text-white sm:text-3xl">
                {text('لماذا هذه الخدمة؟', 'Why this service?')}
              </h2>
              <p className="text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">{pick(service.longDescription)}</p>
            </div>

            <div>
              <h2 className="mb-5 font-display text-2xl font-bold text-white sm:mb-7 sm:text-3xl">
                {text('الفوائد الرئيسية', 'Main benefits')}
              </h2>
              <div className="mobile-2-cols grid grid-cols-2 gap-3 md:gap-5">
                {service.benefits.map((benefit) => (
                  <div
                    key={pick(benefit.title)}
                    className="surface-card interactive-card rounded-2xl p-4 sm:p-6"
                  >
                    <div className="flex flex-col items-start gap-3 sm:flex-row sm:gap-4">
                      <div className="shrink-0 rounded-xl border border-teal-500/20 bg-teal-500/10 p-2.5 text-teal-600 dark:text-cyan-400">
                        <benefit.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                      </div>
                      <div>
                        <h3 className="mb-1.5 font-display text-sm font-bold text-white sm:text-lg">{pick(benefit.title)}</h3>
                        <p className="text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">{pick(benefit.description)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-5 font-display text-2xl font-bold text-white sm:mb-7 sm:text-3xl">
                {text('المميزات المتقدمة', 'Advanced features')}
              </h2>
              <div className="mobile-2-cols grid grid-cols-2 gap-3 md:gap-5">
                {service.features.map((feature) => (
                  <div key={pick(feature.title)} className="surface-card flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:gap-4 sm:p-5">
                    <div className="h-fit w-fit shrink-0 rounded-xl border border-teal-500/20 bg-teal-500/10 p-2.5 text-teal-600 dark:text-cyan-400">
                      <feature.icon className="h-5 w-5 sm:h-6 sm:w-6" />
                    </div>
                    <div>
                      <h3 className="mb-1.5 font-display text-sm font-bold text-white sm:text-lg">{pick(feature.title)}</h3>
                      <p className="text-xs leading-5 text-slate-400 sm:text-sm sm:leading-6">{pick(feature.description)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-5 font-display text-2xl font-bold text-white sm:mb-6 sm:text-3xl">
                {text('التقنيات المستخدمة', 'Technologies used')}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {service.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="surface-card rounded-full px-4 py-2 text-xs font-bold text-teal-700 dark:text-cyan-400 sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'cases' && (
          <div className="space-y-8">
            <h2 className="mb-8 text-3xl font-bold text-white">
              {text('دراسات حالة ناجحة', 'Successful case studies')}
            </h2>
            {service.caseStudies.map((caseStudy) => (
              <CaseStudyCard key={caseStudy.id} caseStudy={caseStudy} />
            ))}
          </div>
        )}

        {activeTab === 'team' && (
          <div className="space-y-8">
            <h2 className="mb-8 text-3xl font-bold text-white">
              {text('فريق نُطق المتخصص', 'Notaq specialized team')}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {service.team.map((member) => (
                <TeamMemberCard key={member.id} member={member} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'pricing' && (
          <div className="space-y-8">
            <h2 className="mb-8 text-3xl font-bold text-white">
              {text('خطط تسعير مرنة', 'Flexible pricing plans')}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {service.pricingTiers.map((tier) => (
                <PricingTierCard key={tier.id} tier={tier} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="space-y-4">
            <h2 className="mb-8 text-3xl font-bold text-white">{text('أسئلة شائعة', 'FAQ')}</h2>
            {service.faqItems.map((item) => (
              <FAQItem key={pick(item.question)} question={pick(item.question)} answer={pick(item.answer)} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

const CaseStudyCard: FC<{ caseStudy: SubServiceCase }> = ({ caseStudy }) => {
  const { pick, text } = useLocalizedCopy();

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      <div className="p-5 sm:p-8">
        <h3 className="mb-2 font-display text-xl font-bold text-white sm:text-2xl">{pick(caseStudy.title)}</h3>
        <p className="mb-6 text-sm text-slate-400">{pick(caseStudy.description)}</p>

        <div className="mb-6 grid grid-cols-3 gap-3 sm:mb-8 sm:gap-4">
          {caseStudy.results.map((result) => (
            <div key={`${result.metric}-${result.value}`} className="rounded-xl border border-teal-500/15 bg-teal-500/[0.04] p-2.5 text-center sm:p-3">
              <div className="mb-1.5 inline-block rounded-lg bg-teal-500/10 p-2">
                <result.icon className="h-4 w-4 text-teal-600 dark:text-cyan-400 sm:h-5 sm:w-5" />
              </div>
              <div className="text-base font-bold text-teal-600 dark:text-cyan-400 sm:text-lg">{result.value}</div>
              <div className="text-[11px] text-slate-400 sm:text-xs">{repairMojibake(result.metric)}</div>
            </div>
          ))}
        </div>

        <div className="border-t border-white/10 pt-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="mb-1 text-xs text-slate-400">{text('العميل', 'Client')}</p>
              <p className="font-semibold text-white">{caseStudy.client.name}</p>
              <p className="text-sm text-slate-400">{caseStudy.client.industry}</p>
            </div>
            <div>
              <p className="mb-1 text-xs text-slate-400">{text('المدة', 'Duration')}</p>
              <p className="font-semibold text-white">{caseStudy.duration}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TeamMemberCard: FC<{ member: SubServiceDetail['team'][number] }> = ({ member }) => {
  const { pick, text } = useLocalizedCopy();

  return (
    <div className="surface-card rounded-2xl p-5 sm:p-6">
      <h3 className="mb-2 font-display text-lg font-bold text-white">{member.name}</h3>
      <p className="mb-4 font-semibold text-teal-600 dark:text-cyan-400">{pick(member.role)}</p>
      <div className="mb-4">
        <p className="mb-2 text-xs text-slate-400">{text('التخصصات:', 'Expertise:')}</p>
        <div className="flex flex-wrap gap-2">
          {member.expertise.map((skill) => (
            <span key={skill} className="rounded-full bg-teal-500/10 px-2.5 py-1 text-xs font-semibold text-teal-700 dark:text-cyan-400">
              {skill}
            </span>
          ))}
        </div>
      </div>
      <div className="border-t border-white/10 pt-4">
        <p className="text-sm text-slate-300">
          {text(
            `${member.yearsOfExperience} سنوات خبرة - ${member.certifications.length} شهادات`,
            `${member.yearsOfExperience} years of experience - ${member.certifications.length} certifications`,
          )}
        </p>
      </div>
    </div>
  );
};

const PricingTierCard: FC<{ tier: SubServiceDetail['pricingTiers'][number] }> = ({ tier }) => {
  const { text } = useLocalizedCopy();

  return (
    <div
      className={`overflow-hidden rounded-2xl transition-all ${
        tier.isPopular
          ? 'surface-card-strong border-2 border-teal-500/60 shadow-lg'
          : 'surface-card'
      }`}
    >
      <div className="p-6 sm:p-8">
        {tier.isPopular && (
          <div className="mb-4 inline-block rounded-full bg-teal-600 px-3 py-1 text-xs font-bold text-white sm:text-sm">
            {text('الخطة الموصى بها', 'Recommended plan')}
          </div>
        )}
        <h3 className="mb-2 font-display text-xl font-bold text-white sm:text-2xl">{tier.name}</h3>
        <p className="mb-5 text-sm text-slate-400">{tier.description}</p>
        <div className="mb-6">
          <span className="text-3xl font-black text-teal-600 dark:text-cyan-400 sm:text-4xl">{tier.price}</span>
        </div>
        <ul className="mb-6 space-y-3">
          {tier.features.map((feature) => (
            <li key={feature.name} className="flex items-center gap-2 text-sm text-slate-300">
              {feature.included ? (
                <Check className="h-4 w-4 shrink-0 text-teal-600 dark:text-cyan-400 sm:h-5 sm:w-5" />
              ) : (
                <X className="h-4 w-4 shrink-0 text-slate-500 sm:h-5 sm:w-5" />
              )}
              <span className={feature.included ? '' : 'text-slate-500 line-through'}>{feature.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const FAQItem: FC<{ question: string; answer: string }> = ({ question, answer }) => {
  return (
    <div className="surface-card overflow-hidden rounded-2xl transition-colors">
      <div className="flex w-full items-center justify-between p-5 sm:p-6">
        <span className="text-right font-display text-base font-bold text-white sm:text-lg">{question}</span>
      </div>
      <div className="border-t border-white/10 px-5 py-4 text-sm text-slate-300 sm:px-6">{answer}</div>
    </div>
  );
};
