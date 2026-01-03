import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How do I start my application process?',
    answer: 'Simply book a free consultation with our experts. We\'ll assess your profile, discuss your goals, and create a personalized roadmap for your international education journey. Our team will guide you through every step.',
  },
  {
    question: 'What are the costs involved in your services?',
    answer: 'Our service packages vary based on your needs. We offer flexible payment options and transparent pricing. The initial consultation is completely free, where we\'ll provide a detailed breakdown of costs.',
  },
  {
    question: 'How long does the entire process take?',
    answer: 'The timeline varies by country and intake. Generally, we recommend starting 8-12 months before your intended start date. For some countries like Germany, you might need up to 18 months for proper preparation.',
  },
  {
    question: 'Do you guarantee admission?',
    answer: 'While we cannot guarantee admission (no ethical consultancy can), our 98% success rate speaks for itself. We carefully evaluate your profile and only recommend universities where you have strong chances.',
  },
  {
    question: 'Can you help with scholarships?',
    answer: 'Absolutely! Scholarship hunting is one of our core services. We have helped students secure over 50 million BDT in scholarships. Our team knows exactly which scholarships suit your profile.',
  },
  {
    question: 'What if my visa gets rejected?',
    answer: 'Our visa success rate is nearly 100%. In rare cases of rejection, we analyze the reason, work on strengthening your application, and reapply. We support you until you achieve your goal.',
  },
  {
    question: 'Do you provide support after I reach my destination?',
    answer: 'Yes! Our support continues even after you land. From airport pickup arrangements to accommodation settling, we ensure you have a smooth transition. Our alumni network also provides local guidance.',
  },
  {
    question: 'Which countries do you specialize in?',
    answer: 'We have expertise in USA, UK, Canada, Australia, Germany, Japan, and 10+ other countries. Each destination has dedicated counselors with in-depth knowledge of that country\'s education system.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block bg-[#7d57c2]/20 text-[#7d57c2] font-semibold text-sm uppercase tracking-wider px-4 py-2 rounded-full mb-4">
            Got Questions?
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#070a37]">
            Frequently Asked <span className="text-[#ea232d]">Questions</span>
          </h2>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-lg">
            Find answers to common questions about our services and process
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
            >
              <div
                className={`rounded-2xl border-2 transition-all duration-300 overflow-hidden ${
                  openIndex === index
                    ? 'border-[#0c23af] bg-[#e0ebfe]/30 shadow-lg'
                    : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                      openIndex === index ? 'bg-[#0c23af] text-white' : 'bg-gray-100 text-gray-500'
                    }`}>
                      <HelpCircle size={20} />
                    </div>
                    <span className={`font-semibold text-lg ${
                      openIndex === index ? 'text-[#0c23af]' : 'text-[#070a37]'
                    }`}>
                      {faq.question}
                    </span>
                  </div>
                  <motion.div
                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown size={24} className={openIndex === index ? 'text-[#0c23af]' : 'text-gray-400'} />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {openIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 pb-5 pl-20">
                        <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Still Have Questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center bg-gradient-to-r from-[#ea232d] to-[#cf2034] rounded-3xl p-8"
        >
          <MessageCircle className="w-12 h-12 mx-auto text-white/80 mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">Still Have Questions?</h3>
          <p className="text-white/80 mb-6">Our expert counselors are ready to help you</p>
          <motion.button
            className="bg-white text-[#ea232d] px-8 py-3 rounded-full font-semibold hover:shadow-xl transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Talk to an Expert
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}