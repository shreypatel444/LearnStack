'use client';

export default function RoadmapsSearchBar({ inputText, setInputText, onSearch }) {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="max-w-[800px] mx-auto px-8 -mt-8 relative z-10 fade-in" style={{ transitionDelay: '0.1s' }}>
      <div className="bg-surface border border-border/80 rounded-[8px] shadow-lg p-2 flex items-center gap-2">
        <div className="flex-1 flex items-center px-4">
          <span className="text-ink-muted text-[1.2rem] mr-3">🔍</span>
          <input 
            type="text" 
            placeholder="Search career paths, roles, or skills..." 
            className="w-full bg-transparent border-none outline-none font-body text-[1rem] text-ink placeholder:text-ink-faint h-12"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {inputText && (
            <button 
              onClick={() => setInputText('')}
              className="text-ink-muted hover:text-ink p-2 rounded-full transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Clear search"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          )}
        </div>
        <button 
          onClick={onSearch}
          className="bg-ink text-white px-4 sm:px-8 py-3 rounded-[6px] font-semibold text-[0.9rem] hover:bg-accent transition-colors duration-200 cursor-pointer flex items-center justify-center"
          aria-label="Search"
        >
          <span className="hidden sm:inline">Search</span>
          <svg className="sm:hidden w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
        </button>
      </div>
    </div>
  );
}
