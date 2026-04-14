// =========================
// PREMIUM NEXT.JS PORTFOLIO (FINAL FIXED)
// =========================

"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen font-sans">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </main>
  );
}

// ================= NAVBAR =================
function Navbar() {
  return (
    <div className="fixed top-0 w-full backdrop-blur-md bg-white/5 border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto flex justify-between p-4">
        <h1 className="font-bold">Isra Iqbal</h1>
        <div className="space-x-6">
          <a href="#projects" className="hover:text-gray-300">Projects</a>
          <a href="#contact" className="hover:text-gray-300">Contact</a>
        </div>
      </div>
    </div>
  );
}

// ================= HERO =================
function Hero() {
  return (
    <section className="h-screen flex flex-col justify-center items-center text-center">
      <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
        className="text-6xl md:text-8xl font-black tracking-tight mb-6 text-white">
        Isra Iqbal
      </motion.h1>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        className="mt-4 text-gray-400">
        AI/ML Engineer | Building intelligent systems with data
      </motion.p>

      <div className="mt-6 space-x-4">
        <a href="#projects" className="px-6 py-2 bg-white text-black rounded-xl">View Projects</a>
        <a href="#contact" className="px-6 py-2 border border-white rounded-xl">Contact</a>
      </div>
    </section>
  );
}

// ================= ABOUT =================
function About() {
  return (
    <section className="max-w-4xl mx-auto py-20 px-6 text-center">
      <h2 className="text-3xl font-semibold mb-4">About Me</h2>
      <p className="text-gray-400 leading-relaxed">
        I’m Isra Iqbal, an AI/ML-focused Computer Science student driven by a deep curiosity for how data can be transformed into intelligent, real-world solutions. I specialize in building predictive models and automation systems that don’t just analyze information but actively create impact. From forecasting air quality using time-series models to developing user-centric applications, I combine technical precision with problem-solving creativity. I’m particularly interested in Generative AI, machine learning systems, and scalable data-driven products that bridge the gap between raw data and meaningful decisions.
      </p>
    </section>
  );
}

// ================= SKILLS =================
function Skills() {
  const skillGroups = {
    "Languages": ["Python","C","Java","SQL"],
    "Technologies/Frameworks":["NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Seaborn"],
    "Developer Tools": ["VS Code", "Git", "GitHub", "Jupyter Notebook","Google Colab"],
    "AI & Gen AI": ["Machine Learning", "NLP basics (text processing, tokenization)", "Generative AI fundamentals", "Prompt Engineering"]
  };

  return (
    <section className="max-w-6xl mx-auto py-20 px-6">
      <h2 className="text-3xl text-center mb-10">Skills</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {Object.entries(skillGroups).map(([category, items], i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-md">
            <h3 className="text-xl font-semibold mb-4">{category}</h3>
            <div className="flex flex-wrap gap-3">
              {items.map((skill, j) => (
                <motion.span key={j} whileHover={{ scale: 1.1 }}
                  className="px-3 py-1 bg-white/10 rounded-lg text-sm">
                  {skill}
                </motion.span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// ================= PROJECTS =================
function Projects() {
  const [active, setActive] = useState(null);

  const data = [
    {
      title: "AQI Prediction Model",
      subtitle: "AQI Prediction Model using Facebook Prophet Algorithm | Python, NumPy, Matplotlib, Seaborn | May 2025",
      details: [
        "Developed a data-driven application to analyze and predict air quality using historical datasets",
        "Built a data preprocessing pipeline using Pandas and NumPy to clean and analyze 4+ years of pollution data.",
        "Implemented model evaluation using MAE and RMSE for performance validation.",
        "Visualized insights using graphs to support data-driven decision making"
      ],
      github: "https://github.com/israiqbal/AQIprediction",
      
    },
    {
      title: "MediCare — Medication Tracking System",
      subtitle: "MediCare — Medication Tracking System | HTML, CSS, JavaScript | December 2025",
      details: [
        "Built a browser-based medication management system using HTML, CSS, and JavaScript.",
        "Implemented automated dose reminders using Web Notifications API + audio alerts.",
        "Designed a client-side data storage system using localStorage to store medication schedules.",
        "Developed an interactive 7-day adherence dashboard to track medication history."
      ],
      github: "https://github.com/israiqbal/MediCare",
      
    }
  ];

  return (
    <section id="projects" className="max-w-6xl mx-auto py-20 px-6 scroll-mt-20">
      <h2 className="text-3xl text-center mb-10">Projects</h2>

      <div className="grid md:grid-cols-2 gap-8">
        {data.map((p, i) => (
          <motion.div key={i} whileHover={{ scale: 1.05 }}
            onClick={() => setActive(p)}
            className="cursor-pointer p-6 bg-white/5 border border-white/10 rounded-xl">
            <h3 className="text-xl font-bold">{p.title}</h3>
          </motion.div>
        ))}
      </div>

      {active && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center">
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl max-w-md">
            <h3 className=\"text-xl font-bold\">{active.title}</h3>
            <p className=\"text-sm text-gray-400 mb-4\">{active.subtitle}</p>

            <ul className="list-disc pl-5 text-gray-300">
              {active.details.map((d, i) => <li key={i}>{d}</li>)}
            </ul>

            <div className="mt-4 space-x-4">
              <a href={active.github} target="_blank" rel="noopener noreferrer" className="underline">GitHub</a>
              {active.colab && (
                <a href={active.colab} target="_blank" rel="noopener noreferrer" className="underline">Colab</a>
              )}
            </div>

            <button onClick={() => setActive(null)} className="mt-6 px-4 py-2 border rounded">
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

// ================= CONTACT =================
function Contact() {
  return (
    <section id="contact" className="max-w-4xl mx-auto py-20 px-6 text-center scroll-mt-20">
      <h2 className="text-3xl mb-6">Contact</h2>

      <div className="space-y-3 text-gray-300">
        <a href="mailto:israiqbal2018@gmail.com" className="block underline hover:text-white">
          israiqbal2018@gmail.com
        </a>

        <a href="https://github.com/israiqbal" target="_blank" rel="noopener noreferrer"
          className="block underline hover:text-white">
          github.com/israiqbal
        </a>

        <a href="https://linkedin.com/in/israiqbal" target="_blank" rel="noopener noreferrer"
          className="block underline hover:text-white">
          linkedin.com/in/israiqbal
        </a>
      </div>
    </section>
  );
}


