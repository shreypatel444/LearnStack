import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-ink text-white/60">
      <div className="max-w-[1200px] mx-auto pt-16 pb-12 px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
        <div>
          <Link href="#" className="font-display text-[1.4rem] font-black text-white no-underline tracking-[-0.02em] flex items-center gap-2 mb-4">
            LearnStack
          </Link>
          <p className="text-[0.8rem] leading-[1.7] max-w-[220px]">
            Structured learning paths for modern developers. Built by engineers, for engineers.
          </p>
        </div>
        <div>
          <h4 className="font-body text-[0.7rem] font-bold tracking-[0.12em] uppercase text-white mb-[1.2rem]">Technologies</h4>
          <ul className="list-none flex flex-col gap-[0.8rem] text-[0.875rem]">
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">JavaScript</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">React</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Python</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Docker</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">AWS</Link>
          </ul>
        </div>
        <div>
          <h4 className="font-body text-[0.7rem] font-bold tracking-[0.12em] uppercase text-white mb-[1.2rem]">Resources</h4>
          <div className="flex flex-col gap-[0.6rem]">
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Roadmaps</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Cheatsheets</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Newsletter</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Blog</Link>
          </div>
        </div>
        <div>
          <h4 className="font-body text-[0.7rem] font-bold tracking-[0.12em] uppercase text-white mb-[1.2rem]">Company</h4>
          <div className="flex flex-col gap-[0.6rem]">
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">About</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Careers</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Privacy</Link>
            <Link href="#" className="text-[0.82rem] text-white/50 no-underline transition-colors duration-200 hover:text-white">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 max-w-[1200px] mx-auto py-6 px-8 flex justify-between items-center text-[0.75rem] text-white/30 max-sm:flex-col max-sm:gap-4 max-sm:text-center">
        <span>© 2025 DevAtlas. All rights reserved.</span>
        <div className="flex gap-6">
          <Link href="#" className="text-white/30 no-underline transition-colors duration-200 hover:text-white/70">Terms</Link>
          <Link href="#" className="text-white/30 no-underline transition-colors duration-200 hover:text-white/70">Privacy</Link>
          <Link href="#" className="text-white/30 no-underline transition-colors duration-200 hover:text-white/70">Cookies</Link>
        </div>
      </div>
    </footer>
  );
}
