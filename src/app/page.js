'use client';

import { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/home/Hero';
import StatsBar from '../components/home/StatsBar';
import HomeTechnologies from '../components/home/HomeTechnologies';
import HowToLearn from '../components/home/HowToLearn';
import AboutUs from '../components/home/AboutUs';
import Newsletter from '../components/home/Newsletter';
import Footer from '../components/Footer';

export default function Home() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(el => {
        if (el.isIntersecting) {
          el.target.classList.add('visible');
          observer.unobserve(el.target);
        }
      });
    }, { threshold: 0.12 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
    
    // Trigger hero immediately
    setTimeout(() => {
      document.querySelectorAll('.fade-in').forEach(el => {
        // Just trigger the ones that are likely above the fold if we want, or rely on intersection observer.
        // The original code had a specific class, but we can just let IntersectionObserver do its job for everything.
      });
    }, 100);

    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
      <Hero />
      <StatsBar />
      <AboutUs />
      <HomeTechnologies />
      <HowToLearn />
      <Newsletter />
      <Footer />
    </>
  );
}
