import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { CheckCircle2 } from 'lucide-react';

const benefits = [
  "Top 1% Engineering Talent",
  "Agile Methodology",
  "Transparent Pricing",
  "Post-Launch Support",
  "IP Rights Protection",
  "Cloud Native Approach"
];

export const WhyUs: React.FC = () => {
  return (
    <SectionWrapper id="why-us" className="bg-gradient-to-b from-slate-950 to-slate-900">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2 space-y-8 reveal-text">
          <h2 className="text-4xl lg:text-5xl font-orbitron font-bold text-white">
            WHY CHOOSE <span className="text-gradient">NEXUS?</span>
          </h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            In a crowded market, execution is everything. We combine aesthetic excellence with rigorous engineering standards to deliver products that don't just work—they perform.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {benefits.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-cyan-400" />
                <span className="text-slate-200">{b}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:w-1/2 grid grid-cols-2 gap-4 reveal-text">
           <div className="p-8 bg-slate-800/30 rounded-2xl border border-white/5 text-center">
             <div className="text-4xl font-orbitron font-bold text-cyan-400 mb-2">5+</div>
             <div className="text-slate-500 text-sm uppercase tracking-wider">Years Experience</div>
           </div>
           <div className="p-8 bg-slate-800/30 rounded-2xl border border-white/5 text-center">
             <div className="text-4xl font-orbitron font-bold text-purple-400 mb-2">100+</div>
             <div className="text-slate-500 text-sm uppercase tracking-wider">Projects Shipped</div>
           </div>
           <div className="p-8 bg-slate-800/30 rounded-2xl border border-white/5 text-center">
             <div className="text-4xl font-orbitron font-bold text-emerald-400 mb-2">98%</div>
             <div className="text-slate-500 text-sm uppercase tracking-wider">Client Retention</div>
           </div>
           <div className="p-8 bg-slate-800/30 rounded-2xl border border-white/5 text-center">
             <div className="text-4xl font-orbitron font-bold text-white mb-2">24/7</div>
             <div className="text-slate-500 text-sm uppercase tracking-wider">Support System</div>
           </div>
        </div>
      </div>
    </SectionWrapper>
  );
};