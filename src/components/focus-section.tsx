import { siteContent } from "@/lib/content";

const sectorIcons: Record<string, React.ReactNode> = {
  health: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
  ),
  leaf: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 3c-1.5 3-4 5.5-7 7 2.5 1 4.5 3 5.5 5.5 3-1.5 5.5-4 7-7-2.5-1-4.5-3-5.5-5.5z" />
    </svg>
  ),
  truck: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10m10 0h4m-4 0a2 2 0 11-4 0m4 0a2 2 0 104 0M4 16a2 2 0 11-4 0" />
    </svg>
  ),
  home: (
    <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    </svg>
  ),
};

export const FocusSection = () => {
  return (
    <section id="focus" className="border-t border-neutral-100 bg-surface-muted py-20 sm:py-28">
      <div className="section-container">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            Where We Invest
          </p>
          <h2 className="section-heading mt-3">Investment Focus</h2>
          <p className="section-subheading mx-auto">
            Tech-oriented startups at pre-seed across{" "}
            {siteContent.regions.join(" and ")} — majorly in four sectors
            reshaping how people live, move, heal, and build.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {siteContent.sectors.map((sector) => (
            <article
              key={sector.id}
              className="card group flex flex-col"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                {sectorIcons[sector.icon]}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-neutral-900">
                {sector.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-neutral-600">
                {sector.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-brand-600 p-8 text-center text-white sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-200">
            Geographic Focus
          </p>
          <p className="mt-3 font-display text-2xl font-semibold sm:text-3xl">
            Middle-East Africa & West Africa
          </p>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-brand-100">
            We invest in founders building locally, for local markets first —
            with the ambition to scale across the continent and beyond.
          </p>
        </div>
      </div>
    </section>
  );
};
