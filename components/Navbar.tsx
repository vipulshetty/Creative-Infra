"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-white/90 backdrop-blur-md shadow-lg py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-3 group">
              <div className={`p-1 rounded-lg transition-colors ${scrolled ? 'bg-white' : 'bg-white/10 backdrop-blur-sm'}`}>
                <img 
                  src="/images/WhatsApp Image 2025-12-05 at 6.27.09 PM.jpeg" 
                  alt="Creative Infra Logo" 
                  className="h-10 w-auto rounded-md object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className={`font-bold text-xl leading-none tracking-tight ${scrolled ? 'text-slate-900' : 'text-white'}`}>
                  CREATIVE
                </span>
                <span className={`text-xs font-medium tracking-widest uppercase ${scrolled ? 'text-slate-500' : 'text-gray-300'}`}>
                  Infra Projects
                </span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {['Home', 'About', 'Services', 'Projects'].map((item) => (
              <Link 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className={`text-sm font-semibold uppercase tracking-wider hover:text-orange-500 transition-colors relative group ${scrolled ? 'text-slate-700' : 'text-white'}`}
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-orange-500 transition-all group-hover:w-full"></span>
              </Link>
            ))}
            <Link 
              href="#contact" 
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all transform hover:-translate-y-0.5 ${
                scrolled 
                  ? 'bg-slate-900 text-white hover:bg-slate-800' 
                  : 'bg-white text-slate-900 hover:bg-gray-100'
              }`}
            >
              Get Quote
            </Link>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className={`${scrolled ? 'text-gray-800' : 'text-white'}`}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white absolute top-full left-0 w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Home', 'About', 'Services', 'Projects', 'Contact'].map((item) => (
              <Link 
                key={item} 
                href={`#${item.toLowerCase()}`}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-orange-500 hover:bg-gray-50"
                onClick={() => setIsOpen(false)}
              >
                {item}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
