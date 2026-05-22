import React from "react";

const skills = [
  { icon: "html5-plain",         name: "HTML5" },
  { icon: "css3-plain",          name: "CSS3" },
  { icon: "javascript-plain",    name: "JavaScript" },
  { icon: "react-original",      name: "React" },
  { icon: "nextjs-plain",        name: "Next.js" },
  { icon: "git-plain",           name: "Git" },
  { icon: "github-original",     name: "GitHub" },
  { icon: "tailwindcss-plain",   name: "Tailwind CSS" },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 fade-in"
      style={{ color: "var(--text)" }}
    >
      {/* Devicons CDN */}
      <link
        rel="stylesheet"
        href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
      />

      <div className="container-max text-center">
        <h2
          className="text-3xl md:text-4xl font-semibold mb-14"
          style={{ color: "var(--accent)" }}
        >
          Skills
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {skills.map((s, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center gap-3 p-6 rounded-xl
                         transition-all duration-300 hover:-translate-y-2"
              style={{
                background: "var(--skill-bg)",
                border: "1px solid var(--border)",
                boxShadow: "var(--glow)",
              }}
            >
              <i className={`devicon-${s.icon} text-5xl`} />
              <p className="text-sm font-medium" style={{ color: "var(--text)" }}>
                {s.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
