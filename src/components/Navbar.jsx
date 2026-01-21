// src/components/Navbar.jsx
import React, { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold tracking-wide text-slate-100">
          Gudugundla Dasari{" "}
          <span className="text-emerald-400">Sai Nikitha</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center space-x-8 text-slate-300 font-medium">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="hover:text-emerald-400 transition"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Resume Button */}
        <div className="hidden md:block">
          <a
            href="gudugundla _dasari_sainikitha_resume.pdf"
            download
            className="px-5 py-2 rounded-lg bg-emerald-400 text-slate-950 font-semibold hover:opacity-90 transition"
          >
            Download Resume
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-slate-100"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-slate-950 border-t border-slate-800 px-6 py-6">
          <ul className="flex flex-col space-y-5 text-slate-300 font-medium">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block hover:text-emerald-400 transition"
                >
                  {link.name}
                </a>
              </li>
            ))}

            <a
              href="gudugundla _dasari_sainikitha_resume.pdf"
              download
              className="mt-4 inline-block text-center px-5 py-3 rounded-lg bg-emerald-400 text-slate-950 font-semibold hover:opacity-90 transition"
            >
              Download Resume
            </a>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
