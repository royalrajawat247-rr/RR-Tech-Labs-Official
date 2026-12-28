import { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Quote, Star } from 'lucide-react';
import type { LanguageCode } from '../data/i18n';
import { CLIENT_TESTIMONIALS } from '../utils/servicePackageDemos';

interface TestimonialsSliderProps {
  lang: LanguageCode;
}

export function TestimonialsSlider({ lang }: TestimonialsSliderProps) {
  const isHindi = lang === 'hi';
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToCard = (idx: number) => {
    const wrapped = (idx + CLIENT_TESTIMONIALS.length) % CLIENT_TESTIMONIALS.length;
    setActiveIndex(wrapped);
    const track = trackRef.current;
    if (!track) return;
    const card = track.children.item(wrapped) as HTMLElement | null;
    if (card) {
      track.scrollTo({
        left: card.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track || track.children.length === 0) return;
    const firstCard = track.children.item(0) as HTMLElement | null;
    const step = (firstCard?.offsetWidth ?? 320) + 14;
    if (step > 0) {
      const idx = Math.max(
        0,
        Math.min(CLIENT_TESTIMONIALS.length - 1, Math.round(track.scrollLeft / step))
      );
      setActiveIndex(idx);
    }
  };

  return (
    <section
      id="client-testimonials-section"
      data-testid="client-testimonials-section"
      aria-labelledby="client-testimonials-heading"
      className="mt-7"
    >
      {/* Header + < / > Slider Controls */}
      <div className="flex items-end justify-between gap-3 mb-3.5">
        <div>
          <p className="text-[11px] font-semibold tracking-wide text-[var(--accent-ink)]">
            {isHindi ? 'क्लाइंट अनुभव • रियल बिज़नेस फीडबैक' : 'Client Reviews • Real Business Feedback'}
          </p>
          <h2
            id="client-testimonials-heading"
            className="mt-0.5 font-display text-lg sm:text-xl font-bold tracking-tight rr-gradient-text"
          >
            {isHindi
              ? 'कस्टम वेब-ऐप्स इस्तेमाल करने वाले क्लाइंट्स की राय'
              : 'Trusted by Local Businesses & Creators'}
          </h2>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-testid="testimonial-prev-btn"
            aria-label={isHindi ? 'पिछला रिव्यू' : 'Previous testimonial'}
            onClick={() => scrollToCard(activeIndex - 1)}
            className="w-8 h-8 rounded-full border border-white/18 bg-black/80 hover:border-sky-400/65 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            data-testid="testimonial-next-btn"
            aria-label={isHindi ? 'अगला रिव्यू' : 'Next testimonial'}
            onClick={() => scrollToCard(activeIndex + 1)}
            className="w-8 h-8 rounded-full border border-white/18 bg-black/80 hover:border-sky-400/65 text-slate-200 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Smooth Scroll-Snap Track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        data-testid="testimonials-track"
        className="flex gap-3.5 overflow-x-auto scroll-smooth snap-x snap-mandatory no-scrollbar pb-2"
      >
        {CLIENT_TESTIMONIALS.map((item) => (
          <article
            key={item.id}
            data-testid={`testimonial-card-${item.id}`}
            className="smoked-card-hover snap-start shrink-0 w-[86%] sm:w-[340px] md:w-[370px] rounded-2xl border p-4 sm:p-5 theme-surface flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="px-2 py-0.5 rounded-full border border-purple-400/40 bg-[var(--accent-soft)] text-[10px] font-mono font-semibold text-sky-200">
                  {item.packageTag}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-amber-300 tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" aria-hidden="true" />
                  <span>{item.rating}</span>
                </span>
              </div>

              <div className="mt-3 flex items-start gap-2">
                <Quote className="w-4 h-4 text-sky-400/75 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-[13px] text-[var(--ink-primary)] leading-relaxed">
                  {isHindi ? item.quoteHi : item.quoteEn}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-display text-sm font-bold rr-gradient-text-soft truncate">
                  {isHindi ? item.businessHi : item.businessEn}
                </div>
                <div className="text-[11px] text-[var(--ink-muted)] truncate">
                  {item.clientName}
                </div>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] text-slate-400 shrink-0">
                <MapPin className="w-3 h-3 text-emerald-300" aria-hidden="true" />
                <span>{isHindi ? item.locationHi : item.locationEn}</span>
              </span>
            </div>
          </article>
        ))}
      </div>

      {/* Indicator Pills */}
      <div className="mt-2 flex items-center justify-center gap-1.5" role="tablist" aria-label="Testimonial slides">
        {CLIENT_TESTIMONIALS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`${idx + 1} / ${CLIENT_TESTIMONIALS.length}: ${item.businessEn}`}
            onClick={() => scrollToCard(idx)}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === activeIndex
                ? 'w-5 bg-gradient-to-r from-sky-400 to-purple-400'
                : 'w-1.5 bg-white/25 hover:bg-white/45'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
