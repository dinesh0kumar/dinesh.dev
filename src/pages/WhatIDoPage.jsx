import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import 'swiper/css/navigation';
import { Cpu, ArrowUpRight, Layers, Gauge, Workflow } from 'lucide-react';
import WhatIDoGyroScene from '../three/WhatIDoGyroScene';
import { WHAT_I_DO_MODULES } from '../data/portfolioData';

export default function WhatIDoPage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.wid-reveal', { y: 40, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out' });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleTilt = (e) => {
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    gsap.to(el, { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 1000, duration: 0.35 });
  };

  const resetTilt = (e) => {
    gsap.to(e.currentTarget, { rotateY: 0, rotateX: 0, duration: 0.5 });
  };

  return (
    <div ref={ref} className="relative min-h-screen text-white pt-36 pb-24">
      {/* 100% Dedicated What I Do 3D: Full-Screen Kinetic 3-Ring Gyroscope Reactor */}
      <WhatIDoGyroScene activeIndex={activeIdx} />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-3xl space-y-4 mb-16 wid-reveal">
          <p className="font-mono text-xs tracking-[0.28em] text-[#e5b85c] uppercase">
            WHAT I DO • CAPABILITIES &amp; ARCHITECTURE
          </p>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold leading-[0.98]">
            Modular Web <span className="font-serif italic font-normal text-[#e5b85c]">Engineering.</span>
          </h1>
          <p className="text-zinc-300 text-lg">
            Swipe the 3D card deck below—each discipline morphs the full-screen WebGL gyroscope reactor in real time.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24 wid-reveal">
          <div className="lg:col-span-6" data-cursor-label="DRAG">
            <Swiper
              modules={[EffectCards, Navigation]}
              effect="cards"
              grabCursor
              navigation
              onSlideChange={(sw) => setActiveIdx(sw.activeIndex)}
              className="max-w-md mx-auto"
            >
              {WHAT_I_DO_MODULES.map((m) => (
                <SwiperSlide key={m.code}>
                  <div className="rounded-3xl p-8 bg-gradient-to-br from-[#141822] via-[#0b0e14] to-[#06070a] border border-[#e5b85c]/35 shadow-2xl min-h-[390px] flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs" style={{ color: m.accent }}>{m.code}</span>
                        <span className="px-3 py-1 rounded-full bg-white/10 font-mono text-xs text-emerald-300">
                          {m.metric}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl md:text-3xl font-bold">{m.title}</h2>
                      <p className="text-sm text-zinc-300 leading-relaxed">{m.desc}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-2 pt-4 border-t border-white/10">
                      {m.bullets.map((b) => (
                        <span key={b} className="font-mono text-xs text-zinc-300 bg-white/[0.04] px-3 py-1.5 rounded-lg">
                          • {b}
                        </span>
                      ))}
                    </div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="lg:col-span-6 obsidian-glass rounded-3xl p-8 space-y-4">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#e5b85c]">LIVE TELEMETRY CORE</span>
              <Cpu className="w-5 h-5 text-[#e5b85c]" />
            </div>
            <h3 className="font-display text-3xl font-bold">{WHAT_I_DO_MODULES[activeIdx]?.title}</h3>
            <p className="text-sm text-zinc-300 leading-relaxed">{WHAT_I_DO_MODULES[activeIdx]?.desc}</p>
            <div className="pt-2 font-mono text-xs text-emerald-400">
              BENCHMARK TARGET: {WHAT_I_DO_MODULES[activeIdx]?.metric}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 wid-reveal">
          {WHAT_I_DO_MODULES.map((m, i) => (
            <div
              key={m.code}
              onMouseMove={handleTilt}
              onMouseLeave={resetTilt}
              onClick={() => setActiveIdx(i)}
              className="obsidian-glass rounded-3xl p-8 cursor-pointer space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-[#e5b85c]/15 flex items-center justify-center text-[#e5b85c]">
                  {i === 0 && <Layers className="w-5 h-5" />}
                  {i === 1 && <Cpu className="w-5 h-5" />}
                  {i === 2 && <Gauge className="w-5 h-5" />}
                  {i === 3 && <Workflow className="w-5 h-5" />}
                </div>
                <span className="font-mono text-xs text-zinc-400">{m.code}</span>
              </div>
              <h3 className="font-display text-2xl font-bold">{m.title}</h3>
              <p className="text-sm text-zinc-300 leading-relaxed">{m.desc}</p>
              <Link to="/hire-me" className="inline-flex items-center gap-1.5 font-mono text-xs text-[#e5b85c] hover:underline">
                Deploy This Module <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
