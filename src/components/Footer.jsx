import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, Phone, MapPin, Linkedin } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import MagneticButton from './MagneticButton';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.08] bg-[#030406]/90 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/[0.07]">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-xs tracking-[0.3em] text-[#e5b85c] uppercase">
              READY TO ELEVATE YOUR STOREFRONT?
            </p>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold leading-[1.02]">
              Let’s build an <span className="font-serif italic font-normal text-[#e5b85c]">award-caliber</span> web experience.
            </h2>
            <div className="flex flex-wrap gap-4 pt-2">
              <MagneticButton>
                <Link
                  to="/hire-me"
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#e5b85c] text-black font-bold text-sm hover:bg-amber-300 transition-all"
                >
                  Start a Project <ArrowUpRight className="w-4 h-4" />
                </Link>
              </MagneticButton>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-4 rounded-full border border-white/15 text-sm text-zinc-200 hover:border-[#e5b85c] hover:text-[#e5b85c] transition-all"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-3 text-sm text-zinc-300">
              <a href={`tel:${PROFILE.phone}`} className="flex items-center gap-3 hover:text-[#e5b85c]">
                <Phone className="w-4 h-4 text-[#e5b85c]" /> {PROFILE.phone}
              </a>
              <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-3 hover:text-[#e5b85c]">
                <Mail className="w-4 h-4 text-[#e5b85c]" /> {PROFILE.email}
              </a>
              <p className="flex items-center gap-3 text-zinc-400">
                <MapPin className="w-4 h-4 text-emerald-400" /> {PROFILE.location}
              </p>
            </div>

            <div className="flex flex-wrap gap-5 font-mono text-xs text-zinc-400">
              <Link to="/" className="hover:text-[#e5b85c]">HOME</Link>
              <Link to="/about" className="hover:text-[#e5b85c]">ABOUT</Link>
              <Link to="/what-i-do" className="hover:text-[#e5b85c]">WHAT I DO</Link>
              <Link to="/works" className="hover:text-[#e5b85c]">WORKS</Link>
              <Link to="/blogs" className="hover:text-[#e5b85c]">BLOGS</Link>
              <Link to="/hire-me" className="hover:text-[#e5b85c]">HIRE ME</Link>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Dinesh Kumar. Built with Custom GLSL Shaders, Three.js, GSAP &amp; React 18.</p>
          <p className="font-mono">WORDPRESS • SHOPIFY LIQUID • ES6+</p>
        </div>
      </div>
    </footer>
  );
}
