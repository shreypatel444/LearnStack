'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { technologiesData } from '../../data/technologies';
import { toast } from 'react-toastify';

export default function HomeTechnologies() {
  const router = useRouter();

  const handleTechnologyClick = (id, name) => {
    if (id === 'javascript' || name.toLowerCase().includes('javascript')) {
      router.push(`/technologies/${id}`);
    } else {
      toast.info(`${name} content will be added soon. Stay tuned!`);
    }
  };

  // User requested to keep all on the home page
  const technologies = technologiesData;


  return (
    <section id="technologies" className="max-w-[1200px] mx-auto py-20 px-8">
      <div className="flex flex-col sm:flex-row items-center sm:items-end justify-center sm:justify-between mb-12 border-b border-border pb-5 fade-in">
        <div className="text-center sm:text-left mb-4 sm:mb-0">
          <div className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-accent mb-2">Browse</div>
          <h2 className="font-display text-[2rem] font-bold tracking-[-0.025em] text-ink leading-[1.1]">All Technologies</h2>
        </div>
        <Link href="/technologies" className="hidden sm:flex text-[0.8rem] font-semibold text-ink-muted no-underline tracking-[0.05em] uppercase items-center gap-[6px] transition-colors duration-200 whitespace-nowrap hover:text-accent group">
          View all <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 fade-in" style={{ transitionDelay: '0.1s' }}>
        {technologies.map(tech => (
          <div
            key={tech.id || tech.num}
            onClick={() => handleTechnologyClick(tech.id, tech.name)}
            className="bg-surface p-6 rounded-[12px] border border-border/60 shadow-sm cursor-pointer transition-all duration-300 hover:shadow-[0_12px_30px_rgba(0,0,0,0.06)] hover:-translate-y-[4px] hover:border-accent/30 group flex flex-col justify-between h-full"
          >
            <div>
              <div className="flex items-center gap-4 mb-4">
                <div className="flex-shrink-0 flex items-center justify-center w-12 h-12 rounded-full bg-surface-2 transition-colors duration-300 group-hover:bg-accent/10">
                  <span className="text-[1.5rem] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">{tech.icon}</span>
                </div>
                <div>
                  <div className="font-display text-[1.1rem] font-bold text-ink tracking-[-0.01em] group-hover:text-accent transition-colors duration-200">{tech.name}</div>
                  <div className="font-mono text-[0.6rem] text-ink-faint tracking-[0.1em]">{tech.num}</div>
                </div>
              </div>
              <div className="text-[0.82rem] text-ink-muted leading-[1.6] mb-6">
                {tech.desc}
              </div>
            </div>
            <div className="flex items-center justify-between w-full pt-4 border-t border-border/40">
              <span className={`font-mono text-[0.6rem] px-[0.4rem] py-[0.25rem] rounded-[4px] font-medium tracking-[0.06em] uppercase ${tech.badgeClass}`}>
                {tech.badge}
              </span>
              <span className="text-[1.2rem] text-ink-faint font-medium flex items-center gap-1 group-hover:text-accent transition-all duration-300 group-hover:translate-x-1">
                →
              </span>
            </div>
          </div>
        ))}
      </div>
      
      {/* Mobile "View all" button at the bottom */}
      <div className="mt-10 flex justify-center sm:hidden fade-in">
        <Link href="/technologies" className="text-[0.85rem] font-semibold text-ink px-6 py-3 border border-border rounded-[4px] no-underline tracking-[0.05em] uppercase flex items-center gap-[6px] transition-colors duration-200 whitespace-nowrap hover:bg-surface-2 group">
          View all Technologies <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </section>
  );
}
