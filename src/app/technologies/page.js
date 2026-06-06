'use client';

import { useState, useEffect } from 'react';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import TechnologiesHero from '../../components/technologies/TechnologiesHero';
import SearchBar from '../../components/technologies/SearchBar';
import TechnologiesGrid from '../../components/technologies/TechnologiesGrid';
import Pagination from '../../components/technologies/Pagination';
import { technologiesData } from '../../data/technologies';

export default function TechnologiesPage() {
  const [inputText, setInputText] = useState('');
  const [activeQuery, setActiveQuery] = useState('');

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

    return () => observer.disconnect();
  }, [activeQuery]); // re-run observer when activeQuery changes to catch new DOM elements

  // Only trigger filtering when search button is clicked or enter is pressed
  const handleSearch = () => {
    setActiveQuery(inputText.trim().toLowerCase());
  };

  // Automatically reset the active query when the user clears the input
  useEffect(() => {
    if (inputText === '') {
      setActiveQuery('');
    }
  }, [inputText]);

  const filteredTechnologies = activeQuery 
    ? technologiesData.filter(t => t.name.toLowerCase().includes(activeQuery))
    : technologiesData;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-bg">
        <TechnologiesHero />
        <SearchBar 
          inputText={inputText} 
          setInputText={setInputText} 
          onSearch={handleSearch} 
        />
        <div className="pt-8">
          <TechnologiesGrid technologies={filteredTechnologies} />
          {filteredTechnologies.length > 0 && <Pagination />}
        </div>
      </main>
      <Footer />
    </div>
  );
}
