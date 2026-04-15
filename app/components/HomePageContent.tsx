import Link from "next/link";

const highlights = [
  {
    title: "Focused Trading Expertise",
    detail:
      "Dedicated sourcing support for die casting and forging machinery requirements.",
  },
  {
    title: "Fast Requirement Mapping",
    detail:
      "We shortlist machine options based on tonnage, alloy, cycle-time, and budget constraints.",
  },
  {
    title: "After-Sales Coordination",
    detail:
      "Support for installation planning, operator readiness, and spare-part continuity.",
  },
];

const productGroups = [
  "Cold and hot chamber die casting machines",
  "Hydraulic and mechanical forging presses",
  "Induction heaters and alloy melting support",
  "Trim tools, automation aids, and line auxiliaries",
];

const process = [
  "Requirement briefing and process diagnosis",
  "Machine recommendation with options",
  "Commercial comparison and procurement support",
  "Delivery tracking and commissioning handover",
];

const industries = [
  "Automotive components",
  "Electrical hardware",
  "Agricultural machinery parts",
  "General engineering castings",
  "Fabrication and metal processing units",
  "Contract manufacturing suppliers",
];

const commitmentPoints = [
  {
    title: "Transparent Quotations",
    detail:
      "We help buyers compare options across machine configuration, tooling compatibility, and service terms.",
  },
  {
    title: "Scalable Supply Support",
    detail:
      "From entry-level setups to expansion upgrades, we align machine choices with growth goals.",
  },
  {
    title: "Practical Execution",
    detail:
      "We coordinate with suppliers and buyers to reduce delays in dispatch, installation, and handover.",
  },
];

export function HomePageContent() {
  return (
    <div className="page-shell py-8 md:py-12">
      <section data-reveal="up" className="surface-card hero-shell overflow-hidden p-6 md:p-10">
        <div className="grid gap-8 md:grid-cols-[1.24fr_0.76fr] md:items-start">
          <div>
            <span className="accent-chip rise-in">Karnal, Haryana | Established 2010</span>
            <h1 className="display-heading rise-in delay-1 mt-5 text-3xl leading-tight text-(--ink-0) md:text-5xl">
              Industrial Trading Support for Faster Die Casting and Forging
              Procurement
            </h1>
            <p className="fade-in delay-2 mt-5 max-w-2xl text-base leading-7 text-(--ink-1) md:text-lg">
              BK Trading Co helps production teams secure suitable machinery for
              foundry and forging operations. We are a trading company that
              bridges requirement planning and supplier coordination so your
              buying cycle stays clear, practical, and predictable.
            </p>

            <div className="fade-in delay-3 mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="link-button link-button-primary">
                Explore Product Portfolio
              </Link>
              <Link href="/about" className="link-button link-button-muted">
                Learn Our Trading Model
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <article className="signal-card p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-(--ink-1)">
                  Enterprise Type
                </p>
                <p className="mt-1 text-xl font-bold text-(--ink-0)">Micro</p>
              </article>
              <article className="signal-card p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-(--ink-1)">
                  Major Activity
                </p>
                <p className="mt-1 text-xl font-bold text-(--ink-0)">Services</p>
              </article>
              <article className="signal-card p-4">
                <p className="text-xs uppercase tracking-[0.16em] text-(--ink-1)">
                  Supply Focus
                </p>
                <p className="mt-1 text-xl font-bold text-(--ink-0)">B2B Trading</p>
              </article>
            </div>
          </div>

          <aside data-reveal="right" className="metal-panel float-slow p-5 md:p-6">
            <p className="accent-chip">At a Glance</p>
            <h2 className="display-heading mt-4 text-2xl text-(--ink-0)">
              Why teams choose BK Trading Co
            </h2>
            <ul className="mt-5 space-y-3 text-sm leading-6 text-(--ink-1)">
              {highlights.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold text-(--ink-0)">{item.title}</p>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
            <div className="gradient-rule mt-5" />
            <p className="mt-4 text-sm text-(--ink-1)">
              GSTIN: 06IHOPK5538Q1ZB
              <br />
              UDYAM: UDYAM-HR-09-0013098
            </p>
          </aside>
        </div>
      </section>

      <section className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <article data-reveal="left" className="surface-card p-6 md:p-7">
          <h2 className="display-heading text-2xl text-(--ink-0)">
            Product Segments We Serve
          </h2>
          <p className="mt-3 text-sm leading-7 text-(--ink-1)">
            We cater to production lines that need robust forming, casting, and
            support machinery for consistent throughput and quality.
          </p>
          <ul className="mt-4 grid gap-3 text-sm text-(--ink-1)">
            {productGroups.map((item) => (
              <li key={item} className="metal-panel p-3">
                {item}
              </li>
            ))}
          </ul>
        </article>

        <article data-reveal="right" className="surface-card p-6 md:p-7">
          <h2 className="display-heading text-2xl text-(--ink-0)">Industries We Support</h2>
          <p className="mt-3 text-sm leading-7 text-(--ink-1)">
            Our machinery trading services are designed for high-mix production
            environments and growth-focused component suppliers.
          </p>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {industries.map((industry) => (
              <li key={industry} className="metal-panel p-3 text-sm text-(--ink-1)">
                {industry}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section data-reveal="up" className="surface-card mt-8 p-6 md:p-8">
        <div className="grid gap-7 lg:grid-cols-[1fr_1fr]">
          <article>
            <h2 className="display-heading text-2xl text-(--ink-0)">
              How We Work with Buyers
            </h2>
            <p className="mt-2 text-sm leading-7 text-(--ink-1)">
              We stay engaged from technical requirement capture to purchase
              completion, helping teams avoid common sourcing bottlenecks.
            </p>
            <ol className="mt-4 space-y-3">
              {process.map((step, index) => (
                <li key={step} className="metal-panel flex items-center gap-3 p-3">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-(--ink-0) text-sm font-bold text-black">
                    {index + 1}
                  </span>
                  <span className="text-sm text-(--ink-1)">{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <article>
            <h2 className="display-heading text-2xl text-(--ink-0)">
              Our Trading Commitments
            </h2>
            <div className="mt-4 space-y-3">
              {commitmentPoints.map((item) => (
                <div key={item.title} className="metal-panel p-4">
                  <p className="font-semibold text-(--ink-0)">{item.title}</p>
                  <p className="mt-1 text-sm leading-7 text-(--ink-1)">{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section data-reveal="up" className="surface-card mt-8 p-6 md:p-8">
        <div className="grid gap-5 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="display-heading text-2xl text-(--ink-0) md:text-3xl">
              Planning a new machine purchase this quarter?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-(--ink-1)">
              Share your production target, alloy profile, and budget range. BK
              Trading Co can help you shortlist options and move toward a faster
              commercial closure.
            </p>
          </div>
          <Link
            href="/contact"
            className="link-button link-button-primary pulse-glow"
          >
            Contact BK Trading Co
          </Link>
        </div>
      </section>
    </div>
  );
}