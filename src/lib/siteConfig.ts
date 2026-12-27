import {
  BRAND_LOGO_ALT,
  BRAND_LOGO_SRC,
  BRAND_OG_IMAGE_ALT,
  BRAND_OG_IMAGE_SRC,
} from './brandAssets';

const FALLBACK_TECHNICAL_SITE_URL = 'https://xn--2gbwk.site';
const FALLBACK_SITE_URL = FALLBACK_TECHNICAL_SITE_URL;
const DEFAULT_TELEPHONE_HREF = '+201507631264';

const trimTrailingSlash = (url: string) => url.replace(/\/+$/, '');
const sanitizeAbsoluteUrl = (url: string) => {
  const trimmed = trimTrailingSlash(url.trim());

  if (!/^https?:\/\//i.test(trimmed)) {
    throw new Error(`Expected an absolute URL but received "${url}".`);
  }

  return trimmed;
};

const sanitizePhoneNumber = (value: string) => value.replace(/[^\d]/g, '');

export const SITE_URL = sanitizeAbsoluteUrl(
  import.meta.env.VITE_SITE_URL?.trim() || FALLBACK_SITE_URL,
);
export const SITE_TECHNICAL_URL = sanitizeAbsoluteUrl(
  import.meta.env.VITE_SITE_TECHNICAL_URL?.trim() || FALLBACK_TECHNICAL_SITE_URL,
);

export const SITE_NAME_AR = 'نُطق';
export const SITE_NAME_EN = 'Notaq';
export const SITE_NAME = SITE_NAME_AR;
export const SITE_ALTERNATE_NAME = SITE_NAME_EN;
export const SITE_NAME_COMBINED = `${SITE_NAME_AR} | ${SITE_NAME_EN}`;
export const SITE_TITLE_SUFFIX = SITE_NAME_COMBINED;
export const SITE_SLOGAN_AR = 'نُطق — نطلق طريقًا قويًا';
export const SITE_SLOGAN_EN = 'Notaq — Launching a stronger digital path';

export const SITE_DESCRIPTION_AR =
  'شركة نطق للبرمجة والتصميم الرقمي — نبني مواقع شركات ومتاجر إلكترونية وتطبيقات ومنصات في مصر والخليج. تصميم احترافي، سرعة عالية، وظهور قوي في محركات البحث.';
export const SITE_DESCRIPTION_EN =
  'Notaq — launching a stronger digital path through websites, e-commerce, software platforms, AI automation, UX, and SEO for businesses across Egypt and the Gulf.';

export const DEFAULT_SEO_IMAGE = BRAND_OG_IMAGE_SRC;
export const DEFAULT_SEO_IMAGE_ALT = BRAND_OG_IMAGE_ALT;
export const DEFAULT_BRAND_IMAGE = BRAND_LOGO_SRC;
export const DEFAULT_BRAND_IMAGE_ALT = BRAND_LOGO_ALT;

export const SOCIAL_PROFILES = [
  { id: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/notaq.site/' },
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/notaq.site/' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/notaq-site/' },
  { id: 'tiktok', label: 'TikTok', href: 'https://www.tiktok.com/@notaq.site' },
] as const;

export const ORGANIZATION_INFO = {
  founder: 'Saad Elsayed Barghouth',
  email: 'info@xn--2gbwk.site',
  phone: DEFAULT_TELEPHONE_HREF,
  telephoneHref: DEFAULT_TELEPHONE_HREF,
  city: 'Cairo',
  country: 'EG',
  sameAs: SOCIAL_PROFILES.map(({ href }) => href),
  founderProfiles: [
    'https://www.linkedin.com/in/saadbarghouth/',
    'https://github.com/saadbarghouth2-blip',
    'https://www.facebook.com/people/Saad-Elsayed-Barghouth/',
    'https://www.youtube.com/@Saad_Barghouth',
  ],
} as const;

export const GA_MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID?.trim() || '';
export const WHATSAPP_NUMBER = sanitizePhoneNumber(
  import.meta.env.VITE_WHATSAPP_NUMBER?.trim() || ORGANIZATION_INFO.telephoneHref,
);

export const DEFAULT_ROBOTS_POLICY =
  'index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1';
