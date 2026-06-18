const leadershipPoints = [
  {
    title: "Read the landscape",
    description:
      "Identify how markets, technology, and talent are shifting across Middle-East Africa and West Africa.",
  },
  {
    title: "Deploy with conviction",
    description:
      "Put capital where it aligns with the fund's grand vision, growth trajectory, and stakeholder interests.",
  },
  {
    title: "Back builders early",
    description:
      "Invest at pre-seed when conviction matters most — before the noise of later stages.",
  },
  {
    title: "Stay close to founders",
    description:
      "Provide hands-on support rooted in real experience building outside traditional paths.",
  },
];

export const ThesisSection = () => {
  return (
    <section id="thesis" className="bg-white py-20 sm:py-28">
      <div className="section-container">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
            How We Lead
          </p>
          <h2 className="section-heading mt-3">Conviction-driven capital</h2>
          <p className="section-subheading">
            We identify how things are changing and decide where it&apos;s best
            to put the money based on the fund&apos;s grand vision, growth, and
            stakeholder interests.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {leadershipPoints.map((point, index) => (
            <article key={point.title} className="card group">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-sm font-bold text-brand-600 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-4 text-lg font-semibold text-neutral-900">
                {point.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                {point.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
