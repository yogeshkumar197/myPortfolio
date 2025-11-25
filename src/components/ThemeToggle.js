"use client";
import { useState, useEffect } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState("");

  useEffect(() => {
    if (localStorage.theme) {
      setTheme(localStorage.theme);
      document.documentElement.classList.add(localStorage.theme);
    } else {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(newTheme);
    localStorage.theme = newTheme;
  };

  return (
    <button
      onClick={toggleTheme}
      className="p-2 text-lg bg-gray-700 dark:bg-gray-200 dark:text-black text-white rounded-full shadow-md hover:scale-105 transition-transform"
    >
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
