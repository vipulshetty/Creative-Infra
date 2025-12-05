"use client";

import { motion } from 'framer-motion';

const clients = [
  { name: "PWD", logo: "/images/image_11_26.jpg" },
  { name: "Jio", logo: "/images/image_11_27.png" },
  { name: "PMHBL", logo: "/images/image_11_28.jpg" },
  { name: "Client", logo: "/images/image_11_29.jpg" },
  { name: "Client", logo: "/images/image_11_30.jpg" }
];

const partners = [
  { name: "Indus Towers", logo: "https://content.jdmagicbox.com/comp/gurgaon/t3/011p1236943468w7m4t3/catalogue/indus-towers-ltd-dlf-city-phase-2-gurgaon-broadband-internet-service-providers-csgkq7hyzq.jpg" }
];

export default function Clients() {
  return (
    <section className="py-16 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clients Section */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <span className="text-green-600 font-bold tracking-wider uppercase text-sm">Trusted By</span>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">Our Esteemed Clients</h3>
            <div className="w-16 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8">
            {clients.map((client, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="group relative"
              >
                <div className="aspect-square flex items-center justify-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-100 hover:border-green-200 transition-all duration-300">
                  <img 
                    src={client.logo} 
                    alt={client.name} 
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Partners Section */}
        <div>
          <div className="text-center mb-10">
            <span className="text-green-600 font-bold tracking-wider uppercase text-sm">Collaboration</span>
            <h3 className="text-3xl font-bold text-slate-900 mt-2">Our Partners</h3>
            <div className="w-16 h-1 bg-green-600 mx-auto mt-4 rounded-full"></div>
          </div>

          <div className="flex justify-center">
            {partners.map((partner, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="group relative w-full max-w-[200px]"
              >
                <div className="aspect-[3/2] flex items-center justify-center p-4 bg-white rounded-xl shadow-sm hover:shadow-md border border-slate-100 hover:border-green-200 transition-all duration-300">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="max-w-full max-h-full object-contain"
                  />
                </div>
                <div className="mt-3 text-center">
                  <span className="text-slate-700 font-medium text-sm">{partner.name}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
