import { ArrowUpRight, Facebook, Instagram, Linkedin } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { SOCIAL_PROFILES } from '../lib/siteConfig';
import { trackEvent } from '../lib/analytics';
import './SocialProfiles.css';

const TikTok = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
    <path d="M13 2h3.6A5.5 5.5 0 0 0 22 7.4V11a9 9 0 0 1-5.4-1.8v6.2A6.6 6.6 0 1 1 10.9 9v3.7A3 3 0 1 0 13 15.4Z" />
  </svg>
);

const icons = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, tiktok: TikTok };

export default function SocialProfiles({ placement }: { placement: 'footer' | 'contact' }) {
  const { lang } = useLanguage();
  const title = lang === 'ar' ? 'تابع نُطق' : 'Follow Notaq';

  return (
    <nav className="notaq-social" aria-label={title}>
      <p className="text-sm font-bold text-white">{title}</p>
      <ul className="notaq-social-links">
        {SOCIAL_PROFILES.map(({ id, label, href }) => {
          const Icon = icons[id];
          return (
            <li key={id}>
              <a
                href={href}
                target="_blank"
                rel="me noopener noreferrer"
                onClick={() => trackEvent('social_click', { platform: id, placement, language: lang })}
              >
                <span className="notaq-social-mark" aria-hidden="true"><Icon /></span>
                <bdi dir="ltr">{label}</bdi>
                <ArrowUpRight aria-hidden="true" className="notaq-social-arrow" />
                <span className="sr-only">{lang === 'ar' ? 'يفتح في تبويب جديد' : 'opens in a new tab'}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
