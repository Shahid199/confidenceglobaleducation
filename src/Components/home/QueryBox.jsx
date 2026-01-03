import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, User, Mail, Phone, MessageSquare, GraduationCap, Globe, CheckCircle } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function QueryBox() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="py-20 bg-gradient-to-br from-[#e0ebfe] via-white to-[#e0ebfe]/50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block bg-[#0c23af] text-white font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
              Get in Touch
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#070a37] mb-4">
              Have a Question? <br />
              <span className="text-[#ea232d]">We're Here to Help!</span>
            </h2>
            <p className="text-gray-600 mb-8 text-lg">
              Fill out the form and our expert counselors will get back to you within 24 hours 
              with personalized guidance for your international education journey.
            </p>

            {/* Features */}
            <div className="space-y-4">
              {[
                { icon: GraduationCap, text: 'Free consultation with expert counselors' },
                { icon: Globe, text: 'Guidance for 15+ study destinations' },
                { icon: CheckCircle, text: 'Personalized admission strategy' },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 bg-[#47c47a]/20 rounded-xl flex items-center justify-center">
                    <item.icon size={20} className="text-[#47c47a]" />
                  </div>
                  <span className="text-gray-700">{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Query Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-100">
              {submitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 mx-auto bg-[#47c47a]/20 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle size={40} className="text-[#47c47a]" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#070a37] mb-2">Thank You!</h3>
                  <p className="text-gray-600">We'll get back to you within 24 hours.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                      <div className="relative">
                        <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <Input
                          placeholder="Your name"
                          className="pl-12 h-12 rounded-xl border-gray-200 focus:border-[#0c23af] focus:ring-[#0c23af]"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <div className="relative">
                        <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <Input
                          type="email"
                          placeholder="your@email.com"
                          className="pl-12 h-12 rounded-xl border-gray-200 focus:border-[#0c23af] focus:ring-[#0c23af]"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Phone</label>
                      <div className="relative">
                        <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                        <Input
                          placeholder="+880 1XXX XXX XXX"
                          className="pl-12 h-12 rounded-xl border-gray-200 focus:border-[#0c23af] focus:ring-[#0c23af]"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Preferred Country</label>
                      <Select value={formData.country} onValueChange={(value) => setFormData({ ...formData, country: value })}>
                        <SelectTrigger className="h-12 rounded-xl border-gray-200">
                          <SelectValue placeholder="Select country" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="usa">🇺🇸 USA</SelectItem>
                          <SelectItem value="uk">🇬🇧 UK</SelectItem>
                          <SelectItem value="canada">🇨🇦 Canada</SelectItem>
                          <SelectItem value="australia">🇦🇺 Australia</SelectItem>
                          <SelectItem value="germany">🇩🇪 Germany</SelectItem>
                          <SelectItem value="japan">🇯🇵 Japan</SelectItem>
                          <SelectItem value="other">🌍 Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Your Message</label>
                    <div className="relative">
                      <MessageSquare size={18} className="absolute left-4 top-4 text-gray-400" />
                      <Textarea
                        placeholder="Tell us about your goals..."
                        className="pl-12 min-h-[120px] rounded-xl border-gray-200 focus:border-[#0c23af] focus:ring-[#0c23af]"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <motion.button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#ea232d] to-[#cf2034] text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-red-500/30 transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message
                    <Send size={18} />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}