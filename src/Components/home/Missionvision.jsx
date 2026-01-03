import React from 'react';
import { motion } from 'framer-motion';
import { Target, Eye, Heart, Lightbulb, Users, Rocket } from 'lucide-react';

export default function MissionVision() {
  const values = [
    { icon: Heart, title: 'Integrity', description: 'Honest guidance at every step', color: '#ea232d' },
    { icon: Lightbulb, title: 'Innovation', description: 'Modern approaches to education', color: '#ffca08' },
    { icon: Users, title: 'Community', description: 'Building lasting relationships', color: '#0c23af' },
    { icon: Rocket, title: 'Excellence', description: 'Striving for the best outcomes', color: '#47c47a' },
  ];

  return (
    <section className="py-20 bg-[#e0ebfe]/30">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-[#0c23af] text-white font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#070a37]">
            Our Mission & Vision
          </h2>
        </motion.div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#ea232d] to-[#cf2034] rounded-3xl transform group-hover:scale-105 transition-transform duration-500" />
            <div className="relative bg-white rounded-3xl p-8 md:p-10 m-1 h-full">
              <div className="w-16 h-16 bg-[#ea232d]/10 rounded-2xl flex items-center justify-center mb-6">
                <Target size={32} className="text-[#ea232d]" />
              </div>
              <h3 className="text-2xl font-bold text-[#070a37] mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To democratize access to quality international education for Bangladeshi students 
                by providing expert guidance, comprehensive support, and personalized pathways 
                to prestigious universities worldwide. We believe every student deserves the 
                opportunity to achieve their academic dreams, regardless of their background.
              </p>
              <ul className="mt-6 space-y-3">
                {['Expert counseling services', 'End-to-end application support', 'Visa assistance & guidance'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 bg-[#ea232d] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[#0c23af] to-[#19276b] rounded-3xl transform group-hover:scale-105 transition-transform duration-500" />
            <div className="relative bg-white rounded-3xl p-8 md:p-10 m-1 h-full">
              <div className="w-16 h-16 bg-[#0c23af]/10 rounded-2xl flex items-center justify-center mb-6">
                <Eye size={32} className="text-[#0c23af]" />
              </div>
              <h3 className="text-2xl font-bold text-[#070a37] mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become Bangladesh's most trusted and impactful education consultancy, 
                creating a community of globally educated leaders who contribute to the 
                nation's growth and development. We envision a future where geographical 
                boundaries don't limit educational aspirations.
              </p>
              <ul className="mt-6 space-y-3">
                {['Global network of alumni', 'Industry-leading success rates', 'Transforming lives through education'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-gray-700">
                    <div className="w-2 h-2 bg-[#0c23af] rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Core Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-[#070a37] text-center mb-10">Our Core Values</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div 
                  className="w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${value.color}20` }}
                >
                  <value.icon size={28} style={{ color: value.color }} />
                </div>
                <h4 className="font-bold text-[#070a37] mb-2">{value.title}</h4>
                <p className="text-sm text-gray-500">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}