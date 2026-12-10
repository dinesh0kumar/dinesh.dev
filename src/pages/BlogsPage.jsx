import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs, Navigation, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/thumbs';
import 'swiper/css/navigation';
import { BookOpen, Clock, ArrowRight, X } from 'lucide-react';
import BlogsPrismScene from '../three/BlogsPrismScene';
import { BLOG_ARTICLES } from '../data/portfolioData';

export default function BlogsPage() {
  const [thumbs, setThumbs] = useState(null);
  const [modalPost, setModalPost] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.blog-stagger', { y: 38, opacity: 0, duration: 0.85, stagger: 0.12, ease: 'power3.out' });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative min-h-screen text-white pt-36 pb-24">
      {/* 100% Dedicated Blogs 3D: Floating Architectural Manuscript Slabs */}
      <BlogsPrismScene />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-3xl space-y-4 mb-14 blog-stagger">
          <p className="font-mono text-xs tracking-[0.28em] text-[#e5b85c] uppercase">
            ENGINEERING JOURNAL • BLOGS
          </p>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold leading-[0.98]">
            Speed &amp; Liquid <span className="font-serif italic font-normal text-[#e5b85c]">Playbooks.</span>
          </h1>
        </div>

        <div className="blog-stagger space-y-6">
          <Swiper
            modules={[Thumbs, Navigation, Keyboard]}
            thumbs={{ swiper: thumbs && !thumbs.destroyed ? thumbs : null }}
            navigation
            keyboard={{ enabled: true }}
            spaceBetween={24}
            slidesPerView={1}
          >
            {BLOG_ARTICLES.map((post) => (
              <SwiperSlide key={post.id}>
                <div className="obsidian-glass rounded-3xl p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-8 space-y-5">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                      <span className="px-3 py-1 rounded-full bg-[#e5b85c]/15 text-[#e5b85c]">{post.tag}</span>
                      <span className="text-zinc-400 flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {post.readTime}</span>
                      <span className="text-zinc-500">{post.date}</span>
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">{post.title}</h2>
                    <p className="text-zinc-300 text-base md:text-lg leading-relaxed">{post.excerpt}</p>
                    <button
                      onClick={() => setModalPost(post)}
                      className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#e5b85c] text-black font-bold text-sm hover:bg-amber-300 transition-all"
                    >
                      Read Playbook <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="lg:col-span-4 rounded-2xl bg-black/50 border border-white/10 p-6 space-y-4">
                    <BookOpen className="w-7 h-7 text-emerald-400" />
                    <div className="font-mono text-xs text-zinc-400">PRODUCTION BENCHMARK</div>
                    <div className="font-display text-2xl font-bold text-emerald-300">{post.metric}</div>
                    <p className="text-xs text-zinc-400">Verified on live WordPress &amp; Shopify storefronts.</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <Swiper
            onSwiper={setThumbs}
            spaceBetween={14}
            slidesPerView={1.4}
            breakpoints={{ 640: { slidesPerView: 2.5 }, 1024: { slidesPerView: 4 } }}
            watchSlidesProgress
          >
            {BLOG_ARTICLES.map((post, idx) => (
              <SwiperSlide key={post.id} className="cursor-pointer">
                <div className="obsidian-glass rounded-2xl p-4 h-full">
                  <span className="font-mono text-[11px] text-[#e5b85c]">0{idx + 1} • {post.tag}</span>
                  <h3 className="font-display text-sm font-bold text-white mt-1 line-clamp-2">{post.title}</h3>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {modalPost && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="obsidian-glass max-w-2xl w-full rounded-3xl p-8 md:p-10 border border-[#e5b85c]/45 space-y-5 relative max-h-[85vh] overflow-y-auto">
              <button
                onClick={() => setModalPost(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-[#e5b85c] hover:text-black"
              >
                <X className="w-4 h-4" />
              </button>
              <span className="font-mono text-xs text-[#e5b85c]">{modalPost.tag} • {modalPost.readTime}</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold">{modalPost.title}</h2>
              <div className="space-y-4 text-zinc-300 leading-relaxed">
                {modalPost.body.map((p, i) => <p key={i}>{p}</p>)}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
