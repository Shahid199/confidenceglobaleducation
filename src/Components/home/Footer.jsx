import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, Phone, Mail, Clock, 
  Facebook, Instagram, Linkedin, Youtube, Twitter,
  ChevronRight, Send, Heart
} from 'lucide-react';
import { Input } from "@/components/ui/input";

const footerLinks = {
  services: [
    'University Selection',
    'Application Support',
    'Visa Assistance',
    'Test Preparation',
    'Scholarship Guidance',
    'Career Counseling',
  ],
  destinations: [
    '🇺🇸 USA',
    '🇬🇧 UK',
    '🇨🇦 Canada',
    '🇦🇺 Australia',
    '🇩🇪 Germany',
    '🇯🇵 Japan',
  ],
  company: [
    'About Us',
    'Our Team',
    'Success Stories',
    'Blog',
    'Careers',
    'Contact Us',
  ],
};

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com', color: '#1877F2' },
  { icon: Instagram, href: 'https://instagram.com', color: '#E4405F' },
  { icon: Linkedin, href: 'https://linkedin.com', color: '#0A66C2' },
  { icon: Youtube, href: 'https://youtube.com', color: '#FF0000' },
  { icon: Twitter, href: 'https://twitter.com', color: '#1DA1F2' },
];

export default function Footer() {
  return (
    <footer className="bg-[#070a37] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Subscribe to Our Newsletter
              </h3>
              <p className="text-white/70">
                Get the latest updates on scholarships, admission tips, and more!
              </p>
            </div>
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="pl-12 h-14 bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-xl focus:border-[#ffca08]"
                />
              </div>
              <motion.button
                className="bg-gradient-to-r from-[#ea232d] to-[#cf2034] px-8 h-14 rounded-xl font-semibold flex items-center gap-2 hover:shadow-lg hover:shadow-red-500/30 transition-all"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Subscribe
                <Send size={18} />
              </motion.button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 lg:gap-12">
          {/* Logo & About */}
          <div className="col-span-2">
            <div className="h-24 mb-6">
              <svg className="h-full w-auto" viewBox="0 0 902.54 768" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'drop-shadow(0 2px 8px rgba(255,255,255,0.2))' }}>
                <defs>
                  <style>{`.footer-st0{fill:#ffffff;}.footer-st1{fill:#cf2034;}.footer-st2{fill:#ea232d;}`}</style>
                </defs>
                <g>
                  <g>
                    <g>
                      <path className="footer-st0" d="M492.88,347.86c-6.08,0-9.85-3.98-9.85-10.53s3.52-10.5,9.8-10.5c3.21,0,5.95,1.21,8.01,3.62l5.19-5.62c-3.62-3.73-8.01-5.46-13.37-5.46-10.4,0-18.27,7.11-18.27,17.96s7.81,17.98,18.27,17.98c4.94,0,9.85-1.65,12.91-4.35v-9.43l-.41-.06c-3.05,3.73-6.94,6.39-12.3,6.39Z"/>
                      <path className="footer-st0" d="M528.12,319.37c-10.83,0-18.85,7.5-18.85,17.92s8.01,18.02,18.85,18.02,18.87-7.56,18.87-18.02-8.05-17.92-18.87-17.92ZM528.12,347.9c-6.28,0-10.11-4.63-10.11-10.61s3.83-10.52,10.11-10.52,10.09,4.59,10.09,10.52-3.77,10.61-10.09,10.61Z"/>
                      <path className="footer-st0" d="M575.49,319.99v20.37l-16.95-20.37h-6.53v34.71h8.32v-20.89l17.36,20.89h6.12v-34.71h-8.32Z"/>
                      <path className="footer-st0" d="M613.99,327.55v-7.56h-23.67v34.71h8.36v-12.4h14.29v-7.04h-14.29v-7.7h15.3Z"/>
                      <path className="footer-st0" d="M619.43,319.99v34.71h8.26v-34.71h-8.26Z"/>
                      <path className="footer-st0" d="M648.33,319.99h-14.19v34.71h14.19c11.53,0,19.28-6.84,19.28-17.4s-7.75-17.3-19.28-17.3ZM648.37,346.93h-5.87v-19.18h5.87c6.32,0,10.46,3.46,10.46,9.54s-4.14,9.64-10.46,9.64Z"/>
                      <path className="footer-st0" d="M680.99,347.44v-6.74h15.01v-7h-15.01v-6.47h15.84v-7.25h-24.2v34.71h24.55v-7.25h-16.19Z"/>
                      <path className="footer-st0" d="M726.08,319.99v20.37l-16.95-20.37h-6.53v34.71h8.32v-20.89l17.36,20.89h6.12v-34.71h-8.32Z"/>
                      <path className="footer-st0" d="M757.94,347.86c-6.08,0-9.85-3.98-9.85-10.53s3.52-10.5,9.8-10.5c3.21,0,5.97,1.21,8.01,3.62l5.21-5.62c-3.62-3.73-8.01-5.46-13.39-5.46-10.4,0-18.27,7.11-18.27,17.96s7.81,17.98,18.27,17.98c4.96,0,9.87-1.65,12.91-4.35v-9.43l-.41-.06c-3.05,3.73-6.94,6.39-12.3,6.39Z"/>
                      <path className="footer-st0" d="M784.62,347.44v-6.74h15v-7h-15v-6.47h15.82v-7.25h-24.2v34.71h24.55v-7.25h-16.17Z"/>
                    </g>
                    <g>
                      <path className="footer-st0" d="M482.7,442.4v-6.76h15v-6.98h-15v-6.49h15.82v-7.25h-24.2v34.71h24.55v-7.23h-16.17Z"/>
                      <path className="footer-st0" d="M518.5,414.92h-14.19v34.71h14.19c11.53,0,19.28-6.84,19.28-17.4s-7.74-17.3-19.28-17.3ZM518.54,441.88h-5.87v-19.2h5.87c6.32,0,10.46,3.46,10.46,9.54s-4.14,9.66-10.46,9.66Z"/>
                      <path className="footer-st0" d="M564.7,414.92v20.47c0,4.59-1.94,7.46-6.94,7.46s-6.98-2.97-6.98-7.46v-20.47h-8.28v20.78c0,9.08,5.66,14.54,15.26,14.54s15.26-5.31,15.26-14.54v-20.78h-8.32Z"/>
                      <path className="footer-st0" d="M596.21,442.79c-6.08,0-9.85-3.98-9.85-10.5s3.52-10.53,9.78-10.53c3.21,0,5.97,1.24,8.01,3.63l5.21-5.6c-3.62-3.73-8.01-5.46-13.37-5.46-10.42,0-18.27,7.09-18.27,17.96s7.81,17.96,18.27,17.96c4.94,0,9.85-1.63,12.91-4.33v-9.45l-.41-.04c-3.07,3.73-6.94,6.36-12.3,6.36Z"/>
                      <path className="footer-st0" d="M632.88,414.72h-6.53l-14.6,34.91h8.94l2.59-7.23h12.36l2.6,7.23h9.29l-14.65-34.91ZM625.42,435.74l4.08-11.23,3.99,11.23h-8.07Z"/>
                      <path className="footer-st0" d="M643.55,414.92v7.66h11.04v27.04h8.26v-27.04h11.02v-7.66h-30.32Z"/>
                      <path className="footer-st0" d="M677.76,414.92v34.71h8.28v-34.71h-8.28Z"/>
                      <path className="footer-st0" d="M709.93,414.32c-10.81,0-18.83,7.5-18.83,17.9s8.01,18.02,18.83,18.02,18.89-7.56,18.89-18.02-8.07-17.9-18.89-17.9ZM709.93,442.85c-6.28,0-10.11-4.65-10.11-10.63s3.83-10.5,10.11-10.5,10.11,4.59,10.11,10.5-3.79,10.63-10.11,10.63Z"/>
                      <path className="footer-st0" d="M757.31,414.92v20.37l-16.93-20.37h-6.53v34.71h8.3v-20.87l17.36,20.87h6.12v-34.71h-8.32Z"/>
                    </g>
                    <g>
                      <path className="footer-st0" d="M492.32,383.28v6.32h6.74v3.98c-1.48,1.24-3.73,1.79-6.14,1.79-6.22,0-9.85-4.33-9.85-10.67s3.58-10.67,9.8-10.67c3.21,0,5.56.97,7.6,3.32l5.31-5.29c-3.48-3.69-7.7-5.31-13.06-5.31-10.42,0-18.29,7.15-18.29,17.96s8.07,17.98,18.23,17.98c5.42,0,10.92-1.89,14.44-5.83v-13.57h-14.79Z"/>
                      <path className="footer-st0" d="M521.94,394.41v-27.04h-8.38v34.71h23.89v-7.66h-15.51Z"/>
                      <path className="footer-st0" d="M603.42,383.02c3.69-1.26,5.66-4.39,5.66-7.44,0-5.07-3.98-8.22-11.99-8.22h-14.71v34.71h15.74c7.54,0,12.24-4.08,12.24-10.52,0-3.73-2.25-6.98-6.94-8.53ZM590.78,374.41h5.46c2.86,0,4.24,1.11,4.24,3.21s-1.54,3.25-4.24,3.25h-5.46v-6.47ZM597.41,395.02h-6.63v-8.01h6.36c3.07,0,4.59,1.69,4.59,4.04s-1.52,3.98-4.32,3.98Z"/>
                      <path className="footer-st0" d="M633.31,367.16h-6.55l-14.58,34.91h8.92l2.61-7.25h12.34l2.62,7.25h9.29l-14.65-34.91ZM625.85,388.19l4.08-11.23,3.97,11.23h-8.05Z"/>
                      <path className="footer-st0" d="M660,394.41v-27.04h-8.36v34.71h23.89v-7.66h-15.53Z"/>
                    </g>
                  </g>
                  <path className="footer-st2" d="M558.5,365.73c-10.42,0-18.89,8.47-18.89,18.89s8.47,18.87,18.89,18.87,18.89-8.45,18.89-18.87-8.47-18.89-18.89-18.89ZM558.5,394.69c-5.58,0-10.11-4.49-10.11-10.07s4.53-10.11,10.11-10.11,10.09,4.51,10.09,10.11-4.51,10.07-10.09,10.07Z"/>
                </g>
                <g>
                  <path className="footer-st2" d="M263.56,468.41l-27.85-13.05c-.96-.45-2.07.25-2.07,1.32v38.41c0,1.08,1.14,1.79,2.11,1.3l27.7-14c1.19-.6,2.6-.6,3.79,0l27.7,14c.97.49,2.11-.21,2.11-1.3v-38.41c0-1.06-1.11-1.77-2.07-1.32l-27.85,13.05c-1.13.53-2.44.53-3.57,0Z"/>
                  <path className="footer-st2" d="M269.62,433.56c-1.4.84-2.99,1.26-4.78,1.26-2.88,0-5.21-1.01-6.98-3.01-1.79-2-2.68-4.68-2.68-8.01s.89-6.03,2.68-8.03c1.77-2,4.1-3.01,6.98-3.01,1.79,0,3.38.41,4.78,1.26,1.4.84,2.49,2.06,3.25,3.67h10.26c-1.09-4.16-3.25-7.44-6.49-9.85-3.25-2.39-7.15-3.6-11.7-3.6-3.71,0-7.02.84-9.95,2.49-2.94,1.65-5.23,3.98-6.86,6.94-1.65,2.97-2.45,6.34-2.45,10.13s.8,7.15,2.45,10.09c1.63,2.95,3.91,5.25,6.86,6.9,2.92,1.67,6.24,2.49,9.95,2.49,4.55,0,8.45-1.19,11.7-3.58,3.23-2.37,5.4-5.64,6.49-9.8h-10.26c-.76,1.61-1.85,2.82-3.25,3.67Z"/>
                  <path className="footer-st2" d="M418.02,367.96c-.35.7-1.06,1.1-1.79,1.1-.31,0-.62-.07-.91-.22l-41.03-20.76-10.83-5.48-93.19-47.16c-3.11-1.57-6.77-1.58-9.89-.02l-3.42,1.72s-.03.02-.05.02l-.18.09s-.01,0-.02,0l-126.05,63.24c-1.09.55-2.44,0-2.82-1.21-.3-.96.22-1.98,1.12-2.43l122.5-61.46,4.46-2.24,4.46-2.24c3.11-1.56,6.78-1.56,9.89.02l93.18,47.16,10.83,5.48,42.84,21.68c.99.5,1.39,1.71.89,2.7Z"/>
                  <path className="footer-st2" d="M416.23,388.12c-.31,0-.61-.07-.91-.22l-145.05-73.4c-3.11-1.57-6.78-1.58-9.89-.02l-129.71,65.08c-.99.5-2.2.1-2.7-.89-.5-.99-.1-2.2.89-2.7l131.52-65.99c3.11-1.56,6.78-1.56,9.89.02l146.85,74.32c.99.5,1.39,1.71.89,2.7-.35.7-1.06,1.1-1.79,1.1Z"/>
                  <path className="footer-st1" d="M219.75,289.21c0,6.76-3.03,13.24-8.15,17.57l-31.89-16,29.18-14.64c3.09-1.55,6.87-.29,8.42,2.79,1.62,3.24,2.44,6.7,2.44,10.28Z"/>
                  <path className="footer-st2" d="M255.93,297.42c-.31,0-.62-.07-.91-.22l-37.87-19.28c-.99-.5-1.38-1.71-.88-2.7.5-.99,1.71-1.38,2.7-.88l37.87,19.28c.99.5,1.38,1.71.88,2.7-.36.7-1.06,1.1-1.79,1.1Z"/>
                  <path className="footer-st1" d="M210.95,396.26c-1.79,2.86-2.78,6.21-2.78,9.71v34.44c0,1.75-1.84,2.89-3.41,2.11l-28.86-14.6,35.05-31.66Z"/>
                  <path className="footer-st2" d="M418.02,377.48c-.35.71-1.07,1.1-1.78,1.1-.32,0-.62-.08-.91-.22l-13.4-6.78-7.74-3.91-13.05-6.61-6.84-3.45-10.83-5.48-8.31-4.21-84.88-42.96c-3.11-1.57-6.76-1.58-9.88-.01l-129.71,65.08c-.99.5-2.21.1-2.7-.89-.5-1-.09-2.21.9-2.71l131.52-65.98c3.11-1.57,6.78-1.55,9.88.01l84.87,42.95,8.31,4.21,10.83,5.48,6.84,3.45,13.05,6.61,7.74,3.92,15.21,7.7c.99.5,1.39,1.71.89,2.7Z"/>
                  <polygon className="footer-st1" points="394.7 382.32 394.7 408.21 389.63 410.75 394.67 382.47 394.7 382.32"/>
                  <path className="footer-st2" d="M409.52,460.12h-22.92l4.84-9.37,2.45-5.12c.19-.4.29-.84.29-1.29v-5.65c-2.32-1.33-3.88-3.84-3.88-6.71s1.55-5.37,3.88-6.71v-62.09l7.74,3.92v58.17c1.73,1,3.03,2.63,3.59,4.6.01.05.03.12.04.18.06.24.12.49.15.73.01.09.03.17.04.26.04.31.06.62.06.92v.09c0,.3-.03.59-.06.89-.01.1-.03.19-.04.28-.04.24-.09.46-.14.69-.03.08-.04.15-.06.23-.18.63-.44,1.22-.76,1.77h-.01c-.68,1.16-1.64,2.12-2.81,2.8v5.58c0,.47.11.93.32,1.34l4.25,8.45,3.03,6.05Z"/>
                </g>
              </svg>
            </div>
            <p className="text-white/70 mb-6 leading-relaxed">
              Your trusted partner for international education. We've been helping Bangladeshi 
              students achieve their dreams of studying abroad for over 15 years.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-xl flex items-center justify-center transition-colors"
                  style={{ backgroundColor: `${social.color}20` }}
                >
                  <social.icon size={18} style={{ color: social.color }} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#ffca08]">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-white/70 hover:text-white flex items-center gap-2 group transition-colors">
                    <ChevronRight size={14} className="text-[#ea232d] group-hover:translate-x-1 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#ffca08]">Destinations</h4>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link, index) => (
                <li key={index}>
                  <a href="#" className="text-white/70 hover:text-white flex items-center gap-2 group transition-colors">
                    <ChevronRight size={14} className="text-[#ea232d] group-hover:translate-x-1 transition-transform" />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-6 text-[#ffca08]">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-[#ea232d] flex-shrink-0 mt-1" />
                <span className="text-white/70 text-sm">
                  House 42, Road 11, Block E<br />
                  Banani, Dhaka 1213
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#ea232d]" />
                <a href="tel:+8801234567890" className="text-white/70 hover:text-white text-sm transition-colors">
                  +880 1234 567 890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#ea232d]" />
                <a href="mailto:info@globaleducation.com" className="text-white/70 hover:text-white text-sm transition-colors">
                  info@globaleducation.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock size={18} className="text-[#ea232d]" />
                <span className="text-white/70 text-sm">
                  Sun - Thu: 10 AM - 7 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm text-center md:text-left">
              © {new Date().getFullYear()} Global Education Consulting Center. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="text-white/60 hover:text-white transition-colors">Cookie Policy</a>
            </div>
            <p className="text-white/60 text-sm flex items-center gap-1">
              Made with <Heart size={14} className="text-[#ea232d]" fill="#ea232d" /> in Bangladesh
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}