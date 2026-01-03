import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Globe2, Award, ArrowRight } from 'lucide-react';

const programs = [
  {
    title: 'Confidence Coaching',
    subtitle: 'Personal Development',
    description: 'Build unshakeable confidence for interviews, presentations, and academic success with our expert coaches.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80',
    icon: Sparkles,
    color: '#ea232d',
    gradient: 'from-[#ea232d] to-[#cf2034]',
  },
  {
    title: 'AIR Confidence BD',
    subtitle: 'Bangladesh Excellence Program',
    description: 'Specially designed program for Bangladeshi students to excel in international academic environments.',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&q=80',
    icon: Globe2,
    color: '#0c23af',
    gradient: 'from-[#0c23af] to-[#19276b]',
  },
  {
    title: 'Self Confidence Global',
    subtitle: 'International Standards',
    description: 'Comprehensive program preparing you for global opportunities with world-class training methodologies.',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=600&q=80',
    icon: Award,
    color: '#ffca08',
    gradient: 'from-[#ffca08] to-[#e8a10b]',
  },
];

export default function ConfidencePrograms() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-[#e0ebfe] text-[#0c23af] font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Our Programs
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#070a37]">
            Build Your <span className="text-[#ea232d]">Confidence</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Empowering students with the skills and confidence needed to succeed in global academic environments
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, index) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl hover:shadow-2xl transition-all duration-500">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${program.gradient} opacity-60`} />
                  
                  {/* Icon Badge */}
                  <div className="absolute top-4 right-4 w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                    <program.icon size={28} style={{ color: program.color }} />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-sm font-semibold" style={{ color: program.color }}>
                    {program.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-[#070a37] mt-1 mb-3">
                    {program.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {program.description}
                  </p>
                  <motion.button
                    className="flex items-center gap-2 font-semibold group/btn"
                    style={{ color: program.color }}
                    whileHover={{ x: 5 }}
                  >
                    Learn More
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}