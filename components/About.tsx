const stats = [
  { value: "10+", label: "Years of Combined Experience" },
  { value: "25+", label: "Projects Delivered" },
  { value: "100%", label: "Client Satisfaction" },
  { value: "2", label: "Core Platform Specializations" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">
              About Us
            </p>
            <h2 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Precision consulting for complex platforms
            </h2>
            <div className="space-y-4 text-slate-500 text-base leading-relaxed">
              <p>
                Ashen Labs is a Canadian IT consulting firm focused exclusively
                on Guidewire and Databricks — two platforms where deep,
                specialized knowledge makes the difference between a struggling
                project and a successful one.
              </p>
              <p>
                We partner with insurers at every stage of their Guidewire
                journey — from initial implementation through cloud migration and
                ongoing enhancement. On the data side, we help organizations
                build reliable, scalable lakehouse platforms on Databricks that
                turn raw data into business value.
              </p>
              <p>
                Based in Canada, we serve clients across North America and bring
                a hands-on, results-first approach to every engagement.
              </p>
            </div>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white font-semibold px-7 py-3 rounded-lg transition-colors text-sm"
            >
              Start a Conversation
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>

          {/* Right — stats */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="bg-gray-50 border border-gray-100 rounded-2xl p-8 text-center hover:border-blue-200 transition-colors"
              >
                <p className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</p>
                <p className="text-slate-500 text-sm leading-snug">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
