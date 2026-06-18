import { NewsletterForm } from "@/components/newsletter-form";

const retentionItems = [
  {
    title: "Fund Updates",
    description: "Portfolio news, market insights, and Fund I milestones delivered to your inbox.",
  },
  {
    title: "Founder Resources",
    description: "Guides, templates, and playbooks from operators who've walked the dropout path.",
  },
  {
    title: "Community Events",
    description: "Intimate founder dinners, demo days, and office hours across our focus regions.",
  },
];

export const UpdatesSection = () => {
  return (
    <section id="updates" className="border-t border-neutral-100 bg-surface-muted py-20 sm:py-28">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600">
              Stay Connected
            </p>
            <h2 className="section-heading mt-3">Join the Busy network</h2>
            <p className="section-subheading">
              Whether you&apos;re a founder, investor, or partner — stay in
              the loop on what we&apos;re building and who we&apos;re backing.
            </p>

            <div className="mt-10 space-y-6">
              {retentionItems.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand-500" />
                  <div>
                    <h3 className="font-semibold text-neutral-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-neutral-900">
              Get fund updates
            </h3>
            <p className="mt-2 text-sm text-neutral-600">
              No spam. Unsubscribe anytime. We respect your inbox.
            </p>
            <div className="mt-6">
              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
