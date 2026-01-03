import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react';

export default function MapSection() {
  return (
    <section className="py-20 bg-[#070a37]">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-white/10 text-[#ffca08] font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Visit Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Our Location
          </h2>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto text-lg">
            Come visit our office for a personalized consultation
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <motion.div
            className="lg:col-span-2 rounded-3xl overflow-hidden shadow-2xl"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3651.8986073193!2d90.38900937536627!3d23.750838088856716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8989b40b5b7%3A0x7d6f5d7e3a0a8e5f!2sDhaka%2C%20Bangladesh!5e0!3m2!1sen!2s!4v1700000000000!5m2!1sen!2s"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Main Office */}
            <div className="bg-white/10 backdrop-blur-xl rounded-3xl p-6 border border-white/10">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <MapPin className="text-[#ea232d]" size={24} />
                Head Office
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#ea232d]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Navigation size={18} className="text-[#ea232d]" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Address</p>
                    <p className="text-white/70 text-sm">
                      House 42, Road 11, Block E<br />
                      Banani, Dhaka 1213<br />
                      Bangladesh
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#0c23af]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock size={18} className="text-[#6599ff]" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Office Hours</p>
                    <p className="text-white/70 text-sm">
                      Sunday - Thursday: 10 AM - 7 PM<br />
                      Saturday: 11 AM - 5 PM<br />
                      Friday: Closed
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#47c47a]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-[#47c47a]" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Phone</p>
                    <p className="text-white/70 text-sm">
                      +880 1234 567 890<br />
                      +880 1234 567 891
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-[#ffca08]/20 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-[#ffca08]" />
                  </div>
                  <div>
                    <p className="text-white font-medium">Email</p>
                    <p className="text-white/70 text-sm">
                      info@globaleducation.com<br />
                      admissions@globaleducation.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Get Directions Button */}
            <motion.a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-gradient-to-r from-[#ea232d] to-[#cf2034] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-red-500/30 transition-all duration-300"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Navigation size={20} />
              Get Directions
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}