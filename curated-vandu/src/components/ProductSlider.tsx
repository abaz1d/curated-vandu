import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProductSliderProps {
  imgs: string[];
  alt: string;
  aspect?: string;
  badgeText?: string;
  badgeTone?: 'corporate' | 'seasonal';
  initialIndex?: number;
  showThumbs?: boolean;
  onImageClick?: (currentIndex: number, activeImg: HTMLImageElement | null) => void;
  imgRef?: React.RefObject<HTMLImageElement | null>;
}

export function ProductSlider({
  imgs,
  alt,
  aspect = '4 / 3',
  badgeText,
  badgeTone = 'corporate',
  initialIndex = 0,
  showThumbs = false,
  onImageClick,
  imgRef,
}: ProductSliderProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const lockUntilRef = useRef(0);
  const [index, setIndex] = useState(initialIndex);

  useEffect(() => {
    setIndex(initialIndex);
    const track = trackRef.current;
    if (track) {
      lockUntilRef.current = performance.now() + 120;
      track.scrollTo({ left: initialIndex * track.clientWidth, behavior: 'auto' });
    }
  }, [initialIndex, imgs]);

  const goTo = (next: number) => {
    const wrapped = (next + imgs.length) % imgs.length;
    lockUntilRef.current = performance.now() + 450;
    setIndex(wrapped);
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({
      left: wrapped * track.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const handleScroll = () => {
    if (performance.now() < lockUntilRef.current) return;
    const track = trackRef.current;
    if (!track || track.clientWidth <= 0) return;
    const nextIdx = Math.round(track.scrollLeft / track.clientWidth);
    if (nextIdx >= 0 && nextIdx < imgs.length && nextIdx !== index) {
      setIndex(nextIdx);
    }
  };

  const handleImagePress = () => {
    if (!onImageClick) return;
    const activeImg = trackRef.current?.querySelectorAll('img')[index] ?? null;
    onImageClick(index, activeImg);
  };

  return (
    <div className="cur-slider">
      <div className="cur-slider__stage" style={{ aspectRatio: aspect }}>
        <div
          ref={trackRef}
          className="cur-slider__track"
          onScroll={handleScroll}
          role="region"
          aria-roledescription="carousel"
          aria-label={`${alt} photos`}
        >
          {imgs.map((src, i) => (
            <div key={`${src}-${i}`} className="cur-slider__slide">
              {onImageClick ? (
                <button
                  type="button"
                  onClick={handleImagePress}
                  className="cur-slider__btn-img"
                  aria-label={`View details — ${alt} (photo ${i + 1} of ${imgs.length})`}
                >
                  <img
                    ref={i === 0 ? imgRef : undefined}
                    src={src}
                    alt={`${alt} — view ${i + 1}`}
                    loading={i === 0 ? 'lazy' : 'eager'}
                  />
                </button>
              ) : (
                <img
                  ref={i === index ? imgRef : undefined}
                  src={src}
                  alt={`${alt} — view ${i + 1}`}
                />
              )}
            </div>
          ))}
        </div>

        {badgeText && (
          <span className={`cur-prod-badge is-${badgeTone}`}>
            <i aria-hidden="true" />
            {badgeText}
          </span>
        )}

        {imgs.length > 1 && (
          <>
            <span className="cur-slider__count" aria-hidden="true">
              {index + 1} / {imgs.length}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(index - 1);
              }}
              className="cur-slider__arrow is-prev"
              aria-label={`Previous photo of ${alt}`}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goTo(index + 1);
              }}
              className="cur-slider__arrow is-next"
              aria-label={`Next photo of ${alt}`}
            >
              <ChevronRight size={16} />
            </button>

            <div className="cur-slider__dots" aria-label="Choose product photo">
              {imgs.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    goTo(i);
                  }}
                  aria-label={`Show photo ${i + 1} of ${imgs.length}`}
                  aria-current={i === index ? 'true' : undefined}
                  className={`cur-slider__dot ${i === index ? 'is-active' : ''}`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {showThumbs && imgs.length > 1 && (
        <div className="cur-thumb-strip" role="list" aria-label="Product photo thumbnails">
          {imgs.map((src, i) => (
            <button
              key={`${src}-thumb-${i}`}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Select photo ${i + 1}`}
              aria-pressed={i === index}
              className={`cur-thumb-btn ${i === index ? 'is-active' : ''}`}
            >
              <img src={src} alt="" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
