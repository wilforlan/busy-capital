import { FounderApplicationForm } from "@/components/founder-application-form";

const criteria = [
  "Tech-oriented product with clear problem-solution fit",
  "Pre-seed stage — idea to early traction",
  "Based in or building for Middle-East Africa or West Africa",
  "Founder-led teams with deep domain insight",
  "Sectors: healthcare, greentech, mobility & logistics, or housing",
];

export const FoundersSection = () => {
  return (
    <section id="founders" className="bg-white py-20 sm:py-28">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              For Founders
            </p>
            <h2 className="section-heading mt-3">Apply to Fund I</h2>
            <p className="section-subheading">
              We back builders who chose a non-traditional path. If you&apos;re
              building something meaningful at pre-seed, we want to hear from
              you.
            </p>

            <ul className="mt-8 space-y-3">
              {criteria.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-neutral-600">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="card">
            <FounderApplicationForm />
          </div>
        </div>
      </div>
    </section>
  );
};
