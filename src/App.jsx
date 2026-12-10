import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from '@studio-freight/lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import WhatIDoPage from './pages/WhatIDoPage';
import WorksPage from './pages/WorksPage';
import BlogsPage from './pages/BlogsPage';
import HireMePage from './pages/HireMePage';

gsap.registerPlugin(ScrollTrigger);

function AppShell() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return (
    <>
      <div className="film-grain" />
      <CustomCursor />
      <div className="min-h-screen flex flex-col relative bg-[#030406]">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/what-i-do" element={<WhatIDoPage />} />
            <Route path="/works" element={<WorksPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/hire-me" element={<HireMePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </>
  );
}

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    lenis.on('scroll', ScrollTrigger.update);
    const ticker = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      {!loaded && <Preloader onComplete={() => setLoaded(true)} />}
      <AppShell />
    </BrowserRouter>
  );
}
