"use client";

import { motion } from 'framer-motion';
import { Target, Eye, Shield, Users, TrendingUp, Heart } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <span className="text-orange-500 font-bold tracking-wider uppercase text-sm">Who We Are</span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mt-2 mb-6">Building with Integrity</h2>
          <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-3xl font-bold text-slate-800 mb-6 leading-tight">
              Leading Civil Construction Company <br/>
              <span className="text-orange-600">Since 2015</span>
            </h3>
            <p className="text-slate-600 mb-6 leading-relaxed text-lg">
              Creative Group of Civil Consultancy & Construction was established by <strong>Mr. Saleem Malik (DCE)</strong>. 
              We work with the highest efficiency and in accordance with the latest technologies, conforming to international standards of quality and safety.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed text-lg">
              We utilize trained and experienced staff and highly skilled employees for the implementation and delivery of projects with commitment to contract terms, condition preservation of health & safety of employees.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="bg-blue-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Target className="text-blue-600 h-6 w-6" />
                </div>
                <h4 className="font-bold text-xl text-slate-900 mb-2">Our Mission</h4>
                <p className="text-slate-600 leading-relaxed">
                  To provide the highest level of service in the construction industry while offering superior craftsmanship.
                </p>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="bg-orange-50 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                  <Eye className="text-orange-600 h-6 w-6" />
                </div>
                <h4 className="font-bold text-xl text-slate-900 mb-2">Our Vision</h4>
                <p className="text-slate-600 leading-relaxed">
                  To be a leading construction company in the global market and become the customers&apos; most preferred choice.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute -top-4 -left-4 w-24 h-24 bg-orange-500/10 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl"></div>
            <div className="relative h-[600px] rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="/images/image_0_1.jpg" 
                alt="Construction Team" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-8">
                <p className="text-white font-medium text-lg">Dedicated to Excellence</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <div className="mt-24">
          <div className="text-center mb-16">
            <h3 className="text-3xl font-bold text-slate-900">Our Core Values</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Shield className="h-8 w-8 text-white" />,
                title: "Safety First",
                desc: "We are passionate about our Safety 24/7 culture. Safety First is paramount in every task we do.",
                color: "bg-blue-600"
              },
              {
                icon: <Users className="h-8 w-8 text-white" />,
                title: "Customer Focused",
                desc: "Customers are essential team members. We are passionate about building long-term customer relationships.",
                color: "bg-orange-500"
              },
              {
                icon: <TrendingUp className="h-8 w-8 text-white" />,
                title: "Financially Strong",
                desc: "We make decisions for the long term. We analyze risk and implement smart strategies.",
                color: "bg-blue-600"
              },
              {
                icon: <Heart className="h-8 w-8 text-white" />,
                title: "Community",
                desc: "Together with our team members, we invest our time and financial resources in the communities where we live.",
                color: "bg-orange-500"
              }
            ].map((value, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 border border-slate-100 group"
              >
                <div className={`${value.color} w-16 h-16 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform`}>
                  {value.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
