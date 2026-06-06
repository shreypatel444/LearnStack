export default function HowToLearn() {
  const steps = [
    { num: '01', title: 'Understand Core Concepts', desc: 'We break down complex theories into simple, digestible analogies. No jargon, just clear explanations.', icon: '🧠' },
    { num: '02', title: 'Interactive Practice', desc: 'Apply what you learn immediately. Write code directly in your browser with real-time feedback and hints.', icon: '💻' },
    { num: '03', title: 'Build Real Projects', desc: 'Move beyond simple tutorials. Construct production-grade applications that solve actual user problems.', icon: '🚀' },
    { num: '04', title: 'Master & Deploy', desc: 'Learn industry best practices, ace your technical interviews, and deploy your working code to the world.', icon: '🌍' }
  ];

  return (
    <section id="methodology" className="max-w-[1200px] mx-auto pb-20 px-8">
      <div className="flex flex-col sm:flex-row items-center sm:items-end justify-center sm:justify-between mb-12 border-b border-border pb-5 fade-in">
        <div className="text-center sm:text-left mb-4 sm:mb-0">
          <div className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-accent mb-2">Methodology</div>
          <h2 className="font-display text-[2rem] font-bold tracking-[-0.025em] text-ink leading-[1.1]">How to Learn Anything</h2>
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 fade-in" style={{ transitionDelay: '0.1s' }}>
        {steps.map((step, index) => (
          <div 
            key={step.num} 
            style={{ zIndex: steps.length - index }}
            className="bg-surface p-8 rounded-[12px] border border-border/60 shadow-sm relative group transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] hover:-translate-y-[4px] hover:border-accent/30"
          >
            {/* Large background number */}
            <div className="absolute inset-0 overflow-hidden rounded-[12px] pointer-events-none z-0">
              <div className="absolute -top-8 -right-4 font-display text-[8rem] font-black text-ink/[0.03] transition-transform duration-500 group-hover:scale-110 group-hover:-translate-x-2 group-hover:translate-y-2 select-none">
                {step.num}
              </div>
            </div>
            
            {/* Connecting line for desktop screens */}
            {index < steps.length - 1 && (
              <div className="hidden lg:block absolute top-[59px] left-[88px] w-[calc(100%-32px)] h-[2px] bg-border/80 z-0"></div>
            )}
            
            <div className="w-14 h-14 bg-surface-2 rounded-full flex items-center justify-center text-[1.8rem] mb-6 transition-colors duration-300 group-hover:bg-accent/10 relative z-10">
              <span className="transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">{step.icon}</span>
            </div>
            
            <h3 className="font-display text-[1.2rem] font-bold text-ink mb-3 relative z-10 group-hover:text-accent transition-colors duration-200">
              {step.title}
            </h3>
            
            <p className="text-[0.85rem] text-ink-muted leading-[1.6] relative z-10">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
