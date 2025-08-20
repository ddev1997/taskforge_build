import React from 'react';
import { Zap, Users, Database, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Benefits() {
  const benefits = [
    {
      icon: Zap,
      title: "No Filters, No Keywords",
      description: "Describe your product naturally. Our AI understands context and finds the perfect matches without complex setup.",
      color: "bg-gradient-to-br from-blue-500 to-blue-600",
      delay: 0.1
    },
    {
      icon: Users,
      title: "Autonomous Enrichment",
      description: "Automatically enriches leads with LinkedIn profiles, verified emails, and phone numbers from premium data sources.",
      color: "bg-gradient-to-br from-cyan-500 to-cyan-600",
      delay: 0.2
    },
    {
      icon: Database,
      title: "CRM-Ready Output",
      description: "Leads come pre-formatted with fit scores, contact details, and company insights ready for immediate import.",
      color: "bg-gradient-to-br from-indigo-500 to-indigo-600",
      delay: 0.3
    },
    {
      icon: TrendingUp,
      title: "Scales with Your GTM",
      description: "From startup to enterprise, MarkAssist grows with your go-to-market strategy and team size.",
      color: "bg-gradient-to-br from-purple-500 to-purple-600",
      delay: 0.4
    }
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-indigo-950 mb-4">
            Key Benefits
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stop wasting time on manual research and keyword guesswork. Let AI do the heavy lifting.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index} 
              className="group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: benefit.delay, duration: 0.6 }}
            >
              <motion.div 
                className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-white/20 relative overflow-hidden"
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-50/50 to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  initial={{ scale: 0, rotate: 180 }}
                  whileHover={{ scale: 1, rotate: 0 }}
                  transition={{ duration: 0.5 }}
                />
                
                <motion.div 
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${benefit.color} mb-6 relative z-10`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                >
                  <benefit.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-2xl font-bold text-indigo-950 mb-4 relative z-10">
                  {benefit.title}
                </h3>
                
                <p className="text-gray-600 text-lg leading-relaxed relative z-10">
                  {benefit.description}
                </p>

                {/* Floating particles */}
                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-60"
                  animate={{ y: [-5, 5, -5], opacity: [0.6, 1, 0.6] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                />
                <motion.div
                  className="absolute bottom-8 right-8 w-1 h-1 bg-indigo-400 rounded-full opacity-40"
                  animate={{ y: [5, -5, 5], opacity: [0.4, 0.8, 0.4] }}
                  transition={{ repeat: Infinity, duration: 4 }}
                />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div 
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
        >
          {[
            { number: "10x", label: "Faster Lead Discovery" },
            { number: "92%", label: "Accuracy Rate" },
            { number: "500+", label: "Companies Trust Us" },
            { number: "2.3s", label: "Average Processing Time" }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              className="text-center"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <motion.div 
                className="text-3xl lg:text-4xl font-bold text-indigo-950 mb-2"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ repeat: Infinity, duration: 2, delay: index * 0.5 }}
              >
                {stat.number}
              </motion.div>
              <div className="text-gray-600 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}