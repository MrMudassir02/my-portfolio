import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col items-center justify-center text-center px-6 fade-in"
      style={{ background: "var(--hero-bg)" }}
    >
      {/* Subtle glow blob behind the heading */}
      <div
        aria-hidden="true"
        className="absolute w-80 h-80 rounded-full pointer-events-none blur-3xl opacity-20"
        style={{
          background: "var(--accent)",
          top: "25%",
          left: "50%",
          transform: "translateX(-50%)",
        }}
      />

      <p
        className="text-sm font-medium tracking-widest uppercase mb-4"
        style={{ color: "var(--accent)" }}
      >
        Welcome to my portfolio
      </p>

      <h1 className="text-4xl md:text-6xl font-bold leading-tight max-w-3xl"
      style={{color:"var(--heading)"}}
      >
        I build modern and user-friendly{" "}
        <span className="highlight">web experiences</span>
      </h1>

      <p
        className="mt-5 text-base md:text-lg"
        style={{ color: "var(--muted)" }}
      >
        Web
        Developer&nbsp;•&nbsp;JavaScript&nbsp;•&nbsp;React&nbsp;•&nbsp;Next.js&nbsp;•&nbsp;Express
      </p>

      <a
        href="#projects"
        className="btn px-8 py-3 rounded-md mt-10 inline-block text-sm font-semibold"
      >
        View my Work
      </a>
    </section>
  );
}
