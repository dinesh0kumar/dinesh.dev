import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { Send, CheckCircle2, Phone, Mail, MapPin, Linkedin, Sparkles } from 'lucide-react';
import HireMeGlobeCanvas from '../three/HireMeGlobeCanvas';
import MagneticButton from '../components/MagneticButton';
import { PROFILE } from '../data/portfolioData';

const WEB3FORMS_ACCESS_KEY = '34465583-1c55-48a1-be1b-7907dafd406f';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const PACKAGES = [
  {
    badge: 'MOST POPULAR',
    timeline: '2–4 WEEKS',
    title: 'Custom Shopify / WordPress Storefront',
    desc: 'Bespoke theme architecture from Figma handoff with responsive UI, Razorpay/Stripe & CRM webhooks.'
  },
  {
    badge: 'SPEED & HARDENING',
    timeline: '4–7 DAYS',
    title: '+35% PageSpeed & Security Overhaul',
    desc: 'Core Web Vitals optimization, Liquid/PHP refactoring, and cPanel/WAF security hardening.'
  },
  {
    badge: 'DEDICATED SPRINT',
    timeline: 'MONTHLY',
    title: 'Ongoing Storefront Engineering Retainer',
    desc: 'Continuous feature rollouts, A/B experiments, bug resolution, and Git deployment pipelines.'
  }
];

const INITIAL_FORM = {
  name: '',
  email: '',
  service: 'Custom Shopify Storefront',
  budget: '₹25,000 – ₹60,000 / $300 – $800',
  message: ''
};

