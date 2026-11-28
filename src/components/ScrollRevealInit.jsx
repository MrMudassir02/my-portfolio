"use client";

import { useEffect } from "react";
import initScrollReveal from "../utils/scrollReveal";

export default function ScrollRevealInit() {
  useEffect(() => {
    const timer = setTimeout(() => initScrollReveal(), 100);
    return () => clearTimeout(timer);
  }, []);

  return null;
}
