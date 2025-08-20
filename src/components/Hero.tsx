import React from 'react';
import { ArrowRight, Zap, Target, Users, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-900 text-white overflow-hidden min-h-screen flex items-center">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-indigo-500/5 to-blue-500/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div 
              className="inline-flex items-center space-x-2 bg-blue-500/20 backdrop-blur-sm rounded-full px-4 py-2 border border-blue-400/30"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-sm font-medium text-blue-300">Your next customer is already in our pipeline</span>
            </motion.div>
            
            <motion.h1 
              className="text-4xl lg:text-7xl font-bold leading-tight"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              Describe Your Product.{' '}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                MarkAssist Finds Your Customers.
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-xl lg:text-2xl text-indigo-200 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              AI-powered lead generation that understands your business. No filters, no keywords — just natural language.
            </motion.p>
            
            <motion.div 
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button className="group bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-blue-500/25 flex items-center justify-center">
                Start Free Trial
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 border-2 border-white/20 hover:border-white/40 rounded-xl font-semibold text-white transition-all duration-300 hover:bg-white/10 backdrop-blur-sm">
                Watch Demo
              </button>
            </motion.div>
            
            <motion.div 
              className="flex items-center space-x-8 text-indigo-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">No credit card required</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">20 free enriched leads</span>
              </div>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-3xl border border-white/20 p-8 shadow-2xl">
              {/* Animated Flow Diagram */}
              <div className="space-y-6">
                <motion.div 
                  className="flex items-center space-x-3 mb-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                >
                  <Target className="w-8 h-8 text-blue-400" />
                  <span className="text-xl font-semibold">AI Lead Discovery</span>
                </motion.div>
                
                {/* Step 1: Input */}
                <motion.div 
                  className="bg-indigo-800/50 rounded-xl p-6 border border-indigo-700/50"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1 }}
                >
                  <div className="text-sm text-indigo-300 mb-3 font-medium">1. Product Description</div>
                  <div className="text-white text-lg">"B2B SaaS tool for project management with team collaboration features"</div>
                </motion.div>
                
                {/* Animated Arrow */}
                <motion.div 
                  className="flex justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.2 }}
                >
                  <motion.div 
                    className="w-px h-12 bg-gradient-to-b from-blue-400 to-cyan-400 relative"
                    animate={{ scaleY: [0, 1] }}
                    transition={{ delay: 1.3, duration: 0.5 }}
                  >
                    <motion.div 
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-blue-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2 }}
                    ></motion.div>
                  </motion.div>
                </motion.div>
                
                {/* Step 2: AI Processing */}
                <motion.div 
                  className="bg-gradient-to-r from-purple-600/30 to-blue-600/30 rounded-xl p-6 border border-purple-500/30"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.4 }}
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <Zap className="w-5 h-5 text-purple-400" />
                    <span className="text-sm font-medium text-purple-300">2. AI Processing</span>
                  </div>
                  <div className="text-white">Semantic analysis • Company matching • Contact discovery</div>
                </motion.div>
                
                {/* Another Animated Arrow */}
                <motion.div 
                  className="flex justify-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.6 }}
                >
                  <motion.div 
                    className="w-px h-12 bg-gradient-to-b from-cyan-400 to-green-400 relative"
                    animate={{ scaleY: [0, 1] }}
                    transition={{ delay: 1.7, duration: 0.5 }}
                  >
                    <motion.div 
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-cyan-400 rounded-full"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                    ></motion.div>
                  </motion.div>
                </motion.div>
                
                {/* Step 3: Results */}
                <motion.div 
                  className="bg-gradient-to-r from-green-500/20 to-cyan-500/20 rounded-xl p-6 border border-green-400/30"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.8 }}
                >
                  <div className="flex items-center space-x-2 mb-3">
                    <Users className="w-5 h-5 text-green-400" />
                    <span className="text-sm font-medium text-green-300">3. Qualified Leads Found</span>
                  </div>
                  <motion.div 
                    className="text-2xl font-bold text-white mb-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2 }}
                  >
                    147 Leads
                  </motion.div>
                  <div className="text-xs text-green-300">Enriched with contact data & fit scores</div>
                </motion.div>
              </div>
              
              {/* Floating Elements */}
              <motion.div 
                className="absolute -top-4 -right-4 w-8 h-8 bg-blue-500 rounded-full opacity-60"
                animate={{ y: [-10, 10, -10] }}
                transition={{ repeat: Infinity, duration: 3 }}
              ></motion.div>
              <motion.div 
                className="absolute -bottom-4 -left-4 w-6 h-6 bg-cyan-500 rounded-full opacity-40"
                animate={{ y: [10, -10, 10] }}
                transition={{ repeat: Infinity, duration: 4 }}
              ></motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}