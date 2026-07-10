import Link from "next/link";
import { HiCheck } from "react-icons/hi";
import PageHero from "../components/PageHero";

const categories = [
  {
    title: "Frontend",
    color: "from-blue-500 to-indigo-600",
    bgColor: "bg-blue-50",
    textColor: "text-blue-600",
    borderColor: "border-blue-100",
    skills: [
      { name: "React", level: 95 },
      { name: "Next.js", level: 92 },
      { name: "TypeScript", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Vue.js", level: 80 },
    ],
  },
  {
    title: "Backend",
    color: "from-emerald-500 to-teal-600",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-600",
    borderColor: "border-emerald-100",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Python", level: 88 },
      { name: "Go", level: 75 },
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 85 },
    ],
  },
  {
    title: "Cloud & DevOps",
    color: "from-purple-500 to-pink-600",
    bgColor: "bg-purple-50",
    textColor: "text-purple-600",
    borderColor: "border-purple-100",
    skills: [
      { name: "AWS", level: 90 },
      { name: "Docker", level: 88 },
      { name: "Kubernetes", level: 78 },
      { name: "CI/CD", level: 85 },
      { name: "Terraform", level: 72 },
    ],
  },
  {
    title: "Design",
    color: "from-amber-500 to-orange-600",
    bgColor: "bg-amber-50",
    textColor: "text-amber-600",
    borderColor: "border-amber-100",
    skills: [
      { name: "Figma", level: 95 },
      { name: "UI Design", level: 92 },
      { name: "UX Research", level: 85 },
      { name: "Prototyping", level: 90 },
      { name: "Design Systems", level: 88 },
    ],
  },
];

const tools = [
  { name: "VS Code", category: "Editor" },
  { name: "GitHub", category: "Version Control" },
  { name: "Jira", category: "Project Management" },
  { name: "Notion", category: "Documentation" },
  { name: "Slack", category: "Communication" },
  { name: "Linear", category: "Issue Tracking" },
  { name: "Vercel", category: "Deployment" },
  { name: "AWS Console", category: "Cloud" },
];

const certifications = [
  { name: "AWS Solutions Architect", issuer: "Amazon Web Services", year: "2025" },
  { name: "Google Cloud Professional", issuer: "Google", year: "2024" },
  { name: "Meta Frontend Developer", issuer: "Meta", year: "2025" },
  { name: "MongoDB Certified", issuer: "MongoDB Inc.", year: "2024" },
];

export default function Skills() {
  return (
    <main className="pt-24">
      <PageHero
        badge="Our Expertise"
        title="Skills & Technologies"
        description="We continuously invest in learning and mastering the latest technologies to deliver cutting-edge solutions for our clients."
        breadcrumbs={[{ label: "Skills" }]}
        visual="skills"
      />

      {/* Skills Categories */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {categories.map((cat) => (
              <div key={cat.title} className={`p-8 rounded-2xl ${cat.bgColor} border ${cat.borderColor}`}>
                <h2 className={`text-xl font-bold ${cat.textColor} mb-6`}>{cat.title}</h2>
                <div className="space-y-5">
                  {cat.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-semibold text-slate-700">{skill.name}</span>
                        <span className={`text-sm font-bold ${cat.textColor}`}>{skill.level}%</span>
                      </div>
                      <div className="h-2.5 bg-white/80 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${cat.color} transition-all duration-1000`}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Our Toolkit</span>
            <h2 className="text-3xl font-bold text-slate-900">Tools We Use Daily</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool) => (
              <div key={tool.name} className="p-5 bg-white rounded-xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all text-center">
                <div className="w-12 h-12 mx-auto rounded-xl bg-slate-100 flex items-center justify-center mb-3">
                  <span className="text-lg font-bold text-slate-600">{tool.name[0]}</span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm">{tool.name}</h3>
                <p className="text-xs text-slate-400 mt-1">{tool.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Certified</span>
            <h2 className="text-3xl font-bold text-slate-900">Team Certifications</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert) => (
              <div key={cert.name} className="p-6 rounded-2xl border border-slate-100 hover:shadow-lg hover:border-blue-200 transition-all text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                  <HiCheck size={28} />
                </div>
                <h3 className="font-bold text-slate-900 text-sm">{cert.name}</h3>
                <p className="text-xs text-slate-500 mt-1">{cert.issuer}</p>
                <p className="text-xs text-blue-600 font-semibold mt-2">{cert.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Need These Skills for Your Project?
          </h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            Let&apos;s talk about how our expertise can help you achieve your goals.
          </p>
          <Link href="/contact" className="inline-flex mt-8 px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25">
            Start a Conversation
          </Link>
        </div>
      </section>
    </main>
  );
}
