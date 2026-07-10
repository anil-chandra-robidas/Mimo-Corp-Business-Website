import { HiLightBulb, HiShieldCheck, HiChartBar, HiGlobe } from "react-icons/hi";

const features = [
  {
    icon: HiLightBulb,
    title: "Innovative Strategy",
    description: "Data-driven strategies tailored to your business goals and market position.",
    color: "text-blue-600",
    bg: "bg-blue-50",
    hoverBg: "hover:bg-blue-100",
  },
  {
    icon: HiShieldCheck,
    title: "Enterprise Security",
    description: "Bank-grade security protocols to protect your data and your customers.",
    color: "text-emerald-600",
    bg: "bg-emerald-50",
    hoverBg: "hover:bg-emerald-100",
  },
  {
    icon: HiChartBar,
    title: "Growth Analytics",
    description: "Real-time dashboards and insights to track and accelerate your growth.",
    color: "text-amber-600",
    bg: "bg-amber-50",
    hoverBg: "hover:bg-amber-100",
  },
  {
    icon: HiGlobe,
    title: "Global Reach",
    description: "Solutions designed to scale across markets and geographies effortlessly.",
    color: "text-purple-600",
    bg: "bg-purple-50",
    hoverBg: "hover:bg-purple-100",
  },
];

export default function Features() {
  return (
    <section className="relative py-32 bg-white">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-50 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">
            Why Choose Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Built for <span className="gradient-text">Performance</span>
          </h2>
          <p className="mt-6 text-lg text-slate-500">
            We combine technical excellence with business acumen to deliver results that matter.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group p-8 rounded-2xl bg-white border border-slate-100 hover:border-slate-200 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 ${feature.hoverBg} transition-colors group-hover:scale-110`}>
                <feature.icon size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
