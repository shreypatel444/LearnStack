'use client';

export default function Newsletter() {
  const handleSub = (e) => {
    e.preventDefault();
    const input = e.target.querySelector('input');
    const btn = e.target.querySelector('button');
    if (input.value.trim()) {
      btn.textContent = '✓ Subscribed!';
      btn.style.background = '#2e7d32';
      input.value = '';
      setTimeout(() => {
        btn.textContent = 'Subscribe';
        btn.style.background = '';
      }, 3000);
    }
  };

  return (
    <div className="bg-surface-2 border-y border-border">
      <div className="max-w-[1200px] mx-auto py-16 px-8 flex items-center justify-between gap-12 fade-in max-sm:flex-col max-sm:gap-6">
        <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
          <h3 className="font-display text-[1.6rem] font-bold tracking-[-0.02em] mb-[0.3rem]">Weekly dev digest.</h3>
          <p className="text-[0.875rem] text-ink-muted">New lessons, tips, and curated resources — every Thursday. No noise.</p>
        </div>
        <form className="flex shrink-0 max-sm:flex-col max-sm:w-full max-sm:gap-3" onSubmit={handleSub}>
          <input
            type="email"
            placeholder="your@email.com"
            required
            className="w-[280px] max-sm:w-full px-4 py-3 border-[1.5px] border-r-0 max-sm:border-r-[1.5px] border-border bg-surface font-body text-[0.875rem] outline-none rounded-l-[2px] max-sm:rounded-[2px] transition-colors duration-200 focus:border-ink"
          />
          <button
            type="submit"
            className="bg-ink text-white border-none px-[1.4rem] py-3 font-body text-[0.8rem] font-semibold tracking-[0.04em] uppercase cursor-pointer rounded-r-[2px] max-sm:rounded-[2px] transition-colors duration-200 hover:bg-accent"
          >
            Subscribe
          </button>
        </form>
      </div>
    </div>
  );
}
