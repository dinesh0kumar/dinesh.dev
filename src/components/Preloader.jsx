import React, { useEffect, useState } from 'react';
import gsap from 'gsap';

export default function Preloader({ onComplete }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const obj = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to('.curtain-top', { yPercent: -100, duration: 0.85, ease: 'power4.inOut' });
        gsap.to('.curtain-bottom', {
          yPercent: 100,
          duration: 0.85,
          ease: 'power4.inOut',
          onComplete
        });
      }
    });

    tl.to(obj, {
      val: 100,
      duration: 1.25,
      ease: 'power2.out',
      onUpdate: () => setCount(Math.round(obj.val))
    });
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[10000] pointer-events-none flex flex-col">
      <div className="curtain-top flex-1 bg-[#030406] border-b border-white/10 flex items-end justify-between px-8 pb-6">
        <span className="font-mono text-xs tracking-[0.3em] text-[#e5b85c] uppercase">
          DINESH KUMAR • PORTFOLIO
        </span>
        <span className="font-mono text-xs text-zinc-500">THREE.JS + GLSL + GSAP</span>
      </div>
      <div className="curtain-bottom flex-1 bg-[#030406] flex items-start justify-between px-8 pt-6">
        <span className="font-serif italic text-2xl text-zinc-400">
          WordPress &amp; Shopify Architect
        </span>
        <span className="font-display text-6xl sm:text-8xl font-extrabold text-white tabular-nums">
          {String(count).padStart(3, '0')}%
        </span>
      </div>
    </div>
  );
}
