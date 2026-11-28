"use client";

import React, { useEffect, useState } from "react";

export default function ScrollTopButton() {
    const [show, setShow] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            setShow(window.scrollY > 300);
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    return (
        show && (
            <button
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="fixed bottom-8 right-1 z-50 
            w-10 h-10 rounded-full 
            bg-[#1a1a1a]
            text-white
            shadow-[0_0_10px_#00ff88]
            hover:bg-accent hover:text-black
            transition"
            >
                <i className="fa-solid fa-arrow-up" />
            </button>
        )
    );
}