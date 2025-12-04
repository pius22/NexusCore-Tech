import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Zap, ShieldCheck, Scale, Lightbulb, UserCheck } from 'lucide-react';

const features = [
  {
    title: "Blazing Speed",
    desc: "Optimized for sub-second load times and 60fps interactions.",
    icon: Zap,
    color: "text-yellow-400",
    bg: "bg-yellow-400/10"
  },
  {
    title: "Military-Grade Security",
    desc: "End-to-end encryption and compliance with global standards.",
    icon: ShieldCheck,
    color: "text-emerald-400",
    bg: "bg-emerald-400/10"
  },
  {
    title: "Infinite Scalability",
    desc: "Architecture that grows with your user base without friction.",
    icon: Scale,
    color: "text-blue-400",
    bg: "bg-blue-400/10"
  },
  {
    title: "Continuous Innovation",
    desc: "We stay ahead of the curve so you never fall behind.",
    icon: Lightbulb,
    color: "text-purple-400",
    bg: "bg-purple-400/10"
  },
  {
    title: "User-Centric UX",
    desc: "Interfaces designed for intuitive adoption and high retention.",
    icon: UserCheck,
    color: "text-pink-400",
    bg: "bg-pink-400/10"
  }
];

export const Features: React.FC = () => {
  return (
    <SectionWrapper id="features" className="bg-slate-900 relative">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cyan-900/10 to-transparent pointer-events-none"></div>
      
      <div className="flex flex-col md:flex-row gap-12">
        <div className="md:w-1/3 reveal-text">
          <h2 className="text-3xl md:text-4xl font-orbitron font-bold text-white mb-6 sticky top-24">
            WHY <span className="text-cyan-400">NEXUS?</span><br />
            BUILT FOR <br />
            PERFORMANCE.
          </h2>
          <p className="text-slate-400 mb-8 sticky top-60">
             We don't just build software; we craft digital experiences that dominate markets. 
             Every line of code is written with performance and longevity in mind.
          </p>
        </div>

        <div className="md:w-2/3 grid gap-6">
          {features.map((f, idx) => (
            <div 
              key={idx} 
              className="reveal-text flex items-start gap-4 p-6 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-white/5 transition-colors"
            >
              <div className={`p-3 rounded-lg ${f.bg}`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <div>
                <h3 className="text-xl font-orbitron font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-slate-400 text-sm">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};