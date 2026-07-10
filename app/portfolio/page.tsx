"use client";

import Link from "next/link";
import { useState } from "react";
import PageHero from "../components/PageHero";

const categories = ["All", "Web", "Mobile", "Branding", "Dashboard"];

const projects = [
  {
    title: "FinVault Banking App",
    category: "Mobile",
    description: "A modern mobile banking experience with biometric login and real-time transactions.",
    gradient: "from-blue-500 to-indigo-600",
    tags: ["React Native", "Node.js", "MongoDB"],
  },
  {
    title: "GreenLeaf E-Commerce",
    category: "Web",
    description: "Sustainable products marketplace with AI-powered recommendations.",
    gradient: "from-emerald-500 to-teal-600",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
  },
  {
    title: "CloudVault Dashboard",
    category: "Dashboard",
    description: "Real-time infrastructure monitoring for cloud-native applications.",
    gradient: "from-purple-500 to-pink-600",
    tags: ["React", "D3.js", "WebSocket"],
  },
  {
    title: "NovaPay Rebrand",
    category: "Branding",
    description: "Complete brand identity overhaul for a fintech startup.",
    gradient: "from-amber-500 to-orange-600",
    tags: ["Figma", "Illustrator", "Motion"],
  },
  {
    title: "DataPrime Analytics",
    category: "Dashboard",
    description: "Enterprise analytics platform with custom reporting and AI insights.",
    gradient: "from-cyan-500 to-blue-600",
    tags: ["Vue.js", "Python", "TensorFlow"],
  },
  {
    title: "Skyline Travel App",
    category: "Mobile",
    description: "AI-powered travel planning with personalized itineraries.",
    gradient: "from-rose-500 to-red-600",
    tags: ["Flutter", "Firebase", "Maps API"],
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <main className="pt-24">
      <PageHero
        badge="Our Work"
        title="Portfolio & Case Studies"
        description="Explore our latest projects. Each one tells a story of innovation, collaboration, and measurable results."
        breadcrumbs={[{ label: "Portfolio" }]}
        visual="portfolio"
      />

      {/* Filter Tabs */}
      <section className="py-8 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-md shadow-blue-500/25"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <article
                key={project.title}
                className="group rounded-2xl overflow-hidden border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all duration-300 cursor-pointer"
              >
                {/* Image */}
                <div className={`relative h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                  {/* Decorative shapes */}
                  <div className="absolute inset-0 opacity-20">
                    <div className="absolute top-6 right-6 w-24 h-24 border-2 border-white rounded-full" />
                    <div className="absolute bottom-6 left-6 w-16 h-16 border-2 border-white rounded-lg rotate-12" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white/30 rounded-lg" />
                  </div>
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                    <span className="px-6 py-3 bg-white text-slate-900 font-bold rounded-xl opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      View Project
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-xl font-bold text-slate-900 mt-2 mb-2 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-500 leading-relaxed mb-4">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Ready to Start Your Project?
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            Let&apos;s create something amazing together. Tell us about your vision.
          </p>
          <Link href="/contact" className="inline-flex mt-8 px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25">
            Get a Free Quote
          </Link>
        </div>
      </section>
    </main>
  );
}