export default function HireMePage() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [status, setStatus] = useState({ loading: false, error: false, msg: null });
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hire-stagger', { y: 35, opacity: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out' });
    }, ref);
    return () => ctx.revert();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus({ loading: true, error: false, msg: null });

    try {
      const payload = {
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: `New Portfolio Inquiry from ${form.name} (${form.service})`,
        from_name: 'Dinesh Kumar Portfolio',
        name: form.name,
        email: form.email,
        service: form.service,
        budget: form.budget,
        message: form.message,
        replyto: form.email
      };

      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus({
          loading: false,
          error: false,
          msg: `Thank you ${form.name}! Your inquiry has been delivered via Web3Forms. Dinesh will reply within 24 hours.`
        });
        setForm(INITIAL_FORM);
      } else {
        setStatus({
          loading: false,
          error: true,
          msg: data.message || `Could not submit via Web3Forms. Please email ${PROFILE.email} or call ${PROFILE.phone}.`
        });
      }
    } catch {
      setStatus({
        loading: false,
        error: true,
        msg: `Network issue while sending inquiry. Please reach out directly at ${PROFILE.email} or ${PROFILE.phone}.`
      });
    }
  };

  return (
    <div ref={ref} className="relative min-h-screen text-white pt-36 pb-24">
      {/* 100% Dedicated Hire Me 3D: Full-Screen Orbital Signal Globe with India/Gurugram Beacon */}
      <HireMeGlobeCanvas />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6 hire-stagger">
          <div>
            <p className="font-mono text-xs tracking-[0.28em] text-[#e5b85c] uppercase mb-2">
              HIRE ME • DIRECT DISPATCH
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold leading-tight">
              Initiate Your <span className="font-serif italic font-normal text-[#e5b85c]">Next Launch.</span>
            </h1>
            <div className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              HARYANA • GURUGRAM, INDIA (IST)
            </div>
          </div>

          <div className="obsidian-glass rounded-3xl p-6">
            <Swiper
              modules={[Autoplay, Pagination]}
              autoplay={{ delay: 3600, disableOnInteraction: false }}
              pagination={{ clickable: true }}
              loop
              className="pb-8"
            >
              {PACKAGES.map((p) => (
                <SwiperSlide key={p.title}>
                  <div className="space-y-2">
                    <div className="flex justify-between font-mono text-[11px]">
                      <span className="text-[#e5b85c]">{p.badge}</span>
                      <span className="text-zinc-400">{p.timeline}</span>
                    </div>
                    <h3 className="font-display text-xl font-bold">{p.title}</h3>
                    <p className="text-xs text-zinc-300 leading-relaxed">{p.desc}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="obsidian-glass rounded-3xl p-6 space-y-3 text-sm">
            <a href={`tel:${PROFILE.phone}`} className="flex items-center gap-3 hover:text-[#e5b85c]">
              <Phone className="w-4 h-4 text-[#e5b85c]" /> {PROFILE.phone}
            </a>
            <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 hover:text-[#e5b85c]">
              <Mail className="w-4 h-4 text-[#e5b85c]" /> {PROFILE.email}
            </a>
            <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-[#e5b85c]">
              <Linkedin className="w-4 h-4 text-[#e5b85c]" /> linkedin.com/in/dinesh-kumar-56b8b5183
            </a>
            <div className="flex items-center gap-3 text-zinc-400">
              <MapPin className="w-4 h-4 text-emerald-400" /> {PROFILE.location}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 hire-stagger">
          <form onSubmit={handleSubmit} className="obsidian-glass rounded-3xl p-8 md:p-12 space-y-6">
            <input type="hidden" name="access_key" value={WEB3FORMS_ACCESS_KEY} />
            <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold">Project Inquiry Brief</h2>
                <p className="text-xs text-zinc-400 mt-1">Instant email delivery via Web3Forms API</p>
              </div>
              <Sparkles className="w-6 h-6 text-[#e5b85c]" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block font-mono text-xs text-zinc-300 uppercase">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Rohan Sharma"
                  className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-[#e5b85c]"
                />
              </div>
              <div className="space-y-2">
                <label className="block font-mono text-xs text-zinc-300 uppercase">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="rohan@brand.com"
                  className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-[#e5b85c]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <label className="block font-mono text-xs text-zinc-300 uppercase">Service Required</label>
                <select
                  name="service"
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0a0d13] border border-white/15 text-sm text-white focus:outline-none focus:border-[#e5b85c]"
                >
                  <option>Custom Shopify Storefront</option>
                  <option>WordPress / WooCommerce Build</option>
                  <option>PageSpeed (+35%) &amp; Security Hardening</option>
                  <option>CRM / Payment / REST API Integration</option>
                  <option>Full-Time / Retainer Role</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block font-mono text-xs text-zinc-300 uppercase">Estimated Budget</label>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#0a0d13] border border-white/15 text-sm text-white focus:outline-none focus:border-[#e5b85c]"
                >
                  <option>₹15,000 – ₹25,000 / $200 – $300</option>
                  <option>₹25,000 – ₹60,000 / $300 – $800</option>
                  <option>₹60,000+ / $800+</option>
                  <option>Monthly Retainer / Full-Time</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block font-mono text-xs text-zinc-300 uppercase">Project Goals *</label>
              <textarea
                name="message"
                rows={5}
                required
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                placeholder="Share your storefront URL, Figma link, or PageSpeed goals..."
                className="w-full px-4 py-3.5 rounded-xl bg-black/50 border border-white/15 text-sm text-white focus:outline-none focus:border-[#e5b85c]"
              />
            </div>

            {status.msg && (
              <div
                className={`p-4 rounded-2xl text-sm flex items-start gap-3 border ${
                  status.error
                    ? 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                    : 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                }`}
              >
                <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
                <span>{status.msg}</span>
              </div>
            )}

            <MagneticButton className="w-full" strength={0.12}>
              <button
                type="submit"
                disabled={status.loading}
                className="w-full py-4 rounded-full bg-[#e5b85c] text-black font-bold text-sm tracking-wide hover:bg-amber-300 transition-all flex items-center justify-center gap-2 shadow-[0_0_35px_rgba(229,184,92,0.3)]"
              >
                {status.loading ? 'Dispatching...' : 'Send Project Brief'} <Send className="w-4 h-4" />
              </button>
            </MagneticButton>
          </form>
        </div>
      </div>
    </div>
  );
}
