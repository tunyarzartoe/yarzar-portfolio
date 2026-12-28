"use client";
import { useTheme } from "next-themes";
import React, { useEffect, useState } from "react";
import { HiSun, HiMoon } from "react-icons/hi2";

const ThemeSwitcher = () => {
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="w-9 h-9 rounded-md bg-slate-100 dark:bg-slate-800" />;
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex items-center justify-center w-9 h-9 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      aria-label="Toggle Theme"
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
    >
      {isDark ? (
        <HiSun className="text-base text-amber-400" />
      ) : (
        <HiMoon className="text-base text-slate-700" />
      )}
    </button>
  );
};

export default ThemeSwitcher;
