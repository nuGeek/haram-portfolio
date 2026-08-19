import { useEffect, useState } from 'react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    const onLightbox = () => {
      setLightboxOpen(document.body.hasAttribute('data-lightbox-open'));
    };

    onScroll();
    onLightbox();

    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new MutationObserver(onLightbox);
    observer.observe(document.body, { attributes: true, attributeFilter: ['data-lightbox-open'] });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  if (!visible || lightboxOpen) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-[70] flex h-12 w-12 items-center justify-center rounded-full border border-navy-lighter/60 bg-navy-light/90 text-slate-lightest shadow-elevated backdrop-blur-sm transition-colors hover:border-green hover:text-green focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green sm:bottom-8 sm:right-8"
      aria-label="Back to top"
    >
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
      </svg>
    </button>
  );
}
