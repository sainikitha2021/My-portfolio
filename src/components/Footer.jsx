// src/components/Footer.jsx
import React from "react";
import { Linkedin, Github, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 mt-24">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">

        {/* Left */}
        <p className="text-sm text-center md:text-left">
          © {new Date().getFullYear()}{" "}
          <span className="text-slate-100 font-medium">
            Sai Nikitha Gudugundla Dasari
          </span>
          . All rights reserved.
        </p>

        {/* Social Icons */}
        <div className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/gudugundla-dasari-sainikitha-700785352/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-3 rounded-lg border border-slate-800 bg-slate-900 hover:border-emerald-400/50 hover:text-emerald-400 transition"
          >
            <Linkedin size={20} />
          </a>

          <a
            href="https://github.com/sainikitha2021/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-3 rounded-lg border border-slate-800 bg-slate-900 hover:border-emerald-400/50 hover:text-emerald-400 transition"
          >
            <Github size={20} />
          </a>

          <a
            href="mailto:sainikitha433@gmail.com"
            aria-label="Email"
            className="p-3 rounded-lg border border-slate-800 bg-slate-900 hover:border-emerald-400/50 hover:text-emerald-400 transition"
          >
            <Mail size={20} />
          </a>
        </div>

        
      </div>
    </footer>
  );
};

export default Footer;
