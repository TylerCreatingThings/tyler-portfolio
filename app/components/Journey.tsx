"use client";

import { motion } from "framer-motion";
import { useState } from "react";

interface JourneyStep {
  year: string;
  title: string;
  description: string;
  achievement: string;
  icon: string;
}

const journeySteps: JourneyStep[] = [
  {
    year: "The Beginning",
    title: "First Line of Code",
    description: "Started my journey fascinated by how computers think. Wrote my first Python script and fell in love with solving problems through code.",
    achievement: "Built my first automation tool",
    icon: "🚀",
  },
  {
    year: "The Spark",
    title: "Discovered AI",
    description: "Read 'Why Machines Learn' and everything clicked. Mind blown by the idea that machines could actually learn from data. Started experimenting with neural networks immediately after finishing the book.",
    achievement: "Trained my first ML model",
    icon: "💡",
  },
  {
    year: "Building",
    title: "From Theory to Reality",
    description: "Realized AI is only valuable if people can use it. Built production ML pipelines on GCP processing millions of images. Made complex computer vision accessible through clean interfaces.",
    achievement: "Launched Shopfluence (1M+ images indexed)",
    icon: "🛠️",
  },
  {
    year: "The Insight",
    title: "Understanding Users",
    description: "Built ReviewBomb.Me after seeing how negative feedback destroys creativity. Used NLP to transform criticism into constructive insights. Deployed Jordane Chat Support using RAG architecture for intelligent customer support.",
    achievement: "10k+ reviews processed, RAG pipeline in production",
    icon: "🎯",
  },
  {
    year: "Today",
    title: "Creating AI Products",
    description: "Combining ML expertise with product thinking. Building AI solutions that solve real problems for real people. Sharing knowledge through my blog.",
    achievement: "farkas.ai platform live",
    icon: "⚡",
  },
  {
    year: "Tomorrow",
    title: "What's Next",
    description: "Looking to join a team pushing AI boundaries. Want to build products that make complex AI accessible to millions. Let's create something amazing together.",
    achievement: "Your company?",
    icon: "🌟",
  },
];

export function Journey() {
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <motion.h2
            className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            My Journey
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            From reading "Why Machines Learn" to building production AI systems. Here's the real story.
          </motion.p>
        </motion.div>

        {/* Journey Timeline */}
        <div className="relative">
          {/* Connection Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-indigo-200 via-purple-200 to-indigo-200" />

          {/* Journey Steps */}
          <div className="space-y-16">
            {journeySteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex flex-col md:flex-row items-center ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
                onMouseEnter={() => setActiveStep(index)}
                onMouseLeave={() => setActiveStep(null)}
              >
                {/* Content Card */}
                <motion.div
                  className={`w-full md:w-5/12 ${
                    index % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <div
                    className={`bg-gradient-to-br ${
                      activeStep === index
                        ? "from-indigo-50 to-purple-50"
                        : "from-gray-50 to-white"
                    } p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer border-2 ${
                      activeStep === index ? "border-indigo-300" : "border-transparent"
                    }`}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <motion.span
                        className="text-4xl"
                        animate={activeStep === index ? { rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] } : {}}
                        transition={{ duration: 0.5 }}
                      >
                        {step.icon}
                      </motion.span>
                      <div>
                        <p className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
                          {step.year}
                        </p>
                        <h3 className="text-2xl font-bold text-gray-900">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-gray-700 mb-4 leading-relaxed">{step.description}</p>
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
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
                          d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                      {step.achievement}
                    </div>
                  </div>
                </motion.div>

                {/* Center Icon/Dot */}
                <motion.div
                  className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-16 h-16 items-center justify-center z-10"
                  animate={
                    activeStep === index
                      ? { scale: [1, 1.3, 1], rotate: 360 }
                      : {}
                  }
                  transition={{ duration: 0.6 }}
                >
                  <div
                    className={`w-12 h-12 rounded-full ${
                      activeStep === index
                        ? "bg-gradient-to-br from-indigo-500 to-purple-600"
                        : "bg-white border-4 border-indigo-300"
                    } shadow-lg flex items-center justify-center`}
                  >
                    {activeStep === index && (
                      <motion.svg
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-6 h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </motion.svg>
                    )}
                  </div>
                </motion.div>

                {/* Spacer for alignment */}
                <div className="hidden md:block w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-indigo-500 to-purple-600 p-8 rounded-2xl shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              Want to be part of my next chapter?
            </h3>
            <p className="text-indigo-100 mb-6 max-w-2xl">
              I'm looking to join a team that's serious about building AI products that matter. 
              Let's create something extraordinary together.
            </p>
            <motion.a
              href="https://linkedin.com/in/tylerfarkas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-white text-indigo-600 font-semibold rounded-lg shadow-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Connect
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

