import React from "react";

export default function Services() {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Services</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-2xl shadow-sm">
            <h3 className="font-bold text-xl">AI Automation</h3>
            <p className="mt-3 text-gray-600">
              Build automated workflows, bots, and AI pipelines to save time and increase productivity.
            </p>
          </div>

          <div className="p-6 border rounded-2xl shadow-sm">
            <h3 className="font-bold text-xl">Generative AI</h3>
            <p className="mt-3 text-gray-600">
              Build GPT-powered applications, content generators, chatbots, and AI assistants.
            </p>
          </div>

          <div className="p-6 border rounded-2xl shadow-sm">
            <h3 className="font-bold text-xl">RAG & Knowledge Base</h3>
            <p className="mt-3 text-gray-600">
              Build Retrieval Augmented Generation systems using embeddings, vector DBs, and search.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
