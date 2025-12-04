import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  icon?: React.ElementType;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  icon: Icon, 
  className = '', 
  ...props 
}) => {
  const btnRef = useRef<HTMLButtonElement>(null);
  const flareRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const btn = btnRef.current;
    const flare = flareRef.current;

    if (!btn || !flare) return;

    const tl = gsap.timeline({ paused: true });
    
    tl.to(flare, {
      x: '300%',
      duration: 0.6,
      ease: 'power2.inOut',
    });

    const onMouseEnter = () => tl.restart();
    
    btn.addEventListener('mouseenter', onMouseEnter);
    return () => btn.removeEventListener('mouseenter', onMouseEnter);
  }, []);

  const baseStyles = "relative overflow-hidden px-8 py-3 rounded-none font-orbitron font-bold tracking-wider uppercase transition-all duration-300 group";
  
  const variants = {
    primary: "bg-cyan-500 text-black hover:bg-cyan-400 shadow-[0_0_20px_rgba(34,211,238,0.4)]",
    secondary: "bg-violet-600 text-white hover:bg-violet-500 shadow-[0_0_20px_rgba(139,92,246,0.4)]",
    outline: "bg-transparent border border-cyan-500 text-cyan-500 hover:bg-cyan-500/10"
  };

  return (
    <button
      ref={btnRef}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <div 
        ref={flareRef} 
        className="absolute top-0 left-[-100%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg]"
      />
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
        {Icon && <Icon className="w-5 h-5 transition-transform group-hover:translate-x-1" />}
      </span>
    </button>
  );
};