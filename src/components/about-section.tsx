export const AboutSection = () => {
  return (
    <section id="about" className="border-t border-neutral-100 bg-surface-muted py-20 sm:py-28">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Why Now
            </p>
            <h2 className="section-heading mt-3">
              Operator-led capital for a new generation of builders
            </h2>
            <p className="section-subheading">
              Across Middle-East Africa and West Africa, founders are entering
              the market earlier, building with greater urgency, and solving
              problems that established institutions were not designed to
              address at the speed innovation now demands.
            </p>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-neutral-600">
            <p>
              Busy Capital was established on the belief that exceptional
              founders should not have to wait for permission to begin. Our
              general partnership draws on direct operating experience across
              leading global companies and high-growth startups — expertise
              developed through building in real market conditions, not
              exclusively through formal credentials.
            </p>
            <p>
              That perspective shapes how we invest. We deploy early-stage
              capital alongside judgment, network access, and hands-on support
              from partners who understand the founder journey firsthand. At
              pre-seed, conviction and execution matter most — and that is
              precisely where we focus.
            </p>
            <div className="rounded-2xl border-l-4 border-brand-500 bg-white p-6 shadow-sm">
              <p className="font-display text-lg italic text-neutral-800">
                &ldquo;We measure founders by the companies they build — not
                the paths they did not take.&rdquo;
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
