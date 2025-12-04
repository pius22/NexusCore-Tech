import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <SectionWrapper id="cta" className="bg-slate-950 relative overflow-hidden">
       {/* Background Glow */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none"></div>

       <div className="relative z-10 text-center max-w-4xl mx-auto space-y-8 reveal-text">
         <h2 className="text-5xl md:text-7xl font-orbitron font-black text-white">
           READY TO <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-purple-400">ASCEND?</span>
         </h2>
         <p className="text-xl text-slate-300">
           Stop dreaming. Start building. Join the ranks of industry disruptors today.
         </p>
         <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
           <Button icon={ArrowRight} className="text-lg px-10 py-4">Launch Project</Button>
           <Button variant="outline" className="text-lg px-10 py-4">Schedule Demo</Button>
         </div>
       </div>
    </SectionWrapper>
  );
};