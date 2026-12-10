import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Briefcase, CheckCircle2, GraduationCap, MapPin, Globe } from 'lucide-react';
import AboutConstellationScene from '../three/AboutConstellationScene';
import { PROFILE, EXPERIENCE_TIMELINE, SKILL_PILLARS } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.helix-beam',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.exp-timeline',
            start: 'top 70%',
            end: 'bottom 70%',
            scrub: true
          }
        }
      );

      gsap.utils.toArray('.exp-item').forEach((el, idx) => {
        gsap.from(el, {
          x: idx % 2 === 0 ? -50 : 50,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%' }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative min-h-screen text-white pt-36 pb-24">
      {/* 100% Dedicated About 3D: Neural Constellation Network + Floating Monolith Cubes */}
      <AboutConstellationScene />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="max-w-3xl space-y-5 mb-20">
          <p className="font-mono text-xs tracking-[0.28em] text-emerald-400 uppercase">
            ABOUT ME • BIOGRAPHY &amp; CHRONOLOGY
          </p>
          <h1 className="font-display text-5xl sm:text-7xl font-extrabold leading-[0.98]">
            Precision Code. <span className="font-serif italic font-normal text-[#e5b85c]">Zero Bloat.</span>
          </h1>
          <p className="text-zinc-300 text-lg leading-relaxed">
            I’m <strong className="text-white">{PROFILE.name}</strong>, a WordPress &amp; Shopify Developer based in Haryana, India. Across <span className="text-[#e5b85c]">Design Pundit</span>, <span className="text-emerald-400">Ivivace Technologies</span>, and freelance engagements, I’ve delivered 45+ high-converting websites engineered for speed and resilience.
          </p>
          <div className="flex flex-wrap gap-3 pt-2 font-mono text-xs text-zinc-300">
            <span className="px-4 py-2 rounded-full obsidian-glass flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#e5b85c]" /> {PROFILE.location}
            </span>
            <span className="px-4 py-2 rounded-full obsidian-glass flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400" /> BCA — MDU (2022–2025)
            </span>
            <span className="px-4 py-2 rounded-full obsidian-glass flex items-center gap-2">
              <Globe className="w-3.5 h-3.5 text-cyan-400" /> English &amp; Hindi
            </span>
          </div>
        </div>

        <section className="mb-28">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-12 flex items-center gap-3">
            <Briefcase className="w-7 h-7 text-[#e5b85c]" /> Work Experience
          </h2>

          <div className="exp-timeline relative pl-8 md:pl-12 space-y-10">
            <div className="absolute left-3 md:left-4 top-2 bottom-2 w-[2px] bg-white/10" />
            <div className="helix-beam origin-top absolute left-3 md:left-4 top-2 bottom-2 w-[2px] bg-gradient-to-b from-[#e5b85c] via-emerald-400 to-cyan-400" />

            {EXPERIENCE_TIMELINE.map((exp) => (
              <div key={exp.id} className="exp-item obsidian-glass rounded-3xl p-8 md:p-10 relative">
                <span
                  className="absolute -left-[29px] md:-left-[41px] top-10 w-4 h-4 rounded-full border-4 border-[#030406]"
                  style={{ backgroundColor: exp.accent }}
                />
                <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
                  <div>
                    <span
                      className="font-mono text-xs font-bold px-3 py-1 rounded-full"
                      style={{ backgroundColor: `${exp.accent}20`, color: exp.accent }}
                    >
                      {exp.badge}
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-bold mt-3">
                      {exp.role} — <span style={{ color: exp.accent }}>{exp.company}</span>
                    </h3>
                  </div>
                  <span className="font-mono text-xs text-zinc-300 px-4 py-2 rounded-full bg-white/5">
                    {exp.period}
                  </span>
                </div>

                <ul className="space-y-3 text-zinc-300 text-sm md:text-base mb-6">
                  {exp.points.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 mt-1 shrink-0" style={{ color: exp.accent }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((s) => (
                    <span key={s} className="font-mono text-xs px-3 py-1 rounded-md bg-white/[0.04] border border-white/10 text-zinc-300">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <p className="font-mono text-xs tracking-[0.28em] text-[#e5b85c] uppercase mb-2">
            3D COVERFLOW MATRIX
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-8">
            Technical Skills &amp; Proficiency
          </h2>

          <Swiper
            modules={[EffectCoverflow, Navigation, Pagination]}
            effect="coverflow"
            grabCursor
            centeredSlides
            slidesPerView="auto"
            coverflowEffect={{ rotate: 30, stretch: 0, depth: 180, modifier: 1, slideShadows: true }}
            navigation
            pagination={{ clickable: true }}
            className="py-10"
          >
            {SKILL_PILLARS.map((cat) => (
              <SwiperSlide key={cat.number} className="max-w-md">
                <div className="obsidian-glass rounded-3xl p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-sm font-bold" style={{ color: cat.accent }}>
                      PILLAR // {cat.number}
                    </span>
                    <span className="w-3 h-3 rounded-full" style={{ backgroundColor: cat.accent }} />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl font-bold">{cat.title}</h3>
                    <p className="text-xs text-zinc-400 mt-1">{cat.subtitle}</p>
                  </div>
                  <div className="space-y-4">
                    {cat.items.map((sk) => (
                      <div key={sk.name} className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="text-zinc-200">{sk.name}</span>
                          <span className="font-mono text-zinc-400">{sk.pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                          <div className="h-full rounded-full" style={{ width: `${sk.pct}%`, backgroundColor: cat.accent }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="obsidian-glass rounded-3xl p-8 space-y-3">
            <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest">EDUCATION</span>
            <h3 className="font-display text-2xl font-bold">{PROFILE.education.degree}</h3>
            <p className="text-zinc-300">{PROFILE.education.university}</p>
            <p className="font-mono text-sm text-[#e5b85c]">{PROFILE.education.period}</p>
          </div>
          <div className="obsidian-glass rounded-3xl p-8 space-y-4">
            <span className="font-mono text-xs text-cyan-400 uppercase tracking-widest">LANGUAGES &amp; INTERESTS</span>
            <div className="flex flex-wrap gap-2">
              {PROFILE.education.languages.map((l) => (
                <span key={l} className="px-3.5 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 font-mono text-xs">
                  {l}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {PROFILE.education.interests.map((intItem) => (
                <span key={intItem} className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs">
                  {intItem}
                </span>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
