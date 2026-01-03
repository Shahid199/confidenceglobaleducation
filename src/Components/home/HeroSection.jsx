import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Globe, Award, ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-[90vh] overflow-hidden">
      {/* Background Image - State University */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80"
          alt="Students Celebrating"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#070a37]/95 via-[#19276b]/85 to-[#0c23af]/70" />
      </div>

      {/* Floating Elements */}
      <motion.div
        className="absolute top-20 right-10 w-20 h-20 bg-[#ffca08]/20 rounded-full blur-xl"
        animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      <motion.div
        className="absolute bottom-40 left-10 w-32 h-32 bg-[#ea232d]/20 rounded-full blur-xl"
        animate={{ y: [0, 20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 5, repeat: Infinity }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Award className="text-[#ffca08]" size={18} />
              <span className="text-white/90 text-sm font-medium">Bangladesh's Trusted Education Partner</span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Your Gateway to
              <span className="block mt-2 bg-gradient-to-r from-[#ffca08] to-[#e8a10b] bg-clip-text text-transparent">
                Global Education
              </span>
            </h1>

            <p className="text-lg text-white/80 mb-8 max-w-xl">
              Transform your dreams into reality. We help Bangladeshi students achieve admission to prestigious universities worldwide with expert guidance and support.
            </p>

            <div className="flex flex-wrap gap-4 mb-12">
              <motion.button
                className="bg-gradient-to-r from-[#ea232d] to-[#cf2034] text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:shadow-2xl hover:shadow-red-500/40 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start Your Journey
                <ArrowRight size={20} />
              </motion.button>
              <motion.button
                className="bg-white/10 backdrop-blur-sm border border-white/30 text-white px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:bg-white/20 transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Play size={20} className="text-[#ffca08]" />
                Watch Story
              </motion.button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6">
              {[
                { number: '5000+', label: 'Students Placed' },
                { number: '50+', label: 'Partner Universities' },
                { number: '15+', label: 'Countries' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-[#ffca08]">{stat.number}</div>
                  <div className="text-white/70 text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Content - Success Image */}
          <motion.div
            className="hidden lg:block"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <div className="relative">
              {/* Success Celebration Image */}
              <motion.div
                className="rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=700&q=80"
                  alt="Students Celebrating Success"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a37]/80 via-[#070a37]/20 to-transparent" />
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-3xl font-bold text-white mb-3">Your Success Story Starts Here</h3>
                  <p className="text-white/90 text-lg">Join thousands of successful students worldwide</p>
                </div>
              </motion.div>

              {/* Floating Achievement Cards */}
              <motion.div
                className="absolute -left-12 top-20 bg-white rounded-2xl p-4 shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#47c47a]/20 rounded-full flex items-center justify-center">
                    <GraduationCap className="text-[#47c47a]" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-[#070a37]">98%</div>
                    <div className="text-sm text-gray-500">Success Rate</div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute -right-8 bottom-20 bg-white rounded-2xl p-4 shadow-2xl"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#6599ff]/20 rounded-full flex items-center justify-center">
                    <Globe className="text-[#6599ff]" size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-[#070a37]">15+</div>
                    <div className="text-sm text-gray-500">Countries</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
        </svg>
      </div>
    </section>
  );
}