import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode, Scrollbar } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/scrollbar';
import { ExternalLink, Sparkles, Layers, Search, LayoutGrid, SlidersHorizontal, Star } from 'lucide-react';
import WorksWaveCanvas from '../three/WorksWaveCanvas';
import { WORKS_SHOWCASE } from '../data/portfolioData';

const FILTERS = [
  'ALL',
  'FEATURED',
  'WORDPRESS',
  'SHOPIFY',
  'WOOCOMMERCE',
  'REAL ESTATE',
  'HEALTHCARE',
  'HOSPITALITY',
  'FOOD & DINING',
  'EDUCATION'
];

export default function WorksPage() {
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [viewMode, setViewMode] = useState('GRID');
  const [activeWork, setActiveWork] = useState(null);
  const ref = useRef(null);

  const items = WORKS_SHOWCASE.filter((p) => {
    const matchesFilter =
      filter === 'ALL' ||
      (filter === 'FEATURED' && Boolean(p.featured)) ||
      `${p.category} ${p.stack.join(' ')}`.toUpperCase().includes(filter);

    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      (p.client && p.client.toLowerCase().includes(q)) ||
      (p.category && p.category.toLowerCase().includes(q)) ||
      (p.metrics && p.metrics.toLowerCase().includes(q)) ||
      (p.desc && p.desc.toLowerCase().includes(q)) ||
      p.stack.some((t) => t.toLowerCase().includes(q));

    return matchesFilter && matchesSearch;
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.works-head', { y: 35, opacity: 0, duration: 0.85, ease: 'power3.out' });
    }, ref);
    return () => ctx.revert();
  }, []);

  const renderCard = (w, isSlide = false) => (
    <article
      key={w.id}
      onClick={() => setActiveWork(w)}
      className={`obsidian-glass rounded-3xl p-7 ${
        isSlide ? 'h-[450px]' : 'h-full'
      } flex flex-col justify-between cursor-pointer group transition-transform duration-500 hover:-translate-y-1.5`}
    >
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-zinc-400">#{w.num}</span>
            {w.featured && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#e5b85c]/15 text-[#e5b85c] font-mono text-[10px] font-semibold">
                <Star className="w-2.5 h-2.5 fill-current" /> FEATURED
              </span>
            )}
          </div>
          <span
            className="px-3 py-1 rounded-full font-mono text-[11px] font-semibold truncate max-w-[210px]"
            style={{ backgroundColor: `${w.accent}20`, color: w.accent }}
            title={w.metrics}
          >
            {w.metrics}
          </span>
        </div>

        <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">{w.category}</p>
        <h2 className="font-display text-xl sm:text-2xl font-bold group-hover:text-[#e5b85c] transition-colors">
          {w.title}
        </h2>
        <p className="text-sm text-zinc-300 leading-relaxed line-clamp-3">{w.desc}</p>
      </div>

      <div className="space-y-4 pt-4 mt-5 border-t border-white/10">
        <div className="flex flex-wrap gap-2">
          {w.stack.map((t) => (
            <span key={`${w.id}-${t}`} className="font-mono text-[11px] px-2.5 py-1 rounded bg-white/5 text-zinc-300">
              {t}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2 font-mono text-xs text-[#e5b85c]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setActiveWork(w);
            }}
            className="hover:underline text-left"
          >
            CASE STUDY
          </button>
          {w.liveUrl && (
            <a
              href={w.liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 shrink-0"
            >
              LIVE SITE <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );

  return (
    <div ref={ref} className="relative min-h-screen text-white pt-36 pb-24">
      <WorksWaveCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="works-head flex flex-col gap-6 mb-10">
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-[0.28em] text-cyan-400 uppercase">
              SELECTED WORKS • {WORKS_SHOWCASE.length} LIVE PRODUCTION LAUNCHES
            </p>
            <h1 className="font-display text-5xl sm:text-7xl font-extrabold leading-[0.98]">
              Featured <span className="font-serif italic font-normal text-[#e5b85c]">Builds.</span>
            </h1>
          </div>

          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3.5 py-1.5 rounded-full font-mono text-xs tracking-wider transition-all ${
                  filter === f ? 'bg-[#e5b85c] text-black font-bold' : 'obsidian-glass text-zinc-300 hover:text-white'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search 47 projects by name, domain, category, stack..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full obsidian-glass text-xs font-mono text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#e5b85c]"
            />
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="font-mono text-xs text-zinc-400">
              SHOWING <strong className="text-white">{items.length}</strong> / {WORKS_SHOWCASE.length}
            </span>
            <div className="flex items-center gap-1.5 p-1 rounded-full obsidian-glass">
              <button
                type="button"
                onClick={() => setViewMode('GRID')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] transition ${
                  viewMode === 'GRID' ? 'bg-[#e5b85c] text-black font-bold' : 'text-zinc-300'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" /> GRID
              </button>
              <button
                type="button"
                onClick={() => setViewMode('SLIDER')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-[11px] transition ${
                  viewMode === 'SLIDER' ? 'bg-[#e5b85c] text-black font-bold' : 'text-zinc-300'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5" /> SLIDER
              </button>
            </div>
          </div>
        </div>

        {viewMode === 'SLIDER' ? (
          <div className="mb-14" data-cursor-label="DRAG">
            <Swiper
              modules={[FreeMode, Scrollbar]}
              freeMode
              grabCursor
              scrollbar={{ draggable: true }}
              spaceBetween={24}
              slidesPerView={1.15}
              breakpoints={{
                768: { slidesPerView: 2.1 },
                1150: { slidesPerView: 2.6 }
              }}
              className="pb-10"
            >
              {items.map((w) => (
                <SwiperSlide key={w.id}>{renderCard(w, true)}</SwiperSlide>
              ))}
            </Swiper>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
            {items.map((w) => renderCard(w, false))}
          </div>
        )}

        {activeWork && (
          <div className="obsidian-glass rounded-3xl p-8 md:p-10 border border-[#e5b85c]/45 space-y-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-xs text-[#e5b85c] uppercase tracking-widest">
                  PROJECT #{activeWork.num} • {activeWork.category}
                </span>
                <h3 className="font-display text-3xl font-bold mt-1">{activeWork.title}</h3>
              </div>
              <button
                onClick={() => setActiveWork(null)}
                className="px-4 py-1.5 rounded-full border border-white/20 font-mono text-xs hover:border-[#e5b85c]"
              >
                CLOSE [X]
              </button>
            </div>
            <p className="text-zinc-300 leading-relaxed max-w-4xl">{activeWork.desc}</p>
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-4 py-2 rounded-xl bg-emerald-500/15 text-emerald-300 font-mono text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> {activeWork.metrics}
              </span>
              <span className="px-4 py-2 rounded-xl bg-white/5 text-zinc-300 font-mono text-xs flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#e5b85c]" /> {activeWork.stack.join(' • ')}
              </span>
              {activeWork.liveUrl && (
                <a
                  href={activeWork.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-xl bg-[#e5b85c] text-black font-mono text-xs font-bold inline-flex items-center gap-2 hover:opacity-90"
                >
                  VISIT LIVE WEBSITE <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
