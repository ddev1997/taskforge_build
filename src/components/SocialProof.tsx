import React from 'react';
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SocialProof() {
  const testimonials = [
    {
      name: "Sarah Chen",
      title: "VP of Growth",
      company: "TechFlow",
      quote: "MarkAssist found 3x more qualified leads than our previous tool. The AI understanding of our complex product was impressive.",
      rating: 5,
      avatar: "SC",
      delay: 0.1
    },
    {
      name: "Marcus Rodriguez",
      title: "SDR Manager",
      company: "CloudScale",
      quote: "Finally, a lead gen tool that doesn't require a PhD to configure. Natural language descriptions work perfectly.",
      rating: 5,
      avatar: "MR",
      delay: 0.2
    },
    {
      name: "Emily Watson",
      title: "Head of Marketing",
      company: "DataSync",
      quote: "The contact enrichment is spot-on. We've cut our research time by 80% while improving lead quality.",
      rating: 5,
      avatar: "EW",
      delay: 0.3
    }
  ];

  const companies = [
    "TechFlow", "CloudScale", "DataSync", "InnovateLabs", "GrowthHQ", "ScaleTech"
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-indigo-950 via-indigo-900 to-blue-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
      </div>
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Company Logos */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h3 className="text-sm font-semibold text-indigo-300 uppercase tracking-wide mb-8">
            Trusted by Growth Teams at
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-70">
            {companies.map((company, index) => (
              <motion.div 
                key={index} 
                className="text-white/60 font-semibold text-lg hover:text-white/80 transition-colors duration-200"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 0.6, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.1, opacity: 0.8 }}
              >
                {company}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-4">
            What Growth Leaders Say
          </h2>
          <p className="text-xl text-indigo-200 max-w-3xl mx-auto">
            Join hundreds of teams already using MarkAssist to supercharge their lead generation
          </p>
        </motion.div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 hover:border-white/30 transition-all duration-300 relative overflow-hidden group"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: testimonial.delay, duration: 0.6 }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              {/* Animated background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-br from-white/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                initial={{ scale: 0, rotate: 180 }}
                whileHover={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5 }}
              />
              
              <div className="relative z-10">
                <motion.div 
                  className="flex items-center mb-4"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: testimonial.delay + 0.2 }}
                >
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: testimonial.delay + 0.3 + i * 0.1 }}
                    >
                      <Star className="w-5 h-5 text-yellow-400 fill-current" />
                    </motion.div>
                  ))}
                </motion.div>
                
                <div className="mb-6">
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: testimonial.delay + 0.4 }}
                  >
                    <Quote className="w-8 h-8 text-blue-400 mb-4 opacity-50" />
                  </motion.div>
                  <motion.p 
                    className="text-white/90 text-lg leading-relaxed"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: testimonial.delay + 0.5 }}
                  >
                    "{testimonial.quote}"
                  </motion.p>
                </div>
                
                <motion.div 
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: testimonial.delay + 0.6 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-white">{testimonial.name}</div>
                    <div className="text-indigo-300">{testimonial.title}</div>
                    <div className="text-blue-400 font-medium">{testimonial.company}</div>
                  </div>
                </motion.div>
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

        {/* Trust Indicators */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "500+", label: "Companies" },
              { number: "50K+", label: "Leads Generated" },
              { number: "92%", label: "Accuracy Rate" },
              { number: "4.9/5", label: "User Rating" }
            ].map((stat, index) => (
              <motion.div 
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.9 + index * 0.1 }}
              >
                <motion.div 
                  className="text-2xl lg:text-3xl font-bold text-white mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2, delay: index * 0.5 }}
                >
                  {stat.number}
                </motion.div>
                <div className="text-indigo-300 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}