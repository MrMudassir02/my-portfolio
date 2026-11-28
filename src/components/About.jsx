import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="py-28 fade-in"
      style={{ background: "var(--bg)", color: "var(--text)" }}
    >
      <div className="container-max flex flex-col items-center text-center">
        <h2
          className="text-3xl md:text-4xl font-semibold mb-6"
          style={{ color: "var(--accent)" }}
        >
          About Me
        </h2>

        <div className="glass-card max-w-3xl">
          <p
            className="text-base md:text-lg leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            I&apos;m a passionate{" "}
            <span style={{ color: "var(--accent)", fontWeight: 600 }}>
              Web Developer
            </span>{" "}
            focused on building clean, user-friendly, and responsive web
            experiences. I enjoy turning complex problems into elegant, simple,
            and intuitive designs.
          </p>
          <p
            className="mt-4 text-base md:text-lg leading-relaxed"
            style={{ color: "var(--muted)" }}
          >
            Currently exploring modern frameworks like{" "}
            <span style={{ color: "var(--accent)", fontWeight: 600 }}>
              React
            </span>{" "}
            and{" "}
            <span style={{ color: "var(--accent)", fontWeight: 600 }}>
              Next.js
            </span>
            , and improving my backend skills to become a proper full-stack developer.
          </p>
        </div>
      </div>
    </section>
  );
}
