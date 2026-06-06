import Link from 'next/link';

export default function TechnologiesHero() {
  return (
    <section className="bg-surface border-b border-border">
      <div className="max-w-[1200px] mx-auto py-24 px-8 text-center fade-in">
        <h1 className="font-display text-[clamp(2.5rem,5vw,3.8rem)] font-black leading-[1.1] tracking-[-0.03em] text-ink mb-6">
          Explore the <span className="text-accent">Curriculum</span>
        </h1>
        <p className="text-[1.1rem] text-ink-muted leading-[1.7] max-w-[600px] mx-auto mb-8">
          Browse our comprehensive catalog of technology paths. Find what you need, search by keywords, and start your journey towards mastery.
        </p>
      </div>
    </section>
  );
}
