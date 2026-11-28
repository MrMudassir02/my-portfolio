"use client";

import { useState } from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          text: data.error || "Something went wrong. Please try again.",
        });
      } else {
        setStatus({
          type: "success",
          text: `Thank you ${name}, your message has been sent successfully!`,
        });
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setStatus({
        type: "error",
        text: "Network error. Please check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="py-28 fade-in"
      style={{ background: "var(--surface)", color: "var(--text)" }}
    >
      <div className="container-max text-center">
        <h2 className="text-3xl md:text-4xl font-semibold text-[color:var(--accent)] mb-4">
          Let’s Connect
        </h2>

        <p className="text-[color:var(--muted)] max-w-xl mx-auto mb-14">
          Have a project or want to collaborate? Drop a message below or reach me
          through my socials!
        </p>

        <div className="flex flex-col items-center gap-10">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-[420px] bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-8 flex flex-col gap-5"
          >
            <input
              type="text"
              placeholder="Your name"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-4 py-3 rounded-md outline-none border border-white/10"
              style={{ background: "var(--input-bg)", color: "var(--text)" }}
            />

            <input
              type="email"
              placeholder="Your Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-4 py-3 rounded-md outline-none border border-white/10"
              style={{ background: "var(--input-bg)", color: "var(--text)" }}
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="px-4 py-3 rounded-md outline-none resize-none border border-white/10"
              style={{ background: "var(--input-bg)", color: "var(--text)" }}
            />

            <button
              type="submit"
              disabled={loading}
              className="mt-4 px-8 py-3 bg-[color:var(--accent)] text-black font-semibold rounded-md hover:bg-[color:var(--accentHover)] transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>

          {status.text && (
            <p
              className={`font-medium max-w-md ${
                status.type === "error"
                  ? "text-red-400"
                  : "text-[color:var(--accent)]"
              }`}
            >
              {status.text}
            </p>
          )}

          <div className="flex gap-8 text-2xl">
            <a
              href="mailto:kmd098615@gmail.com"
              className="hover:text-[color:var(--accent)]"
            >
              <FaEnvelope />
            </a>
            <a
              href="https://github.com/MrMudassir02"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[color:var(--accent)]"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/mr-mudassir-a11a40221/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[color:var(--accent)]"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
