import Link from "next/link";
import { FaLinkedinIn, FaTwitter, FaGithub } from "react-icons/fa";
import PageHero from "../components/PageHero";

const leadership = [
  {
    name: "Alex Morgan",
    role: "Founder & CEO",
    bio: "Serial entrepreneur with 15 years in tech. Former VP Engineering at TechCorp.",
    gradient: "from-blue-500 to-indigo-600",
    social: { linkedin: "#", twitter: "#", github: "#" },
  },
  {
    name: "Jordan Lee",
    role: "Head of Engineering",
    bio: "Full-stack architect passionate about scalable systems and clean code.",
    gradient: "from-indigo-500 to-purple-600",
    social: { linkedin: "#", twitter: "#", github: "#" },
  },
  {
    name: "Casey Kim",
    role: "Creative Director",
    bio: "Award-winning designer with a background in cognitive psychology.",
    gradient: "from-purple-500 to-pink-600",
    social: { linkedin: "#", twitter: "#", github: "#" },
  },
];

const team = [
  { name: "Riley Patel", role: "VP of Operations", gradient: "from-emerald-500 to-teal-600" },
  { name: "Sam Nguyen", role: "Lead Designer", gradient: "from-cyan-500 to-blue-600" },
  { name: "Morgan Bailey", role: "Data Scientist", gradient: "from-amber-500 to-orange-600" },
  { name: "Taylor Swift", role: "Frontend Engineer", gradient: "from-rose-500 to-red-600" },
  { name: "Quinn Davis", role: "Backend Engineer", gradient: "from-violet-500 to-purple-600" },
  { name: "Avery Chen", role: "Product Manager", gradient: "from-teal-500 to-emerald-600" },
  { name: "Blake Wilson", role: "DevOps Engineer", gradient: "from-blue-500 to-cyan-600" },
  { name: "Drew Martinez", role: "QA Lead", gradient: "from-pink-500 to-rose-600" },
];

const values = [
  { number: "01", title: "Collaboration First", description: "We work as one team with our clients, not as external vendors." },
  { number: "02", title: "Ownership Culture", description: "Every team member owns their work end-to-end." },
  { number: "03", title: "Continuous Learning", description: "20% time for personal projects and skill development." },
  { number: "04", title: "Work-Life Balance", description: "Flexible hours, remote-first, unlimited PTO." },
];

export default function Team() {
  return (
    <main className="pt-24">
      <PageHero
        badge="Our People"
        title="Meet the Team Behind the Magic"
        description="A diverse group of passionate individuals united by a shared love for building exceptional digital products."
        breadcrumbs={[{ label: "Team" }]}
        visual="team"
      />

      {/* Leadership */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Leadership</span>
            <h2 className="text-3xl font-bold text-slate-900">Executive Team</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((person) => (
              <div key={person.name} className="group text-center p-8 rounded-2xl border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all duration-300">
                <div className={`w-28 h-28 mx-auto rounded-full bg-gradient-to-br ${person.gradient} flex items-center justify-center mb-6 shadow-lg group-hover:scale-105 transition-transform`}>
                  <span className="text-3xl font-bold text-white">
                    {person.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900">{person.name}</h3>
                <p className="text-sm text-blue-600 font-semibold mt-1">{person.role}</p>
                <p className="mt-4 text-sm text-slate-500 leading-relaxed">{person.bio}</p>
                <div className="flex justify-center gap-3 mt-6">
                  {[FaLinkedinIn, FaTwitter, FaGithub].map((Icon, i) => (
                    <a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">The Team</span>
            <h2 className="text-3xl font-bold text-slate-900">Talented People, Great Results</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="group text-center p-6 rounded-2xl bg-white border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all">
                <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <span className="text-lg font-bold text-white">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="font-bold text-slate-900 text-sm">{member.name}</h3>
                <p className="text-xs text-blue-600 font-medium mt-1">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Culture</span>
            <h2 className="text-3xl font-bold text-slate-900">How We Work</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.number} className="p-6 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
                <span className="text-3xl font-black text-blue-100">{v.number}</span>
                <h3 className="text-lg font-bold text-slate-900 mt-3 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Join Our Team
          </h2>
          <p className="mt-4 text-lg text-blue-100 max-w-xl mx-auto">
            We&apos;re always looking for talented people who share our passion for building great things.
          </p>
          <Link href="/contact" className="inline-flex mt-8 px-8 py-4 bg-white text-blue-700 font-bold rounded-full hover:bg-blue-50 transition-all shadow-xl">
            View Open Positions
          </Link>
        </div>
      </section>
    </main>
  );
}
