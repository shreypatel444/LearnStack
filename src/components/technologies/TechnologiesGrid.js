import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'react-toastify';

export default function TechnologiesGrid({ technologies }) {
  const router = useRouter();

  const handleTechnologyClick = (id, name) => {
    if (id === 'javascript' || name.toLowerCase().includes('javascript')) {
      router.push(`/technologies/${id}`);
    } else {
      toast.info(`${name} content will be added soon. Stay tuned!`);
    }
  };

  if (!technologies || technologies.length === 0) {
    return (
      <div className="max-w-[1200px] mx-auto py-32 px-8 text-center fade-in">
        <div className="inline-flex items-center justify-center w-24 h-24 bg-surface-2 rounded-full mb-6">
          <span className="text-[2.5rem]">🔍</span>
        </div>
        <h3 className="font-display text-[1.5rem] font-bold text-ink mb-2">No technologies found</h3>
        <p className="text-ink-muted">Try adjusting your search query to find what you're looking for.</p>
      </div>
    );
  }

  return (
    <section className="max-w-[1200px] mx-auto py-16 px-8 fade-in">
      <div className="mb-10">
        <h2 className="font-display text-[1.5rem] font-bold tracking-[-0.025em] text-ink leading-[1.1]">
          {technologies.length} {technologies.length === 1 ? 'Result' : 'Results'} Found
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
    </section>
  );
}
