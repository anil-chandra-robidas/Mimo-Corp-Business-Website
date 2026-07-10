import { HiSearch, HiPencilAlt, HiCog, HiCheckCircle } from "react-icons/hi";

const steps = [
  {
    icon: HiSearch,
    step: "01",
    title: "Discovery",
    description: "We dive deep into your business, market, and goals to build a strategic foundation.",
  },
  {
    icon: HiPencilAlt,
    step: "02",
    title: "Design",
    description: "Wireframes, prototypes, and pixel-perfect designs brought to life with user feedback loops.",
  },
  {
    icon: HiCog,
    step: "03",
    title: "Development",
    description: "Agile sprints with transparent progress. Clean code, rigorous testing, continuous integration.",
  },
  {
    icon: HiCheckCircle,
    step: "04",
    title: "Launch",
    description: "Seamless deployment with monitoring, optimization, and ongoing support post-launch.",
  },
];

export default function Process() {
  return (
    <section className="relative py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">
            Our Process
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            How We <span className="gradient-text">Work</span>
          </h2>
          <p className="mt-6 text-lg text-slate-500">
            A proven four-step process that turns vision into reality.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connector line */}
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-blue-200 via-indigo-200 to-purple-200" />

          {steps.map((step) => (
            <div key={step.step} className="relative text-center group">
              <div className="relative w-32 h-32 mx-auto mb-8">
                {/* Outer glow */}
                <div className="absolute inset-0 rounded-full bg-blue-100/50 blur-xl group-hover:blur-2xl transition-all duration-500" />
                {/* Inner circle */}
                <div className="relative w-full h-full rounded-full bg-white border-2 border-slate-100 group-hover:border-blue-300 shadow-lg shadow-slate-100 group-hover:shadow-xl group-hover:shadow-blue-100 flex items-center justify-center group-hover:scale-110 transition-all duration-300">
                  <step.icon size={36} className="text-blue-600" />
                </div>
              </div>

              <span className="inline-block text-xs font-bold text-blue-600 tracking-widest mb-3">
                STEP {step.step}
              </span>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
