'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function RoadmapViewer({ roadmap }) {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(el => {
        if (el.isIntersecting) {
          el.target.classList.add('visible');
          observer.unobserve(el.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  // We construct the asset paths based on the roadmap ID
  const imagePath = `/roadmaps/${roadmap.id}.png`;
  const pdfPath = `/roadmaps/${roadmap.id}.pdf`;

  return (
    <section className="bg-bg py-16">
      <div className="max-w-[1200px] mx-auto px-8">
        {/* Header Section */}
        <div className="mb-10 text-center fade-in">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-surface-2 mb-4">
            <span className="text-[2rem]">{roadmap.icon}</span>
          </div>
          <h1 className="font-display text-[2.5rem] font-bold tracking-[-0.02em] text-ink mb-4">
            {roadmap.name} Roadmap
          </h1>
          <p className="text-[1.1rem] text-ink-muted max-w-[600px] mx-auto">
            {roadmap.desc}
          </p>
        </div>

        {/* Viewer Section */}
        <div className="bg-surface border border-border/80 rounded-[12px] p-2 md:p-8 shadow-lg fade-in" style={{ transitionDelay: '0.1s' }}>
          
          {/* Action Bar (Desktop Only) */}
          <div className="hidden sm:flex flex-row items-center justify-between mb-8 pb-6 border-b border-border gap-4">
            <Link href="/roadmaps" className="flex items-center gap-2 text-[0.85rem] font-semibold text-ink-muted hover:text-ink transition-colors uppercase tracking-[0.05em]">
              <span>←</span> Back to Roadmaps
            </Link>
            
            <div className="hidden sm:flex items-center gap-4">
              <a 
                href={imagePath} 
                download={`${roadmap.id}-roadmap.png`}
                className="bg-surface-2 text-ink border border-border/60 px-[1.2rem] py-[0.6rem] rounded-[6px] font-semibold text-[0.85rem] transition-colors duration-200 hover:bg-border/60 hover:text-ink flex items-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                Download PNG
              </a>
              <a 
                href={pdfPath} 
                download={`${roadmap.id}-roadmap.pdf`}
                className="bg-ink text-white border-none px-[1.2rem] py-[0.6rem] rounded-[6px] font-semibold text-[0.85rem] transition-colors duration-200 hover:bg-accent flex items-center gap-2"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
                Download PDF
              </a>
            </div>
          </div>

          {/* Image Display */}
          <div className="relative w-full rounded-[8px] overflow-hidden bg-surface-2 border border-border/40 flex items-center justify-center min-h-[400px]">
            <Image 
              src={imagePath} 
              alt={`${roadmap.name} Roadmap Visual`} 
              width={1600}
              height={1600}
              className="w-full h-auto object-contain max-h-[80vh]"
              priority
              onError={(e) => {
                // Fallback if image doesn't exist yet
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="absolute inset-0 hidden flex-col items-center justify-center text-ink-muted">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="mb-4 opacity-50"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>
              <p>Roadmap visualization is currently being generated.</p>
              <p className="text-[0.8rem] opacity-70 mt-2">Try downloading the PDF instead.</p>
            </div>
          </div>

          {/* Mobile Buttons */}
          <div className="flex sm:hidden flex-col gap-3 mt-6">
            <a 
              href={imagePath} 
              download={`${roadmap.id}-roadmap.png`}
              className="bg-surface-2 text-ink border border-border/60 px-[1.2rem] py-[0.8rem] rounded-[6px] font-semibold text-[0.85rem] transition-colors duration-200 hover:bg-border/60 flex items-center justify-center gap-2 w-full"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
              Download PNG
            </a>
            <a 
              href={pdfPath} 
              download={`${roadmap.id}-roadmap.pdf`}
              className="bg-ink text-white border-none px-[1.2rem] py-[0.8rem] rounded-[6px] font-semibold text-[0.85rem] transition-colors duration-200 hover:bg-accent flex items-center justify-center gap-2 w-full"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="12" y1="18" x2="12" y2="12"></line><line x1="9" y1="15" x2="15" y2="15"></line></svg>
              Download PDF
            </a>
            
            <div className="mt-2 pt-4 border-t border-border/40 flex justify-center w-full">
              <Link href="/roadmaps" className="flex items-center justify-center gap-2 text-[0.85rem] font-semibold text-ink bg-transparent border border-border/60 px-[1.2rem] py-[0.8rem] rounded-[6px] hover:bg-surface-2 transition-colors w-full uppercase tracking-[0.05em]">
                <span>←</span> Back to Roadmaps
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
