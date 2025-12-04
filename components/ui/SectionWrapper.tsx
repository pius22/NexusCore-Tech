import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { WrapperProps } from '../../types';

gsap.registerPlugin(ScrollTrigger);

export const SectionWrapper: React.FC<WrapperProps> = ({ 
  children, 
  id, 
  className = '',
  classNameInner = '' 
}) => {
  const sectionRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.reveal-text',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id={id} 
      className={`relative w-full py-20 lg:py-32 overflow-hidden ${className}`}
    >
      <div className={`container mx-auto px-6 lg:px-12 max-w-7xl ${classNameInner}`}>
        {children}
      </div>
    </section>
  );
};