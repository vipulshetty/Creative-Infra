"use client";

import { motion } from 'framer-motion';
import { Home, Truck, Radio, Briefcase } from 'lucide-react';

const services = [
  {
    icon: <Home className="h-12 w-12" />,
    title: "Villa Construction",
    description: "Complete Civil & Electrical works for Villas. We handle everything from foundation to finishing with superior craftsmanship."
  },
  {
    icon: <Truck className="h-12 w-12" />,
    title: "Infrastructure",
    description: "Expert execution of Bridges, Retaining walls, Drainage civil works, and PWD road works."
  },
  {
    icon: <Radio className="h-12 w-12" />,
    title: "Telecom Projects",
    description: "Specialized in Mobile Tower Projects (Jio Towers) and related civil infrastructure."
  },
  {
    icon: <Briefcase className="h-12 w-12" />,
    title: "Consultancy",
    description: "Technical and financial strategies to fit the distinctive character of projects and achieve maximum benefit."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-orange-500 font-bold tracking-wider uppercase text-sm">What We Do</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-6">Our Expertise</h2>
          <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 max-w-2xl mx-auto text-lg">
            We execute all projects in accordance with technical and financial strategies to fit the distinctive character of the projects.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-slate-50 p-8 rounded-2xl hover:bg-white hover:shadow-2xl transition-all duration-300 group border border-slate-100 hover:border-orange-100 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-orange-500/5 rounded-bl-full -mr-4 -mt-4 transition-all group-hover:bg-orange-500/10"></div>
              
              <div className="text-orange-500 mb-8 group-hover:scale-110 transition-transform duration-300 bg-white w-20 h-20 rounded-2xl flex items-center justify-center shadow-sm group-hover:shadow-md">
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 group-hover:text-orange-600 transition-colors">
                {service.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-6 pt-6 border-t border-slate-200 flex items-center text-orange-500 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                Learn More <span className="ml-2">→</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
