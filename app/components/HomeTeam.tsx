import Link from "next/link";
import { FaLinkedinIn, FaTwitter, FaGithub } from "react-icons/fa";

const leadership = [
  {
    name: "Alex Morgan",
    role: "Founder & CEO",
    bio: "Serial entrepreneur with 15 years in tech.",
    gradient: "from-blue-500 to-indigo-600",
  },
  {
    name: "Jordan Lee",
    role: "Head of Engineering",
    bio: "Full-stack architect passionate about scalable systems.",
    gradient: "from-indigo-500 to-purple-600",
  },
  {
    name: "Casey Kim",
    role: "Creative Director",
    bio: "Award-winning designer with a background in psychology.",
    gradient: "from-purple-500 to-pink-600",
  },
];

const team = [
  { name: "Riley Patel", role: "VP of Operations", gradient: "from-emerald-500 to-teal-600" },
  { name: "Sam Nguyen", role: "Lead Designer", gradient: "from-cyan-500 to-blue-600" },
  { name: "Morgan Bailey", role: "Data Scientist", gradient: "from-amber-500 to-orange-600" },
  { name: "Taylor Swift", role: "Frontend Engineer", gradient: "from-rose-500 to-red-600" },
];

export default function HomeTeam() {
  return (
    <section className="py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between mb-16">
          <div>
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Our People</span>
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Meet the <span className="gradient-text">Team</span>
            </h2>
            <p className="mt-4 text-lg text-slate-500 max-w-xl">
              Passionate individuals united by a shared love for building exceptional products.
            </p>
          </div>
          <Link
            href="/team"
            className="mt-6 lg:mt-0 inline-flex items-center gap-2 px-6 py-3 bg-white text-slate-700 font-semibold rounded-full border border-slate-200 hover:border-blue-300 hover:text-blue-600 transition-all"
          >
            View Full Team
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        {/* Leadership */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {leadership.map((person) => (
            <div
              key={person.name}
              className="group p-8 bg-white rounded-2xl border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all duration-300 text-center"
            >
              <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${person.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-105 transition-transform`}>
                <span className="text-2xl font-bold text-white">
                  {person.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <h3 className="text-lg font-bold text-slate-900">{person.name}</h3>
              <p className="text-sm text-blue-600 font-semibold mt-1">{person.role}</p>
              <p className="mt-3 text-sm text-slate-500 leading-relaxed">{person.bio}</p>
              <div className="flex justify-center gap-3 mt-5">
                {[FaLinkedinIn, FaTwitter, FaGithub].map((Icon, i) => (
                  <a key={i} href="#" className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 hover:bg-blue-100 hover:text-blue-600 transition-colors">
                    <Icon size={14} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {team.map((member) => (
            <div
              key={member.name}
              className="group p-6 bg-white rounded-2xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all text-center"
            >
              <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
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
  );
}
