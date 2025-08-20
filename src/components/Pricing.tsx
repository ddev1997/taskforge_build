import React from 'react';
import { Check, Zap, ArrowRight, Star } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      period: "forever",
      description: "Perfect for testing the waters",
      features: [
        "20 enriched leads per month",
        "Basic lead scoring",
        "Email export",
        "Community support"
      ],
      cta: "Start Free Trial",
      popular: false,
      color: "border-gray-200",
      delay: 0.1
    },
    {
      name: "Growth",
      price: "$99",
      period: "per month",
      description: "For growing sales teams",
      features: [
        "500 enriched leads per month",
        "Advanced lead scoring",
        "CRM integrations",
        "Email & phone enrichment",
        "Slack notifications",
        "Priority support"
      ],
      cta: "Start Free Trial",
      popular: true,
      color: "border-blue-500 ring-2 ring-blue-500 ring-opacity-50",
      delay: 0.2
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "For large sales organizations",
      features: [
        "Unlimited enriched leads",
        "Custom AI model training",
        "Advanced analytics",
        "Dedicated success manager",
        "Custom integrations",
        "SLA guarantee"
      ],
      cta: "Contact Sales",
      popular: false,
      color: "border-gray-200",
      delay: 0.3
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-gradient-to-br from-gray-50 to-indigo-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-blue-100/30 to-indigo-100/30 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-r from-cyan-100/30 to-blue-100/30 rounded-full blur-3xl"></div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-indigo-950 mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Start free, scale as you grow. No hidden fees, no credit card required for trial.
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div 
              key={index} 
              className={`relative bg-white rounded-2xl p-8 shadow-lg border-2 ${plan.color} ${plan.popular ? 'scale-105' : ''} transition-all duration-300 hover:shadow-xl group overflow-hidden`}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: plan.delay, duration: 0.6 }}
              whileHover={{ y: -5, scale: plan.popular ? 1.08 : 1.02 }}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-indigo-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ scale: 0, rotate: 45 }}
                whileHover={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5 }}
              />
              
              {plan.popular && (
                <motion.div 
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  initial={{ opacity: 0, y: -20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: plan.delay + 0.2 }}
                >
                  <motion.div 
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-2 rounded-full text-sm font-semibold flex items-center shadow-lg"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    <Star className="w-4 h-4 mr-2" />
                    Most Popular
                  </motion.div>
                </motion.div>
              )}
              
              <div className="relative z-10">
                <motion.div 
                  className="text-center mb-8"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: plan.delay + 0.3 }}
                >
                  <h3 className="text-2xl font-bold text-indigo-950 mb-2">{plan.name}</h3>
                  <div className="mb-4">
                    <motion.span 
                      className="text-4xl font-bold text-indigo-950"
                      animate={plan.popular ? { scale: [1, 1.05, 1] } : {}}
                      transition={{ repeat: Infinity, duration: 2 }}
                    >
                      {plan.price}
                    </motion.span>
                    {plan.period && (
                      <span className="text-gray-600 ml-1">/{plan.period}</span>
                    )}
                  </div>
                  <p className="text-gray-600">{plan.description}</p>
                </motion.div>
                
                <motion.ul 
                  className="space-y-4 mb-8"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: plan.delay + 0.4 }}
                >
                  {plan.features.map((feature, featureIndex) => (
                    <motion.li 
                      key={featureIndex} 
                      className="flex items-center"
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: plan.delay + 0.5 + featureIndex * 0.1 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.2, rotate: 360 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Check className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" />
                      </motion.div>
                      <span className="text-gray-700">{feature}</span>
                    </motion.li>
                  ))}
                </motion.ul>
                
                <motion.button 
                  className={`w-full py-4 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center group ${
                    plan.popular 
                      ? 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white shadow-lg hover:shadow-xl hover:shadow-blue-500/25' 
                      : 'bg-indigo-950 hover:bg-indigo-900 text-white'
                  }`}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: plan.delay + 0.6 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {plan.cta}
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>

              {/* Floating elements */}
              <motion.div
                className="absolute top-4 right-4 w-2 h-2 bg-blue-400 rounded-full opacity-60"
                animate={{ y: [-5, 5, -5], opacity: [0.6, 1, 0.6] }}
                transition={{ repeat: Infinity, duration: 3, delay: index * 0.5 }}
              />
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="text-center mt-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <p className="text-gray-600">
            All plans include <strong className="text-indigo-950">14-day free trial</strong> • No credit card required • Cancel anytime
          </p>
          
          {/* Trust badges */}
          <motion.div 
            className="flex justify-center items-center space-x-8 mt-8 opacity-60"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 0.6 }}
            viewport={{ once: true }}
            transition={{ delay: 1 }}
          >
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-500">SOC 2 Compliant</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-500">GDPR Ready</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm text-gray-500">99.9% Uptime</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}