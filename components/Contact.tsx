"use client";

import { MapPin, Phone, Mail, User } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-orange-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-3xl -ml-20 -mb-20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          <div>
            <span className="text-orange-500 font-bold tracking-wider uppercase text-sm">Contact Us</span>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 mt-2">Let&apos;s Build Together</h2>
            <p className="text-gray-400 mb-12 text-lg leading-relaxed">
              Ready to start your project? Contact us today for a consultation and quote. We are here to answer any questions you may have.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6 group">
                <div className="bg-slate-800 p-4 rounded-2xl group-hover:bg-orange-500 transition-colors duration-300 shadow-lg">
                  <MapPin className="h-6 w-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-white">Location</h4>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Creative Infra Projects, Karkala</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-slate-800 p-4 rounded-2xl group-hover:bg-orange-500 transition-colors duration-300 shadow-lg">
                  <Phone className="h-6 w-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-white">Phone</h4>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">+91 9731272506</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-slate-800 p-4 rounded-2xl group-hover:bg-orange-500 transition-colors duration-300 shadow-lg">
                  <Mail className="h-6 w-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-white">Email</h4>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">creativeinfraprojectskarkala@gmail.com</p>
                </div>
              </div>

              <div className="flex items-start gap-6 group">
                <div className="bg-slate-800 p-4 rounded-2xl group-hover:bg-orange-500 transition-colors duration-300 shadow-lg">
                  <User className="h-6 w-6 text-orange-500 group-hover:text-white transition-colors" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1 text-white">Proprietor</h4>
                  <p className="text-gray-400 group-hover:text-gray-300 transition-colors">Mr. Saleem Malik (DCE)</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-10 text-slate-800 shadow-2xl border border-slate-100">
            <h3 className="text-2xl font-bold mb-8 text-slate-900">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="Your Name"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-slate-700">Email</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Subject</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all"
                  placeholder="Project Inquiry"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-slate-900 hover:bg-orange-600 text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-orange-500/30 transform hover:-translate-y-1"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
