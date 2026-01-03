import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, FileText, Plane, BookOpen, 
  Users, Briefcase, ArrowRight 
} from 'lucide-react';

const services = [
  {
    icon: GraduationCap,
    title: 'University Selection',
    description: 'Expert guidance to choose the perfect university matching your profile and aspirations.',
    color: '#ea232d',
  },
  {
    icon: FileText,
    title: 'Application Support',
    description: 'Complete assistance with documentation, essays, and application submissions.',
    color: '#0c23af',
  },
  {
    icon: Plane,
    title: 'Visa Assistance',
    description: 'End-to-end visa support including interview preparation and documentation.',
    color: '#ffca08',
  },
  {
    icon: BookOpen,
    title: 'Test Preparation',
    description: 'IELTS, TOEFL, GRE, GMAT coaching with proven success strategies.',
    color: '#47c47a',
  },
  {
    icon: Users,
    title: 'Scholarship Guidance',
    description: 'Find and apply for scholarships to make education affordable.',
    color: '#7d57c2',
  },
  {
    icon: Briefcase,
    title: 'Career Counseling',
    description: 'Strategic career planning aligned with global opportunities.',
    color: '#6599ff',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-[#ffca08]/20 text-[#e8a10b] font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            What We Offer
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#070a37]">
            Our <span className="text-[#ea232d]">Services</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Comprehensive support at every step of your international education journey
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden"
            >
              {/* Background Gradient on Hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-5 transition-opacity duration-500"
                style={{ background: `linear-gradient(135deg, ${service.color} 0%, transparent 100%)` }}
              />

              {/* Icon */}
              <div 
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3"
                style={{ backgroundColor: `${service.color}15` }}
              >
                <service.icon size={32} style={{ color: service.color }} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-[#070a37] mb-3 group-hover:text-[#ea232d] transition-colors">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6">
                {service.description}
              </p>

              {/* Learn More Link */}
              <motion.button
                className="flex items-center gap-2 text-sm font-semibold group/btn"
                style={{ color: service.color }}
                whileHover={{ x: 5 }}
              >
                Learn More
                <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </motion.button>

              {/* Decorative Corner */}
              <div 
                className="absolute -bottom-10 -right-10 w-32 h-32 rounded-full opacity-10 group-hover:opacity-20 transition-opacity"
                style={{ backgroundColor: service.color }}
              />
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.button
            className="bg-gradient-to-r from-[#0c23af] to-[#19276b] text-white px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Services
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}