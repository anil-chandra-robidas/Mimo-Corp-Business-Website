import {
  HiLightBulb,
  HiHeart,
  HiUserGroup,
  HiGlobe,
  HiShieldCheck,
  HiClock,
  HiAcademicCap,
  HiOfficeBuilding,
} from "react-icons/hi";
import Link from "next/link";
import PageHero from "../components/PageHero";

const values = [
  { icon: HiLightBulb, title: "Innovation", description: "We push boundaries and embrace new technologies to solve complex problems.", color: "text-blue-600", bg: "bg-blue-50" },
  { icon: HiHeart, title: "Integrity", description: "Transparency and honesty are at the core of every relationship we build.", color: "text-rose-600", bg: "bg-rose-50" },
  { icon: HiUserGroup, title: "Collaboration", description: "Great results come from great partnerships — with clients and within our team.", color: "text-indigo-600", bg: "bg-indigo-50" },
  { icon: HiGlobe, title: "Impact", description: "We measure success by the real-world outcomes our solutions create for people.", color: "text-emerald-600", bg: "bg-emerald-50" },
  { icon: HiShieldCheck, title: "Quality", description: "Every line of code, every pixel, every decision is held to the highest standard.", color: "text-purple-600", bg: "bg-purple-50" },
  { icon: HiClock, title: "Reliability", description: "We deliver on time, every time. Dependability is non-negotiable.", color: "text-amber-600", bg: "bg-amber-50" },
];

const team = [
  { name: "Alex Morgan", role: "Founder & CEO", bio: "Serial entrepreneur with 15 years in tech.", gradient: "from-blue-500 to-indigo-600" },
  { name: "Jordan Lee", role: "Head of Engineering", bio: "Full-stack architect passionate about scalable systems.", gradient: "from-indigo-500 to-purple-600" },
  { name: "Casey Kim", role: "Creative Director", bio: "Award-winning designer with a background in psychology.", gradient: "from-purple-500 to-pink-600" },
  { name: "Riley Patel", role: "VP of Operations", bio: "Operations expert keeping our projects running smoothly.", gradient: "from-emerald-500 to-teal-600" },
  { name: "Sam Nguyen", role: "Lead Designer", bio: "Creates intuitive interfaces that users love.", gradient: "from-cyan-500 to-blue-600" },
  { name: "Morgan Bailey", role: "Data Scientist", bio: "Turns complex datasets into actionable insights.", gradient: "from-amber-500 to-orange-600" },
];

const timeline = [
  { year: "2020", title: "Founded", description: "Started as a two-person consultancy in San Francisco." },
  { year: "2021", title: "First Major Client", description: "Landed our first enterprise contract, team grew to 10." },
  { year: "2022", title: "100 Projects", description: "Reached the 100-project milestone." },
  { year: "2023", title: "Global Expansion", description: "Opened remote offices across 12 countries." },
  { year: "2024", title: "200+ Projects", description: "98% client satisfaction rate maintained." },
  { year: "2025", title: "AI Division", description: "Launched dedicated AI and ML practice." },
];

const awards = [
  { icon: HiAcademicCap, title: "Top Software Agency 2025", org: "TechRadar" },
  { icon: HiOfficeBuilding, title: "Best Workplace in Tech", org: "Glassdoor" },
  { icon: HiGlobe, title: "Global Excellence Award", org: "Digital Innovation Awards" },
];

export default function About() {
  return (
    <main className="pt-24">
      <PageHero
        badge="Our Story"
        title="Building the Future, One Project at a Time"
        description="Founded in 2020, MimoCorp was born from a simple belief: businesses deserve technology partners who truly understand their vision. We combine deep technical expertise with strategic thinking."
        breadcrumbs={[{ label: "About" }]}
        visual="about"
      />

      {/* Mission & Vision */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-10 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100">
              <div className="w-14 h-14 rounded-2xl bg-blue-500 text-white flex items-center justify-center mb-6">
                <HiLightBulb size={28} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To empower businesses of all sizes with cutting-edge digital solutions that
                drive growth, efficiency, and lasting competitive advantage.
              </p>
            </div>
            <div className="p-10 rounded-3xl bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-100">
              <div className="w-14 h-14 rounded-2xl bg-indigo-500 text-white flex items-center justify-center mb-6">
                <HiGlobe size={28} />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed">
                To be the most trusted digital transformation partner for forward-thinking
                companies worldwide.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">What Drives Us</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v) => (
              <div key={v.title} className="p-8 bg-white rounded-2xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all duration-300 group">
                <div className={`w-14 h-14 rounded-2xl ${v.bg} ${v.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <v.icon size={28} />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Our Journey</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Milestones</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {timeline.map((item) => (
              <div key={item.year} className="relative p-6 rounded-2xl border border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all">
                <span className="text-5xl font-black text-blue-100">{item.year}</span>
                <h3 className="text-lg font-bold text-slate-900 mt-3">{item.title}</h3>
                <p className="text-sm text-slate-500 mt-1">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl font-bold text-white">Recognition</h2>
            <p className="text-blue-200 mt-2">Awarded for excellence in technology and innovation</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {awards.map((a) => (
              <div key={a.title} className="text-center p-8 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20">
                <div className="w-16 h-16 mx-auto rounded-full bg-white/20 text-white flex items-center justify-center mb-5">
                  <a.icon size={32} />
                </div>
                <h3 className="font-bold text-white text-lg">{a.title}</h3>
                <p className="text-sm text-blue-200 mt-2">{a.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">Our People</span>
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Meet the Team</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {team.map((member) => (
              <div key={member.name} className="group p-8 rounded-2xl border border-slate-100 hover:shadow-2xl hover:shadow-slate-200/50 hover:border-blue-200 transition-all duration-300 text-center">
                <div className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-105 transition-transform`}>
                  <span className="text-2xl font-bold text-white">
                    {member.name.split(" ").map((n) => n[0]).join("")}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900">{member.name}</h3>
                <p className="text-sm text-blue-600 font-semibold mt-1">{member.role}</p>
                <p className="mt-3 text-sm text-slate-500 leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/team" className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 text-slate-700 font-semibold rounded-full hover:bg-blue-50 hover:text-blue-600 transition-all">
              View Full Team
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Want to Join Us?</h2>
          <p className="mt-4 text-lg text-slate-500 max-w-xl mx-auto">
            We&apos;re always looking for talented people who share our passion.
          </p>
          <Link href="/contact" className="inline-flex mt-8 px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/25">
            View Open Positions
          </Link>
        </div>
      </section>
    </main>
  );
}
