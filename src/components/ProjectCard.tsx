import { motion } from 'framer-motion';
import {
  ArrowUpLeft,
  ArrowUpRight,
  BrainCircuit,
  Cloud,
  ExternalLink,
  FileText,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Map as MapIcon,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import type { KeyboardEventHandler } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import type { PortfolioProject } from '../data/portfolio';
import { useIsMobile } from '../hooks/use-mobile';
import { useLanguage } from '../hooks/useLanguage';
import { trackEvent } from '../lib/analytics';
import { cardLift } from '../lib/motion';
import { preloadPath } from '../lib/pageLoaders';
import {
  formatProjectHost,
  getLocalizedProjectCategory,
  getProjectFilterGroup,
} from '../lib/projectPresentation';
import { clientFacingText } from '../lib/repairText';
import ProjectImage from './ProjectImage';

interface ProjectCardProps {
  project: PortfolioProject;
  compact?: boolean;
  linkMode?: 'detail' | 'live';
  emphasis?: 'default' | 'latest';
}

const ProjectCategoryIcon = ({
  project,
  className,
}: {
  project: PortfolioProject;
  className: string;
}) => {
  const group = getProjectFilterGroup(project);
  const raw = `${project.englishCategory ?? ''} ${project.category}`.toLowerCase();

  if (group === 'gis' || raw.includes('map')) return <MapIcon className={className} />;
  if (group === 'education') return <GraduationCap className={className} />;
  if (group === 'ecommerce') return <ShoppingBag className={className} />;
  if (raw.includes('cloud')) return <Cloud className={className} />;
  if (raw.includes('ai') || raw.includes('ذكاء')) return <BrainCircuit className={className} />;
  if (group === 'ai-systems') return <LayoutDashboard className={className} />;
  return <Sparkles className={className} />;
};

const ProjectCard = ({
  project,
  compact = false,
  linkMode = 'detail',
  emphasis = 'default',
}: ProjectCardProps) => {
  const { lang, localizePath } = useLanguage();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const isArabic = lang === 'ar';

  const projectTitle = clientFacingText(
    isArabic ? project.title : project.englishTitle ?? project.title,
    lang,
  );
  const projectExcerpt = clientFacingText(
    isArabic ? project.excerpt : project.englishExcerpt ?? project.excerpt,
    lang,
  );
  const projectCategory = clientFacingText(getLocalizedProjectCategory(project, lang), lang);
  const projectPath = localizePath(`/projects/${project.slug}`);
  const opensLive = linkMode === 'live' || project.showcaseGroup === 'latest';
  const hostLabel = formatProjectHost(project.liveUrl);

  const prefetchProjectPage = () => {
    void preloadPath(projectPath);
  };

  const trackPortfolioOpen = (action: 'card' | 'cta' | 'secondary', destination: 'detail' | 'live') => {
    trackEvent('portfolio_open', {
      action,
      destination,
      project_slug: project.slug,
      project_title: projectTitle,
      language: lang,
    });
  };

  const openPrimaryAction = () => {
    if (opensLive) {
      trackPortfolioOpen('card', 'live');
      window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    trackPortfolioOpen('card', 'detail');
    navigate(projectPath);
  };

  const handleKeyDown: KeyboardEventHandler<HTMLElement> = (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openPrimaryAction();
    }
  };

  const imageFallback = (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-slate-900 p-3 text-center">
      <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
      <div className="absolute inset-0 bg-slate-950/45" />
      <span className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/20 bg-slate-900/70 text-cyan-200 shadow-md backdrop-blur-md sm:h-11 sm:w-11">
        <ProjectCategoryIcon className="h-4 w-4 sm:h-5 sm:w-5" project={project} />
      </span>
      <strong className="relative z-10 mt-2 line-clamp-2 max-w-[92%] font-display text-[11px] font-bold leading-snug text-white sm:text-sm">
        {projectTitle}
      </strong>
    </div>
  );

  const visibleTechTags = project.techStack.slice(0, compact ? 2 : 3);
  const extraTechCount = Math.max(0, project.techStack.length - visibleTechTags.length);

  return (
    <motion.article
      initial={false}
      whileHover={isMobile ? undefined : cardLift}
      onClick={openPrimaryAction}
      onFocusCapture={prefetchProjectPage}
      onKeyDown={handleKeyDown}
      onMouseEnter={prefetchProjectPage}
      onPointerDown={prefetchProjectPage}
      className="project-card group relative flex h-full w-full min-w-0 cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition-all duration-300 hover:border-teal-500/70 hover:shadow-[0_20px_44px_-24px_rgba(13,148,136,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
      role="link"
      tabIndex={0}
    >
      {/* Card Image Header */}
      <div
        className={`project-card-media theme-on-media relative shrink-0 overflow-hidden border-b border-slate-100 bg-slate-900 ${
          compact ? 'aspect-[16/9]' : 'aspect-[16/9] sm:aspect-[16/10]'
        }`}
      >
        <ProjectImage
          alt={projectTitle}
          className="project-card-cover h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
          fallback={imageFallback}
          fallbackSrc={project.thumbnailImage}
          fallbacks={project.screenshots}
          loading="lazy"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 33vw"
          src={project.coverImage}
        />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-8 bg-gradient-to-t from-slate-950/25 to-transparent" />

        {/* Category Pill */}
        <div className="absolute start-2 top-2 z-10 max-w-[78%] sm:start-3 sm:top-3">
          <span className="project-card-category-pill theme-on-media inline-flex items-center gap-1 truncate rounded-full border border-white/25 bg-slate-900/85 px-2.5 py-0.5 text-[9px] font-bold text-white shadow-md backdrop-blur-md sm:px-3 sm:py-1 sm:text-[11px]">
            <ProjectCategoryIcon className="hidden h-3 w-3 shrink-0 text-teal-300 sm:inline-block" project={project} />
            <span className="truncate">{projectCategory}</span>
          </span>
        </div>

        {/* Live / Featured Indicator */}
        {(emphasis === 'latest' || project.featured) && (
          <div className="absolute end-3 top-3 z-10 hidden sm:block">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/35 bg-teal-950/85 px-2.5 py-1 text-[10px] font-bold text-teal-100 shadow-md backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
              {emphasis === 'latest'
                ? isArabic
                  ? 'مميز'
                  : 'Featured'
                : isArabic
                  ? 'حي'
                  : 'Live'}
            </span>
          </div>
        )}

        {/* Domain Host Pill on Hover (Desktop) */}
        {hostLabel ? (
          <div className="pointer-events-none absolute bottom-2.5 start-3 z-10 hidden max-w-[85%] translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 sm:flex">
            <span className="project-card-category-pill theme-on-media inline-flex items-center gap-1.5 truncate rounded-lg border border-white/15 bg-slate-900/85 px-2 py-0.5 text-[10px] font-medium text-slate-100 backdrop-blur-md" dir="ltr">
              <Globe className="h-3 w-3 shrink-0 text-teal-300" />
              <span className="truncate">{hostLabel}</span>
            </span>
          </div>
        ) : null}
      </div>

      {/* Card Content Body */}
      <div
        className={`flex min-w-0 flex-1 flex-col ${
          compact ? 'p-2.5 sm:p-4' : 'p-2 sm:p-4 md:p-5'
        }`}
      >
        <h3 className="line-clamp-2 break-words font-display text-[11.5px] font-bold leading-snug text-slate-900 transition-colors duration-300 group-hover:text-teal-700 sm:text-base md:text-lg">
          {projectTitle}
        </h3>

        <p className="mt-1 line-clamp-2 text-[9.5px] leading-[1.45] text-slate-600 sm:mt-1.5 sm:text-xs md:text-sm">
          {projectExcerpt}
        </p>

        {/* Tech stack tags */}
        {visibleTechTags.length > 0 && (
          <div className="mt-3 hidden flex-wrap items-center gap-1.5 sm:flex">
            {visibleTechTags.map((tech, idx) => (
              <span
                key={idx}
                className="project-card-tag inline-block max-w-[130px] truncate rounded-md border border-slate-200/80 bg-slate-100/80 px-2 py-0.5 text-[10px] font-semibold text-slate-700"
              >
                {tech}
              </span>
            ))}
            {extraTechCount > 0 && (
              <span className="project-card-tag inline-block rounded-md border border-slate-200/80 bg-slate-100/80 px-1.5 py-0.5 text-[10px] font-semibold text-slate-500">
                +{extraTechCount}
              </span>
            )}
          </div>
        )}

        {/* Action Footer */}
        <div className="mt-auto flex items-center gap-1 pt-2 sm:gap-2 sm:pt-4">
          {opensLive ? (
            <>
              <a
                className="group/btn inline-flex min-h-7 flex-1 items-center justify-between rounded-lg border border-teal-200 bg-teal-50/90 px-2 text-[9.5px] font-bold text-teal-800 shadow-sm transition-all duration-300 hover:border-teal-600 hover:bg-teal-600 hover:text-white sm:min-h-10 sm:rounded-xl sm:px-3.5 sm:text-xs md:text-sm"
                href={project.liveUrl}
                onClick={(event) => {
                  event.stopPropagation();
                  trackPortfolioOpen('cta', 'live');
                }}
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="truncate">{isArabic ? 'فتح المشروع' : 'Open live'}</span>
                {isArabic ? (
                  <ArrowUpLeft className="ms-1 h-3 w-3 shrink-0 transition-transform duration-300 group-hover/btn:-translate-x-0.5 group-hover/btn:-translate-y-0.5 sm:h-3.5 sm:w-3.5" />
                ) : (
                  <ArrowUpRight className="ms-1 h-3 w-3 shrink-0 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 sm:h-3.5 sm:w-3.5" />
                )}
              </a>

              <Link
                aria-label={isArabic ? `تفاصيل مشروع ${projectTitle}` : `${projectTitle} details`}
                className="project-card-secondary-btn inline-flex min-h-7 shrink-0 items-center justify-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-1.5 text-[9.5px] font-bold text-slate-700 transition-colors duration-200 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 sm:min-h-10 sm:rounded-xl sm:px-3 sm:text-xs"
                onClick={(event) => {
                  event.stopPropagation();
                  trackPortfolioOpen('secondary', 'detail');
                }}
                title={isArabic ? 'تفاصيل المشروع' : 'Project details'}
                to={projectPath}
              >
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden md:inline">{isArabic ? 'التفاصيل' : 'Details'}</span>
              </Link>
            </>
          ) : (
            <>
              <Link
                className="group/btn inline-flex min-h-8 flex-1 items-center justify-between rounded-xl border border-teal-200 bg-teal-50/90 px-2.5 text-[10px] font-bold text-teal-800 shadow-sm transition-all duration-300 hover:border-teal-600 hover:bg-teal-600 hover:text-white sm:min-h-10 sm:px-3.5 sm:text-xs md:text-sm"
                onClick={(event) => {
                  event.stopPropagation();
                  trackPortfolioOpen('cta', 'detail');
                }}
                to={projectPath}
              >
                <span className="truncate">{isArabic ? 'عرض التفاصيل' : 'View details'}</span>
                {isArabic ? (
                  <ArrowUpLeft className="ms-1 h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/btn:-translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                ) : (
                  <ArrowUpRight className="ms-1 h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                )}
              </Link>

              {project.liveUrl ? (
                <a
                  aria-label={isArabic ? `معاينة ${projectTitle} مباشرة` : `Open ${projectTitle} live`}
                  className="project-card-secondary-btn inline-flex min-h-8 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-2 text-[10px] font-bold text-slate-700 transition-colors duration-200 hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800 sm:min-h-10 sm:px-3 sm:text-xs"
                  href={project.liveUrl}
                  onClick={(event) => {
                    event.stopPropagation();
                    trackPortfolioOpen('secondary', 'live');
                  }}
                  rel="noopener noreferrer"
                  target="_blank"
                  title={isArabic ? 'معاينة حية' : 'Live preview'}
                >
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  <span className="hidden md:inline">{isArabic ? 'معاينة' : 'Live'}</span>
                </a>
              ) : null}
            </>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default ProjectCard;
