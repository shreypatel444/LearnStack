export default function Pagination() {
  return (
    <div className="max-w-[1200px] mx-auto pb-24 px-8 flex justify-center fade-in">
      <div className="flex items-center gap-2">
        <button className="h-10 px-4 flex items-center justify-center rounded-[6px] border border-border/80 text-[0.85rem] font-medium text-ink-muted hover:border-ink hover:text-ink transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
          &larr; Prev
        </button>
        <div className="flex items-center gap-1 mx-2">
          <button className="w-10 h-10 flex items-center justify-center rounded-[6px] bg-ink text-white font-medium text-[0.85rem]">
            1
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-[6px] border border-transparent text-ink-muted hover:bg-surface-2 transition-colors font-medium text-[0.85rem]">
            2
          </button>
          <button className="w-10 h-10 flex items-center justify-center rounded-[6px] border border-transparent text-ink-muted hover:bg-surface-2 transition-colors font-medium text-[0.85rem]">
            3
          </button>
          <span className="px-2 text-ink-faint">...</span>
          <button className="w-10 h-10 flex items-center justify-center rounded-[6px] border border-transparent text-ink-muted hover:bg-surface-2 transition-colors font-medium text-[0.85rem]">
            8
          </button>
        </div>
        <button className="h-10 px-4 flex items-center justify-center rounded-[6px] border border-border/80 text-[0.85rem] font-medium text-ink-muted hover:border-ink hover:text-ink transition-colors">
          Next &rarr;
        </button>
      </div>
    </div>
  );
}
