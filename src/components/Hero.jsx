// src/components/Hero.jsx
import React from "react";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen bg-slate-950 text-slate-100 px-6"
    >
      <div className="max-w-6xl mx-auto min-h-screen flex items-center">

        {/* Decorative Elements */}
        <div className="absolute top-32 left-0 w-24 h-24 border border-emerald-400/20 rounded-2xl"></div>
        <div className="absolute bottom-32 right-0 w-32 h-32 border border-slate-700 rounded-full"></div>

        {/* Content */}
        <div className="relative max-w-3xl">
          <p className="text-emerald-400 font-medium mb-4">
            Hello, I’m
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            Sai Nikitha
          </h1>

          <h2 className="text-xl md:text-2xl text-slate-400 mb-8">
            Full Stack Python Developer
          </h2>

          <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-2xl">
            I design and build scalable backend systems using Python and Django,
            and create clean, responsive user interfaces with React. I focus on
            writing maintainable code and delivering reliable web applications.
          </p>

          {/* Actions */}
          <div className="flex flex-wrap gap-5">
            <a
              href="#projects"
              className="px-8 py-3 rounded-xl bg-emerald-400 text-slate-950 font-semibold hover:opacity-90 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-8 py-3 rounded-xl border border-slate-700 font-semibold hover:border-emerald-400 hover:text-emerald-400 transition"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
