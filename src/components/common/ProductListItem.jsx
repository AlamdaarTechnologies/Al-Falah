import { useState, useEffect } from 'react';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';

const SLIDESHOW_INTERVAL_MS = 3000;

/**
 * Product list card: full-bleed image (or smooth crossfading slideshow when
 * `product.cardImages` has multiple images), dark gradient at the bottom,
 * white capitalised title bottom-left, round arrow button bottom-right.
 * Supports empty placeholder slots (null/empty string) cleanly.
 */
export default function ProductListItem({ product, onSelect, priority = false, className = '' }) {
  const images =
    Array.isArray(product.cardImages) && product.cardImages.length > 0
      ? product.cardImages
      : [product.image];

  const hasSlideshow = images.length > 1;
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!hasSlideshow) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % images.length);
    }, SLIDESHOW_INTERVAL_MS);
    return () => clearInterval(timer);
  }, [hasSlideshow, images.length]);

  const open = () => onSelect(product.id);
  const objectPositionClass = product.id === 'fiberglass-mesh' ? 'object-top' : '';

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={open}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      }}
      className={`group relative isolate aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-navy-900 cursor-pointer shadow-[0_8px_24px_rgba(0,0,0,0.08)] hover:shadow-[0_14px_30px_rgba(0,0,0,0.16)] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 ${className}`}
    >
      {images.map((src, idx) => (
        <div
          key={`${idx}-${src || 'empty'}`}
          className="absolute inset-0 h-full w-full transition-opacity duration-700 ease-in-out"
          style={{
            opacity: idx === activeIdx ? 1 : 0,
            zIndex: idx === activeIdx ? 1 : 0,
          }}
        >
          {src ? (
            <img
              src={src}
              alt=""
              loading={priority && idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={priority && idx === 0 ? 'high' : 'auto'}
              decoding="async"
              className={`h-full w-full object-cover ${objectPositionClass} transition-transform duration-500 group-hover:scale-105`.trim()}
            />
          ) : (
            <div
              aria-hidden="true"
              className="flex h-full w-full flex-col items-center justify-center bg-navy-800/90 pb-12 text-white/30"
            >
              <ImageIcon className="h-10 w-10 stroke-[1.4]" />
            </div>
          )}
        </div>
      ))}

      {/* Subtle slideshow indicators (top-right) */}
      {hasSlideshow && (
        <div
          aria-hidden="true"
          className="absolute top-3.5 right-4 z-10 flex items-center gap-1.5 rounded-full bg-navy-950/45 px-2.5 py-1 backdrop-blur-sm"
        >
          {images.map((_, idx) => (
            <span
              key={idx}
              className="h-1.5 rounded-full transition-all duration-300"
              style={{
                width: idx === activeIdx ? '14px' : '6px',
                background: idx === activeIdx ? '#ffffff' : 'rgba(255,255,255,0.45)',
              }}
            />
          ))}
        </div>
      )}

      {/* Short gradient: dense only behind the title, so light photos stay crisp above it */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-2/5 bg-gradient-to-t from-navy-950/90 via-navy-950/45 to-transparent"
      />

      <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-3 p-4 sm:p-5">
        <h3 className="min-w-0 break-words font-sans text-[24px] font-bold uppercase leading-snug text-white [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
          {product.name}
        </h3>

        <span
          aria-hidden="true"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy-900 text-white ring-1 ring-white/20 transition-colors group-hover:bg-navy-700"
        >
          <ArrowRight className="h-5 w-5" />
        </span>
        <span className="sr-only">View Details</span>
      </div>
    </article>
  );
}
