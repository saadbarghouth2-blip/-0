import { useLocation } from 'react-router-dom';
import { useLanguage } from '../hooks/useLanguage';
import { stripLanguagePrefix } from '../lib/localizedPath';
import { notes, scenes } from '../data/imageStories';
import './NewImageStories.css';

// Keep quick checks compact and reserve full-width treatments for visual examples.
function layoutFor(path: string) {
  if (/^\/(projects|services|about|gallery|team|careers|blog|process)$/.test(path)) return 'feature';
  if (/\/(brief|timeline|direct|pricing|meeting-prep|review-audit|questions-before-deciding|speed-optimization|launch-audit|faq|worklog)$/.test(path)) return 'strip';
  if (/\/(ecommerce|company-websites|portfolio-websites|design-systems|brand-clarity|client-before-after|brand-content|homepage-blueprint|nemora)$/.test(path)) return 'feature';
  if (/\/(client-journey|mobile-first-journey|culture|story|trust-stories|automation-flows|outcomes-proof|booking-systems|personal-brand|ai-products|smart-quran-cloud)$/.test(path)) return 'inset';
  if (/\/(testing|quality-system|technical-standards|service-audit|integration-map|pre-project-questions|dashboards|service-pages|kids-geo-dashboard)$/.test(path)) return 'column';
  if (/\/(consultation|support-maintenance|maintenance|checkout-optimization|conversion-path|chatbot-interfaces|project-readiness|content-thinking)$/.test(path)) return 'aside';
  if (path.startsWith('/contact') || path.startsWith('/blog/category/')) return 'inset';
  if (path.startsWith('/blog/') || path.startsWith('/testimonials')) return 'column';
  if (path.startsWith('/projects/')) return 'aside';
  return 'spread';
}

export default function NewImageStories() {
  const { lang } = useLanguage();
  const path = stripLanguagePrefix(useLocation().pathname);
  const note = notes[path];
  if (!note) return null;

  const [scene, arabic, english] = note;
  const [file, titleAr, titleEn, altAr, altEn, card] = scenes[scene];
  const ar = lang === 'ar';
  const full = `/New%20Images/WebP/${file}.webp`;
  const layout = layoutFor(path);

  return (
    <section className="section-shell" data-story={file} dir={ar ? 'rtl' : 'ltr'}>
      <div className={`notaq-note notaq-note--${layout}`}>
        <img
          src={full}
          srcSet={card ? `/New%20Images/Cards/${card}.webp 720w, ${full} 1536w` : undefined}
          sizes={card ? '(max-width: 700px) 94vw, (max-width: 1200px) 44vw, 520px' : undefined}
          alt={ar ? altAr : altEn}
          width={1536}
          height={1024}
          loading="lazy"
          decoding="async"
        />
        <div className="notaq-note__copy">
          <h2>{ar ? titleAr : titleEn}</h2>
          <p>{ar ? arabic : english}</p>
        </div>
      </div>
    </section>
  );
}
