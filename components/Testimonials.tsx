import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Jenkins",
    role: "CEO",
    company: "FinFlow",
    content: "NexusCore didn't just build our app; they redefined our entire user experience. The GSAP animations make our fintech product feel like a game."
  },
  {
    name: "David Chen",
    role: "CTO",
    company: "BlockMatrix",
    content: "The most technical and disciplined team I've worked with. Delivered our blockchain integration 2 weeks ahead of schedule."
  },
  {
    name: "Elena Rodriguez",
    role: "Founder",
    company: "Artify",
    content: "Visually stunning work. They captured our brand's artistic essence while keeping the site lightning fast."
  }
];

export const Testimonials: React.FC = () => {
  return (
    <SectionWrapper id="testimonials" className="bg-slate-900">
      <div className="text-center mb-16 reveal-text">
        <h2 className="text-4xl font-orbitron font-bold text-white mb-4">
          CLIENT <span className="text-gradient">STORIES</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, idx) => (
          <div key={idx} className="reveal-text relative p-8 bg-slate-800/20 border border-white/5 rounded-2xl hover:bg-slate-800/40 transition-colors">
            <Quote className="absolute top-8 right-8 w-10 h-10 text-cyan-500/10" />
            <div className="mb-6">
               <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 mb-4"></div>
               <h4 className="text-lg font-bold text-white">{t.name}</h4>
               <p className="text-xs text-cyan-400 uppercase tracking-wide">{t.role}, {t.company}</p>
            </div>
            <p className="text-slate-400 leading-relaxed italic">"{t.content}"</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};