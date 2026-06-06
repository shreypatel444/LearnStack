'use client';

import { useState, useEffect } from 'react';

export default function AboutUs() {
  const codeString = `// Initialize your journey
const developer = new Developer('You');

await developer.learn([
  'JavaScript',
  'React',
  'Node.js',
  'Docker',
  'AWS'
]);

developer.build('Amazing Applications');
developer.deploy();

// Success!`;

  const [text, setText] = useState('');
  
  useEffect(() => {
    let i = 0;
    let isDeleting = false;
    let timer;

    function type() {
      if (isDeleting) {
        setText(codeString.substring(0, i));
        i -= 3;
        if (i < 0) {
          isDeleting = false;
          i = 0;
          timer = setTimeout(type, 800);
        } else {
          timer = setTimeout(type, 15);
        }
      } else {
        setText(codeString.substring(0, i));
        i++;
        if (i > codeString.length) {
          isDeleting = true;
          timer = setTimeout(type, 3500);
        } else {
          timer = setTimeout(type, 30 + Math.random() * 50);
        }
      }
    }

    timer = setTimeout(type, 1000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <section id="about" className="max-w-[1200px] mx-auto py-24 px-8">
      <div className="flex flex-col md:flex-row gap-16 items-center">
        <div className="flex-1 fade-in flex flex-col items-center md:items-start text-center md:text-left">
          <div className="font-mono text-[0.65rem] tracking-[0.14em] uppercase text-accent mb-4">Our Mission</div>
          <h2 className="font-display text-[clamp(2rem,4vw,2.8rem)] font-bold tracking-[-0.025em] text-ink leading-[1.1] mb-6">
            Empowering the next generation of engineers.
          </h2>
          <p className="text-[1.05rem] text-ink-muted leading-[1.8] mb-6 max-w-[600px]">
            At LearnStack, we believe that mastering modern technology shouldn't be a maze. We were tired of disjointed tutorials and surface-level crash courses that leave you stranded when it comes to building real-world applications.
          </p>
          <p className="text-[1.05rem] text-ink-muted leading-[1.8]">
            That's why we built a platform focused on deep, structural understanding. Our curriculums are crafted by industry veterans to give you the exact roadmap you need to go from absolute beginner to production-ready developer.
          </p>
        </div>
        <div className="flex-1 relative w-full fade-in" style={{ transitionDelay: '0.2s' }}>
          <div className="min-h-[460px] md:min-h-0 md:aspect-[4/3] rounded-[16px] bg-[#1e1e1e] border border-border/60 overflow-hidden relative shadow-lg">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(232,57,14,0.1),transparent_50%)]"></div>
             
             {/* Animated Code Representation */}
             <div className="absolute inset-0 flex flex-col p-6">
               <div className="flex gap-2 mb-6 border-b border-white/10 pb-4">
                 <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
                 <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
                 <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
               </div>
               
               <div className="flex-1 font-mono text-[0.8rem] md:text-[0.95rem] leading-[1.6] text-[#c3e88d] whitespace-pre-wrap">
                 {text}
                 <span className="w-2 h-[1em] bg-white/70 inline-block ml-[2px] animate-[custom-pulse_1s_ease-in-out_infinite] align-middle"></span>
               </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
