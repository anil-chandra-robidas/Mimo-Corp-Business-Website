import Link from "next/link";
import { HiChevronRight, HiHome } from "react-icons/hi";
import React from "react";

interface PageHeroProps {
  badge: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
  visual?: "about" | "services" | "contact" | "portfolio" | "team" | "skills";
}

function HeroVisual({ type }: { type: string }) {
  const visuals: Record<string, React.ReactNode> = {
    about: (
      <>
        {/* Large circle */}
        <div className="absolute inset-0 rounded-full border-2 border-blue-100" />
        <div className="absolute inset-6 rounded-full border border-indigo-100" />
        {/* Spinning ring */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background: "conic-gradient(from 0deg, rgba(37,99,235,0.2), rgba(124,58,237,0.15), rgba(236,72,153,0.1), rgba(37,99,235,0.2))",
            animation: "spin 20s linear infinite",
            mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #fff calc(100% - 2px))",
            WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #fff calc(100% - 2px))",
          }}
        />
        {/* Center card */}
        <div className="absolute inset-16 bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-slate-100 flex flex-col items-center justify-center p-6">
          <div className="text-6xl font-black text-blue-100 mb-2">250+</div>
          <p className="text-sm font-bold text-blue-600">Projects Delivered</p>
          <p className="text-xs text-slate-400 mt-1">Since 2020</p>
        </div>
        {/* Floating elements */}
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-2 bg-white rounded-xl border border-green-200 shadow-lg animate-float">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs font-bold text-green-700">Trusted</span>
          </div>
        </div>
        <div className="absolute bottom-8 -left-4 px-4 py-2 bg-white rounded-xl border border-blue-200 shadow-lg animate-float" style={{ animationDelay: "1s" }}>
          <span className="text-xs font-bold text-blue-700">12+ Years</span>
        </div>
      </>
    ),
    services: (
      <>
        <div className="absolute inset-0 rounded-3xl border-2 border-blue-100" />
        <div className="absolute inset-6 rounded-3xl border border-indigo-100" />
        {/* Center card */}
        <div className="absolute inset-12 bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-slate-100 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500" />
          <div className="p-6 grid grid-cols-2 gap-3 h-full">
            {["Web", "Mobile", "Cloud", "Design"].map((item, i) => (
              <div key={item} className={`rounded-xl flex items-center justify-center font-bold text-white text-sm ${
                ["bg-blue-500", "bg-indigo-500", "bg-purple-500", "bg-pink-500"][i]
              }`}>
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -top-3 right-8 px-4 py-2 bg-white rounded-xl border border-amber-200 shadow-lg animate-float">
          <span className="text-xs font-bold text-amber-700">6 Services</span>
        </div>
        <div className="absolute bottom-10 -left-4 px-4 py-2 bg-white rounded-xl border border-green-200 shadow-lg animate-float" style={{ animationDelay: "1s" }}>
          <span className="text-xs font-bold text-green-700">Full Stack</span>
        </div>
      </>
    ),
    contact: (
      <>
        <div className="absolute inset-0 rounded-full border-2 border-blue-100" />
        <div className="absolute inset-6 rounded-full border border-indigo-100" />
        <div className="absolute inset-0 rounded-full" style={{
          background: "conic-gradient(from 0deg, rgba(37,99,235,0.2), rgba(124,58,237,0.15), rgba(236,72,153,0.1), rgba(37,99,235,0.2))",
          animation: "spin 20s linear infinite",
          mask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #fff calc(100% - 2px))",
          WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 2px), #fff calc(100% - 2px))",
        }} />
        <div className="absolute inset-16 bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-slate-100 flex flex-col items-center justify-center p-6 gap-4">
          <div className="w-16 h-16 rounded-2xl bg-blue-500 flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <p className="text-sm font-bold text-slate-900">24h Response</p>
        </div>
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-2 bg-white rounded-xl border border-green-200 shadow-lg animate-float">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="text-xs font-bold text-green-700">Online</span>
          </div>
        </div>
      </>
    ),
    portfolio: (
      <>
        <div className="absolute inset-0 rounded-3xl border-2 border-blue-100" />
        <div className="absolute inset-6 rounded-3xl border border-indigo-100" />
        <div className="absolute inset-10 bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-slate-100 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-emerald-500 to-teal-500" />
          <div className="p-4 space-y-3">
            {[
              { name: "FinVault", color: "bg-blue-500" },
              { name: "GreenLeaf", color: "bg-emerald-500" },
              { name: "CloudVault", color: "bg-purple-500" },
            ].map((p) => (
              <div key={p.name} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                <div className={`w-10 h-10 rounded-lg ${p.color}`} />
                <div>
                  <p className="text-xs font-bold text-slate-900">{p.name}</p>
                  <p className="text-[10px] text-slate-400">Completed</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -top-3 right-8 px-4 py-2 bg-white rounded-xl border border-blue-200 shadow-lg animate-float">
          <span className="text-xs font-bold text-blue-700">6 Projects</span>
        </div>
      </>
    ),
    team: (
      <>
        <div className="absolute inset-0 rounded-full border-2 border-blue-100" />
        <div className="absolute inset-6 rounded-full border border-indigo-100" />
        <div className="absolute inset-12 bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-slate-100 overflow-hidden flex items-center justify-center">
          <div className="grid grid-cols-3 gap-3 p-6">
            {["from-blue-500 to-blue-600", "from-indigo-500 to-indigo-600", "from-purple-500 to-purple-600", "from-pink-500 to-pink-600", "from-amber-500 to-amber-600", "from-emerald-500 to-emerald-600"].map((g, i) => (
              <div key={i} className={`w-12 h-12 rounded-full bg-gradient-to-br ${g} flex items-center justify-center text-white text-xs font-bold shadow-md`}>
                {["A", "J", "C", "R", "S", "M"][i]}
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-2 bg-white rounded-xl border border-indigo-200 shadow-lg animate-float">
          <span className="text-xs font-bold text-indigo-700">50+ Members</span>
        </div>
      </>
    ),
    skills: (
      <>
        <div className="absolute inset-0 rounded-3xl border-2 border-blue-100" />
        <div className="absolute inset-6 rounded-3xl border border-indigo-100" />
        <div className="absolute inset-10 bg-white rounded-3xl shadow-2xl shadow-blue-100/50 border border-slate-100 overflow-hidden">
          <div className="p-6 space-y-4">
            {[
              { name: "React", level: 95, color: "bg-blue-500" },
              { name: "Node.js", level: 92, color: "bg-emerald-500" },
              { name: "Python", level: 88, color: "bg-purple-500" },
              { name: "AWS", level: 90, color: "bg-amber-500" },
            ].map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-bold text-slate-700">{skill.name}</span>
                  <span className="text-xs font-bold text-slate-500">{skill.level}%</span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className={`h-full ${skill.color} rounded-full`} style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -top-3 right-8 px-4 py-2 bg-white rounded-xl border border-purple-200 shadow-lg animate-float">
          <span className="text-xs font-bold text-purple-700">15+ Skills</span>
        </div>
      </>
    ),
  };

  return visuals[type] || visuals.about;
}

export default function PageHero({ badge, title, description, breadcrumbs = [], visual = "about" }: PageHeroProps) {
  const allBreadcrumbs = [{ label: "Home", href: "/" }, ...breadcrumbs];

  return (
    <section className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/40 to-indigo-50/30">
      {/* Background elements */}
      <div className="absolute inset-0">
        <div className="absolute -top-32 -right-32 w-[600px] h-[600px] bg-blue-400/8 rounded-full blur-[120px]" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-indigo-400/8 rounded-full blur-[100px]" />
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `linear-gradient(rgba(37,99,235,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
        <div className="absolute top-12 right-[12%] w-2 h-2 bg-blue-400 rounded-full animate-float" style={{ animationDuration: "5s" }} />
        <div className="absolute bottom-16 left-[8%] w-2.5 h-2.5 bg-indigo-400 rounded-full animate-float" style={{ animationDuration: "6s", animationDelay: "1s" }} />
        <div className="absolute top-1/3 right-[6%] w-1.5 h-1.5 bg-purple-400 rounded-full animate-float" style={{ animationDuration: "4s", animationDelay: "2s" }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div className="stagger">
            {/* Breadcrumbs */}
            <nav className="flex items-center gap-2 text-sm mb-8">
              {allBreadcrumbs.map((crumb, i) => (
                <div key={i} className="flex items-center gap-2">
                  {i === 0 && <HiHome size={14} className="text-slate-400" />}
                  {i < allBreadcrumbs.length - 1 ? (
                    <>
                      <Link href={crumb.href || "#"} className="text-slate-400 hover:text-blue-600 transition-colors font-medium">
                        {crumb.label}
                      </Link>
                      <HiChevronRight size={14} className="text-slate-300" />
                    </>
                  ) : (
                    <span className="text-blue-600 font-semibold">{crumb.label}</span>
                  )}
                </div>
              ))}
            </nav>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100/80 text-blue-700 text-xs font-bold rounded-full mb-6 uppercase tracking-widest">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
              {badge}
            </div>

            {/* Title */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-slate-900 tracking-[-0.02em] leading-[0.92]">
              {title}
            </h1>

            {/* Description */}
            <div className="mt-8 flex items-start gap-5">
              <div className="w-1.5 h-20 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 rounded-full flex-shrink-0 mt-1" />
              <p className="text-xl text-slate-500 max-w-xl leading-relaxed">
                {description}
              </p>
            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { value: "250+", label: "Projects" },
                { value: "98%", label: "Satisfaction" },
                { value: "12+", label: "Years" },
              ].map((stat) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <span className="text-2xl font-black text-blue-600">{stat.value}</span>
                  <span className="text-sm text-slate-400 font-medium">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual */}
          <div className="relative hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square">
              <HeroVisual type={visual} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-200 to-transparent" />
    </section>
  );
}
