'use client';

import { motion } from 'framer-motion';

const benefits = [
  {
    icon: '🎯',
    title: 'Access 10 premium LSRW tests for free',
    description: 'Get full access to our comprehensive Listening, Speaking, Reading, and Writing assessment suite.',
  },
  {
    icon: '👥',
    title: 'Invite to an expert HR session + supporter badge',
    description: 'Join exclusive sessions with industry HR experts and earn your early supporter badge.',
  },
  {
    icon: '🚀',
    title: 'Priority access to new features',
    description: 'Be the first to experience cutting-edge AI features as we launch them.',
  },
];

export default function EarlyAccess() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
            What You Get in Early Access
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join our exclusive early access program and unlock premium benefits
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {benefit.title}
              </h3>
              <p className="text-gray-600">{benefit.description}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-8 md:p-12 rounded-3xl shadow-2xl text-white">
            <div className="flex items-start gap-4 mb-6">
              <div className="text-4xl">💬</div>
              <div>
                <p className="text-xl md:text-2xl font-semibold italic mb-4">
                  "I wish I had this during my campus interviews."
                </p>
                <p className="text-blue-100">
                  — Early Beta Tester, Software Engineer at Fortune 500
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
