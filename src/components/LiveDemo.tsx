import React, { useState, useEffect } from 'react';
import { Search, Zap, Mail, Phone, Linkedin, Building, Star, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LiveDemo() {
  const [currentStep, setCurrentStep] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);

  const sampleLeads = [
    {
      id: 1,
      company: "TechFlow Solutions",
      contact: "Sarah Chen",
      title: "VP of Engineering",
      email: "sarah.chen@techflow.com",
      phone: "+1 (555) 123-4567",
      score: 92,
      status: "High Fit",
      avatar: "SC",
      companyLogo: "TF"
    },
    {
      id: 2,
      company: "InnovateLabs",
      contact: "Marcus Rodriguez",
      title: "Head of Product",
      email: "m.rodriguez@innovatelabs.io",
      phone: "+1 (555) 987-6543",
      score: 88,
      status: "High Fit",
      avatar: "MR",
      companyLogo: "IL"
    },
    {
      id: 3,
      company: "DataSync Corp",
      contact: "Emily Watson",
      title: "Engineering Manager",
      email: "emily.watson@datasync.com",
      phone: "+1 (555) 456-7890",
      score: 85,
      status: "Medium Fit",
      avatar: "EW",
      companyLogo: "DS"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      if (currentStep < 3) {
        if (currentStep === 1) {
          setIsProcessing(true);
          setTimeout(() => {
            setIsProcessing(false);
            setCurrentStep(2);
          }, 2000);
        } else {
          setCurrentStep(prev => prev + 1);
        }
      } else {
        setCurrentStep(0);
      }
    }, currentStep === 1 ? 3000 : 4000);

    return () => clearInterval(timer);
  }, [currentStep]);

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-indigo-950 mb-4">
            See MarkAssist in Action
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Watch how natural language transforms into qualified leads in real-time
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <motion.div 
            className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            {/* Demo Header */}
            <div className="bg-gradient-to-r from-indigo-950 to-blue-900 px-8 py-6">
              <div className="flex items-center space-x-4">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                </div>
                <div className="text-white font-medium">MarkAssist Dashboard</div>
              </div>
            </div>

            {/* Demo Content */}
            <div className="p-8">
              <AnimatePresence mode="wait">
                {currentStep === 0 && (
                  <motion.div
                    key="input"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center space-x-3 mb-6">
                      <Search className="w-6 h-6 text-indigo-600" />
                      <h3 className="text-xl font-semibold text-indigo-950">Describe Your Product</h3>
                    </div>
                    
                    <div className="relative">
                      <textarea
                        className="w-full h-32 p-6 border-2 border-indigo-200 rounded-xl focus:border-indigo-500 focus:outline-none resize-none text-lg"
                        placeholder="Enter your product description..."
                        value="AI-powered project management platform that helps remote teams collaborate more effectively with automated task assignment and real-time progress tracking"
                        readOnly
                      />
                      <motion.button
                        className="absolute bottom-4 right-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transition-all duration-200"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Find Leads
                        <ArrowRight className="ml-2 w-4 h-4 inline" />
                      </motion.button>
                    </div>
                  </motion.div>
                )}

                {currentStep === 1 && (
                  <motion.div
                    key="processing"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="text-center py-16"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="w-16 h-16 mx-auto mb-6"
                    >
                      <Zap className="w-16 h-16 text-blue-500" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-indigo-950 mb-4">AI Processing Your Request</h3>
                    <div className="space-y-2 text-gray-600">
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        🔍 Analyzing product description...
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                      >
                        🎯 Matching companies and contacts...
                      </motion.p>
                      <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.5 }}
                      >
                        ⚡ Enriching lead data...
                      </motion.p>
                    </div>
                  </motion.div>
                )}

                {currentStep >= 2 && (
                  <motion.div
                    key="results"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-6"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-3">
                        <Star className="w-6 h-6 text-green-500" />
                        <h3 className="text-xl font-semibold text-indigo-950">
                          {sampleLeads.length} Qualified Leads Found
                        </h3>
                      </div>
                      <div className="text-sm text-gray-500">
                        Processed in 2.3 seconds
                      </div>
                    </div>

                    <div className="space-y-4">
                      {sampleLeads.map((lead, index) => (
                        <motion.div
                          key={lead.id}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.2 }}
                          className="bg-gradient-to-r from-white to-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4">
                              <div className="flex space-x-2">
                                <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold">
                                  {lead.avatar}
                                </div>
                                <div className="w-12 h-12 bg-gradient-to-r from-gray-600 to-gray-700 rounded-lg flex items-center justify-center text-white font-bold text-sm">
                                  {lead.companyLogo}
                                </div>
                              </div>
                              
                              <div>
                                <div className="font-semibold text-indigo-950">{lead.contact}</div>
                                <div className="text-gray-600">{lead.title}</div>
                                <div className="text-sm text-gray-500 flex items-center space-x-1">
                                  <Building className="w-3 h-3" />
                                  <span>{lead.company}</span>
                                </div>
                              </div>
                            </div>
                            
                            <div className="text-right">
                              <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                                lead.score >= 90 ? 'bg-green-100 text-green-800' :
                                lead.score >= 80 ? 'bg-blue-100 text-blue-800' :
                                'bg-yellow-100 text-yellow-800'
                              }`}>
                                {lead.status} • {lead.score}%
                              </div>
                              <div className="flex items-center space-x-2 mt-2 text-gray-400">
                                <Mail className="w-4 h-4" />
                                <Phone className="w-4 h-4" />
                                <Linkedin className="w-4 h-4" />
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="text-center pt-6"
                    >
                      <button className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105">
                        Export to CRM
                      </button>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}