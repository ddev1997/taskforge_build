import React from 'react';
import { Brain, Mail, Server, Link, MessageCircle, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Features() {
  const features = [
    {
      icon: Brain,
      title: "Semantic Lead Discovery",
      description: "Advanced LLMs understand product-market fit beyond keywords",
      delay: 0.1
    },
    {
      icon: Mail,
      title: "Contact Enrichment APIs",
      description: "Premium data sources for verified emails and phone numbers",
      delay: 0.2
    },
    {
      icon: Server,
      title: "MongoDB Lead Management",
      description: "Scalable database with advanced querying and analytics",
      delay: 0.3
    },
    {
      icon: Link,
      title: "CRM Integrations",
      description: "Connect with Salesforce, HubSpot, and other popular CRMs",
      delay: 0.4
    },
    {
      icon: MessageCircle,
      title: "Email & Slack Alerts",
      description: "Real-time notifications when high-fit leads are discovered",
      delay: 0.5
    },
    {
      icon: Shield,
      title: "Enterprise Security",
      description: "SOC 2 compliant with end-to-end encryption",
      delay: 0.6
    }
  ];

  return (
    <section id="features" className="py-20 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-r from-indigo-50/50 to-blue-50/50"></div>
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-100/30 to-indigo-100/30 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-indigo-950 mb-4">
            Feature Highlights
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Built on cutting-edge AI technology with enterprise-grade reliability and security
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: feature.delay, duration: 0.6 }}
            >
              <motion.div 
                className="text-center p-8 rounded-2xl hover:bg-gradient-to-br hover:from-indigo-50 hover:to-blue-50 transition-all duration-300 border border-transparent hover:border-indigo-100 relative overflow-hidden"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ scale: 0, rotate: 45 }}
                  whileHover={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5 }}
                />
                
                <motion.div 
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-indigo-100 to-blue-100 group-hover:from-indigo-200 group-hover:to-blue-200 mb-6 transition-all duration-300 relative z-10"
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon className="w-8 h-8 text-indigo-600" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-indigo-950 mb-4 relative z-10">
                  {feature.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed relative z-10">
                  {feature.description}
                </p>

                {/* Floating elements */}
                <motion.div
                  className="absolute top-2 right-2 w-1 h-1 bg-indigo-400 rounded-full opacity-60"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                  transition={{ repeat: Infinity, duration: 2, delay: index * 0.2 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <motion.div 
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-indigo-50 to-blue-50 rounded-full px-6 py-3 border border-indigo-100"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Brain className="w-5 h-5 text-indigo-600" />
            </motion.div>
            <span className="text-indigo-800 font-medium">Turn data noise into deal-ready insights with AI-powered targeting</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}