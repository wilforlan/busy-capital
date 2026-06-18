import { navLinks, siteContent } from "@/lib/content";

export const SiteFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-100 bg-white">
      <div className="section-container py-12 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                B
              </span>
              <span className="font-display text-lg font-semibold text-neutral-900">
                Busy Capital
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-600">
              A for-profit venture fund for dropouts building amazing companies
              across Middle-East Africa and West Africa.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-neutral-600 transition-colors hover:text-brand-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-neutral-600">
              <li>
                <a
                  href="mailto:hello@busycapital.com"
                  className="transition-colors hover:text-brand-600"
                >
                  hello@busycapital.com
                </a>
              </li>
              <li>Middle-East Africa & West Africa</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-100 pt-8 sm:flex-row">
          <p className="text-sm text-neutral-500">
            &copy; {currentYear} Busy Capital. All rights reserved.
          </p>
          <p className="text-sm text-neutral-500">
            Fund I — {siteContent.fundSize} Pre-seed
          </p>
        </div>
      </div>
    </footer>
  );
};
