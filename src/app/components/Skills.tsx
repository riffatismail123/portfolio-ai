import React from "react";
import { skills } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-gray-900 mb-6">Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div key={skill.name} className="p-6 border rounded-2xl shadow-sm">
              <h3 className="font-bold text-lg">{skill.name}</h3>
              <p className="mt-2 text-gray-600">{skill.level}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
