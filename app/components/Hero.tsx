"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

const slides = [
  {
    badge: "Strategy & Design",
    title: "We Build\nDigital\nFutures",
    description: "Strategy, design, and engineering — all under one roof. We turn ambitious ideas into products that scale.",
    gradient: "from-blue-500 via-indigo-500 to-purple-600",
    cta: { primary: "Start a Project", secondary: "Our Services" },
  },
  {
    badge: "Web & Mobile",
    title: "Crafting\nExceptional\nExperiences",
    description: "From sleek mobile apps to powerful web platforms — we build products that users love and businesses trust.",
    gradient: "from-emerald-500 via-teal-500 to-cyan-600",
    cta: { primary: "View Portfolio", secondary: "Contact Us" },
  },
  {
    badge: "Cloud & Data",
    title: "Scaling\nYour Business\nwith Cloud",
    description: "Cloud-native solutions, data analytics, and AI — we help you harness technology for competitive advantage.",
    gradient: "from-purple-500 via-pink-500 to-rose-600",
    cta: { primary: "Explore Services", secondary: "Book a Call" },
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 6000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  const slide = slides[current];

  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-white" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(37,99,235,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.4) 1px, transparent 1px)`,
          backgroundSize: "40px 40px",
        }}
      />

      {/* Floating shapes */}
      <div className="absolute top-20 left-[10%] w-16 h-16 border-2 border-blue-200 rounded-2xl rotate-45 animate-float opacity-50" style={{ animationDuration: "7s" }} />
      <div className="absolute top-40 right-[12%] w-10 h-10 border-2 border-indigo-200 rounded-full animate-float opacity-40" style={{ animationDuration: "5s", animationDelay: "1s" }} />
      <div className="absolute bottom-32 left-[15%] w-6 h-6 bg-blue-100 rounded-lg rotate-12 animate-float opacity-40" style={{ animationDuration: "6s", animationDelay: "2s" }} />
      <div className="absolute bottom-40 right-[18%] w-8 h-8 border-2 border-purple-200 rounded-xl animate-float opacity-30" style={{ animationDuration: "8s", animationDelay: "0.5s" }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div key={current} className="stagger">
            {/* Badge */}
            <div className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white border border-slate-200 shadow-lg shadow-slate-200/60 mb-8">
              <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${slide.gradient}`} />
              <span className="text-sm font-semibold text-slate-600">{slide.badge}</span>
            </div>

            {/* Headline */}
            <h1 className="text-6xl sm:text-7xl lg:text-[7.5rem] font-black text-slate-900 tracking-[-0.03em] leading-[0.88] whitespace-pre-line">
              {slide.title}
            </h1>

            {/* Description */}
            <div className="mt-10 flex items-start gap-5">
              <div className={`w-1.5 h-20 bg-gradient-to-b ${slide.gradient} rounded-full flex-shrink-0 mt-1 opacity-60`} />
              <p className="text-xl text-slate-500 max-w-lg leading-relaxed">
                {slide.description}
              </p>
            </div>

            {/* CTA buttons */}
            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <Link
                href={current === 1 ? "/portfolio" : current === 2 ? "/services" : "/contact"}
                className="group relative inline-flex items-center justify-center gap-3 px-10 py-5 bg-blue-600 text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-blue-500/30 hover:bg-blue-700 hover:-translate-y-0.5 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                <span className="relative">{slide.cta.primary}</span>
                <svg className="relative w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <Link
                href={current === 1 ? "/contact" : current === 2 ? "/contact" : "/services"}
                className="group inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-slate-700 font-bold text-lg rounded-2xl border-2 border-slate-200 hover:border-blue-300 hover:text-blue-600 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
              >
                <span>{slide.cta.secondary}</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>

            {/* Trust */}
            <div className="mt-14 flex flex-wrap items-center gap-8">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {["from-blue-500 to-blue-600", "from-indigo-500 to-indigo-600", "from-purple-500 to-purple-600", "from-pink-500 to-pink-600"].map((g, i) => (
                    <div key={i} className={`w-11 h-11 rounded-full bg-gradient-to-br ${g} border-[3px] border-white flex items-center justify-center shadow-md`}>
                      <span className="text-xs font-bold text-white">{["S", "J", "E", "R"][i]}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-slate-900 font-bold">250+ Projects</p>
                  <p className="text-slate-400 text-sm">Delivered worldwide</p>
                </div>
              </div>
              <div className="h-10 w-px bg-slate-200" />
              <div className="flex items-center gap-2">
                <div className="flex gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="text-sm text-slate-600 font-bold">4.9/5</span>
                <span className="text-xs text-slate-400">on Clutch</span>
              </div>
            </div>
          </div>

          {/* Right: Slide Visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-square">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-full border-2 border-blue-100/60" />
              <div className="absolute inset-6 rounded-full border border-indigo-100/60" />

              {/* Spinning ring */}
              <div
                key={`ring-${current}`}
                className="absolute inset-0 rounded-full animate-spin"
                style={{
                  background: `conic-gradient(from 0deg, ${current === 0 ? "rgba(37,99,235,0.25)" : current === 1 ? "rgba(16,185,129,0.25)" : "rgba(168,85,247,0.25)"}, transparent)`,
                  animation: "spin 12s linear infinite",
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #fff calc(100% - 3px))",
                  WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 3px), #fff calc(100% - 3px))",
                }}
              />

              {/* Center card */}
              <div className="absolute inset-16 bg-white rounded-3xl shadow-2xl shadow-slate-200/60 border border-slate-100 overflow-hidden">
                <div className={`h-2.5 bg-gradient-to-r ${slide.gradient}`} />
                <div className="p-8 flex flex-col items-center justify-center h-full relative">
                  <div
                    className="absolute inset-0 opacity-[0.02]"
                    style={{ backgroundImage: "radial-gradient(circle, #000 1px, transparent 1px)", backgroundSize: "16px 16px" }}
                  />
                  <div className={`relative w-20 h-20 rounded-2xl bg-gradient-to-br ${slide.gradient} flex items-center justify-center mb-5 shadow-xl`}>
                    <span className="text-4xl font-black text-white">M</span>
                  </div>
                  <p className="relative text-xl font-black text-slate-900 tracking-tight">MimoCorp</p>
                  <p className="relative text-sm text-slate-400 mt-1">{slide.badge}</p>
                  <div className="relative grid grid-cols-2 gap-3 w-full mt-6">
                    <div className="p-4 rounded-xl bg-blue-50 border border-blue-100 text-center">
                      <p className="text-3xl font-black text-blue-600">98%</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Satisfaction</p>
                    </div>
                    <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-center">
                      <p className="text-3xl font-black text-indigo-600">12+</p>
                      <p className="text-[10px] text-slate-500 uppercase tracking-wider mt-1">Years</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 animate-float" style={{ animationDuration: "5s" }}>
                <div className="px-5 py-2.5 rounded-2xl bg-white border border-green-200 shadow-xl shadow-green-100/60">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                    <span className="text-sm font-bold text-green-700">System Online</span>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-10 -left-6 animate-float" style={{ animationDuration: "6s", animationDelay: "1s" }}>
                <div className="px-5 py-2.5 rounded-2xl bg-white border border-blue-200 shadow-xl shadow-blue-100/60">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M12 7a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0V8.414l-4.293 4.293a1 1 0 01-1.414 0L8 10.414l-4.293 4.293a1 1 0 01-1.414-1.414l5-5a1 1 0 011.414 0L11 10.586 14.586 7H12z" clipRule="evenodd" />
                    </svg>
                    <span className="text-sm font-bold text-blue-700">+40% Growth</span>
                  </div>
                </div>
              </div>
              <div className="absolute top-1/2 -right-8 animate-float" style={{ animationDuration: "7s", animationDelay: "2s" }}>
                <div className="px-5 py-2.5 rounded-2xl bg-white border border-amber-200 shadow-xl shadow-amber-100/60">
                  <div className="flex items-center gap-2">
                    <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="text-sm font-bold text-amber-700">5.0 Rating</span>
                  </div>
                </div>
              </div>

              {/* Floating shapes */}
              <div className="absolute top-[8%] left-[0%] w-14 h-14 border-2 border-blue-200/60 rounded-2xl rotate-12 animate-float" style={{ animationDuration: "8s" }} />
              <div className="absolute bottom-[12%] right-[0%] w-10 h-10 border-2 border-indigo-200/60 rounded-full animate-float" style={{ animationDuration: "6s", animationDelay: "0.5s" }} />
            </div>
          </div>
        </div>

        {/* Slider controls */}
        <div className="mt-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-all shadow-sm"
            >
              <HiChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 hover:border-blue-300 hover:text-blue-600 transition-all shadow-sm"
            >
              <HiChevronRight size={22} />
            </button>
          </div>

          <div className="flex items-center gap-3">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === current ? "w-10 bg-blue-600" : "w-2 bg-slate-200 hover:bg-slate-300"
                }`}
              />
            ))}
            <span className="ml-3 text-sm text-slate-400 font-medium">
              {current + 1} / {slides.length}
            </span>
          </div>
        </div>
      </div>

      {/* Bottom tech bar */}
      <div className="absolute bottom-0 left-0 right-0">
        <div className="h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
        <div className="flex justify-center gap-8 py-5 bg-white/80 backdrop-blur-sm">
          {["React", "Next.js", "TypeScript", "Node.js", "AWS", "Tailwind"].map((tech) => (
            <span key={tech} className="text-sm font-semibold text-slate-300">{tech}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
