"use client";

import { motion } from 'framer-motion';
import { CheckCircle } from 'lucide-react';

const projectImages = [
  "/images/image_8_17.jpg",
  "/images/image_8_18.jpg",
  "/images/image_8_19.jpg",
  "/images/image_9_20.jpg",
  "/images/image_9_21.jpg",
  "/images/image_9_22.jpg",
  "/images/image_9_23.jpg",
  "/images/image_9_24.jpg"
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-orange-500 font-bold tracking-wider uppercase text-sm">Our Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-6">Featured Projects</h2>
          <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            Significant experience and strong track record in timely and successful execution of projects across various sectors.
          </p>
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {projectImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              className="relative h-72 overflow-hidden rounded-2xl shadow-lg group cursor-pointer"
            >
              <img 
                src={src} 
                alt={`Project ${index + 1}`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-orange-400 text-sm font-bold uppercase tracking-wider mb-1">Creative Infra</span>
                <h4 className="text-white text-xl font-bold">Project {index + 1}</h4>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Lists */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 flex items-center gap-3">
              <span className="w-2 h-8 bg-green-500 rounded-full"></span>
              Completed Projects
            </h3>
            <ul className="space-y-6">
              {[
                "Various Road Projects",
                "Retaining walls, Drainages, Bridges",
                "Civil & Electrical Works for Jio Towers",
                "Various Villa Projects"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 group">
                  <div className="bg-green-100 p-1 rounded-full mt-1 group-hover:bg-green-200 transition-colors">
                    <CheckCircle className="h-5 w-5 text-green-600 shrink-0" />
                  </div>
                  <span className="text-slate-700 font-medium text-lg group-hover:text-slate-900 transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-slate-900 text-white p-10 rounded-3xl shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3 relative z-10">
              <span className="w-2 h-8 bg-orange-500 rounded-full"></span>
              Ongoing & Upcoming Projects
            </h3>
            <ul className="space-y-6 relative z-10">
              {[
                "PWD Projects @ BC Road, Bantwal",
                "Civil Works for PMHBL Mangalore Pumping Station",
                "Villa Projects @ Udupi, Parkala, Yeneholle",
                "PWD Works @ Karkala & BC Road",
                "Villa Projects @ Padubidre, Karkala, Kaup"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 group">
                  <div className="bg-orange-500/20 p-2 rounded-full mt-1 group-hover:bg-orange-500/30 transition-colors">
                    <div className="h-2 w-2 bg-orange-500 rounded-full shrink-0"></div>
                  </div>
                  <span className="text-gray-300 font-medium text-lg group-hover:text-white transition-colors">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
