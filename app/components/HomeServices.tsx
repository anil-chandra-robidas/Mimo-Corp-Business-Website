import Link from "next/link";
import { HiCode, HiLightningBolt, HiColorSwatch, HiSupport, HiCloud, HiChartPie } from "react-icons/hi";

const services = [
  { icon: HiCode, title: "Web Development", description: "Custom web apps built with React, Next.js, and modern frameworks.", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: HiLightningBolt, title: "Mobile Apps", description: "Native and cross-platform mobile experiences.", color: "text-amber-600", bg: "bg-amber-50" },
  { icon: HiColorSwatch, title: "UI/UX Design", description: "Human-centered design that users love.", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: HiCloud, title: "Cloud Solutions", description: "AWS, GCP, Azure — migration to optimization.", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: HiChartPie, title: "Data Analytics", description: "Dashboards, pipelines, and ML insights.", color: "text-rose-600", bg: "bg-rose-50" },
  { icon: HiSupport, title: "IT Consulting", description: "Strategic tech advisory for your business.", color: "text-indigo-600", bg: "bg-indigo-50" },
];

export default function HomeServices() {
  return (
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16">
          <div>
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">What We Do</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Our <span className="gradient-text">Services</span>
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-xl">
              End-to-end digital solutions designed to accelerate your business growth.
            </p>
          </div>
          <Link
            href="/services"
            className="mt-6 lg:mt-0 inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-full hover:bg-blue-50 hover:text-blue-600 transition-all"
          >
            View All Services
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <Link
              key={s.title}
              href="/services"
              className="group p-8 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl ${s.bg} ${s.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <s.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{s.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{s.description}</p>
              <span className="inline-flex items-center gap-1 mt-4 text-sm font-semibold text-blue-600 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all">
                Learn More
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
