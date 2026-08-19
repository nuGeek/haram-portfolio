import { useEffect, useId, useState } from 'react';
import { useCaseStudyGallery } from './CaseStudyGallery';

function ImageIcon({ className }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
      />
    </svg>
  );
}

export default function CaseStudyImage({
  src,
  caption,
  fileLabel,
  aspect = 'aspect-[16/10]',
  className = '',
}) {
  const [failed, setFailed] = useState(false);
  const id = useId();
  const gallery = useCaseStudyGallery();
  const label = fileLabel || src?.split('/').pop() || 'image';

  useEffect(() => {
    if (!gallery || failed) return undefined;
    return gallery.register({ id, src, caption: caption || label });
  }, [gallery, id, src, caption, label, failed]);

  const openLightbox = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (failed || !gallery) return;
    gallery.openAt(id);
  };

  return (
    <figure className={className}>
      <button
        type="button"
        onClick={openLightbox}
        disabled={failed}
        className="group block w-full overflow-hidden rounded-xl border border-navy-lighter/60 bg-navy-light/40 text-left shadow-card transition-all duration-300 hover:border-green/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green disabled:cursor-default disabled:hover:border-navy-lighter/60"
        aria-label={caption ? `View larger: ${caption}` : `View larger image: ${label}`}
      >
        <div className={`relative ${aspect} overflow-hidden bg-navy-lighter/20`}>
          {failed ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-4 text-center">
              <ImageIcon className="h-10 w-10 text-slate" />
              <p className="font-mono text-xs text-slate-light">[Image: {label}]</p>
            </div>
          ) : (
            <img
              src={src}
              alt=""
              onError={() => setFailed(true)}
              className="pointer-events-none h-full w-full object-cover object-top"
            />
          )}
        </div>
      </button>

      {caption && (
        <figcaption className="mt-3 text-center text-sm leading-relaxed text-slate">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
