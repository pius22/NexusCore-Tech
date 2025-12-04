import React from 'react';
import { SectionWrapper } from './ui/SectionWrapper';
import { Code2, Smartphone, Cloud, Database, Lock, BarChart3 } from 'lucide-react';

const services = [
  {
    icon: Code2,
    title: "Custom Development",
    desc: "Tailored web applications built with React, Node.js, and modern frameworks."
  },
  {
    icon: Smartphone,
    title: "Mobile Solutions",
    desc: "Native and cross-platform mobile apps providing seamless user experiences."
  },
  {
    icon: Cloud,
    title: "Cloud Infrastructure",
    desc: "Scalable AWS/Azure architectures designed for high availability and low latency."
  },
  {
    icon: Database,
    title: "Big Data & AI",
    desc: "Data pipelines and machine learning models to drive actionable insights."
  },
  {
    icon: Lock,
    title: "Cybersecurity",
    desc: "Enterprise-grade security audits and implementation to protect your assets."
  },
  {
    icon: BarChart3,
    title: "Growth Strategy",
    desc: "Technical consulting to align your stack with business growth KPIs."
  }
];

export const Services: React.FC = () => {
  return (
    <SectionWrapper id="services" className="bg-slate-950">
      <div className="text-center max-w-3xl mx-auto mb-16 reveal-text">
        <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-white mb-4">
          OUR <span className="text-gradient">EXPERTISE</span>
        </h2>
        <p className="text-slate-400">
          Comprehensive digital solutions engineered for the modern startup landscape.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, idx) => (
          <div 
            key={idx} 
            className="reveal-text group p-8 glass rounded-2xl border border-white/5 hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_30px_-10px_rgba(34,211,238,0.2)]"
          >
            <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center mb-6 group-hover:bg-cyan-500/20 transition-colors">
              <s.icon className="w-7 h-7 text-cyan-400 group-hover:text-cyan-300" />
            </div>
            <h3 className="text-xl font-orbitron font-semibold text-white mb-3">{s.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};