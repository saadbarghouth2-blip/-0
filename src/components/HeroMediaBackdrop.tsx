import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

import type { EnrichmentMediaAsset } from '../data/enrichmentMedia';

interface HeroMediaBackdropProps {
  media: EnrichmentMediaAsset;
  fallbackMedia: EnrichmentMediaAsset;
  isArabic: boolean;
}

const HeroMediaBackdrop = ({ media, fallbackMedia, isArabic }: HeroMediaBackdropProps) => {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const container = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const shouldUseVideo = media.type === 'video' && !shouldReduceMotion;
  useEffect(() => {
    const node = container.current;
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (!node || !shouldUseVideo || connection?.saveData || connection?.effectiveType?.includes('2g') || !window.IntersectionObserver) return;

    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    observer.observe(node);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', update);
    };
  }, [shouldUseVideo]);
  const fallbackAlt = isArabic ? fallbackMedia.alt.ar : fallbackMedia.alt.en;
  const mediaAlt = isArabic ? media.alt.ar : media.alt.en;

  return (
    <div ref={container} className="hero-media-backdrop absolute inset-0 z-0 overflow-hidden">
      <motion.img
        alt={fallbackAlt}
        animate={{ scale: 1.04 }}
        className="hero-backdrop-media h-full w-full scale-[1.04] object-cover object-[center_22%] opacity-100 saturate-[1.08] contrast-[1.04]"
        fetchPriority="high"
        initial={{ scale: 1.12 }}
        loading="eager"
        src={fallbackMedia.src}
        {...(fallbackMedia.id === 'services-hero-product' ? { width: 1400, height: 934 } : {})}
        transition={{ duration: 1.5, ease: 'easeOut' }}
      />

      {shouldUseVideo && visible ? (
        <motion.video
          aria-label={mediaAlt}
          autoPlay
          className="hero-backdrop-media absolute inset-0 h-full w-full scale-[1.04] object-cover object-[center_22%] opacity-100 saturate-[1.08] contrast-[1.04]"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1.04 }}
          loop
          muted
          playsInline
          poster={fallbackMedia.src}
          src={media.previewSrc ?? media.src}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        />
      ) : null}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#03060b]/24 via-[#06090f]/45 to-[#06090f]/98 md:from-[#03060b]/50 md:via-[#06090f]/28 md:to-[#06090f]/92" />
      <div
        className={`pointer-events-none absolute inset-0 ${
          isArabic
            ? 'bg-gradient-to-l from-[#03191c]/75 via-[#06090f]/52 to-[#06090f]/28 md:from-[#03191c]/90 md:via-[#06090f]/58 md:to-[#06090f]/34'
            : 'bg-gradient-to-r from-[#03191c]/75 via-[#06090f]/52 to-[#06090f]/28 md:from-[#03191c]/90 md:via-[#06090f]/58 md:to-[#06090f]/34'
        }`}
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[72%] bg-gradient-to-t from-[#06090f] via-[#06090f]/86 to-transparent md:h-56 md:via-[#06090f]/35" />
    </div>
  );
};

export default HeroMediaBackdrop;
