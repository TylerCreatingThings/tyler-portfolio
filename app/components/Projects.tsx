"use client";

import { ProjectCard } from "./ProjectCard";
import { motion } from "framer-motion";

export interface Project {
  title: string;
  description: string;
  technologies: string[];
  category: string;
  githubUrl?: string;
  demoUrl?: string;
  imageUrl?: string;
}

const projects: Project[] = [
  {
    title: "Farkas.AI",
    description: "AI consulting platform connecting businesses with custom machine learning solutions. Offering expertise in NLP, computer vision, and production ML systems. From strategy to deployment, turning AI concepts into revenue-generating products.",
    technologies: ["Python", "Next.js", "React", "Machine Learning", "AI/ML", "TypeScript"],
    category: "AI Consulting",
    demoUrl: "https://farkas.ai",
    imageUrl: "https://www.farkas.ai/_next/image?url=%2FFA%2Ffarkas_logo.png&w=384&q=75",
  },
  {
    title: "Review Bomb Me",
    description: "AI-powered review management platform that transforms negative feedback into constructive, positive insights. Uses advanced NLP to analyze sentiment and reframe reviews while maintaining authenticity. Includes user analytics dashboard with funnel analysis and engagement metrics.",
    technologies: ["Python", "Next.js", "React", "NLP", "Sentiment Analysis", "FastAPI"],
    category: "Natural Language Processing",
    githubUrl: "https://github.com/tylercreatingthings",
    demoUrl: "https://www.reviewbomb.me/",
    imageUrl: "https://www.reviewbomb.me/review-bomb-me-logo_1.png",
  },
  {
    title: "Shopfluence",
    description: "Visual AI shopping platform processing 1M+ product images using GCP infrastructure. Built custom image matching pipeline with open-source embedding models and reranker for semantic similarity search. Achieves sub-second query times across massive product catalog using optimized vector search.",
    technologies: ["Python", "GCP", "Computer Vision", "Open Source Models", "Reranker", "Next.js", "Vector Search"],
    category: "Computer Vision",
    githubUrl: "https://github.com/tylercreatingthings",
    demoUrl: "https://shopfluence.vercel.app/",
    imageUrl: "https://shopfluence.vercel.app/Logo.png",
  },
  {
    title: "Jordane Chat Support",
    description: "Production RAG (Retrieval-Augmented Generation) pipeline for intelligent customer support. Leverages vector database for semantic search and OpenAI API for contextual responses. Delivers accurate, context-aware answers by combining retrieval and generation techniques.",
    technologies: ["Python", "RAG", "Vector DB", "OpenAI API", "Next.js", "Vercel"],
    category: "Natural Language Processing",
    githubUrl: "https://github.com/tylercreatingthings",
    demoUrl: "https://jordane-chat-support.vercel.app/login",
    imageUrl: "https://jordane-chat-support.vercel.app/_next/image?url=https%3A%2F%2Fjordane.com%2Fcdn%2Fshop%2Ffiles%2FNOC-Logo-Black1.jpg%3Fv%3D1734729840%26width%3D400&w=256&q=75",
  },
  {
    title: "Letters from a Coder",
    description: "Technical blog sharing insights on AI development, machine learning engineering, and software architecture. Writing about real-world implementation challenges, lessons learned, and best practices in production ML systems.",
    technologies: ["Writing", "AI/ML", "Software Architecture", "Technical Communication"],
    category: "Content & Education",
    demoUrl: "https://lettersfromacoder.com",
    imageUrl: "/assets/blog-logo.png",
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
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
            AI Projects
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            A collection of machine learning and AI projects showcasing expertise in deep learning, 
            computer vision, NLP, and production ML systems.
          </motion.p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

