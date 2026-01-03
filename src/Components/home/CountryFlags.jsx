import React from 'react';
import { motion } from 'framer-motion';

const countries = [
  { name: 'USA', flag: '🇺🇸', universities: '1000+' },
  { name: 'UK', flag: '🇬🇧', universities: '160+' },
  { name: 'Canada', flag: '🇨🇦', universities: '100+' },
  { name: 'Australia', flag: '🇦🇺', universities: '43+' },
  { name: 'Germany', flag: '🇩🇪', universities: '400+' },
  { name: 'Japan', flag: '🇯🇵', universities: '780+' },
  { name: 'Sweden', flag: '🇸🇪', universities: '50+' },
  { name: 'Netherlands', flag: '🇳🇱', universities: '80+' },
  { name: 'France', flag: '🇫🇷', universities: '250+' },
  { name: 'Italy', flag: '🇮🇹', universities: '90+' },
  { name: 'New Zealand', flag: '🇳🇿', universities: '30+' },
  { name: 'Singapore', flag: '🇸🇬', universities: '34+' },
];

export default function CountryFlags() {
  return (
    <section className="bg-[#070a37] py-6">
      <div className="max-w-full">
        {/* Scrolling Banner - At Top */}
        <div className="overflow-hidden">
          <motion.div
            className="flex gap-12"
            animate={{ x: [0, -2000] }}
            transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          >
            {[...countries, ...countries, ...countries].map((country, index) => (
              <div key={index} className="flex items-center gap-3 text-white whitespace-nowrap">
                <span className="text-4xl">{country.flag}</span>
                <div>
                  <span className="font-bold text-lg">{country.name}</span>
                  <span className="text-[#ffca08] text-sm ml-2">{country.universities}</span>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}