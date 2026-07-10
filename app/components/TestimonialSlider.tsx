"use client";

import { useState, useEffect, useCallback } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, TechFlow Inc.",
    text: "MimoCorp transformed our entire digital infrastructure. Their team delivered on time, on budget, and beyond our expectations. The results speak for themselves.",
    gradient: "from-blue-500 to-indigo-600",
    rating: 5,
  },
  {
    name: "James Mitchell",
    role: "CEO, GreenLeaf Co.",
    text: "Working with MimoCorp was a game-changer. They understood our vision and built exactly what we needed to scale. Highly recommend their team.",
    gradient: "from-emerald-500 to-teal-600",
    rating: 5,
  },
  {
    name: "Emily Rodriguez",
    role: "VP Marketing, NovaPay",
    text: "The analytics dashboard they built gives us real-time insights we never had before. Revenue is up 40% since launch. Fantastic work.",
    gradient: "from-amber-500 to-orange-600",
    rating: 5,
  },
  {
    name: "David Park",
    role: "Founder, DataPrime",
    text: "MimoCorp's expertise in cloud solutions helped us reduce infrastructure costs by 60% while improving performance. True professionals.",
    gradient: "from-purple-500 to-pink-600",
    rating: 5,
  },
];

export default function TestimonialSlider() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % testimonials.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [isPaused, next]);

  return (
    <section
      className="py-28 bg-slate-50"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-16">
          <div>
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Testimonials</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Client <span className="gradient-text">Stories</span>
            </h2>
          </div>
          <div className="flex items-center gap-3 mt-6 sm:mt-0">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-all"
            >
              <HiChevronLeft size={22} />
            </button>
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-600 border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-all"
            >
              <HiChevronRight size={22} />
            </button>
          </div>
        </div>

        {/* Slider Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          {/* Main testimonial */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-10 border border-slate-100 shadow-xl shadow-slate-100/50 relative overflow-hidden">
            {/* Quote mark */}
            <div className="absolute top-6 right-8 text-8xl text-blue-100 font-serif leading-none">&ldquo;</div>

            {/* Stars */}
            <div className="flex gap-1 mb-6">
              {[...Array(testimonials[current].rating)].map((_, i) => (
                <svg key={i} className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>

            {/* Quote */}
            <p className="text-xl text-slate-600 leading-relaxed mb-8 relative z-10">
              &ldquo;{testimonials[current].text}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4">
              <div className={`w-14 h-14 rounded-full bg-gradient-to-br ${testimonials[current].gradient} flex items-center justify-center shadow-md`}>
                <span className="text-lg font-bold text-white">
                  {testimonials[current].name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div>
                <p className="font-bold text-slate-900">{testimonials[current].name}</p>
                <p className="text-sm text-slate-500">{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          {/* Side thumbnails */}
          <div className="space-y-4">
            {testimonials.map((t, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-full text-left p-5 rounded-2xl border transition-all duration-300 ${
                  i === current
                    ? "bg-white border-blue-200 shadow-lg shadow-blue-100/50"
                    : "bg-white/50 border-slate-100 hover:border-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center flex-shrink-0`}>
                    <span className="text-xs font-bold text-white">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="font-bold text-slate-900 text-sm truncate">{t.name}</p>
                    <p className="text-xs text-slate-400 truncate">{t.role}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-3 mt-12">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-blue-600" : "w-2 bg-slate-200 hover:bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
