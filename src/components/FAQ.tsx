import React, { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How does MarkAssist understand my product?",
      answer: "MarkAssist uses advanced Large Language Models (LLMs) and semantic search to understand your product description contextually. Instead of relying on keywords, our AI analyzes the meaning, use cases, and target market implied in your natural language description to find the best-fit leads."
    },
    {
      question: "What data sources are used for lead enrichment?",
      answer: "We integrate with premium data providers including LinkedIn Sales Navigator, ZoomInfo, Apollo, and other verified databases to enrich leads with accurate contact information, company details, and social profiles. All data is sourced ethically and in compliance with privacy regulations."
    },
    {
      question: "Can I export leads to my CRM?",
      answer: "Absolutely! MarkAssist integrates with popular CRMs like Salesforce, HubSpot, Pipedrive, and others. You can also export leads as CSV files or use our API to connect with custom systems. All exports include lead scores, contact data, and company insights."
    },
    {
      question: "Is my data secure?",
      answer: "Yes, security is our top priority. MarkAssist is SOC 2 compliant with end-to-end encryption for all data transmission and storage. We never share your product information or leads with third parties, and you maintain full ownership of your data."
    },
    {
      question: "How accurate are the lead scores?",
      answer: "Our AI-powered lead scoring typically achieves 85-90% accuracy in identifying high-fit prospects. The system continuously learns from your feedback and interactions to improve scoring over time. You can also customize scoring criteria to match your specific requirements."
    },
    {
      question: "What happens after my free trial ends?",
      answer: "After your 14-day free trial, you can choose to upgrade to a paid plan or continue using the free tier with limited features. No credit card is required for the trial, and there are no automatic charges. You keep access to all leads discovered during the trial period."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-r from-indigo-50/50 to-blue-50/50 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-gradient-to-l from-cyan-50/50 to-indigo-50/50 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <motion.div
            className="inline-flex items-center space-x-2 bg-indigo-50 rounded-full px-4 py-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <HelpCircle className="w-5 h-5 text-indigo-600" />
            <span className="text-indigo-800 font-medium">Got Questions?</span>
          </motion.div>
          
          <h2 className="text-3xl lg:text-5xl font-bold text-indigo-950 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-gray-600">
            Everything you need to know about MarkAssist
          </p>
        </motion.div>
        
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index} 
              className="border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <motion.button
                className="w-full px-8 py-6 text-left bg-white hover:bg-gray-50 transition-colors duration-200 flex items-center justify-between group"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                whileHover={{ backgroundColor: "rgba(249, 250, 251, 1)" }}
              >
                <span className="text-lg font-semibold text-indigo-950 pr-8 group-hover:text-indigo-800 transition-colors">
                  {faq.question}
                </span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0"
                >
                  <ChevronDown className="w-6 h-6 text-gray-400 group-hover:text-indigo-600 transition-colors" />
                </motion.div>
              </motion.button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <motion.div 
                      className="px-8 pb-6 bg-gradient-to-r from-gray-50 to-indigo-50/30"
                      initial={{ y: -10 }}
                      animate={{ y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <p className="text-gray-700 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Contact Support */}
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
            <h3 className="text-xl font-bold text-indigo-950 mb-4">
              Still have questions?
            </h3>
            <p className="text-gray-600 mb-6">
              Our team is here to help you get the most out of MarkAssist
            </p>
            <motion.button
              className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Support
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}