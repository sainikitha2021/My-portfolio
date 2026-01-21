// src/components/Projects.jsx
import React from "react";
import { Github, ExternalLink, Utensils } from "lucide-react";

const projects = [
  {
    title: "Food Preparing Guide",
    icon: <Utensils size={22} />,
    description:
      "A simple and user-friendly food preparation guide that helps users explore recipes, understand cooking steps, and prepare meals easily. Designed with a clean interface and interactive elements for a better learning experience.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/sainikitha2021/Food-preparing-guide",
    live: "",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="bg-slate-950 text-slate-100 py-28 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Projects
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A selection of projects that showcase my skills in frontend
            development and problem-solving.
          </p>
        </div>

        {/* Project Card */}
        <div className="max-w-3xl mx-auto">
          {projects.map((project) => (
            <div
              key={project.title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-8 hover:border-emerald-400/40 transition"
            >
              {/* Header */}
              <div className="flex items-center gap-3 mb-5 text-emerald-400">
                {project.icon}
                <h3 className="text-2xl font-semibold text-slate-100">
                  {project.title}
                </h3>
              </div>

              {/* Description */}
              <p className="text-slate-300 leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Tech Stack */}
              <div className="flex flex-wrap gap-3 mb-8">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-4">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-lg border border-slate-700 text-slate-200 hover:border-emerald-400 hover:text-emerald-400 transition"
                >
                  <Github size={18} />
                  GitHub
                </a>

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-lg bg-emerald-500 text-slate-900 font-medium hover:bg-emerald-400 transition"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Future Note */}
        <p className="text-center text-slate-500 mt-12">
          More projects will be added soon.
        </p>
      </div>
    </section>
  );
};

export default Projects;
