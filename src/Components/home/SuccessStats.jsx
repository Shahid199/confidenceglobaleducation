import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Users, GraduationCap, Globe, Award, TrendingUp, CheckCircle } from 'lucide-react';

const stats = [
  { icon: Users, number: 5000, suffix: '+', label: 'Students Placed', color: '#ea232d' },
  { icon: GraduationCap, number: 98, suffix: '%', label: 'Success Rate', color: '#47c47a' },
  { icon: Globe, number: 15, suffix: '+', label: 'Countries', color: '#0c23af' },
  { icon: Award, number: 500, suffix: '+', label: 'Scholarships', color: '#ffca08' },
  { icon: TrendingUp, number: 50, suffix: 'M+', label: 'BDT Scholarships', color: '#7d57c2' },
  { icon: CheckCircle, number: 100, suffix: '%', label: 'Visa Success', color: '#6599ff' },
];

function Counter({ target, suffix }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      const duration = 2000;
      const steps = 60;
      const increment = target / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
          setCount(target);
          clearInterval(timer);
        } else {
          setCount(Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function SuccessStats() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23070a37' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-[#47c47a]/20 text-[#47c47a] font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Our Track Record
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#070a37]">
            Numbers That <span className="text-[#ea232d]">Speak</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Our achievements reflect our commitment to student success
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="relative group"
            >
              <div className="bg-white rounded-3xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 text-center h-full">
                {/* Icon */}
                <div 
                  className="w-14 h-14 mx-auto rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: `${stat.color}15` }}
                >
                  <stat.icon size={28} style={{ color: stat.color }} />
                </div>

                {/* Number */}
                <div className="text-3xl md:text-4xl font-bold text-[#070a37]">
                  <Counter target={stat.number} suffix={stat.suffix} />
                </div>

                {/* Label */}
                <p className="text-gray-600 text-sm mt-2">{stat.label}</p>

                {/* Decorative Line */}
                <div 
                  className="w-12 h-1 mx-auto rounded-full mt-4 opacity-50"
                  style={{ backgroundColor: stat.color }}
                />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Admission Ratio Visual */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-gradient-to-r from-[#070a37] to-[#19276b] rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Admission Success by Country
              </h3>
              <p className="text-white/70 mb-6">
                Our specialized approach ensures high success rates across all popular destinations
              </p>
            </div>
            <div className="space-y-4">
              {[
                { country: 'USA', percent: 96, flag: '🇺🇸' },
                { country: 'Canada', percent: 98, flag: '🇨🇦' },
                { country: 'UK', percent: 95, flag: '🇬🇧' },
                { country: 'Australia', percent: 97, flag: '🇦🇺' },
                { country: 'Germany', percent: 94, flag: '🇩🇪' },
              ].map((item, index) => (
                <motion.div
                  key={item.country}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-white flex items-center gap-2">
                      <span className="text-xl">{item.flag}</span>
                      {item.country}
                    </span>
                    <span className="text-[#ffca08] font-bold">{item.percent}%</span>
                  </div>
                  <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#ffca08] to-[#e8a10b]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percent}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}