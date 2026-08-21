"use client";

import React, { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-xl bg-slate-800/50 border border-slate-700/50 animate-pulse" />
    );
  }

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
      className="relative p-2.5 rounded-xl transition-all duration-300 border backdrop-blur-md
        dark:bg-slate-900/80 dark:border-slate-800 dark:hover:border-indigo-500/50 dark:text-amber-400 dark:hover:text-amber-300
        bg-slate-100/90 border-slate-200 hover:border-indigo-400/50 text-indigo-700 hover:text-indigo-900
        shadow-sm hover:shadow-md hover:scale-105 active:scale-95 group"
    >
      {theme === "dark" ? (
        <Sun className="w-5 h-5 transition-transform duration-500 group-hover:rotate-45" />
      ) : (
        <Moon className="w-5 h-5 transition-transform duration-500 group-hover:-rotate-12" />
      )}
    </button>
  );
}
