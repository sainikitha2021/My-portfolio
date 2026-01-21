// src/components/Skills.jsx
import React from "react";
import {
  Code,
  Database,
  Server,
  Wrench,
  Layout,
} from "lucide-react";

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code size={20} />,
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend Development",
    icon: <Layout size={20} />,
    skills: ["HTML5", "CSS3"],
  },
  {
    title: "Backend Development",
    icon: <Server size={20} />,
    skills: ["Django", "REST APIs"],
  },
  {
    title: "Databases",
    icon: <Database size={20} />,
    skills: ["MySQL", "PostgreSQL"],
  },
  {
    title: "Tools & Workflow",
    icon: <Wrench size={20} />,
    skills: ["Git", "GitHub", "VS Code"],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="bg-slate-950 text-slate-100 py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Technologies and tools I use to build scalable, efficient, and
            user-focused web applications.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-7 hover:border-emerald-400/40 transition"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5 text-emerald-400">
                {category.icon}
                <h3 className="text-lg font-semibold text-slate-100">
                  {category.title}
                </h3>
              </div>

              {/* Skills */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
