'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-[100] bg-bg/92 backdrop-blur-[12px] border-b border-border">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="font-display text-[1.4rem] font-black text-ink no-underline tracking-[-0.02em] flex items-center gap-2">
          LearnStack
        </Link>
        
        {/* Desktop Nav */}
        <nav className="flex items-center gap-8 max-md:hidden">
          <Link href="/technologies" className="text-[0.875rem] font-medium text-ink-muted no-underline tracking-[0.01em] transition-colors duration-200 relative hover:text-ink after:content-[''] after:absolute after:-bottom-[2px] after:left-0 after:w-0 after:h-[1.5px] after:bg-accent after:transition-[width] after:duration-250 hover:after:w-full">
            Technologies
          </Link>
          <Link href="/#methodology" className="text-[0.875rem] font-medium text-ink-muted no-underline tracking-[0.01em] transition-colors duration-200 relative hover:text-ink after:content-[''] after:absolute after:-bottom-[2px] after:left-0 after:w-0 after:h-[1.5px] after:bg-accent after:transition-[width] after:duration-250 hover:after:w-full">
            Learn
          </Link>
          <Link href="/roadmaps" className="text-[0.875rem] font-medium text-ink-muted no-underline tracking-[0.01em] transition-colors duration-200 relative hover:text-ink after:content-[''] after:absolute after:-bottom-[2px] after:left-0 after:w-0 after:h-[1.5px] after:bg-accent after:transition-[width] after:duration-250 hover:after:w-full">
            Roadmap
          </Link>
          <Link href="/technologies" className="bg-ink text-white px-[1.1rem] py-[0.45rem] rounded-[2px] text-[0.8rem] font-semibold tracking-[0.04em] uppercase transition-colors duration-200 hover:bg-accent hover:text-white after:hidden flex">
            Start Free
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 text-ink flex items-center justify-center rounded-md hover:bg-surface-2 transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isMenuOpen ? (
              <><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></>
            ) : (
              <><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-[65px] left-0 w-full bg-white border-b border-border shadow-lg py-4 px-6 flex flex-col gap-4 animate-in slide-in-from-top-2 duration-200">
          <Link href="/technologies" onClick={() => setIsMenuOpen(false)} className="text-[1.05rem] font-medium text-ink-muted hover:text-accent transition-colors block py-1">
            Technologies
          </Link>
          <Link href="/#methodology" onClick={() => setIsMenuOpen(false)} className="text-[1.05rem] font-medium text-ink-muted hover:text-accent transition-colors block py-1">
            Learn
          </Link>
          <Link href="/roadmaps" onClick={() => setIsMenuOpen(false)} className="text-[1.05rem] font-medium text-ink-muted hover:text-accent transition-colors block py-1">
            Roadmap
          </Link>
          <Link href="/technologies" onClick={() => setIsMenuOpen(false)} className="bg-ink text-white px-[1.1rem] py-[0.7rem] rounded-[4px] text-center text-[0.9rem] font-semibold tracking-[0.04em] uppercase transition-colors duration-200 hover:bg-accent mt-3 block">
            Start Free
          </Link>
        </div>
      )}
    </header>
  );
}
