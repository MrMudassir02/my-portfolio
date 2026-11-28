"use client";

import { useTheme } from "../hooks/useTheme";
import { FaSun, FaMoon } from "react-icons/fa";

export default function Footer() {

    const { theme, toggleTheme } = useTheme();

    return (
        <footer className="py-6 text-center border-t border-white/10"
            style={{ background: "var(--surface)", color: "var(--text)" }}
        >

            <p className="text-[color:var(--muted)] mb-4">
                © 2025 Mudassir. All Rights Reserved.
            </p>

            <button
                onClick={toggleTheme}
                className="w-12 h-12 rounded-full flex items-center justify-center shadow"
                style={{ background: "var(--surface)" }}
            >
                {theme === "dark" ?
                    <FaSun color="var(--accent)" /> :
                    <FaMoon color="var(--accent)" />}
            </button>

        </footer>
    );
}
