"use client";

import { motion } from "framer-motion";
import { useState, ReactElement } from "react";

interface PhilosophyCard {
  title: string;
  description: string;
  icon: ReactElement;
  example: string;
  link: string;
  linkText: string;
}

const philosophies: PhilosophyCard[] = [
  {
    title: "AI Should Feel Magical, Not Technical",
    description: "The best AI products hide their complexity. Users shouldn't need a PhD to benefit from machine learning.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    example: "Shopfluence: Just upload a photo, get product matches. No technical jargon.",
    link: "https://shopfluence.vercel.app/",
    linkText: "Try Shopfluence",
  },
  {
    title: "Build for Real Problems",
    description: "Cool tech demos are fun, but I'm interested in solving actual pain points that people face every day.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    example: "ReviewBomb.Me: Turned toxic feedback into constructive insights.",
    link: "https://www.reviewbomb.me/",
    linkText: "See Review Bomb Me",
  },
  {
    title: "Speed Matters",
    description: "If your AI takes 30 seconds to respond, users won't wait. Optimize for real-world performance, not just accuracy.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    example: "Image recognition in <2 seconds, even on mobile.",
    link: "https://shopfluence.vercel.app/",
    linkText: "Test the Speed",
  },
  {
    title: "Data Privacy is Non-Negotiable",
    description: "AI's power comes from data, but users' trust is fragile. Build with privacy-first principles from day one.",
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    example: "Minimal data collection, transparent processing, user control.",
    link: "https://lettersfromacoder.com",
    linkText: "Read More on Blog",
  },
];

export function Philosophy() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            How I Build AI Products
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            Principles shaped by building real products, not just reading papers
          </motion.p>
        </motion.div>

        {/* Philosophy Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {philosophies.map((philosophy, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="relative"
            >
              <motion.div
                className={`h-full bg-white p-8 rounded-2xl shadow-lg transition-all duration-300 ${
                  hoveredIndex === index ? "shadow-2xl" : ""
                }`}
                whileHover={{ y: -5 }}
              >
                {/* Icon */}
                <motion.div
                  className={`inline-flex p-4 rounded-xl mb-4 ${
                    hoveredIndex === index
                      ? "bg-gradient-to-br from-indigo-500 to-purple-600 text-white"
                      : "bg-indigo-100 text-indigo-600"
                  } transition-all duration-300`}
                  animate={hoveredIndex === index ? { rotate: [0, 5, -5, 0] } : {}}
                  transition={{ duration: 0.5 }}
                >
                  {philosophy.icon}
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {philosophy.title}
                </h3>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {philosophy.description}
                </p>

                {/* Example */}
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={
                    hoveredIndex === index
                      ? { height: "auto", opacity: 1 }
                      : { height: 0, opacity: 0 }
                  }
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="pt-4 border-t border-gray-200">
                    <p className="text-sm font-semibold text-indigo-600 mb-2">
                      Real Example:
                    </p>
                    <p className="text-sm text-gray-700 italic">
                      {philosophy.example}
                    </p>
                  </div>
                </motion.div>

                {/* Action Button */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={
                    hoveredIndex === index
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 10 }
                  }
                  transition={{ duration: 0.3 }}
                  className="pt-4"
                >
                  <a
                    href={philosophy.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {philosophy.linkText}
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <div className="max-w-3xl mx-auto">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <div className="absolute -top-6 -left-6 text-6xl text-indigo-200 font-serif">"</div>
              <blockquote className="text-2xl font-medium text-gray-800 italic relative z-10 py-6">
                The best AI products don't feel like AI products. They just feel like
                magic that solves your problem.
              </blockquote>
              <div className="absolute -bottom-6 -right-6 text-6xl text-indigo-200 font-serif rotate-180">"</div>
            </motion.div>
            <p className="mt-8 text-gray-600 font-medium">
              — My philosophy in one sentence
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

