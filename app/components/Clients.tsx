const clients = [
  "TechFlow",
  "GreenLeaf",
  "NovaPay",
  "CloudVault",
  "DataPrime",
  "Skyline",
];

export default function Clients() {
  return (
    <section className="relative py-20 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold text-slate-400 uppercase tracking-widest mb-10">
          Trusted by industry leaders
        </p>
        <div className="flex flex-wrap justify-center items-center gap-6 md:gap-10">
          {clients.map((client) => (
            <div
              key={client}
              className="px-6 py-3 rounded-xl bg-white border border-slate-100 hover:border-blue-200 hover:shadow-md hover:shadow-blue-50 transition-all cursor-default"
            >
              <span className="text-sm font-semibold text-slate-400 hover:text-blue-600 transition-colors whitespace-nowrap">
                {client}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
