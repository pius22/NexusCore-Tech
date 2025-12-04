import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Target, Eye } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <SectionWrapper id="about" className="bg-slate-900">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
           <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl blur-xl opacity-30 animate-pulse"></div>
           <div className="relative h-[400px] rounded-xl overflow-hidden shadow-2xl border border-white/10 group">
             <img 
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=2070&auto=format&fit=crop" 
              alt="Team working on tech" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
           </div>
        </div>

        <div className="space-y-8">
          <div className="space-y-4 reveal-text">
            <h2 className="text-4xl font-orbitron font-bold text-white">
              ARCHITECTS OF THE <span className="text-gradient">NEXT WEB</span>
            </h2>
            <p className="text-slate-400 leading-relaxed text-lg">
              NexusCore was founded on a simple premise: technology should be indistinguishable from magic. 
              We bridge the gap between abstract ideas and tangible digital reality, helping startups 
              scale faster with robust engineering.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 reveal-text">
            <div className="p-6 glass rounded-lg border-l-4 border-cyan-500">
              <div className="flex items-center gap-3 mb-3">
                <Target className="text-cyan-400" />
                <h3 className="text-xl font-orbitron font-semibold text-white">Our Mission</h3>
              </div>
              <p className="text-sm text-slate-400">
                To empower 10,000 startups with enterprise-grade technology that is accessible, secure, and infinitely scalable.
              </p>
            </div>
            <div className="p-6 glass rounded-lg border-l-4 border-purple-500">
              <div className="flex items-center gap-3 mb-3">
                <Eye className="text-purple-400" />
                <h3 className="text-xl font-orbitron font-semibold text-white">Our Vision</h3>
              </div>
              <p className="text-sm text-slate-400">
                A decentralized, user-centric digital ecosystem where innovation is not limited by technical constraints.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};