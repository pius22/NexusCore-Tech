import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';

const steps = [
  { title: "Discovery", desc: "We analyze your vision, market, and requirements." },
  { title: "Design", desc: "Creating high-fidelity prototypes and systems architecture." },
  { title: "Develop", desc: "Agile engineering with fortnightly sprints and updates." },
  { title: "Launch", desc: "Deployment, QA, and post-launch scaling support." }
];

export const Process: React.FC = () => {
  return (
    <SectionWrapper id="process" className="bg-slate-900">
      <div className="text-center mb-16 reveal-text">
        <h2 className="text-4xl font-orbitron font-bold text-white mb-4">
          OUR <span className="text-gradient">PROCESS</span>
        </h2>
        <p className="text-slate-400">From concept to reality in four strategic steps.</p>
      </div>

      <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Connecting Line (Desktop) */}
        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent"></div>

        {steps.map((step, idx) => (
          <div key={idx} className="reveal-text relative flex flex-col items-center text-center group">
            <div className="w-24 h-24 rounded-full bg-slate-800 border-4 border-slate-900 group-hover:border-cyan-500 transition-colors z-10 flex items-center justify-center mb-6 shadow-lg">
              <span className="text-3xl font-orbitron font-bold text-slate-500 group-hover:text-white transition-colors">
                0{idx + 1}
              </span>
            </div>
            <h3 className="text-xl font-orbitron font-bold text-white mb-3">{step.title}</h3>
            <p className="text-slate-400 text-sm px-4">{step.desc}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};