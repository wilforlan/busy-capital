import { siteContent } from "@/lib/content";

export const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-brand-50 via-white to-white" />
      <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-100/40 blur-3xl" />
      <div className="absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-brand-50 blur-3xl" />

      <div className="section-container relative py-20 sm:py-28 lg:py-32">
        <div className="max-w-3xl animate-fade-up">
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand-700">
            <span className="h-1.5 w-1.5 rounded-full bg-brand-500" />
            Fund I — Pre-seed
          </p>

          <h1 className="font-display text-4xl font-semibold leading-[1.1] tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl">
            Backing dropouts building{" "}
            <span className="text-brand-600">amazing companies</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-neutral-600 sm:text-xl">
            Busy Capital is launching a {siteContent.fundSize} pre-seed fund
            across {siteContent.regions.join(" and ")} to back tech-oriented
            founders at the earliest stages.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a href="#founders" className="btn-primary">
              Apply for Funding
            </a>
            <a href="#about" className="btn-secondary">
              Learn Our Story
            </a>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
          {siteContent.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-neutral-100 bg-white/80 p-5 backdrop-blur-sm"
            >
              <dt className="font-display text-2xl font-semibold text-brand-600 sm:text-3xl">
                {stat.value}
              </dt>
              <dd className="mt-1 text-sm text-neutral-500">{stat.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
};
