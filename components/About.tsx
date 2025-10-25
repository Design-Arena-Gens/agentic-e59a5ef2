'use client';

import { motion } from 'framer-motion';

export default function About() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 via-indigo-50 to-blue-100">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Built for the Bold
            </h2>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto leading-relaxed">
              TuneEng is an AI-powered English fluency platform designed for ambitious learners 
              who refuse to settle for mediocrity. We combine cutting-edge artificial intelligence 
              with proven language learning methodologies to deliver personalized feedback that 
              accelerates your journey to fluency. Whether you're preparing for interviews, 
              advancing your career, or simply pursuing excellence, TuneEng adapts to your unique 
              learning style and helps you achieve measurable results.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-3xl opacity-20 blur-2xl"></div>
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 md:p-12">
              <div className="flex items-center justify-center">
                <div className="relative w-full max-w-3xl">
                  <svg
                    className="w-full h-auto"
                    viewBox="0 0 800 500"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="50"
                      y="50"
                      width="700"
                      height="400"
                      rx="20"
                      fill="url(#laptop-gradient)"
                    />
                    <rect
                      x="70"
                      y="70"
                      width="660"
                      height="340"
                      rx="10"
                      fill="#1e293b"
                    />
                    <path
                      d="M100 150 Q250 120 400 150 T700 150"
                      stroke="#3b82f6"
                      strokeWidth="3"
                      fill="none"
                    />
                    <path
                      d="M100 200 Q250 170 400 200 T700 200"
                      stroke="#6366f1"
                      strokeWidth="3"
                      fill="none"
                    />
                    <path
                      d="M100 250 Q250 220 400 250 T700 250"
                      stroke="#8b5cf6"
                      strokeWidth="3"
                      fill="none"
                    />
                    <circle cx="150" cy="300" r="30" fill="#3b82f6" opacity="0.6" />
                    <circle cx="400" cy="280" r="40" fill="#6366f1" opacity="0.6" />
                    <circle cx="650" cy="310" r="25" fill="#8b5cf6" opacity="0.6" />
                    <rect x="20" y="450" width="760" height="30" rx="15" fill="#94a3b8" />
                    <defs>
                      <linearGradient
                        id="laptop-gradient"
                        x1="50"
                        y1="50"
                        x2="750"
                        y2="450"
                      >
                        <stop offset="0%" stopColor="#e0e7ff" />
                        <stop offset="100%" stopColor="#c7d2fe" />
                      </linearGradient>
                    </defs>
                  </svg>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
