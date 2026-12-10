import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';
import { ArrowUpRight, Zap, Code2, ShieldCheck, Sparkles } from 'lucide-react';
import HomeVortexScene from '../three/HomeVortexScene';
import MagneticButton from '../components/MagneticButton';
import { PROFILE, HERO_SLIDES, EXPERIENCE_TIMELINE } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const ROW_1 = ['SHOPIFY LIQUID', 'WORDPRESS CORE', 'WOOCOMMERCE', 'JAVASCRIPT ES6+', 'PAGESPEED +35%'];
const ROW_2 = ['PHP 8 & MYSQL', 'REST APIS', 'RAZORPAY & STRIPE', 'SECURITY HARDENING', 'THREE.JS & GSAP'];

export default function HomePage() {
  const pageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-line', {
        yPercent: 110,
        opacity: 0,
        duration: 1.05,
        stagger: 0.12,
        ease: 'power4.out'
      });

      gsap.to('.hero-scrub', {
        yPercent: -24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-wrap',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });

      gsap.from('.metric-tile', {
        y: 50,
        opacity: 0,
        duration: 0.85,
        stagger: 0.15,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.metrics-section',
          start: 'top 80%'
        }
      });
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="relative min-h-screen text-white overflow-hidden">
      {/* 100% Dedicated Home 3D: Hyperspace Vortex Tunnel + GLSL Vertex-Displaced Ferrofluid */}
      <HomeVortexScene />

      <section className="hero-wrap relative z-10 max-w-7xl mx-auto px-6 pt-36 pb-20 md:pt-44 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-7 hero-scrub">
            <div className="overflow-hidden">
              <div className="hero-line inline-flex items-center gap-2 px-4 py-2 rounded-full obsidian-glass text-[#e5b85c] font-mono text-xs tracking-[0.22em] uppercase">
                <Sparkles className="w-3.5 h-3.5" /> WordPress &amp; Shopify Developer • Design Pundit
              </div>
            </div>

            <div className="space-y-1">
              <div className="overflow-hidden">
                <h1 className="hero-line font-display text-6xl sm:text-8xl xl:text-[96px] font-extrabold tracking-tight leading-[0.9]">
                  DINESH
                </h1>
              </div>
              <div className="overflow-hidden flex items-baseline gap-5">
                <span className="hero-line font-display text-6xl sm:text-8xl xl:text-[96px] font-extrabold tracking-tight leading-[0.9] stroke-gold">
                  KUMAR
                </span>
                <span className="hero-line font-serif italic text-3xl sm:text-5xl text-[#e5b85c]">
                  ’26
                </span>
              </div>
            </div>

            <div className="overflow-hidden">
              <p className="hero-line text-zinc-300 text-lg md:text-xl max-w-2xl leading-relaxed">
                {PROFILE.tagline} Proven across <span className="text-white font-semibold">45+ live production launches</span> with up to <span className="text-[#e5b85c] font-semibold">+35% PageSpeed gains</span>.
              </p>
            </div>

            <div className="hero-line flex flex-wrap items-center gap-5 pt-2">
              <MagneticButton>
                <Link
                  to="/works"
                  data-cursor-label="VIEW"
                  className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-[#e5b85c] text-black font-bold text-sm tracking-wide hover:bg-amber-300 transition-all shadow-[0_0_40px_rgba(229,184,92,0.35)]"
                >
                  Selected Works <ArrowUpRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link
                  to="/hire-me"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full obsidian-glass text-sm font-semibold text-white"
                >
                  Hire Me
                </Link>
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="obsidian-glass rounded-3xl p-8 md:p-9 relative overflow-hidden" data-cursor-label="SLIDE">
              <Swiper
                modules={[Autoplay, EffectFade, Pagination]}
                effect="fade"
                fadeEffect={{ crossFade: true }}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                pagination={{ clickable: true }}
                loop
                className="pb-10"
              >
                {HERO_SLIDES.map((s) => (
                  <SwiperSlide key={s.id}>
                    <div className="space-y-5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs text-[#e5b85c] tracking-widest">{s.tag}</span>
                        <span className="font-display text-3xl font-extrabold text-white/20">{s.id}</span>
                      </div>
                      <h2 className="font-display text-2xl md:text-3xl font-bold">{s.title}</h2>
                      <span className="inline-block px-3.5 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-500/30 font-mono text-xs text-emerald-300">
                        {s.metric}
                      </span>
                      <p className="text-sm text-zinc-300 leading-relaxed">{s.summary}</p>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 py-6 border-y border-white/[0.07] bg-black/40 backdrop-blur-md space-y-3 overflow-hidden">
        <div className="marquee-left flex items-center gap-10">
          {[...ROW_1, ...ROW_1, ...ROW_1].map((t, i) => (
            <div key={i} className="flex items-center gap-10 shrink-0">
              <span className="font-display text-2xl md:text-3xl font-extrabold tracking-wider text-white/90">{t}</span>
              <span className="w-2.5 h-2.5 rotate-45 bg-[#e5b85c]" />
            </div>
          ))}
        </div>
        <div className="marquee-right flex items-center gap-10">
          {[...ROW_2, ...ROW_2, ...ROW_2].map((t, i) => (
            <div key={i} className="flex items-center gap-10 shrink-0">
              <span className="font-display text-2xl md:text-3xl font-extrabold tracking-wider stroke-white">{t}</span>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
            </div>
          ))}
        </div>
      </section>

      <section className="metrics-section relative z-10 max-w-7xl mx-auto px-6 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="metric-tile obsidian-glass rounded-3xl p-8 space-y-4">
            <Zap className="w-7 h-7 text-[#e5b85c]" />
            <div className="font-display text-5xl font-extrabold">+35%</div>
            <h3 className="text-lg font-bold">PageSpeed Improvement</h3>
            <p className="text-sm text-zinc-400">Across 10+ live client sites at Design Pundit via Liquid refactoring &amp; hardened deployment pipelines.</p>
          </div>
          <div className="metric-tile obsidian-glass rounded-3xl p-8 space-y-4">
            <Code2 className="w-7 h-7 text-emerald-400" />
            <div className="font-display text-5xl font-extrabold">45+</div>
            <h3 className="text-lg font-bold">Storefronts Shipped</h3>
            <p className="text-sm text-zinc-400">25+ builds at Ivivace Technologies, 10+ at Design Pundit, and 10+ freelance e-commerce launches.</p>
          </div>
          <div className="metric-tile obsidian-glass rounded-3xl p-8 space-y-4">
            <ShieldCheck className="w-7 h-7 text-cyan-400" />
            <div className="font-display text-5xl font-extrabold">2021–26</div>
            <h3 className="text-lg font-bold">Full-Lifecycle Ownership</h3>
            <p className="text-sm text-zinc-400">Design handoff, custom PHP/Liquid architecture, CRM/payment APIs &amp; security hardening.</p>
          </div>
        </div>

        <div className="mt-10 obsidian-glass rounded-3xl p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {EXPERIENCE_TIMELINE.map((e) => (
            <div key={e.id} className="border-l-2 pl-5" style={{ borderColor: e.accent }}>
              <span className="font-mono text-xs text-zinc-400">{e.period}</span>
              <h4 className="font-display text-xl font-bold mt-1">{e.company}</h4>
              <p className="text-xs text-zinc-300 mt-0.5">{e.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
