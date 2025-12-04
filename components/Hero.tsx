import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ArrowRight, Zap, Globe, Shield } from 'lucide-react';
import { Button } from './ui/Button';

export const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const shapesRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Text Reveal
      gsap.from('.hero-text', {
        y: 100,
        opacity: 0,
        duration: 1.2,
        stagger: 0.2,
        ease: 'power4.out',
      });

      // Floating Shapes Animation
      const shapes = gsap.utils.toArray('.floating-shape');
      shapes.forEach((shape: any, i) => {
        gsap.to(shape, {
          y: 'random(-20, 20)',
          x: 'random(-20, 20)',
          rotation: 'random(-15, 15)',
          duration: 3 + i,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="hero" 
      ref={heroRef} 
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center"
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm z-0"></div>
      
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] z-0 pointer-events-none"></div>

      <div className="container relative z-10 px-6 mx-auto text-center">
        {/* Badge */}
        <div className="hero-text inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
          Next-Gen Tech Solutions
        </div>

        {/* Headline */}
        <h1 className="hero-text text-5xl md:text-7xl lg:text-8xl font-orbitron font-black text-white leading-tight mb-6">
          FORGING THE <br />
          <span className="text-gradient">DIGITAL REALITY</span>
        </h1>

        {/* Subheadline */}
        <p className="hero-text text-lg md:text-xl text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
          We architect scalable, high-performance digital ecosystems for forward-thinking startups. 
          Speed, security, and innovation are our currency.
        </p>

        {/* Buttons */}
        <div className="hero-text flex flex-col md:flex-row gap-4 justify-center items-center">
          <Button icon={ArrowRight}>Start Your Project</Button>
          <Button variant="outline" onClick={() => document.getElementById('services')?.scrollIntoView({behavior: 'smooth'})}>Explore Services</Button>
        </div>
      </div>

      {/* Floating 3D-ish Elements */}
      <div ref={shapesRef} className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="floating-shape absolute top-1/4 left-10 md:left-20 p-4 glass rounded-2xl border-cyan-500/30 border">
          <Zap className="w-8 h-8 md:w-12 md:h-12 text-cyan-400" />
        </div>
        <div className="floating-shape absolute bottom-1/4 right-10 md:right-20 p-4 glass rounded-full border-purple-500/30 border">
          <Globe className="w-8 h-8 md:w-12 md:h-12 text-purple-400" />
        </div>
        <div className="floating-shape absolute top-1/3 right-1/4 p-3 glass rounded-lg border-emerald-500/30 border opacity-60">
          <Shield className="w-6 h-6 text-emerald-400" />
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-70">
        <span className="text-xs uppercase tracking-widest text-slate-400">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent"></div>
      </div>
    </section>
  );
};