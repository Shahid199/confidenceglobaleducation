import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Play, Award, Users, Globe } from 'lucide-react';

export default function FounderSpeech() {
  return (
    <section id="founder" className="py-20 bg-gradient-to-br from-[#070a37] via-[#19276b] to-[#0c23af] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute top-20 left-20 w-64 h-64 bg-[#ffca08]/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-96 h-96 bg-[#ea232d]/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Founder Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=600&q=80"
                  alt="Founder"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a37]/80 to-transparent" />
                
                {/* Play Button */}
                <motion.button
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Play size={32} className="text-[#ea232d] ml-1" fill="#ea232d" />
                </motion.button>

                {/* Name Badge */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/20">
                  <h3 className="text-white font-bold text-xl">Mohammad Rahman</h3>
                  <p className="text-[#ffca08]">Founder & CEO, Global Education</p>
                </div>
              </div>

              {/* Achievement Cards */}
              <motion.div
                className="absolute -right-6 top-10 bg-white rounded-2xl p-4 shadow-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#47c47a]/20 rounded-full flex items-center justify-center">
                    <Award className="text-[#47c47a]" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-[#070a37]">15+ Years</div>
                    <div className="text-sm text-gray-500">Experience</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -left-6 bottom-32 bg-white rounded-2xl p-4 shadow-xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#6599ff]/20 rounded-full flex items-center justify-center">
                    <Users className="text-[#6599ff]" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-[#070a37]">5000+</div>
                    <div className="text-sm text-gray-500">Students Guided</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Founder Speech */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6">
              <Globe className="text-[#ffca08]" size={18} />
              <span className="text-white/90 text-sm font-medium">Message from Founder</span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Empowering Dreams,
              <span className="block text-[#ffca08]">Shaping Futures</span>
            </h2>

            <div className="relative">
              <Quote className="absolute -left-4 -top-4 text-[#ffca08]/30" size={48} />
              <blockquote className="text-lg text-white/80 leading-relaxed pl-8 border-l-4 border-[#ffca08]">
                "Education has the power to transform lives. When I started Global Education, 
                my vision was simple – to help every Bangladeshi student who dreams of studying 
                abroad turn that dream into reality. Over the years, we've helped thousands of 
                students achieve their goals, and each success story fuels our passion to do more."
              </blockquote>
            </div>

            <p className="text-white/70 mt-6 mb-8">
              "Our commitment goes beyond just admissions. We nurture confidence, build character, 
              and prepare our students to excel in global environments. Together, let's write your 
              success story."
            </p>

            <div className="flex flex-wrap gap-6">
              {[
                { icon: Award, label: 'Best Consultancy 2023', color: '#ffca08' },
                { icon: Users, label: '98% Success Rate', color: '#47c47a' },
                { icon: Globe, label: '15+ Countries', color: '#6599ff' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-2"
                >
                  <item.icon size={20} style={{ color: item.color }} />
                  <span className="text-white/80 text-sm">{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}