import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const stories = [
  {
    name: 'Fatima Rahman',
    university: 'Harvard University',
    country: 'USA',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&q=80',
    flag: '🇺🇸',
    quote: 'Global Education made my dream of studying at Harvard a reality. Their guidance was invaluable throughout the entire process.',
    program: 'MBA',
    year: '2023',
  },
  {
    name: 'Rafiq Ahmed',
    university: 'University of Toronto',
    country: 'Canada',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&q=80',
    flag: '🇨🇦',
    quote: 'From IELTS prep to visa approval, they were with me at every step. I couldn\'t have done it without them.',
    program: 'Computer Science',
    year: '2023',
  },
  {
    name: 'Ayesha Khan',
    university: 'University of Melbourne',
    country: 'Australia',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80',
    flag: '🇦🇺',
    quote: 'The team understood my goals perfectly and helped me secure admission with a scholarship. Truly grateful!',
    program: 'Medicine',
    year: '2024',
  },
  {
    name: 'Imran Hossain',
    university: 'TU Munich',
    country: 'Germany',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80',
    flag: '🇩🇪',
    quote: 'Studying engineering in Germany was my dream. Global Education\'s expertise in European admissions is unmatched.',
    program: 'Mechanical Engineering',
    year: '2023',
  },
];

export default function SuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % stories.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);

  return (
    <section id="success" className="py-20 bg-gradient-to-br from-[#070a37] via-[#19276b] to-[#0c23af] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1920&q=80')] bg-cover bg-center blur-sm" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-white/10 text-[#ffca08] font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Success Stories
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Our Students, Our Pride
          </h2>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto text-lg">
            Real stories from students who achieved their dreams with our guidance
          </p>
        </motion.div>

        {/* Success Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=400&q=80',
            'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=400&q=80',
            'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=400&q=80',
            'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&q=80',
          ].map((img, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative rounded-2xl overflow-hidden group"
            >
              <img src={img} alt="Success" className="w-full h-48 md:h-64 object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#070a37]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Testimonial Slider */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3 }}
              className="bg-white/10 backdrop-blur-xl rounded-3xl p-8 md:p-12 border border-white/20"
            >
              <div className="flex flex-col md:flex-row gap-8 items-center">
                {/* Image */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <img
                      src={stories[currentIndex].image}
                      alt={stories[currentIndex].name}
                      className="w-32 h-32 md:w-40 md:h-40 rounded-full object-cover border-4 border-white/30"
                    />
                    <div className="absolute -bottom-2 -right-2 text-4xl">
                      {stories[currentIndex].flag}
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 text-center md:text-left">
                  <Quote className="text-[#ffca08] mb-4 mx-auto md:mx-0" size={40} />
                  <p className="text-white/90 text-lg md:text-xl italic mb-6">
                    "{stories[currentIndex].quote}"
                  </p>
                  <div className="flex items-center gap-1 justify-center md:justify-start mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={18} className="text-[#ffca08]" fill="#ffca08" />
                    ))}
                  </div>
                  <h4 className="text-white font-bold text-xl">{stories[currentIndex].name}</h4>
                  <p className="text-[#ffca08]">{stories[currentIndex].university}</p>
                  <p className="text-white/60 text-sm mt-1">
                    {stories[currentIndex].program} • {stories[currentIndex].year}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex justify-center gap-4 mt-8">
            <motion.button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronLeft size={24} />
            </motion.button>
            <div className="flex items-center gap-2">
              {stories.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentIndex ? 'w-8 bg-[#ffca08]' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
            <motion.button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <ChevronRight size={24} />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}