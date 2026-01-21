// src/components/Contact.jsx
import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative bg-slate-950 text-slate-100 py-28 px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Contact <span className="text-emerald-400">Me</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            I’m open to opportunities as a Full Stack Python Developer.
            Feel free to reach out for projects, roles, or general inquiries.
          </p>
        </div>

        {/* Contact Card */}
        <div className="max-w-xl mx-auto rounded-2xl border border-slate-800 bg-slate-900 p-8 md:p-10 shadow-xl">

          <h3 className="text-2xl font-semibold mb-4">
            Let’s Connect
          </h3>

          <p className="text-slate-400 mb-6">
            If you’d like to discuss a project or opportunity, you can contact
            me directly via email.
          </p>

          {/* Email */}
          <div className="mb-8">
            <p className="text-sm text-slate-500 mb-1">Email</p>
            <p className="text-slate-100 font-medium">
              sainikitha433@gmail.com
            </p>
          </div>

          {/* Button */}
          <a
            href="mailto:sainikitha433@gmail.com"
            className="inline-flex items-center justify-center w-full px-6 py-4 rounded-xl bg-emerald-400 text-slate-950 font-semibold text-lg hover:opacity-90 transition"
          >
            Send Message
          </a>

          <p className="text-slate-500 text-sm mt-6 text-center">
            I usually respond within 24 hours
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
