export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] bg-bg/80 backdrop-blur-[4px] flex items-center justify-center transition-opacity duration-300">
      <div className="flex flex-col items-center gap-8">
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-8 bg-accent rounded-full loader-bar loader-bar-1"></div>
          <div className="w-1.5 h-12 bg-accent rounded-full loader-bar loader-bar-2"></div>
          <div className="w-1.5 h-8 bg-accent rounded-full loader-bar loader-bar-3"></div>
        </div>
        <div className="text-[0.8rem] uppercase tracking-[0.25em] font-bold text-ink-muted animate-pulse">
          Loading . . .
        </div>
      </div>
    </div>
  );
}
