import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

const partners = [
  "Acme Corp", "GlobalTech", "Nebula Systems", "Quantum AI", "Vertex Dynamics", "CyberSphere", "FutureWorks"
];

export const Partners: React.FC = () => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const row = rowRef.current;
      if (!row) return;

      // Clone content for infinite seamless loop
      row.innerHTML += row.innerHTML; 

      const totalWidth = row.scrollWidth / 2;
      
      gsap.to(row, {
        x: -totalWidth,
        duration: 20,
        ease: "none",
        repeat: -1,
      });
    }, wrapperRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapperRef} className="bg-slate-950 py-10 border-y border-white/5 overflow-hidden">
      <p className="text-center text-xs tracking-[0.2em] text-slate-500 uppercase mb-8">Trusted by industry leaders</p>
      
      <div className="relative w-full max-w-[100vw] overflow-hidden mask-linear">
        {/* Gradient Masks for fade effect */}
        <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-slate-950 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-slate-950 to-transparent z-10"></div>

        <div ref={rowRef} className="flex gap-16 whitespace-nowrap w-max px-4">
          {partners.map((p, i) => (
             <div key={i} className="flex items-center gap-2 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
               <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-xs font-bold text-white">
                 {p[0]}
               </div>
               <span className="text-xl font-orbitron font-bold text-slate-300 uppercase">{p}</span>
             </div>
          ))}
        </div>
      </div>
    </div>
  );
};