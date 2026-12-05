import BackButton from '../common/BackButton';
import ProductListItem from '../common/ProductListItem';
import ProductDetail from '../common/ProductDetail';
import ProductSections from '../common/ProductSections';
import SubcategoryCard from '../common/SubcategoryCard';
import SubcategoryDetail from '../common/SubcategoryDetail';
import SportsNetShowcase from '../common/SportsNetShowcase';
import ServicesSection from './ServicesSection';
import ServicesListingView from './ServicesListingView';
import PlumbingCategoryGallery from './PlumbingCategoryGallery';
import { products } from '../../data/products';
import { plumbingCategories } from '../../data/plumbingCategories';
import { typo } from '../common/productFormat';
import { navigate } from '../../router';

const detailCard = 'bg-white rounded-[28px] sm:rounded-[32px] p-4 sm:p-6 md:p-8 shadow-[0_15px_35px_rgba(0,0,0,0.06)] border border-white';

/**
 * Focused view for one solution (Royal Bird Net or Plumbing & Sanitary).
 * Supports:
 *  - Royal Bird Net: product list, Sports Net non-clickable showcase,
 *    product detail, single rotating services card, dedicated services listing.
 *  - Plumbing & Sanitary: 6 organized categories, 10-product vertical gallery.
 */
export default function ProductView({ division, route }) {
  // The URL (via `route`) is the single source of truth: nothing is kept in
  // local state, so reloads, deep links and the browser back button all agree.
  const { view, productId, subId, categoryId } = route;
  const open = (extra) =>
    navigate({ type: 'division', divisionId: division.id, view: 'list', ...extra });

  // -------------------------------------------------------------
  // 1. PLUMBING & SANITARY DIVISION LOGIC
  // -------------------------------------------------------------
  if (division.id === 'plumbing-sanitary') {
    // If a plumbing category is selected, display its 10 vertical products
    if (view === 'category') {
      const activeCategory = plumbingCategories.find((c) => c.id === categoryId) || plumbingCategories[0];
      return (
        <section id="products" aria-labelledby="products-heading" className="bg-transparent pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 min-h-[70vh]">
          <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
            <PlumbingCategoryGallery category={activeCategory} />
          </div>
        </section>
      );
    }

    // Default Plumbing Main Page: Display all 6 categories in exact order
    return (
      <section id="products" aria-labelledby="products-heading" className="bg-transparent pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 min-h-[70vh]">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
          <div className="mb-6 sm:mb-8 text-left">
            <BackButton label="" className="mb-5" />
            <h2 id="products-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 tracking-tight">
              {division.shortName}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              {division.tagline || 'Certified CPVC/UPVC pipes, precision MAF series, Joint Plus couplings, and complete sanitary accessories.'}
            </p>
            <p className="mt-4 text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-400">
              Product Categories ({plumbingCategories.length})
            </p>
          </div>

          {/* 6 Category Cards Grid — exact same card style as Royal Bird Net */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {plumbingCategories.map((cat, index) => (
              <ProductListItem
                key={cat.id}
                product={cat}
                onSelect={(id) => open({ view: 'category', categoryId: id })}
                priority={index === 0}
              />
            ))}
          </div>
        </div>
      </section>
    );
  }

  // -------------------------------------------------------------
  // 2. ROYAL BIRD NET DIVISION LOGIC
  // -------------------------------------------------------------

  // Dedicated Services Listing View
  if (view === 'services') {
    return (
      <section id="products" aria-labelledby="products-heading" className="bg-transparent pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 min-h-[70vh]">
        <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
          <ServicesListingView />
        </div>
      </section>
    );
  }

  const list = products.filter((p) => p.divisionId === division.id);
  const product = list.find((p) => p.id === productId);
  const sub = product?.subcategories?.find((s) => s.id === subId);

  let heading = (
    <>
      <BackButton label="" className="mb-5" />
      <h2 id="products-heading" className="text-2xl sm:text-3xl lg:text-4xl font-bold text-navy-900 tracking-tight">
        {division.shortName}
      </h2>

      {division.tagline && (
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
          {division.tagline}
        </p>
      )}

      <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-widest text-slate-400">
        Available products
      </p>
    </>
  );

  let body = (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
      {list.map((p, index) => (
        <ProductListItem
          key={p.id}
          product={p}
          onSelect={(id) => open({ view: 'product', productId: id })}
          priority={index === 0}
        />
      ))}
    </div>
  );

  if (product) {
    heading = (
      <>
        <div className="mb-4">
          <BackButton label="" />
        </div>

        <h1 id="products-heading" className={typo.title}>
          {product.name}
        </h1>

        {product.shortDescription && (
          <p className={`mt-2 border-l-[3px] border-gold-400 pl-3 max-w-3xl ${typo.description}`}>
            {product.shortDescription}
          </p>
        )}
      </>
    );

    // SPECIAL CASE: Sports Net -> Non-clickable vertical visual showcase
    if (product.id === 'sports-net' && product.subcategories) {
      body = <SportsNetShowcase items={product.subcategories} />;
    } else if (sub) {
      heading = (
        <>
          <div className="mb-4">
            <BackButton label={`Back to ${product.name}`} />
          </div>
          <h1 id="products-heading" className={typo.title}>{sub.name}</h1>
        </>
      );
      body = (
        <div className={detailCard}>
          <SubcategoryDetail parent={product} item={sub} />
        </div>
      );
    } else if (product.subcategories) {
      body = (
        <div className="flex flex-col gap-4 sm:gap-6">
          {product.subcategories.map((s) => (
            <SubcategoryCard key={s.id} item={s} onSelect={(id) => open({ view: 'sub', productId: product.id, subId: id })} />
          ))}
        </div>
      );
    } else if (product.sections) {
      body = <ProductSections product={product} />;
    } else {
      body = (
        <div className={detailCard}>
          <ProductDetail product={product} />
        </div>
      );
    }
  }

  return (
    <section id="products" aria-labelledby="products-heading" className="bg-transparent pt-8 sm:pt-10 md:pt-12 pb-12 sm:pb-16 min-h-[70vh]">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 lg:px-12">
        <div className="mb-6 sm:mb-8">{heading}</div>
        <div className="mt-6 sm:mt-8">{body}</div>

        {/* SINGLE MAIN SERVICES CARD WITH ROTATING IMAGES (Only when on product list) */}
        {!product && division.id === 'royal-birdnet' && (
          <ServicesSection onOpenServices={() => open({ view: 'services' })} />
        )}
      </div>
    </section>
  );
}
