import React from "react";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-linear-to-r from-blue-900 to-indigo-700 text-white">
      <div className="max-w-5xl mx-auto px-6 py-24">
        <h1 className="text-5xl md:text-6xl font-bold leading-tight">
          AI Automation & Generative AI Developer
        </h1>
        <p className="mt-6 text-lg md:text-xl text-white/80">
          I build intelligent systems, automated workflows, and AI-powered applications using OpenAI, LangChain, and modern web tech.
        </p>
        <div className="mt-10 flex gap-4">
          <a
            href="#projects"
            className="px-6 py-3 bg-white text-blue-800 rounded-xl font-semibold hover:bg-gray-100 transition"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-white rounded-xl font-semibold hover:bg-white/20 transition"
          >
            Hire Me
          </a>
        </div>
      </div>
    </section>
  );
}
