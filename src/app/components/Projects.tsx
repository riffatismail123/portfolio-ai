import React from "react";
import { projects } from "../data/projects";

export default function Projects() {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div key={project.title} className="p-6 bg-white rounded-2xl shadow-md">
              <h3 className="font-bold text-xl">{project.title}</h3>
              <p className="mt-3 text-gray-600">{project.desc}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tools.map((tool) => (
                  <span key={tool} className="text-sm border px-3 py-1 rounded-full">
                    {tool}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                className="mt-5 inline-block text-blue-600 font-semibold hover:underline"
              >
                View Details →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
