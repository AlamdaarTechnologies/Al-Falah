
import { Image as ImageIcon } from 'lucide-react';
import BackButton from '../common/BackButton';
import SportsNetShowcase from '../common/SportsNetShowcase';
import { typo, pageHeading, photoPanel, photoImg } from '../common/productFormat';

/**
 * Empty image placeholder box matching the showcase aspect ratio.
 */
function EmptyImageSlot({ label }) {
  return (
    <div className={`${photoPanel} flex items-center justify-center text-slate-300`}>
      <ImageIcon className="h-12 w-12 stroke-[1.3]" aria-hidden="true" />
      <span className="sr-only">{label} image placeholder</span>
    </div>
  );
}

/**
 * Pipes Series layout:
 * Grey Pipes (2 images), White Pipes (1 image),
 * Orange Pipes (1 image).
 */
function PipesSeriesGallery({ products }) {
  return (
    <div className="flex flex-col gap-8 sm:gap-10 max-w-2xl mx-auto w-full">
      {products.map((item, index) => {
        const imageSlots = Array.isArray(item.images) ? item.images : [null];

        return (
          <article
            key={item.id || index}
            className="bg-white rounded-[24px] sm:rounded-[28px] overflow-hidden border border-slate-100 shadow-[0_10px_30px_rgba(8,31,65,0.05)]"
          >
            {/* Vertically stacked images */}
            <div className="flex flex-col divide-y divide-slate-200/70">
              {imageSlots.map((src, slotIdx) =>
                src ? (
                  <div key={slotIdx} className={photoPanel}>
                    <img
                      src={src}
                      alt={`${item.name} ${slotIdx + 1}`}
                      loading={index === 0 && slotIdx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                      className={photoImg}
                    />
                  </div>
                ) : (
                  <EmptyImageSlot
                    key={slotIdx}
                    label={`${item.name} ${slotIdx + 1}`}
                  />
                )
              )}
            </div>

            {/* Product Name + Description */}
            <div className="p-5 sm:p-6 bg-white">
              <h3 className="text-xl sm:text-2xl font-bold text-navy-900 tracking-tight">
                {item.name}
              </h3>

              <div
                aria-hidden={!item.description}
                className="mt-3 min-h-[5.5rem] sm:min-h-[6.5rem]"
              >
                {item.description && (
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                )}
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/**
 * Plumbing Category Gallery:
 * - `pipes-series` layout: stacked images with a description per product.
 * - Other categories: the shared vertical showcase (SportsNetShowcase).
 */
export default function PlumbingCategoryGallery({ category }) {
  if (!category) return null;

  const products = category.products || [];
  const isPipesSeries = category.layout === 'pipes-series';

  return (
    <div className="w-full">

      {/* Back Navigation Button */}
      <div className="mb-6 sm:mb-8 flex items-center justify-between">
        <BackButton label="" />
      </div>

      {/* Category Header */}
      <div className="mb-8 sm:mb-12 text-left">
        <h1 className={pageHeading}>
          {category.name}
        </h1>

        {/* Short Description - EXACT Royal Bird Net Styling */}
        {category.shortDescription && (
          <p className={`mt-2 border-l-[3px] border-gold-400 pl-3 max-w-3xl ${typo.description}`}>
            {category.shortDescription}
          </p>
        )}

      </div>

      {/* Category Product Gallery */}
      {isPipesSeries ? (
        <PipesSeriesGallery products={products} />
      ) : (
        <SportsNetShowcase items={products} showBadge={false} square />
      )}

    </div>
  );
}
