const guidewireServices = [
  "PolicyCenter implementation & configuration",
  "BillingCenter & ClaimCenter integration",
  "Guidewire Cloud migration & upgrades",
  "Guidewire Digital Consulting",
  "Guidewire Data Consulting",
  "Custom gosu rule development",
  "API & third-party system integrations",
  "Performance tuning & QA testing",
];

const databricksServices = [
  "Lakehouse architecture design",
  "Delta Lake & data pipeline engineering",
  "Apache Spark optimization",
  "MLflow & MLOps workflows",
  "BI / analytics integration (Power BI, Tableau)",
  "Data governance & security",
];

function ServiceCard({
  icon,
  title,
  subtitle,
  description,
  services,
  accent,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  description: string;
  services: string[];
  accent: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-shadow p-8 flex flex-col gap-6">
      {/* Icon */}
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${accent}`}>
        {icon}
      </div>

      {/* Title */}
      <div>
        <p className="text-blue-600 text-xs font-semibold uppercase tracking-widest mb-1">
          {subtitle}
        </p>
        <h3 className="text-2xl font-bold text-slate-900">{title}</h3>
      </div>

      {/* Description */}
      <p className="text-slate-500 text-sm leading-relaxed">{description}</p>

      {/* Service list */}
      <ul className="space-y-2.5">
        {services.map((s) => (
          <li key={s} className="flex items-start gap-3 text-sm text-slate-700">
            <svg
              className="w-4 h-4 text-blue-500 mt-0.5 shrink-0"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                clipRule="evenodd"
              />
            </svg>
            {s}
          </li>
        ))}
      </ul>

      <a
        href="#contact"
        className="mt-auto inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm transition-colors"
      >
        Learn more
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
        </svg>
      </a>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-3">
            What We Do
          </p>
          <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
          <p className="text-slate-500 max-w-xl mx-auto text-lg">
            Deep expertise in two of the most in-demand platforms in insurance
            and data engineering.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8">
          <ServiceCard
            icon={
              <svg className="w-7 h-7 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            }
            title="Guidewire Consulting"
            subtitle="Insurance Technology"
            description="We implement, configure, and optimize Guidewire's core insurance suite — from greenfield rollouts to complex cloud migrations and version upgrades."
            services={guidewireServices}
            accent="bg-blue-50"
          />

          <ServiceCard
            icon={
              <svg className="w-7 h-7 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
              </svg>
            }
            title="Databricks Consulting"
            subtitle="Data & AI Platform"
            description="We architect and build scalable data platforms on Databricks — from raw ingestion pipelines to production ML systems, all on a unified lakehouse."
            services={databricksServices}
            accent="bg-cyan-50"
          />
        </div>
      </div>
    </section>
  );
}
