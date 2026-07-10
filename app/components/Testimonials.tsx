const testimonials = [
  {
    name: "Sarah Chen",
    role: "CTO, TechFlow Inc.",
    text: "MimoCorp transformed our entire digital infrastructure. Their team delivered on time, on budget, and beyond our expectations.",
    gradient: "from-blue-500 to-blue-700",
  },
  {
    name: "James Mitchell",
    role: "CEO, GreenLeaf Co.",
    text: "Working with MimoCorp was a game-changer. They understood our vision and built exactly what we needed to scale.",
    gradient: "from-emerald-500 to-emerald-700",
  },
  {
    name: "Emily Rodriguez",
    role: "VP Marketing, NovaPay",
    text: "The analytics dashboard they built gives us real-time insights we never had before. Revenue is up 40% since launch.",
    gradient: "from-amber-500 to-amber-700",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-block text-xs font-semibold text-blue-600 uppercase tracking-widest mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Client <span className="gradient-text">Stories</span>
          </h2>
          <p className="mt-6 text-lg text-slate-500">
            Trusted by leading companies across industries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="relative p-8 bg-white rounded-2xl border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 group"
            >
              {/* Quote mark */}
              <div className="text-6xl text-blue-100 font-serif absolute top-4 right-6 leading-none">
                &ldquo;
              </div>

              <div className="relative">
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <p className="text-slate-600 leading-relaxed mb-8 relative z-10">
                  &ldquo;{t.text}&rdquo;
                </p>

                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center flex-shrink-0 shadow-md`}>
                    <span className="text-sm font-bold text-white">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                  </div>
                  <div>
                    <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.role}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
