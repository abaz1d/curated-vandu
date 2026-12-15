import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShoppingBag,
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

interface ViewsProps {
  page: PageId;
  onGo: (id: PageId) => void;
  category: FilterCat;
  onPickCategory: (cat: FilterCat) => void;
  query: string;
  onSearch: (val: string) => void;
  filtered: Product[];
  cart: Record<string, number>;
  onSelectProduct: (p: Product) => void;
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
  onSelectProduct: (p: Product) => void;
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
      <section id="cur-hero" className="adb-ink h5-hero">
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
            <span className="h5-h1__b">of Gifting.</span>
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
              className="adb-btn adb-btn--secondary"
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
              <span className="adb-serif-i">crafted to share.</span>
            </h2>
            <button
              type="button"
              onClick={() => onGo('products')}
              className="adb-btn adb-btn--primary adb-btn--full-m"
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
                onClick={() => onSelectProduct(item)}
                className={`cur-trip-card adb-reveal ${showcaseIn ? 'is-in' : ''}`}
                style={{ '--i': idx } as React.CSSProperties}
              >
                <div className="cur-trip-card__media">
                  <img src={item.img} alt={item.name} />
                  <span className="cur-prod-badge">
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
                      color: 'var(--adb-ink)',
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
    },
    {
      num: '02',
      title: 'Feels personal',
      desc: 'Not a mass template. Names & messages can differ for each receiver.',
    },
    {
      num: '03',
      title: 'Big scale, safe',
      desc: 'Hundreds of boxes for many addresses. We handle assembly to delivery.',
    },
    {
      num: '04',
      title: 'Photo-ready',
      desc: 'The unboxing is beautiful. Receivers are proud to share it.',
    },
  ];

  return (
    <section ref={listRevealRef} className="adb-paper py-section cur-page-head cur-view-enter">
      <div className="adb-wrap">
        <h1
          ref={headRef}
          className={`text-display adb-lines ${headIn ? 'is-in' : ''}`}
          style={{ maxWidth: '18ch' }}
        >
          <span>Not just a gift.</span>
          <span className="adb-serif-i">A little party in a box.</span>
        </h1>
        <p className="text-lead" style={{ marginTop: 22 }}>
          CURATED started from one frustration: too many company gifts felt thoughtless. We turn
          them into an experience — from what goes inside, to the packaging, the greeting card, and
          the way the box opens.
        </p>

        <div className="cur-vision-grid">
          <div data-reveal-item className="adb-ink cur-monolith" style={{ background: 'var(--adb-ink)', color: 'var(--adb-paper)' }}>
            <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--adb-lime)' }}>
              VISION
            </h2>
            <p style={{ margin: '18px 0 0', fontSize: 'clamp(22px, 2.2vw, 30px)', fontWeight: 500, lineHeight: 1.28 }}>
              To be the most memorable way for brands to appreciate their people.
            </p>
          </div>

          <div data-reveal-item className="cur-monolith" style={{ background: 'var(--adb-white)', color: 'var(--adb-ink)' }}>
            <h2 style={{ margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--adb-graphite)' }}>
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
              ].map((m) => (
                <li key={m} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 16.5, fontWeight: 500 }}>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: '50%',
                      background: 'var(--adb-lime)',
                      border: '1px solid var(--adb-ink)',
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
              <span className="adb-num" style={{ fontSize: 22, color: 'var(--adb-graphite)' }}>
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
  onSelectProduct: (p: Product) => void;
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
              <span className="adb-serif-i">ready to brand.</span>
            </h1>
            <p className="text-lead" style={{ marginTop: 14 }}>
              Every set is curated, personal, and worth sharing. Contents can be adjusted to your
              budget, theme, and company needs.
            </p>
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--adb-graphite)', fontVariantNumeric: 'tabular-nums' }}>
            Showing {filtered.length} of {products.length} sets
          </div>
        </div>

        <div className="cur-filter-bar">
          <div className="cur-filter-tabs" role="tablist" aria-label="Product categories">
            {([
              { id: 'all' as FilterCat, label: `All · ${products.length}` },
              { id: 'corporate' as FilterCat, label: `Corporate · ${corporateCount}` },
              { id: 'seasonal' as FilterCat, label: `Seasonal · ${seasonalCount}` },
            ]).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={category === t.id}
                onClick={() => onPickCategory(t.id)}
                className={`cur-filter-tab ${category === t.id ? 'is-active' : ''}`}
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

        <div ref={gridRef} className="cur-prod-grid">
          {filtered.map((g) => {
            const qty = cart[g.name] ?? 0;
            const isExpanded = openContents === g.name;
            return (
              <article key={g.name} data-reveal-item className="cur-prod-card">
                <button
                  type="button"
                  onClick={() => onSelectProduct(g)}
                  className="cur-prod-card__imgwrap"
                  aria-label={`View details — ${g.name}`}
                >
                  <img src={g.img} alt={g.name} loading="lazy" />
                  <span className="cur-prod-badge">
                    <i aria-hidden="true" />
                    {g.category.toUpperCase()}
                  </span>
                </button>

                <div className="cur-prod-card__body">
                  <h2 className="cur-prod-card__title">
                    <button type="button" onClick={() => onSelectProduct(g)}>
                      {g.name}
                    </button>
                  </h2>
                  <p className="cur-prod-card__price">{formatIdr(g.price)}</p>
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
                        style={{ flex: '1 1 auto' }}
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
                        <span style={{ fontSize: 13, fontWeight: 700 }}>{qty}</span>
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
                      onClick={() => onSelectProduct(g)}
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
                            background: 'var(--adb-paper)',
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
          <span className="adb-serif-i">to delivered.</span>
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
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  marginBottom: 18,
                }}
              >
                <span className="pz-bignum">{activeStep.n}</span>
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
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        background: 'var(--adb-lime)',
                        border: '1px solid var(--adb-ink)',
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
                >
                  <span className="pz-node">{s.n}</span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
                    <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--adb-graphite)', fontVariantNumeric: 'tabular-nums' }}>
                      {s.n} · {s.timing}
                    </span>
                    <span
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: '50%',
                        background: active ? 'var(--adb-lime)' : 'transparent',
                        border: '1px solid var(--adb-ink)',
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
          <div className="cur-monolith" style={{ background: 'var(--adb-white)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <PackageCheck size={24} style={{ flex: 'none', marginTop: 2 }} />
            <div>
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>Flexible minimum order</h2>
              <p style={{ margin: '6px 0 0', fontSize: 14.5, color: 'var(--adb-graphite)' }}>
                No rigid minimum. From a small team to a large corporate order.
              </p>
            </div>
          </div>
          <div className="cur-monolith" style={{ background: 'var(--adb-white)', display: 'flex', gap: 16, alignItems: 'flex-start' }}>
            <Clock size={24} style={{ flex: 'none', marginTop: 2 }} />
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
            background: 'var(--adb-ink)',
            color: 'var(--adb-paper)',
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
            <p style={{ margin: '6px 0 0', fontSize: 15, color: 'var(--adb-stone)' }}>
              Tell us the date & quantity. We will help you catch it.
            </p>
          </div>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener"
            className="adb-btn adb-btn--white adb-btn--full-m"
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
          <span className="adb-serif-i">real boxes.</span>
        </h1>

        <div className="cur-stories-grid">
          {testimonials.map((t) => (
            <figure key={t.quote} data-reveal-item className="cur-story-card" style={{ margin: 0 }}>
              <blockquote style={{ margin: 0, fontSize: 17, lineHeight: 1.5, color: 'var(--adb-ink)' }}>
                <span className="adb-serif-i" style={{ fontSize: 28, lineHeight: 1, marginRight: 4 }}>
                  “
                </span>
                {t.quote}”
              </blockquote>
              <figcaption
                style={{
                  marginTop: 24,
                  paddingTop: 14,
                  borderTop: '1px solid var(--adb-line)',
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  color: 'var(--adb-graphite)',
                }}
              >
                {t.label.toUpperCase()}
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
    { label: 'WHATSAPP', value: '0857 0002 3223', href: `https://wa.me/${WHATSAPP_NUMBER}` },
    { label: 'INSTAGRAM', value: '@bycurated_', href: 'https://instagram.com/bycurated_' },
    { label: 'SHOPEE', value: 'by.curated', href: 'https://shopee.co.id/by.curated' },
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
          <span className="adb-serif-i">unforgettable.</span>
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
                background: 'var(--adb-paper)',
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
              <h2 style={{ margin: 0, fontSize: 12, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--adb-graphite)' }}>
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
                style={{ marginTop: 18 }}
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
                    <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: '0.16em', color: 'var(--adb-graphite)' }}>
                      {c.label}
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
              <span className="adb-serif-i">unforgettable.</span>
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                className="adb-btn adb-btn--primary adb-btn--full-m"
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
                Custom corporate & seasonal gifting. Lead time 7–14 working days after design confirmation.
              </p>
            </div>
          </div>

          <div className="v5f-legal">
            <span style={{ fontWeight: 700, color: 'var(--adb-paper)' }}>
              CURATED — The Art of Gifting
            </span>
            <span>Corporate & Seasonal Gifting</span>
          </div>
        </div>
      </footer>
    </main>
  );
}
