'use client';
import Link from 'next/link';

export default function Hero() {
  return (
    <section>
      <div className="max-w-[1200px] mx-auto pt-24 pb-20 px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div className="fade-in flex flex-col items-center md:items-start text-center md:text-left">
          <div className="inline-flex items-center justify-center md:justify-start gap-2 font-mono text-[0.72rem] font-medium text-accent tracking-[0.12em] uppercase mb-6">
            <span className="w-6 h-[1px] bg-accent inline-block"></span> Structured. Practical. Modern.
          </div>
          <h1 className="font-display text-[clamp(2.8rem,5vw,4.2rem)] font-black leading-[1.05] tracking-[-0.03em] text-ink mb-6 mx-auto md:mx-0">
            Learn Technology<br />the <em className="text-accent italic">right</em> way.
          </h1>
          <p className="text-[1.05rem] text-ink-muted font-light leading-[1.75] max-w-[440px] mb-10 mx-auto md:mx-0">
            From core concepts to production-ready skills — DevAtlas turns complex technologies into clear, sequential lessons built for developers who mean business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
            <Link href="/technologies" className="w-full sm:w-auto text-center bg-ink text-white px-[1.8rem] py-[0.75rem] font-body text-[0.875rem] font-semibold tracking-[0.02em] border-none rounded-[2px] cursor-pointer transition-all duration-200 hover:bg-accent hover:-translate-y-[1px] inline-block no-underline">
              Explore Technologies
            </Link>
            <Link href="/roadmaps" className="w-full sm:w-auto text-center text-ink px-[1.5rem] py-[0.75rem] text-[0.875rem] font-medium border-[1.5px] border-border rounded-[2px] cursor-pointer transition-colors duration-200 hover:border-ink hover:text-ink inline-block bg-transparent no-underline">
              View Roadmap
            </Link>
          </div>
        </div>
        <div className="relative flex justify-center fade-in w-full sm:overflow-visible mt-6 sm:mt-0" style={{ transitionDelay: '0.2s' }}>
          <div className="bg-ink text-[#e8e8f0] rounded-[8px] p-6 font-mono text-[0.75rem] md:text-[0.8rem] leading-[1.7] w-full max-w-[440px] shadow-[0_24px_64px_rgba(0,0,0,0.18)] relative md:rotate-[1.2deg] transition-transform duration-400 ease-out hover:rotate-0 hover:-translate-y-1">
            <div className="absolute top-0 right-0 sm:-top-4 sm:-right-4 rounded-tr-[8px] rounded-bl-[8px] sm:rounded-[2px] bg-accent text-white font-mono text-[0.65rem] font-medium tracking-[0.06em] px-[0.7rem] py-[0.35rem] uppercase">
              LearnStack
            </div>
            <div className="flex gap-[6px] mb-[1.2rem]">
              <span className="w-[10px] h-[10px] rounded-full bg-[#ff5f57]"></span>
              <span className="w-[10px] h-[10px] rounded-full bg-[#febc2e]"></span>
              <span className="w-[10px] h-[10px] rounded-full bg-[#28c840]"></span>
            </div>
            <div>
              <span className="text-[#546e7a] italic">// Master any technology</span><br />
              <span className="text-[#c792ea]">const</span> developer = <span className="text-[#c792ea]">new</span> <span className="text-[#ffcb6b]">Student</span>();<br /><br />
              <span className="text-[#82aaff]">developer</span>.<span className="text-[#82aaff]">enroll</span>({'{'}<br />
              &nbsp;&nbsp;path: <span className="text-[#c3e88d]">'Full Stack'</span>,<br />
              &nbsp;&nbsp;focus: <span className="text-[#c3e88d]">'100%'</span><br />
              {'}'});<br /><br />
              <span className="text-[#c792ea]">while</span> (!developer.<span className="text-[#82aaff]">isMaster</span>()) {'{'}<br />
              &nbsp;&nbsp;developer.<span className="text-[#82aaff]">practice</span>();<br />
              &nbsp;&nbsp;developer.<span className="text-[#82aaff]">buildProjects</span>();<br />
              {'}'}<br /><br />
              <span className="text-[#546e7a] italic">// Ready for production</span><br />
              developer.<span className="text-[#82aaff]">deployCareer</span>();
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
