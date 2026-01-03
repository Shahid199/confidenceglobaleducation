import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, FileText, Plane, BookOpen, Users, Briefcase,
  Home, CreditCard, Languages, Award, Headphones, MapPin
} from 'lucide-react';

const allServices = [
  {
    icon: GraduationCap,
    title: 'University Selection',
    description: 'We analyze your profile, interests, and career goals to recommend the best universities from our network of 500+ partner institutions.',
    image: 'https://images.unsplash.com/photo-1562774053-701939374585?w=400&q=80',
  },
  {
    icon: FileText,
    title: 'Application Management',
    description: 'Complete application handling including document preparation, essay writing, and submission tracking.',
    image: 'https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=400&q=80',
  },
  {
    icon: BookOpen,
    title: 'Test Preparation',
    description: 'Expert coaching for IELTS, TOEFL, GRE, GMAT, SAT with proven strategies and mock tests.',
    image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80',
  },
  {
    icon: Plane,
    title: 'Visa Processing',
    description: 'End-to-end visa assistance including documentation, interview preparation, and mock sessions.',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=400&q=80',
  },
  {
    icon: CreditCard,
    title: 'Financial Guidance',
    description: 'Education loan assistance, bank statement preparation, and scholarship application support.',
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&q=80',
  },
  {
    icon: Home,
    title: 'Accommodation Support',
    description: 'Help finding safe and affordable housing near your university campus.',
    image: 'https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=400&q=80',
  },
  {
    icon: Languages,
    title: 'Language Training',
    description: 'English proficiency courses and country-specific language training programs.',
    image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?w=400&q=80',
  },
  {
    icon: Award,
    title: 'Scholarship Hunting',
    description: 'Access to exclusive scholarships and funding opportunities worth millions.',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&q=80',
  },
  {
    icon: MapPin,
    title: 'Pre-Departure Orientation',
    description: 'Complete briefing on culture, lifestyle, weather, and practical tips for your destination.',
    image: 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=400&q=80',
  },
  {
    icon: Briefcase,
    title: 'Career Counseling',
    description: 'Strategic career planning and post-study work visa guidance.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Round-the-clock assistance for any queries or emergencies.',
    image: 'https://images.unsplash.com/photo-1534536281715-e28d76689b4d?w=400&q=80',
  },
  {
    icon: Users,
    title: 'Alumni Network',
    description: 'Connect with our global alumni network for mentorship and guidance.',
    image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400&q=80',
  },
];

export default function AllServices() {
  return (
    <section className="py-20 bg-[#e0ebfe]/30">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-[#ea232d] text-white font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Complete Solutions
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#070a37]">
            All Services at a Glance
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Your one-stop destination for all international education needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {allServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070a37]/80 to-transparent" />
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                  <service.icon size={24} className="text-[#ea232d]" />
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-bold text-[#070a37] text-lg mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}