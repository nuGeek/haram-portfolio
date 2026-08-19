import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const GalleryContext = createContext(null);

export function useCaseStudyGallery() {
  return useContext(GalleryContext);
}

export function CaseStudyGalleryProvider({ children }) {
  const itemsRef = useRef([]);
  const [items, setItems] = useState([]);
  const [index, setIndex] = useState(null);
  const [zoom, setZoom] = useState({ active: false, x: 50, y: 50 });

  const register = useCallback((item) => {
    const list = itemsRef.current;
    const existing = list.findIndex((i) => i.id === item.id);
    if (existing >= 0) list[existing] = item;
    else list.push(item);
    setItems([...list]);
    return () => {
      itemsRef.current = itemsRef.current.filter((i) => i.id !== item.id);
      setItems([...itemsRef.current]);
    };
  }, []);

  const openAt = useCallback((id) => {
    const i = itemsRef.current.findIndex((item) => item.id === id);
    if (i < 0) return;
    setZoom({ active: false, x: 50, y: 50 });
    setIndex(i);
    document.body.setAttribute('data-lightbox-open', 'true');
  }, []);

  const close = useCallback(() => {
    setIndex(null);
    setZoom({ active: false, x: 50, y: 50 });
    document.body.removeAttribute('data-lightbox-open');
  }, []);

  const go = useCallback((delta) => {
    setZoom({ active: false, x: 50, y: 50 });
    setIndex((current) => {
      const total = itemsRef.current.length;
      if (!total || current == null) return current;
      return (current + delta + total) % total;
    });
  }, []);

  const open = index != null;
  const current = open ? items[index] : null;

  useEffect(() => {
    if (!open) return undefined;

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') go(-1);
      if (e.key === 'ArrowRight') go(1);
    };
    const scrollY = window.scrollY;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      window.scrollTo(0, scrollY);
    };
  }, [open, close, go]);

  const onPopupMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoom({ active: true, x, y });
  };

  const value = useMemo(() => ({ register, openAt }), [register, openAt]);

  const lightbox = open && current && (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 backdrop-blur-md sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-lightbox-title"
      onClick={close}
    >
      {/* Card + flanking nav buttons share a flex row */}
      <div
        className="flex w-full max-w-[62rem] items-center gap-3 sm:gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Prev button — left of card */}
        {items.length > 1 ? (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-navy-light/90 text-slate-lightest transition-colors hover:border-green hover:text-green sm:h-11 sm:w-11"
            aria-label="Previous image"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        ) : (
          <div className="w-10 shrink-0 sm:w-11" />
        )}

        {/* Main card */}
        <div className="relative min-w-0 flex-1 overflow-hidden rounded-2xl border border-navy-lighter/70 bg-navy-light shadow-elevated">
          {/* Card header: caption left, counter + close right */}
          <div className="flex items-center justify-between gap-4 border-b border-navy-lighter/50 px-5 py-3">
            <p id="case-study-lightbox-title" className="truncate text-sm font-medium text-slate-lightest">
              {current.caption}
            </p>
            <div className="flex shrink-0 items-center gap-3">
              {items.length > 1 && (
                <p className="font-mono text-xs text-slate">{index + 1} / {items.length}</p>
              )}
              {/* Close — top-right of card */}
              <button
                type="button"
                onClick={(e) => { e.stopPropagation(); close(); }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-navy-lighter/60 text-slate-lightest transition-colors hover:border-green hover:text-green"
                aria-label="Close image preview"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          <div
            className="relative h-[min(68vh,36rem)] w-full overflow-hidden bg-navy"
            onMouseMove={onPopupMove}
            onMouseLeave={() => setZoom((z) => ({ ...z, active: false }))}
          >
            <img
              src={current.src}
              alt=""
              className="h-full w-full cursor-zoom-in object-contain will-change-transform"
              style={{
                transform: zoom.active ? 'scale(1.85)' : 'scale(1)',
                transformOrigin: `${zoom.x}% ${zoom.y}%`,
                transition: zoom.active ? 'none' : 'transform 150ms ease-out',
              }}
            />
          </div>
        </div>

        {/* Next button — right of card */}
        {items.length > 1 ? (
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-navy-light/90 text-slate-lightest transition-colors hover:border-green hover:text-green sm:h-11 sm:w-11"
            aria-label="Next image"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        ) : (
          <div className="w-10 shrink-0 sm:w-11" />
        )}
      </div>
    </div>
  );

  return (
    <GalleryContext.Provider value={value}>
      {children}
      {lightbox && createPortal(lightbox, document.body)}
    </GalleryContext.Provider>
  );
}
