import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle, Clock, ArrowRight, Facebook, Instagram, Linkedin, Youtube, Twitter } from 'lucide-react';

const contactMethods = [
  {
    icon: Phone,
    title: 'Call Us',
    description: 'Speak directly with our experts',
    value: '+880 1234 567 890',
    action: 'tel:+8801234567890',
    color: '#ea232d',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    description: 'Chat with us instantly',
    value: '+880 1234 567 890',
    action: 'https://wa.me/8801234567890',
    color: '#47c47a',
  },
  {
    icon: Mail,
    title: 'Email Us',
    description: 'Get detailed responses',
    value: 'info@globaleducation.com',
    action: 'mailto:info@globaleducation.com',
    color: '#0c23af',
  },
];

const socialLinks = [
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook', color: '#1877F2' },
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram', color: '#E4405F' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn', color: '#0A66C2' },
  { icon: Youtube, href: 'https://youtube.com', label: 'YouTube', color: '#FF0000' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter', color: '#1DA1F2' },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-[#ea232d]/10 text-[#ea232d] font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Contact Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#070a37]">
            Let's Start Your <span className="text-[#ea232d]">Journey</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Choose your preferred way to reach out to us
          </p>
        </motion.div>

        {/* Contact Methods */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {contactMethods.map((method, index) => (
            <motion.a
              key={method.title}
              href={method.action}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 text-center"
            >
              {/* Icon */}
              <div 
                className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${method.color}15` }}
              >
                <method.icon size={36} style={{ color: method.color }} />
              </div>

              <h3 className="text-xl font-bold text-[#070a37] mb-2">{method.title}</h3>
              <p className="text-gray-500 text-sm mb-3">{method.description}</p>
              <p className="font-semibold" style={{ color: method.color }}>{method.value}</p>

              {/* Hover Arrow */}
              <div className="mt-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-sm font-medium" style={{ color: method.color }}>Connect Now</span>
                <ArrowRight size={16} style={{ color: method.color }} />
              </div>
            </motion.a>
          ))}
        </div>

        {/* Social Media Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-[#070a37] to-[#19276b] rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Follow Us on Social Media
              </h3>
              <p className="text-white/70 mb-6">
                Stay updated with the latest news, success stories, and tips for studying abroad. 
                Join our community of aspiring global scholars!
              </p>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <Clock size={16} />
                <span>We respond within 24 hours</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center md:justify-end gap-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, y: -5 }}
                  className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 group"
                  style={{ backgroundColor: `${social.color}20` }}
                >
                  <social.icon 
                    size={24} 
                    className="transition-colors" 
                    style={{ color: social.color }}
                  />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Social Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10 pt-10 border-t border-white/10">
            {[
              { platform: 'Facebook', followers: '50K+', color: '#1877F2' },
              { platform: 'Instagram', followers: '25K+', color: '#E4405F' },
              { platform: 'YouTube', followers: '10K+', color: '#FF0000' },
              { platform: 'LinkedIn', followers: '5K+', color: '#0A66C2' },
            ].map((stat, index) => (
              <motion.div
                key={stat.platform}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-2xl font-bold" style={{ color: stat.color }}>
                  {stat.followers}
                </div>
                <div className="text-white/60 text-sm">{stat.platform} Followers</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}