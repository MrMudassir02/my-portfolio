"use client";

import React, { useEffect, useState } from "react";

export default function ThemeToggle() {

    const [isDark, setIsDark] = useState(true);

    useEffect(() => {
        const stored = localStorage.getItem("theme");
        if (stored === "light") {
            document.documentElement.classList.remove("dark");
            setIsDark(false);
        } else {
            document.documentElement.classList.add("dark");
            setIsDark(true);
        }
    }, []);

    const toggleTheme = () => {
        if (isDark) {
            document.documentElement.classList.remove("dark");
            localStorage.setItem("theme", "light");
            setIsDark(false);
        } else {
            document.documentElement.classList.add("dark");
            localStorage.setItem("theme", "dark");
            setIsDark(true);
        }
    };

    return (
        <button
            onClick={toggleTheme}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-[#1a1a1a] hover:bg-accent hover:text-black transition"
        >
            {isDark ? <i className="fa-solid fa-sun" /> : <i className="fa-solid fa-moon" />}
        </button>
    );
}
