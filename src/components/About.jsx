// src/components/About.jsx
import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="bg-slate-950 text-slate-100 py-28 px-6"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

        {/* Content */}
        <div className="relative">
          {/* Accent line */}
          <div className="absolute -left-6 top-2 h-16 w-1 bg-emerald-400 rounded-full"></div>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-slate-400 leading-relaxed mb-5">
            Hello! I’m{" "}
            <span className="text-slate-100 font-semibold">
              Sai Nikitha
            </span>
            , a passionate{" "}
            <span className="text-emerald-400 font-semibold">
              Full Stack Python Developer
            </span>{" "}
            focused on building clean, scalable, and user-friendly web
            applications.
          </p>

          <p className="text-slate-400 leading-relaxed mb-5">
            My primary strength lies in backend development using{" "}
            <span className="text-slate-100 font-medium">Python and Django</span>,
            where I emphasize performance, security, and maintainable code.
            Alongside this, I create responsive interfaces using{" "}
            <span className="text-slate-100 font-medium">React</span>.
          </p>

          <p className="text-slate-400 leading-relaxed">
            I have practical experience working with{" "}
            <span className="text-slate-100 font-medium">REST APIs</span>,
            relational databases like{" "}
            <span className="text-slate-100 font-medium">MySQL</span>, and
            deploying applications in real-world environments. I’m always eager
            to learn and grow as a developer.
          </p>

          {/* What I Do */}
          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-4 text-slate-100">
              What I Do
            </h3>
            <ul className="space-y-3 text-slate-400">
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">▸</span>
                Build full stack applications using Python and Django
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">▸</span>
                Design and develop RESTful APIs
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">▸</span>
                Manage databases and backend logic
              </li>
              <li className="flex items-start gap-3">
                <span className="text-emerald-400 mt-1">▸</span>
                Create responsive and accessible UIs with React
              </li>
            </ul>
          </div>
        </div>

        {/* Image */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <img
              src="/img1.png"
              alt="Poojita Kothagorla"
              className="w-64 h-64 md:w-72 md:h-72 object-cover rounded-xl border border-slate-800"
            />
            {/* Soft background shape */}
            <div className="absolute -z-10 top-6 left-6 w-full h-full rounded-xl bg-emerald-400/10"></div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
