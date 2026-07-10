"use client";

import { useState, useEffect, useCallback } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

const projects = [
  {
    title: "FinVault Banking App",
    category: "Mobile",
    description: "A modern mobile banking experience with biometric login and real-time transactions.",
    gradient: "from-blue-500 to-indigo-600",
    tags: ["React Native", "Node.js", "MongoDB"],
    stat: { value: "3x", label: "User Growth" },
  },
  {
    title: "GreenLeaf E-Commerce",
    category: "Web",
    description: "Sustainable products marketplace with AI-powered recommendations.",
    gradient: "from-emerald-500 to-teal-600",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    stat: { value: "40%", label: "Revenue Up" },
  },
  {
    title: "CloudVault Dashboard",
    category: "Dashboard",
    description: "Real-time infrastructure monitoring for cloud-native applications.",
    gradient: "from-purple-500 to-pink-600",
    tags: ["React", "D3.js", "WebSocket"],
    stat: { value: "99.9%", label: "Uptime" },
  },
  {
    title: "NovaPay Rebrand",
    category: "Branding",
    description: "Complete brand identity overhaul for a fintech startup.",
    gradient: "from-amber-500 to-orange-600",
    tags: ["Figma", "Illustrator", "Motion"],
    stat: { value: "2x", label: "Brand Recall" },
  },
  {
    title: "DataPrime Analytics",
    category: "Dashboard",
    description: "Enterprise analytics platform with custom reporting and AI insights.",
    gradient: "from-cyan-500 to-blue-600",
    tags: ["Vue.js", "Python", "TensorFlow"],
    stat: { value: "50%", label: "Faster Reports" },
  },
];

export default function ProjectSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % projects.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + projects.length) % projects.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section
      className="py-28 bg-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16">
          <div>
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Featured Work</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Our <span className="gradient-text">Portfolio</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-6 sm:mt-0">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-100 hover:text-blue-600 transition-all"
            >
              <HiChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-blue-100 hover:text-blue-600 transition-all"
            >
              <HiChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Slider */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Image */}
          <div className={`relative h-80 lg:h-[28rem] rounded-3xl bg-gradient-to-br ${projects[current].gradient} overflow-hidden transition-all duration-500`}>
            {/* Decorative shapes */}
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-8 right-8 w-32 h-32 border-2 border-white rounded-full" />
              <div className="absolute bottom-8 left-8 w-24 h-24 border-2 border-white rounded-xl rotate-12" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 rounded-lg" />
            </div>

            {/* Stat badge */}
            <div className="absolute top-6 left-6 px-5 py-3 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/30">
              <p className="text-3xl font-black text-white">{projects[current].stat.value}</p>
              <p className="text-xs text-white/80 font-medium">{projects[current].stat.label}</p>
            </div>

            {/* Category badge */}
            <div className="absolute bottom-6 right-6 px-4 py-2 bg-white rounded-xl shadow-lg">
              <span className="text-sm font-bold text-slate-900">{projects[current].category}</span>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="text-sm font-semibold text-blue-600">{projects[current].category}</span>
            <h3 className="text-3xl sm:text-4xl font-black text-slate-900 mt-2 mb-4">
              {projects[current].title}
            </h3>
            <p className="text-lg text-slate-500 leading-relaxed mb-6">
              {projects[current].description}
            </p>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-8">
              {projects[current].tags.map((tag) => (
                <span key={tag} className="px-4 py-2 bg-slate-100 text-slate-600 text-sm font-semibold rounded-full">
                  {tag}
                </span>
              ))}
            </div>

            {/* Progress dots */}
            <div className="flex items-center gap-3">
              {projects.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === current ? "w-8 bg-blue-600" : "w-2 bg-slate-200 hover:bg-slate-300"
                  }`}
                />
              ))}
              <span className="ml-3 text-sm text-slate-400 font-medium">
                {current + 1} / {projects.length}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
