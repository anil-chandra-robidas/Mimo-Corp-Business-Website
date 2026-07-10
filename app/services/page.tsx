import Link from "next/link";
import { HiCode, HiLightningBolt, HiColorSwatch, HiSupport, HiCloud, HiChartPie, HiCheck } from "react-icons/hi";
import PageHero from "../components/PageHero";

const services = [
  { icon: HiCode, title: "Web Development", description: "Custom web applications built with modern frameworks.", features: ["React / Next.js", "Node.js / Python", "REST & GraphQL APIs", "CI/CD Pipelines"], color: "text-blue-600", bg: "bg-blue-50", hoverBg: "group-hover:bg-blue-600" },
  { icon: HiLightningBolt, title: "Mobile Apps", description: "Native and cross-platform mobile experiences.", features: ["React Native / Flutter", "iOS & Android", "Offline Support", "Push Notifications"], color: "text-amber-600", bg: "bg-amber-50", hoverBg: "group-hover:bg-amber-600" },
  { icon: HiColorSwatch, title: "UI/UX Design", description: "Human-centered design that balances aesthetics with usability.", features: ["User Research", "Wireframing", "Design Systems", "Usability Testing"], color: "text-purple-600", bg: "bg-purple-50", hoverBg: "group-hover:bg-purple-600" },
  { icon: HiCloud, title: "Cloud Solutions", description: "Cloud-native architecture on AWS, GCP, or Azure.", features: ["AWS / GCP / Azure", "Containerization", "Serverless", "Cost Optimization"], color: "text-emerald-600", bg: "bg-emerald-50", hoverBg: "group-hover:bg-emerald-600" },
  { icon: HiChartPie, title: "Data Analytics", description: "Turn raw data into actionable insights.", features: ["ETL Pipelines", "Real-time Dashboards", "ML Models", "Business Intelligence"], color: "text-rose-600", bg: "bg-rose-50", hoverBg: "group-hover:bg-rose-600" },
  { icon: HiSupport, title: "IT Consulting", description: "Strategic technology advisory for your business.", features: ["Tech Strategy", "Architecture Review", "Vendor Selection", "Digital Roadmaps"], color: "text-indigo-600", bg: "bg-indigo-50", hoverBg: "group-hover:bg-indigo-600" },
];

const processSteps = [
  { num: "01", title: "Consultation", desc: "Deep dive into your goals and challenges." },
  { num: "02", title: "Proposal", desc: "Detailed scope, timeline, and transparent pricing." },
  { num: "03", title: "Execution", desc: "Agile sprints with weekly demos." },
  { num: "04", title: "Delivery", desc: "Thorough testing and post-launch support." },
];

const techStack = ["React", "Next.js", "TypeScript", "Node.js", "Python", "PostgreSQL", "MongoDB", "Redis", "AWS", "Docker", "Kubernetes", "Tailwind CSS", "GraphQL", "Prisma", "Vercel"];

const plans = [
  { name: "Starter", price: "$5,000", period: "per project", description: "Perfect for MVPs and small websites.", features: ["Up to 5 pages", "Responsive design", "Basic SEO", "Contact form", "30-day support"], highlight: false },
  { name: "Professional", price: "$15,000", period: "per project", description: "For growing companies that need custom features.", features: ["Up to 20 pages", "Custom integrations", "CMS setup", "Advanced SEO", "Analytics dashboard", "90-day support"], highlight: true },
  { name: "Enterprise", price: "Custom", period: "let's talk", description: "Full-scale digital transformation.", features: ["Unlimited pages", "Microservices", "Dedicated team", "SLA guarantee", "Priority support", "24/7 monitoring"], highlight: false },
];

export default function Services() {
  return (
    <main className="pt-24">
      <PageHero
        badge="What We Do"
        title="End-to-End Digital Solutions"
        description="From strategy to execution, we deliver excellence at every stage. Our comprehensive suite covers every aspect of your digital transformation."
        breadcrumbs={[{ label: "Services" }]}
        visual="services"
      />

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="group p-8 rounded-2xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-300">
                <div className={`w-14 h-14 rounded-2xl ${s.bg} ${s.color} flex items-center justify-center mb-5 ${s.hoverBg} group-hover:text-white transition-all`}>
                  <s.icon size={28} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{s.title}</h3>
                <p className="text-slate-500 leading-relaxed mb-5">{s.description}</p>
                <ul className="space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <HiCheck size={14} className={`${s.color} flex-shrink-0`} />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">How We Work</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Our Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step) => (
              <div key={step.num} className="text-center p-8 bg-white rounded-2xl border border-slate-100 hover:shadow-xl transition-all">
                <span className="text-5xl font-black text-blue-100">{step.num}</span>
                <h3 className="text-lg font-bold text-slate-900 mt-3 mb-2">{step.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Technology</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Our Tech Stack</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {techStack.map((tech) => (
              <span key={tech} className="px-5 py-2.5 rounded-full bg-slate-100 text-slate-700 text-sm font-semibold hover:bg-blue-100 hover:text-blue-700 transition-colors cursor-default">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Pricing</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Simple, Transparent Plans</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div key={plan.name} className={`p-8 rounded-2xl border-2 transition-all ${plan.highlight ? "border-blue-600 bg-white shadow-2xl shadow-blue-100 relative scale-105" : "border-slate-200 bg-white hover:border-slate-300"}`}>
                {plan.highlight && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-blue-600 text-white text-xs font-bold rounded-full">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
                <div className="mt-4">
                  <span className="text-4xl font-black text-slate-900">{plan.price}</span>
                  <span className="text-sm text-slate-400 ml-2">/ {plan.period}</span>
                </div>
                <p className="mt-3 text-sm text-slate-500">{plan.description}</p>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-slate-600">
                      <HiCheck size={14} className="text-blue-600 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact" className={`block mt-8 text-center py-3.5 rounded-xl font-bold transition-all ${plan.highlight ? "bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/25" : "bg-slate-100 text-slate-700 hover:bg-slate-200"}`}>
                  {plan.price === "Custom" ? "Contact Sales" : "Get Started"}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Not Sure What You Need?</h2>
          <p className="mt-4 text-lg text-blue-100 max-w-xl mx-auto">
            Let&apos;s chat. We&apos;ll help you figure out the right approach.
          </p>
          <Link href="/contact" className="inline-flex mt-8 px-8 py-4 bg-white text-blue-700 font-bold rounded-full hover:bg-blue-50 transition-all shadow-xl">
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}
