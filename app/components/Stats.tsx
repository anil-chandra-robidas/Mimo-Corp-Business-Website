const stats = [
  { value: "250+", label: "Projects Delivered", color: "text-blue-600" },
  { value: "98%", label: "Client Satisfaction", color: "text-emerald-600" },
  { value: "50+", label: "Team Members", color: "text-amber-600" },
  { value: "12", label: "Years of Experience", color: "text-purple-600" },
];

export default function Stats() {
  return (
    <section className="relative py-24 overflow-hidden bg-gradient-to-r from-blue-50 via-indigo-50/50 to-purple-50">
      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-400/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center group">
              <p className={`text-5xl sm:text-6xl font-extrabold ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                {stat.value}
              </p>
              <p className="mt-3 text-sm font-medium text-slate-500 uppercase tracking-wider">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
