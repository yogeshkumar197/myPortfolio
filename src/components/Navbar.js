"use client";
import { motion } from "framer-motion";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full backdrop-blur-md border-b border-gray-600/20 dark:border-gray-300/10 py-4 px-10 flex justify-between items-center z-50"
    >
      <h2 className="text-2xl font-bold tracking-wide">
        Y<span className="text-blue-500">K</span>.
      </h2>

      <nav className="space-x-6 font-medium hidden md:flex">
        <a href="#home" className="hover:text-blue-500 transition">Home</a>
        <a href="#projects" className="hover:text-blue-500 transition">Projects</a>
        <a href="#contact" className="hover:text-blue-500 transition">Contact</a>
      </nav>

      <ThemeToggle />
    </motion.header>
  );
}
