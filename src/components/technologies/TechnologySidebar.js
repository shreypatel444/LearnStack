'use client';
import Link from 'next/link';
import { useState } from 'react';
import { contentRegistry } from '../../content/index';

export default function TechnologySidebar({ technology, activeSection }) {
  const [isOpen, setIsOpen] = useState(false);

  // Split name for styling (like "System Design" -> System [white] Design [green])
  const nameParts = technology.name.split(' ');
  const firstName = nameParts[0];
  const restName = nameParts.slice(1).join(' ');

  // Get available content sections for this technology
  const techContent = contentRegistry[technology.id] || {};
  
  const navItems = Object.keys(techContent).map(key => ({
    id: key,
    title: techContent[key].title || key,
    active: activeSection === key
  }));

  return (
    <>
      {/* Mobile Floating Action Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="md:hidden fixed bottom-6 left-6 z-40 w-14 h-14 bg-ink rounded-full shadow-[0_4px_14px_rgba(0,0,0,0.4)] flex items-center justify-center text-white hover:bg-[#1f2937] transition-colors"
        aria-label="Open Navigation"
      >
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div 
          className="md:hidden fixed inset-0 bg-black/60 z-[105] backdrop-blur-sm transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar Content */}
      <aside className={`
        fixed md:sticky top-0 md:top-16 left-0 z-[110] md:z-auto
        w-[300px] md:w-[300px] bg-[#11151c] h-screen md:h-[calc(100vh-64px)] 
        border-r border-[#1f2937] flex-shrink-0 flex flex-col self-start
        transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 border-b border-[#1f2937] flex justify-between items-center mt-2 md:mt-0">
          <h2 className="text-white text-[1.8rem] font-display font-bold leading-tight">
            {firstName} {restName && <span className="text-[#10b981]">{restName}</span>}
          </h2>
          
          {/* Close button for mobile */}
          <button 
            className="md:hidden text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(false)}
            aria-label="Close Navigation"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="flex flex-col">
            {navItems.map((item, index) => (
              <li key={index}>
                <Link 
                  href={`/technologies/${technology.id}?section=${item.id}`}
                  onClick={() => setIsOpen(false)} // Close sidebar on mobile when navigating
                  className={`flex items-start gap-4 px-6 py-4 transition-colors duration-200 border-l-2 ${
                    item.active 
                      ? 'bg-[#1a202c] border-[#10b981]' 
                      : 'border-transparent hover:bg-[#1a202c]/50'
                  }`}
                >
                  <div className="flex-shrink-0 w-8 h-8 rounded bg-[#1f2937] flex items-center justify-center mt-1">
                    <span className="text-[1.1rem] flex items-center justify-center">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={item.active ? 'text-white' : 'text-gray-400'}>
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                      <polyline points="14 2 14 8 20 8"></polyline>
                      <line x1="16" y1="13" x2="8" y2="13"></line>
                      <line x1="16" y1="17" x2="8" y2="17"></line>
                      <polyline points="10 9 9 9 8 9"></polyline>
                    </svg>
                  </span>
                  </div>
                  <div>
                    <h3 className={`font-semibold text-[0.95rem] ${item.active ? 'text-white' : 'text-gray-300'} mt-1`}>
                      {item.title}
                    </h3>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
