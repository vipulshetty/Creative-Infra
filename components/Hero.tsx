"use client";

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen flex items-center overflow-hidden bg-slate-950">
      {/* Background Image with Advanced Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-slate-900/20 z-10"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10"></div>
        <img 
          src="/images/image_6_13.jpg" 
          alt="Construction Excellence" 
          className="w-full h-full object-cover scale-105 animate-slow-zoom opacity-50"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Content - Left Side */}
          <div className="lg:col-span-8 pt-20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="h-0.5 w-12 bg-orange-500"></div>
                <span className="text-orange-500 font-bold tracking-[0.2em] uppercase text-sm">
                  Est. 2015
                </span>
              </div>
              
              <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
                We Build <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">
                  The Future.
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-xl leading-relaxed font-light border-l border-slate-800 pl-6">
                Creative Infra Projects delivers engineering excellence in Civil & Electrical Consultancy. We turn complex challenges into timeless structures.
              </p>
              
              <div className="flex flex-wrap gap-6">
                <a 
                  href="#projects" 
                  className="group px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white font-semibold text-lg transition-all flex items-center gap-3 shadow-lg shadow-orange-900/20"
                >
                  View Our Work
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#contact" 
                  className="px-8 py-4 bg-transparent border border-slate-700 hover:border-white text-white font-semibold text-lg transition-all hover:bg-white/5"
                >
                  Contact Us
                </a>
              </div>
            </motion.div>
          </div>

          {/* Decorative / Stats - Right Side (Desktop only) */}
          <div className="hidden lg:block lg:col-span-4 relative h-full">
             <motion.div 
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/5 backdrop-blur-md border border-white/10 p-8 min-w-[280px]"
             >
                <div className="space-y-8">
                    <div>
                        <h3 className="text-4xl font-bold text-white mb-1">8+</h3>
                        <p className="text-slate-400 text-xs uppercase tracking-widest">Years Experience</p>
                    </div>
                    <div className="h-px w-full bg-white/10"></div>
                    <div>
                        <h3 className="text-4xl font-bold text-white mb-1">100%</h3>
                        <p className="text-slate-400 text-xs uppercase tracking-widest">Client Satisfaction</p>
                    </div>
                    <div className="h-px w-full bg-white/10"></div>
                    <div>
                        <h3 className="text-4xl font-bold text-white mb-1">ISO</h3>
                        <p className="text-slate-400 text-xs uppercase tracking-widest">Certified Standards</p>
                    </div>
                </div>
             </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <span className="text-[10px] text-slate-500 uppercase tracking-[0.3em]">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-orange-500 to-transparent"></div>
      </motion.div>
    </section>
  );
}
