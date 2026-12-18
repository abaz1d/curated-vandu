import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Minus,
  PackageCheck,
  Palette,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import {
  BRAND_ASSETS,
  type FilterCat,
  type PageId,
  type Product,
  WHATSAPP_NUMBER,
  formatIdr,
  orderSteps,
  pages,
  products,
  testimonials,
} from '../data/catalog';
import { useInView } from '../hooks/useInView';
import { useScrollRevealList } from '../hooks/useScrollReveal';
import { ProductSlider } from './ProductSlider';
import { QtyInput } from './QtyInput';

interface ViewsProps {
  page: PageId;
  onGo: (id: PageId) => void;
  category: FilterCat;
  onPickCategory: (cat: FilterCat) => void;
  query: string;
  onSearch: (val: string) => void;
  filtered: Product[];
  cart: Record<string, number>;
  onSelectProduct: (p: Product, slideIndex?: number) => void;
  onAddToCart: (p: Product, qty: number, sourceEl?: Element | null) => void;
  onSetItemQty: (name: string, nextQty: number) => void;
  onOpenCart: () => void;
  totalItems: number;
}

function LandingView({
  onGo,
  onSelectProduct,
}: {
  onGo: (id: PageId) => void;
  onSelectProduct: (p: Product, slideIndex?: number) => void;
}) {
  const [scrollP, setScrollP] = useState(0);
  const { ref: showcaseRef, inView: showcaseIn } = useInView<HTMLHeadingElement>(0.15);
  const triptychRef = useScrollRevealList('landing');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const onScroll = () => {
      const h = window.innerHeight || 900;
      setScrollP(Math.min(1, Math.max(0, window.scrollY / h)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const featuredNames = [
    'Gold Eid Hamper',
    'Chocolate Gift Boxes',
    'Red Christmas Tumbler',
  ];
  const featured = featuredNames
    .map((name) => products.find((p) => p.name === name))
    .filter((p): p is Product => Boolean(p));

  return (
    <>
      <section
        id="cur-hero"
        className="adb-ink h5-hero"
        style={{
          background:
            'radial-gradient(circle at 82% 18%, rgba(22, 73, 255, 0.44), transparent 52%), linear-gradient(135deg, #0b1840 0%, #101010 56%, #14224a 100%)',
        }}
      >
        <div
          className="h5-hero__backdrop"
          aria-hidden="true"
          style={{
            transform: `translate3d(0, ${scrollP * 54}px, 0) scale(${1 - scrollP * 0.04})`,
            opacity: 1 - scrollP * 0.45,
          }}
        >
          <div className="h5-hero__mosaic">
            <img src={BRAND_ASSETS.goldEidUrl} alt="" />
            <img src={BRAND_ASSETS.chocolateBoxesUrl} alt="" />
            <img src={BRAND_ASSETS.tumblerChristmasMerahUrl} alt="" />
          </div>
          <div className="h5-hero__scrim" />
        </div>

        <div
          className="h5-hero__body"
          style={{
            transform: `translate3d(0, ${-scrollP * 24}px, 0)`,
            opacity: 1 - scrollP * 0.78,
          }}
        >
          <h1 className="h5-h1">
            <span className="h5-h1__a">
              <span className="h5-line">CURATED — The Art</span>
            </span>
            <span className="h5-h1__b" style={{ color: 'var(--joy-sun)' }}>
              of Gifting.
            </span>
          </h1>
          <p className="h5-lead">
            Thoughtful corporate and seasonal gift sets with custom branding, personal unboxing, and
            curated delivery across Indonesia.
          </p>
          <div className="h5-actions">
            <button
              type="button"
              className="h5-n1a__lnk"
              onClick={() => onGo('products')}
            >
              <i aria-hidden="true" />
              <span>Explore {products.length} Gift Sets →</span>
            </button>
            <button
              type="button"
              className="adb-btn adb-btn--lime"
              onClick={() => onGo('why')}
            >
              <span>Why CURATED</span>
              <span className="adb-btn__arrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>

      <section className="adb-paper py-section">
        <div className="adb-wrap">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px',
            }}
          >
            <h2
              ref={showcaseRef}
              className={`text-display adb-lines ${showcaseIn ? 'is-in' : ''}`}
              style={{ maxWidth: '20ch' }}
            >
              <span>Corporate & seasonal editions,</span>
              <span className="adb-serif-i" style={{ color: 'var(--joy-cobalt)' }}>
                crafted to share.
              </span>
            </h2>
            <button
              type="button"
              onClick={() => onGo('products')}
              className="adb-btn adb-btn--primary adb-btn--full-m"
              style={{ backgroundColor: 'var(--joy-cobalt)', color: 'var(--adb-white)' }}
            >
              <span>Browse Full Catalog</span>
              <span className="adb-btn__arrow" aria-hidden="true">→</span>
            </button>
          </div>

          <div ref={triptychRef} className="cur-triptych">
            {featured.map((item, idx) => (
              <button
                key={item.name}
                type="button"
                data-reveal-item
                onClick={() => onSelectProduct(item, 0)}
                className={`cur-trip-card adb-reveal ${showcaseIn ? 'is-in' : ''}`}
                style={{ '--i': idx } as React.CSSProperties}
              >
                <div className="cur-trip-card__media">
                  <img src={item.img} alt={item.name} />
                  <span className={`cur-prod-badge is-${item.category}`}>
                    <i aria-hidden="true" />
                    {item.category.toUpperCase()}
                  </span>
                </div>
                <div className="cur-trip-card__body">
                  <div>
                    <h3 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: 'var(--adb-ink)' }}>
                      {item.name}
                    </h3>
                    <p style={{ margin: '4px 0 0', fontSize: 13.5, color: 'var(--adb-graphite)' }}>
                      {item.items.slice(0, 3).join(' · ')}
                    </p>
                  </div>
                  <span
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: 'var(--joy-cobalt)',
                      whiteSpace: 'nowrap',
                      fontVariantNumeric: 'tabular-nums',
                    }}
                  >
                    {formatIdr(item.price)}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

function WhyView({ onGo }: { onGo: (id: PageId) => void }) {
  const { ref: headRef, inView: headIn } = useInView<HTMLHeadingElement>(0.15);
  const listRevealRef = useScrollRevealList('why');

  const pillars = [
    {
      num: '01',
      title: 'Your brand shines',
      desc: 'Logo, colors & company message sit neatly on the box and card.',
      bg: 'var(--joy-sun)',
      fg: '#101010',
    },
    {
      num: '02',
      title: 'Feels personal',
      desc: 'Not a mass template. Names & messages can differ for each receiver.',
      bg: 'var(--joy-coral)',
      fg: '#ffffff',
    },
    {
      num: '03',
      title: 'Big scale, safe',
      desc: 'Hundreds of boxes for many addresses. We handle assembly to delivery.',
      bg: 'var(--joy-emerald)',
      fg: '#ffffff',
    },
    {
      num: '04',
      title: 'Photo-ready',
      desc: 'The unboxing is beautiful. Receivers are proud to share it.',
      bg: 'var(--joy-cobalt)',
      fg: '#ffffff',
    },
  ];

  const missionDots = ['var(--joy-sun)', 'var(--joy-coral)', 'var(--joy-emerald)'];

  return (
    <section ref={listRevealRef} className="adb-paper py-section cur-page-head cur-view-enter">
      <div className="adb-wrap">
        <h1
          ref={headRef}
          className={`text-display adb-lines ${headIn ? 'is-in' : ''}`}
          style={{ maxWidth: '18ch' }}
        >
          <span>Not just a gift.</span>
          <span className="adb-serif-i" style={{ color: 'var(--joy-cobalt)' }}>
            A little party in a box.
          </span>
        </h1>
        <p className="text-lead" style={{ marginTop: 22 }}>
          CURATED started from one frustration: too many company gifts felt thoughtless. We turn
          them into an experience — from what goes inside, to the packaging, the greeting card, and
          the way the box opens.
        </p>

        <div className="cur-vision-grid">
          <div
            data-reveal-item
            className="cur-monolith"
            style={{ background: 'var(--joy-cobalt)', color: 'var(--adb-white)', borderColor: 'var(--joy-cobalt)' }}
          >
            <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--joy-sun)' }}>
              VISION
            </h2>
            <p style={{ margin: '18px 0 0', fontSize: 'clamp(22px, 2.2vw, 30px)', fontWeight: 500, lineHeight: 1.28 }}>
              To be the most memorable way for brands to appreciate their people.
            </p>
          </div>

          <div data-reveal-item className="cur-monolith" style={{ background: 'var(--adb-white)', color: 'var(--adb-ink)' }}>
            <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--joy-cobalt)' }}>
              MISSION
            </h2>
            <ul
              style={{
                margin: '18px 0 0',
                padding: 0,
                listStyle: 'none',
                display: 'grid',
                gap: 14,
              }}
            >
              {[
                'Curate contents that are useful & high-quality',
                'Make every box feel personal',
                'Deliver on time, no drama',
              ].map((m, i) => (
                <li key={m} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 16.5, fontWeight: 500 }}>
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: '50%',
                      background: missionDots[i],
                      border: '1px solid rgba(16,16,16,0.2)',
                      flex: 'none',
                    }}
                  />
                  <span>{m}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ul className="v10k-list">
          {pillars.map((item) => (
            <li key={item.num} data-reveal-item className="v10k-row">
              <span
                className="adb-num"
                style={{
                  display: 'inline-grid',
                  placeItems: 'center',
                  width: 44,
                  height: 36,
                  borderRadius: 'var(--adb-radius)',
                  background: item.bg,
                  color: item.fg,
                  fontSize: 18,
                  fontWeight: 700,
                }}
              >
                {item.num}
              </span>
              <h2 style={{ margin: 0, fontSize: 21, fontWeight: 700 }}>{item.title}</h2>
              <p style={{ margin: 0, fontSize: 16, color: 'var(--adb-graphite)', lineHeight: 1.5 }}>
                {item.desc}
              </p>
            </li>
          ))}
        </ul>

        <div style={{ marginTop: 40, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button
            type="button"
            className="adb-btn adb-btn--primary adb-btn--full-m"
            style={{ backgroundColor: 'var(--joy-cobalt)', color: 'var(--adb-white)' }}
            onClick={() => onGo('products')}
          >
            <span>Explore Gift Sets</span>
            <span className="adb-btn__arrow" aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="adb-btn adb-btn--secondary adb-btn--full-m"
            onClick={() => onGo('order')}
          >
            <span>See How Ordering Works</span>
          </button>
        </div>
      </div>
    </section>
  );
}

function ProductsView({
  category,
  onPickCategory,
  query,
  onSearch,
  filtered,
  cart,
  onSelectProduct,
  onAddToCart,
  onSetItemQty,
}: {
  category: FilterCat;
  onPickCategory: (cat: FilterCat) => void;
  query: string;
  onSearch: (val: string) => void;
  filtered: Product[];
  cart: Record<string, number>;
  onSelectProduct: (p: Product, slideIndex?: number) => void;
  onAddToCart: (p: Product, qty: number, sourceEl?: Element | null) => void;
  onSetItemQty: (name: string, nextQty: number) => void;
}) {
  const [openContents, setOpenContents] = useState<string | null>(null);
  const { ref: headRef, inView: headIn } = useInView<HTMLHeadingElement>(0.15);
  const gridRef = useScrollRevealList(`products:${category}:${query}`);

  const corporateCount = products.filter((p) => p.category === 'corporate').length;
  const seasonalCount = products.filter((p) => p.category === 'seasonal').length;

  return (
    <section className="adb-paper py-section cur-page-head cur-view-enter">
      <div className="adb-wrap">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div>
            <h1
              ref={headRef}
              className={`text-display adb-lines ${headIn ? 'is-in' : ''}`}
            >
              <span>Curated sets,</span>
              <span className="adb-serif-i" style={{ color: 'var(--joy-cobalt)' }}>
                ready to brand.
              </span>
            </h1>
            <p className="text-lead" style={{ marginTop: 14 }}>
              Every set is curated, personal, and worth sharing. Swipe product photos to preview
              variations, or customize contents to your budget and company identity.
            </p>
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--adb-graphite)', fontVariantNumeric: 'tabular-nums' }}>
            Showing {filtered.length} of {products.length} sets
          </div>
        </div>

        <div className="cur-filter-bar">
          <div className="cur-filter-tabs" role="tablist" aria-label="Product categories">
            {([
              { id: 'all' as FilterCat, label: `All · ${products.length}`, cls: '' },
              { id: 'corporate' as FilterCat, label: `Corporate · ${corporateCount}`, cls: 'is-corporate' },
              { id: 'seasonal' as FilterCat, label: `Seasonal · ${seasonalCount}`, cls: 'is-seasonal' },
            ]).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={category === t.id}
                onClick={() => onPickCategory(t.id)}
                className={`cur-filter-tab ${t.cls} ${category === t.id ? 'is-active' : ''}`}
              >
                <span className="cur-filter-tab__dot" aria-hidden="true" />
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          <label className="cur-search-input">
            <Search size={15} />
            <input
              value={query}
              onChange={(e) => onSearch(e.target.value)}
              placeholder="Search tumbler, hamper…"
              aria-label="Search products"
            />
            {query && (
              <button
                type="button"
                onClick={() => onSearch('')}
                aria-label="Clear search"
                style={{
                  border: 0,
                  background: 'none',
                  color: 'var(--adb-ink)',
                  cursor: 'pointer',
                  padding: 2,
                }}
              >
                <X size={14} />
              </button>
            )}
          </label>
        </div>

        {/* Product Customization Info Alert */}
        <div className="cur-custom-alert" role="note" aria-label="Product customization information">
          <div className="cur-custom-alert__lead">
            <span className="cur-custom-alert__icon" aria-hidden="true">
              <Sparkles size={17} />
            </span>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--adb-ink)' }}>
                Custom Branding &amp; Contents Available on Every Set
              </div>
              <p style={{ margin: '3px 0 0', fontSize: 13.5, color: 'var(--adb-graphite)', lineHeight: 1.45 }}>
                All gift sets can be customized with your logo, brand colors, personal greeting card,
                ribbon, or adjusted items to fit your budget. No rigid minimum order.
              </p>
            </div>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              'Halo CURATED, saya ingin konsultasi customisasi gift set untuk brand/acara kami.',
            )}`}
            target="_blank"
            rel="noopener"
            className="adb-btn adb-btn--primary adb-btn--sm"
            style={{ backgroundColor: 'var(--joy-cobalt)', color: 'var(--adb-white)' }}
          >
            <span>Discuss Custom Order</span>
            <span className="adb-btn__arrow" aria-hidden="true">→</span>
          </a>
        </div>

        <div ref={gridRef} className="cur-prod-grid">
          {filtered.map((g) => {
            const qty = cart[g.name] ?? 0;
            const isExpanded = openContents === g.name;
            return (
              <article key={g.name} data-reveal-item className="cur-prod-card">
                <ProductSlider
                  imgs={g.imgs}
                  alt={g.name}
                  aspect="4 / 3"
                  badgeText={g.category.toUpperCase()}
                  badgeTone={g.category}
                  onImageClick={(slideIdx) => onSelectProduct(g, slideIdx)}
                />

                <div className="cur-prod-card__body">
                  <h2 className="cur-prod-card__title">
                    <button type="button" onClick={() => onSelectProduct(g, 0)}>
                      {g.name}
                    </button>
                  </h2>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <p className="cur-prod-card__price">{formatIdr(g.price)}</p>
                    <span className="cur-custom-chip">
                      <Palette size={12} />
                      <span>Customizable</span>
                    </span>
                  </div>
                  <p className="cur-prod-card__desc">{g.desc}</p>

                  <div
                    style={{
                      marginTop: 'auto',
                      paddingTop: 16,
                      display: 'flex',
                      flexWrap: 'wrap',
                      gap: 8,
                    }}
                  >
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={(e) =>
                          onAddToCart(
                            g,
                            1,
                            e.currentTarget.closest('article')?.querySelector('img') ??
                              e.currentTarget,
                          )
                        }
                        className="adb-btn adb-btn--primary adb-btn--sm"
                        style={{
                          flex: '1 1 auto',
                          backgroundColor: 'var(--joy-cobalt)',
                          color: 'var(--adb-white)',
                        }}
                      >
                        <Plus size={14} />
                        <span>Add to Cart</span>
                      </button>
                    ) : (
                      <div className="cur-stepper cur-stepper-in" style={{ flex: '1 1 auto' }}>
                        <button
                          type="button"
                          onClick={() => onSetItemQty(g.name, qty - 1)}
                          aria-label={`Decrease quantity of ${g.name}`}
                        >
                          <Minus size={13} />
                        </button>
                        <QtyInput
                          value={qty}
                          min={0}
                          ariaLabel={`Quantity for ${g.name}`}
                          onCommit={(next) => onSetItemQty(g.name, next)}
                        />
                        <button
                          type="button"
                          onClick={(e) =>
                            onAddToCart(
                              g,
                              1,
                              e.currentTarget.closest('article')?.querySelector('img') ??
                                e.currentTarget,
                            )
                          }
                          aria-label={`Increase quantity of ${g.name}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectProduct(g, 0)}
                      className="adb-btn adb-btn--secondary adb-btn--sm"
                    >
                      Details
                    </button>

                    <button
                      type="button"
                      onClick={() => setOpenContents(isExpanded ? null : g.name)}
                      aria-expanded={isExpanded}
                      className="adb-btn adb-btn--secondary adb-btn--sm"
                    >
                      {isExpanded ? 'Hide −' : 'Contents +'}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="cur-contents-panel">
                      {g.items.map((it) => (
                        <span
                          key={it}
                          style={{
                            padding: '4px 9px',
                            borderRadius: 4,
                            border: '1px solid var(--adb-line)',
                            background: 'var(--joy-cobalt-soft)',
                            color: 'var(--adb-ink)',
                            fontSize: 12,
                            fontWeight: 500,
                            overflowWrap: 'anywhere',
                          }}
                        >
                          {it}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div
            style={{
              marginTop: 32,
              padding: 40,
              borderRadius: 'var(--adb-radius)',
              border: '1px dashed var(--adb-line-strong)',
              background: 'var(--adb-white)',
              textAlign: 'center',
            }}
          >
            <p style={{ margin: 0, fontWeight: 600 }}>No set matches that search yet.</p>
            <button
              type="button"
              onClick={() => {
                onSearch('');
                onPickCategory('all');
              }}
              className="adb-btn adb-btn--secondary adb-btn--sm"
              style={{ marginTop: 14 }}
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function OrderView() {
  const [activeIdx, setActiveIdx] = useState(0);
  const { ref: headRef, inView: headIn } = useInView<HTMLHeadingElement>(0.15);
  const orderRevealRef = useScrollRevealList('order');
  const activeStep = orderSteps[activeIdx];

  return (
    <section ref={orderRevealRef} className="adb-paper py-section cur-page-head cur-view-enter">
      <div className="adb-wrap">
        <h1
          ref={headRef}
          className={`text-display adb-lines ${headIn ? 'is-in' : ''}`}
        >
          <span>From chat</span>
          <span className="adb-serif-i" style={{ color: 'var(--joy-cobalt)' }}>
            to delivered.
          </span>
        </h1>
        <p className="text-lead" style={{ marginTop: 14 }}>
          Four clear milestones from choosing your set to multi-address delivery.
        </p>

        <div className="pz-grid">
          <div className="pz-stage-col">
            <div key={activeStep.n} className="pz-stage cur-stage-swap">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: 18,
                }}
              >
                <span
                  className="pz-bignum"
                  style={{
                    display: 'inline-block',
                    padding: '6px 14px',
                    borderRadius: 'var(--adb-radius)',
                    background: activeStep.color,
                    color: activeStep.fg,
                  }}
                >
                  {activeStep.n}
                </span>
                <span style={{ fontSize: 13.5, color: 'var(--adb-graphite)', fontVariantNumeric: 'tabular-nums' }}>
                  Step {activeIdx + 1} / {orderSteps.length} · {activeStep.timing}
                </span>
              </div>
              <h2 style={{ margin: 0, fontSize: 26, fontWeight: 700 }}>{activeStep.t}</h2>
              <p style={{ margin: '10px 0 0', fontSize: 15.5, color: 'var(--adb-graphite)', lineHeight: 1.55 }}>
                {activeStep.d}
              </p>
              <ul
                style={{
                  margin: '20px 0 0',
                  padding: '18px 0 0',
                  borderTop: '1px solid var(--adb-line)',
                  listStyle: 'none',
                  display: 'grid',
                  gap: 10,
                }}
              >
                {activeStep.bullets.map((b) => (
                  <li key={b} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14.5 }}>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: activeStep.color,
                        border: '1px solid rgba(16,16,16,0.2)',
                        flex: 'none',
                      }}
                    />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pz-steps">
            {orderSteps.map((s, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={s.n}
                  type="button"
                  data-reveal-item
                  onClick={() => setActiveIdx(idx)}
                  className={`pz-step ${active ? 'is-active' : ''}`}
                  style={active ? { borderColor: s.color } : undefined}
                >
                  <span
                    className="pz-node"
                    style={active ? { background: s.color, color: s.fg, borderColor: s.color } : undefined}
                  >
                    {s.n}
                  </span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--adb-graphite)', fontVariantNumeric: 'tabular-nums' }}>
                      {s.n} · {s.timing}
                    </span>
                    <span
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: '50%',
                        background: active ? s.color : 'transparent',
                        border: `1.5px solid ${active ? s.color : 'var(--adb-ink)'}`,
                      }}
                    />
                  </div>
                  <h2 style={{ margin: '10px 0 6px', fontSize: 21, fontWeight: 700, color: 'var(--adb-ink)' }}>
                    {s.t}
                  </h2>
                  <p style={{ margin: 0, fontSize: 14.5, color: 'var(--adb-graphite)', lineHeight: 1.5 }}>
                    {s.d}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="cur-vision-grid" style={{ marginTop: 40 }}>
          <div className="cur-monolith" style={{ background: 'var(--joy-sun-soft)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <PackageCheck size={24} style={{ flex: 'none', marginTop: 2, color: 'var(--joy-cobalt)' }} />
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Flexible minimum order</h2>
              <p style={{ margin: '6px 0 0', fontSize: 14.5, color: 'var(--adb-graphite)' }}>
                No rigid minimum. From a small team to a large corporate order.
              </p>
            </div>
          </div>
          <div className="cur-monolith" style={{ background: 'var(--joy-emerald-soft)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <Clock size={24} style={{ flex: 'none', marginTop: 2, color: 'var(--joy-emerald)' }} />
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Lead time: 7–14 working days</h2>
              <p style={{ margin: '6px 0 0', fontSize: 14.5, color: 'var(--adb-graphite)' }}>
                For custom orders, after your design is confirmed.
              </p>
            </div>
          </div>
        </div>

        <div
          className="adb-ink"
          style={{
            marginTop: 24,
            padding: 'clamp(24px, 3vw, 36px)',
            borderRadius: 'var(--adb-radius)',
            background: 'var(--joy-cobalt)',
            color: 'var(--adb-white)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: 'clamp(22px, 2.2vw, 30px)', fontWeight: 700 }}>
              Got a tight deadline?
            </h2>
            <p style={{ margin: '6px 0 0', fontSize: 15, color: 'rgba(255,255,255,0.86)' }}>
              Tell us the date &amp; quantity. We will help you catch it.
            </p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener"
            className="adb-btn adb-btn--lime adb-btn--full-m"
          >
            <span>Chat on WhatsApp</span>
            <span className="adb-btn__arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function StoriesView() {
  const { ref: headRef, inView: headIn } = useInView<HTMLHeadingElement>(0.15);
  const storiesRevealRef = useScrollRevealList('stories');

  const gallery = [
    { src: BRAND_ASSETS.goldEidUrl, alt: 'Gold Eid Hamper' },
    { src: BRAND_ASSETS.chocolateBoxesUrl, alt: 'Chocolate Gift Boxes' },
    { src: BRAND_ASSETS.teaSetUrl, alt: 'Tea Set Hamper' },
  ];

  return (
    <section ref={storiesRevealRef} className="adb-paper py-section cur-page-head cur-view-enter">
      <div className="adb-wrap">
        <h1
          ref={headRef}
          className={`text-display adb-lines ${headIn ? 'is-in' : ''}`}
        >
          <span>Kind words,</span>
          <span className="adb-serif-i" style={{ color: 'var(--joy-coral)' }}>
            real boxes.
          </span>
        </h1>

        <div className="cur-stories-grid">
          {testimonials.map((t) => (
            <figure key={t.quote} data-reveal-item className="cur-story-card" style={{ margin: 0 }}>
              <blockquote style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: 'var(--adb-ink)' }}>
                <span
                  className="adb-serif-i"
                  style={{
                    fontSize: 28,
                    lineHeight: 1,
                    marginRight: 4,
                    color: t.tone === 'corporate' ? 'var(--joy-cobalt)' : 'var(--joy-coral)',
                  }}
                >
                  “
                </span>
                {t.quote}”
              </blockquote>
              <figcaption
                style={{
                  marginTop: 24,
                  paddingTop: 14,
                  borderTop: '1px solid var(--adb-line)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <span
                  style={{
                    padding: '4px 9px',
                    borderRadius: 'var(--adb-radius)',
                    background:
                      t.tone === 'corporate' ? 'var(--joy-cobalt-soft)' : 'var(--joy-coral-soft)',
                    color: t.tone === 'corporate' ? 'var(--joy-cobalt)' : 'var(--joy-coral)',
                    fontSize: 11.5,
                    fontWeight: 700,
                    letterSpacing: '0.1em',
                  }}
                >
                  {t.label.toUpperCase()}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="cur-story-gallery">
          {gallery.map((g) => (
            <div key={g.alt} data-reveal-item className="cur-story-photo">
              <img src={g.src} alt={g.alt} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactView() {
  const { ref: headRef, inView: headIn } = useInView<HTMLHeadingElement>(0.15);
  const contactRevealRef = useScrollRevealList('contact');

  const channels = [
    { label: 'WHATSAPP', value: '0857 0002 3223', href: `https://wa.me/${WHATSAPP_NUMBER}`, dot: 'var(--joy-emerald)' },
    { label: 'INSTAGRAM', value: '@bycurated_', href: 'https://instagram.com/bycurated_', dot: 'var(--joy-coral)' },
    { label: 'SHOPEE', value: 'by.curated', href: 'https://shopee.co.id/by.curated', dot: 'var(--joy-sun)' },
  ];

  return (
    <section ref={contactRevealRef} className="adb-paper py-section cur-page-head cur-view-enter">
      <div className="adb-wrap">
        <h1
          ref={headRef}
          className={`text-display adb-lines ${headIn ? 'is-in' : ''}`}
          style={{ maxWidth: '18ch' }}
        >
          <span>Let’s make your gift</span>
          <span className="adb-serif-i" style={{ color: 'var(--joy-cobalt)' }}>
            unforgettable.
          </span>
        </h1>

        <div className="cur-contact-grid">
          <div
            className="cur-monolith"
            style={{
              background: 'var(--adb-white)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: 24,
            }}
          >
            <div
              style={{
                padding: 12,
                borderRadius: 'var(--adb-radius)',
                border: '1px solid var(--adb-line)',
                background: 'var(--joy-sun-soft)',
                flex: 'none',
              }}
            >
              <img
                src={BRAND_ASSETS.qrUrl}
                alt="Scan to chat with CURATED on WhatsApp"
                style={{ width: 156, height: 156, objectFit: 'contain' }}
              />
            </div>
            <div style={{ minWidth: 180, flex: '1 1 200px' }}>
              <h2 style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--joy-cobalt)' }}>
                SCAN TO CHAT
              </h2>
              <p style={{ margin: '10px 0 0', fontSize: 22, fontWeight: 700, lineHeight: 1.2 }}>
                Point your camera.
                <br />
                Chat in seconds.
              </p>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener"
                className="adb-btn adb-btn--primary"
                style={{ marginTop: 18, backgroundColor: 'var(--joy-cobalt)', color: 'var(--adb-white)' }}
              >
                <span>Open WhatsApp</span>
                <span className="adb-btn__arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          <ul className="adb-paths-list">
            {channels.map((c) => (
              <li key={c.label} data-reveal-item>
                <a href={c.href} target="_blank" rel="noopener" className="adb-paths-link">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--adb-graphite)' }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: c.dot }} />
                      <span>{c.label}</span>
                    </div>
                    <div style={{ marginTop: 4, fontSize: 'clamp(22px, 2.4vw, 32px)', fontWeight: 600, overflowWrap: 'anywhere' }}>
                      {c.value}
                    </div>
                  </div>
                  <ArrowRight size={22} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function Views(props: ViewsProps) {
  const { page, onGo, onOpenCart, totalItems } = props;
  const pageIndex = pages.findIndex((p) => p.id === page);

  return (
    <main>
      {page === 'landing' && (
        <LandingView onGo={onGo} onSelectProduct={props.onSelectProduct} />
      )}
      {page === 'why' && <WhyView onGo={onGo} />}
      {page === 'products' && (
        <ProductsView
          category={props.category}
          onPickCategory={props.onPickCategory}
          query={props.query}
          onSearch={props.onSearch}
          filtered={props.filtered}
          cart={props.cart}
          onSelectProduct={props.onSelectProduct}
          onAddToCart={props.onAddToCart}
          onSetItemQty={props.onSetItemQty}
        />
      )}
      {page === 'order' && <OrderView />}
      {page === 'stories' && <StoriesView />}
      {page === 'contact' && <ContactView />}

      {/* Prev / Next Editorial Page Bar */}
      <div className="adb-paper" style={{ borderTop: '1px solid var(--adb-line)', paddingBlock: 24 }}>
        <div
          className="adb-wrap"
          style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
        >
          <button
            type="button"
            disabled={pageIndex === 0}
            onClick={() => onGo(pages[pageIndex - 1].id)}
            className="adb-btn adb-btn--secondary adb-btn--sm"
            style={{ opacity: pageIndex === 0 ? 0.35 : 1, cursor: pageIndex === 0 ? 'not-allowed' : 'pointer' }}
          >
            <ArrowLeft size={15} />
            <span>{pageIndex > 0 ? pages[pageIndex - 1].label : 'Previous'}</span>
          </button>

          <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--adb-graphite)', fontVariantNumeric: 'tabular-nums' }}>
            0{pageIndex + 1} / 0{pages.length}
          </span>

          <button
            type="button"
            disabled={pageIndex === pages.length - 1}
            onClick={() => onGo(pages[pageIndex + 1].id)}
            className="adb-btn adb-btn--primary adb-btn--sm"
            style={{ opacity: pageIndex === pages.length - 1 ? 0.35 : 1, cursor: pageIndex === pages.length - 1 ? 'not-allowed' : 'pointer' }}
          >
            <span>{pageIndex < pages.length - 1 ? pages[pageIndex + 1].label : 'Next'}</span>
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      {/* Editorial Dark Footer (.v5f) */}
      <footer id="cur-footer" className="adb-ink v5f">
        <div className="adb-wrap">
          <div className="v5f-top">
            <p className="v5f-claim">
              We make gifting
              <span className="adb-serif-i" style={{ color: 'var(--joy-sun)' }}>
                unforgettable.
              </span>
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="adb-btn adb-btn--lime adb-btn--full-m"
                onClick={onOpenCart}
              >
                <ShoppingBag size={16} />
                <span>Open Cart ({totalItems})</span>
                <span className="adb-btn__arrow" aria-hidden="true">→</span>
              </button>
              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener"
                className="adb-btn adb-btn--secondary adb-btn--full-m"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="v5f-nav">
            <div>
              <h2 className="v5f-col-title">Pages</h2>
              <ul className="v5f-list">
                {pages.map((p) => (
                  <li key={p.id}>
                    <button type="button" onClick={() => onGo(p.id)} className="v5f-a">
                      {p.num} · {p.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="v5f-col-title">Collections</h2>
              <ul className="v5f-list">
                <li>
                  <button type="button" onClick={() => props.onPickCategory('all')} className="v5f-a">
                    All Gift Sets ({products.length})
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => props.onPickCategory('corporate')} className="v5f-a">
                    Corporate Gifts
                  </button>
                </li>
                <li>
                  <button type="button" onClick={() => props.onPickCategory('seasonal')} className="v5f-a">
                    Seasonal Hampers
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="v5f-col-title">Channels</h2>
              <ul className="v5f-list">
                <li>
                  <a href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noopener" className="v5f-a">
                    WhatsApp 0857 0002 3223
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com/bycurated_" target="_blank" rel="noopener" className="v5f-a">
                    Instagram @bycurated_
                  </a>
                </li>
                <li>
                  <a href="https://shopee.co.id/by.curated" target="_blank" rel="noopener" className="v5f-a">
                    Shopee by.curated
                  </a>
                </li>
              </ul>
            </div>

            <div className="v5f-kontakt">
              <h2 className="v5f-col-title">CURATED Studio</h2>
              <p style={{ margin: 0, fontSize: 14.5, color: 'var(--adb-stone)', lineHeight: 1.55 }}>
                Custom corporate &amp; seasonal gifting. Lead time 7–14 working days after design confirmation.
              </p>
            </div>
          </div>

          <div className="v5f-legal">
            <span style={{ fontWeight: 700, color: 'var(--adb-paper)' }}>
              CURATED — The Art of Gifting
            </span>
            <span>Corporate &amp; Seasonal Gifting</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
