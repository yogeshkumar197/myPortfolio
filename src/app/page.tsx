"use client";
import Navbar from "../components/Navbar";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, FileDown } from "lucide-react";

export default function Home() {
  return (
    <main className="bg-gray-100 dark:bg-[#0a0a0a] transition-all duration-300 min-h-screen text-gray-900 dark:text-gray-100">

      <Navbar />

      {/* HERO SECTION */}
      <section id="home" className="flex flex-col items-center justify-center h-screen text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          Hi, I'm <span className="text-blue-500">Yogesh</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.7 }}
          className="text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-xl mb-8"
        >
          A Frontend Developer passionate about building aesthetic, fast and user-friendly web applications.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="flex gap-6 mb-8"
        >
          <a href="#" className="hover:text-blue-500 transition">
            <Github size={28} />
          </a>
          <a href="#" className="hover:text-blue-500 transition">
            <Linkedin size={28} />
          </a>
          <a href="#" className="hover:text-blue-500 transition">
            <Mail size={28} />
          </a>
        </motion.div>

        <motion.a
          href="/resume.pdf"
          download
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 px-8 py-3 rounded-xl text-lg font-semibold bg-blue-600 hover:bg-blue-700 transition-all shadow-md"
        >
          <FileDown size={20} /> Download Resume
        </motion.a>
      </section>


      {/* PROJECTS */}
      <section id="projects" className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-12"
        >
          Featured Projects 🔧
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 w-full max-w-4xl"
        >
          {/* Placeholder project cards */}
          <div className="p-6 bg-white dark:bg-[#111] border border-gray-300/20 dark:border-gray-700 rounded-xl shadow hover:scale-[1.02] transition">
            <h3 className="text-2xl font-semibold mb-2">Project One</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Short description of your project goes here.
            </p>
            <button className="text-blue-500 hover:underline">View →</button>
          </div>
          <div className="p-6 bg-white dark:bg-[#111] border border-gray-300/20 dark:border-gray-700 rounded-xl shadow hover:scale-[1.02] transition">
            <h3 className="text-2xl font-semibold mb-2">Project Two</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Short description of your project goes here.
            </p>
            <button className="text-blue-500 hover:underline">View →</button>
          </div>
        </motion.div>
      </section>


      {/* CONTACT */}
      <section id="contact" className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-4xl font-bold mb-6"
        >
          Let's Connect 📬
        </motion.h2>

        <p className="text-lg text-gray-500 dark:text-gray-400 max-w-md mb-6">
          Have a project, collaboration idea, or just want to say hi?
        </p>

        <motion.a
          href="mailto:example@gmail.com"
          whileHover={{ scale: 1.05 }}
          className="px-8 py-3 rounded-xl text-lg font-semibold bg-blue-600 hover:bg-blue-700 transition shadow-lg"
        >
          Send Message ✉️
        </motion.a>
      </section>


      {/* FOOTER */}
      <footer className="py-6 text-center text-gray-500 dark:text-gray-400 border-t border-gray-300/30 dark:border-gray-700/30">
        © 2025 Yogesh — Built with ❤️ using Next.js
      </footer>
    </main>
  );
}
