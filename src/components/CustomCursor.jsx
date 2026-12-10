import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const moveDotX = gsap.quickTo(dot, 'x', { duration: 0.1, ease: 'power3.out' });
    const moveDotY = gsap.quickTo(dot, 'y', { duration: 0.1, ease: 'power3.out' });
    const moveRingX = gsap.quickTo(ring, 'x', { duration: 0.35, ease: 'power3.out' });
    const moveRingY = gsap.quickTo(ring, 'y', { duration: 0.35, ease: 'power3.out' });

    const onMove = (e) => {
      moveDotX(e.clientX);
      moveDotY(e.clientY);
      moveRingX(e.clientX);
      moveRingY(e.clientY);
    };

    const onOver = (e) => {
      const labeled = e.target.closest('[data-cursor-label]');
      const interactive = e.target.closest('a, button, input, textarea, select');
      if (labeled) {
        setLabel(labeled.getAttribute('data-cursor-label'));
        gsap.to(ring, { width: 84, height: 84, marginLeft: -42, marginTop: -42, backgroundColor: '#e5b85c', borderColor: '#e5b85c', duration: 0.25 });
        gsap.to(dot, { opacity: 0, duration: 0.2 });
      } else if (interactive) {
        setLabel('');
        gsap.to(ring, { width: 54, height: 54, marginLeft: -27, marginTop: -27, backgroundColor: 'rgba(229,184,92,0.12)', borderColor: '#e5b85c', duration: 0.25 });
        gsap.to(dot, { opacity: 1, scale: 0.5, duration: 0.2 });
      } else {
        setLabel('');
        gsap.to(ring, { width: 36, height: 36, marginLeft: -18, marginTop: -18, backgroundColor: 'transparent', borderColor: 'rgba(229,184,92,0.5)', duration: 0.25 });
        gsap.to(dot, { opacity: 1, scale: 1, duration: 0.2 });
      }
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseover', onOver);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="hidden lg:block fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#e5b85c] pointer-events-none z-[9999]"
      />
      <div
        ref={ringRef}
        className="hidden lg:flex items-center justify-center fixed top-0 left-0 w-9 h-9 -ml-[18px] -mt-[18px] rounded-full border border-[#e5b85c]/50 pointer-events-none z-[9998] font-mono text-[10px] font-bold text-black tracking-wider"
      >
        {label}
      </div>
    </>
  );
}
