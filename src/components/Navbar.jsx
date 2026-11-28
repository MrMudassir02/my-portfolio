"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "../hooks/useTheme";
import { FaSun, FaMoon, FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 nav-glass ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      <nav className="container-max flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#home"
          className="text-xl font-bold logo"
          style={{ color: "var(--accent)" }}
        >
          Mudassir
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm font-medium transition-colors duration-200 hover:text-[color:var(--accent)]"
                style={{ color: "var(--text)" }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right: Theme Toggle + Hamburger */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="w-9 h-9 flex items-center justify-center rounded-full transition-all duration-200 hover:scale-110"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
          >
            {theme === "dark" ? (
              <FaSun style={{ color: "var(--accent)" }} />
            ) : (
              <FaMoon style={{ color: "var(--accent)" }} />
            )}
          </button>

          {/* Hamburger (mobile) */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-full"
            style={{
              background: "var(--surface)",
              border: "1px solid var(--border)",
            }}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <FaTimes style={{ color: "var(--accent)" }} />
            ) : (
              <FaBars style={{ color: "var(--accent)" }} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
          style={{
            background: "var(--nav-bg)",
            borderTop: "1px solid var(--border)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className="text-sm font-medium py-1 transition-colors duration-200 hover:text-[color:var(--accent)]"
              style={{ color: "var(--text)" }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
