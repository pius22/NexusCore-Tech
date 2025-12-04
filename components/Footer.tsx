import React from 'react';
import { Cpu, Twitter, Linkedin, Github } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-white/10 pt-16 pb-8">
      <div className="container mx-auto px-6 mb-12">
        <div className="grid md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Cpu className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-orbitron font-bold text-white">
                NEXUS<span className="text-cyan-400">CORE</span>
              </span>
            </div>
            <p className="text-slate-500 text-sm">
              Forging the digital future with precision engineering and futuristic design.
            </p>
          </div>
          
          <div>
            <h4 className="font-orbitron font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li><a href="#" className="hover:text-cyan-400">Web Development</a></li>
              <li><a href="#" className="hover:text-cyan-400">App Design</a></li>
              <li><a href="#" className="hover:text-cyan-400">Cloud Solutions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-orbitron font-bold text-white mb-4">Company</h4>
            <ul className="space-y-2 text-slate-500 text-sm">
              <li><a href="#about" className="hover:text-cyan-400">About</a></li>
              <li><a href="#careers" className="hover:text-cyan-400">Careers</a></li>
              <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
            </ul>
          </div>

          <div>
             <h4 className="font-orbitron font-bold text-white mb-4">Connect</h4>
             <div className="flex gap-4">
               <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-cyan-500 hover:text-black transition-all">
                 <Twitter className="w-4 h-4" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-cyan-500 hover:text-black transition-all">
                 <Linkedin className="w-4 h-4" />
               </a>
               <a href="#" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-400 hover:bg-cyan-500 hover:text-black transition-all">
                 <Github className="w-4 h-4" />
               </a>
             </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/5 pt-8 text-center">
        <p className="text-slate-500 text-sm">
          Powered by: <a href="https://tech-worldinfo.org" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 underline underline-offset-4">tech-worldinfo</a>
        </p>
        <p className="text-slate-600 text-xs mt-2">© {new Date().getFullYear()} NexusCore. All rights reserved.</p>
      </div>
    </footer>
  );
};