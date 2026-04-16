import Link from "next/link";

const highlights = [
  {
    title: "Machine-Only Trading Desk",
    detail:
      "BK Trading Co handles only large die casting machinery sourcing and does not trade finished components.",
  },
  {
    title: "Reference-Backed Selection",
    detail:
      "Model shortlists are benchmarked with CastForge exhibitor mapping and OEM specification pages.",
  },
  {
    title: "Commercial to Commissioning Support",
    detail:
      "Buyer teams receive support from requirement framing to dispatch coordination and installation readiness.",
  },
];

const machineSegments = [
  {
    code: "M-01",
    title: "Ultra-Large Two-Platen Megacasting Platforms",
    detail: "6000T to 9000T class systems for structural and integrated EV casting lines.",
  },
  {
    code: "M-02",
    title: "Large Cold Chamber High-Pressure Machines",
    detail: "1000T+ production machines for repeatable structural casting output.",
  },
  {
    code: "M-03",
    title: "Large Electric-Clamping Platforms",
    detail: "Fast clamping response for high-cycle lines with stable repeatability.",
  },
  {
    code: "M-04",
    title: "High-Speed HPDC Production Series",
    detail: "Cycle-oriented machines designed for throughput and process consistency.",
  },
];

const process = [
  "Plant requirement mapping with tonnage and alloy profile",
  "Machine shortlisting with model and line-compatibility options",
  "Commercial alignment, vendor coordination, and dispatch planning",
  "Commissioning readiness and handover support",
];

const industries = [
  "Automotive structural casting plants",
  "Tier suppliers and component foundries",
  "Electrical and industrial hardware makers",
  "Pump and compressor casting units",
  "EV component production lines",
  "Contract die casting facilities",
];

const commitmentPoints = [
  {
    title: "Industrial Precision in Shortlisting",
    detail:
      "Each recommendation is aligned with target tonnage, alloy behavior, and expected cycle output before commercials.",
  },
  {
    title: "Transparent Commercial Structure",
    detail:
      "Commercial options are discussed with dispatch windows, installation dependencies, and practical handover timelines.",
  },
  {
    title: "Single-Window Coordination",
    detail:
      "Buyer communication, supplier follow-up, and technical clarification are coordinated through one trading desk.",
  },
];

export function HomePageContent() {
  return (
    <div className="page-shell py-8 md:py-12">
      <section data-reveal="up" className="surface-card hero-shell overflow-hidden p-6 md:p-10">
        <div className="grid gap-8 lg:grid-cols-[1.12fr_0.88fr] lg:items-start">
          <div>
            <span className="kicker rise-in">Karnal, Haryana | Established 2010</span>
            <h1 className="display-heading rise-in delay-1 mt-5 text-3xl leading-tight text-(--ink-0) md:text-5xl">
              Large Die Casting Machinery Trading,
              <br />
              Built on Technical Precision
            </h1>
            <p className="fade-in delay-2 mt-5 max-w-2xl text-base leading-7 text-(--ink-1) md:text-lg">
              BK Trading Co supports industrial buyers with machine sourcing for
              high-tonnage die casting lines. We operate as a dedicated trading
              company and connect technical requirements with practical supplier
              and commercial execution.
            </p>

            <div className="fade-in delay-3 mt-6 flex flex-wrap gap-3">
              <Link href="/products" className="link-button link-button-primary">
                Explore Machinery Catalog
              </Link>
              <Link href="/about" className="link-button link-button-muted">
                Read Company Profile
              </Link>
            </div>

            <div className="mt-8 grid gap-3 md:grid-cols-3">
              <article className="editorial-panel p-4">
                <p className="strip-code">Enterprise Class</p>
                <p className="mt-2 text-xl font-bold text-(--brand)">Micro</p>
              </article>
              <article className="editorial-panel offset-card p-4">
                <p className="strip-code">Primary Activity</p>
                <p className="mt-2 text-xl font-bold text-(--brand)">Machine Trading</p>
              </article>
              <article className="editorial-panel p-4">
                <p className="strip-code">Trading Focus</p>
                <p className="mt-2 text-xl font-bold text-(--brand)">Large HPDC Platforms</p>
              </article>
            </div>
          </div>

          <aside data-reveal="right" className="editorial-panel floating-note p-5 md:p-6">
            <p className="accent-chip">Industrial Brief</p>
            <h2 className="display-heading mt-4 text-2xl text-(--brand)">
              Why procurement teams choose BK Trading Co
            </h2>
            <ul className="mt-5 space-y-4 text-sm leading-6 text-(--ink-1)">
              {highlights.map((item) => (
                <li key={item.title}>
                  <p className="font-semibold text-(--brand)">{item.title}</p>
                  <p>{item.detail}</p>
                </li>
              ))}
            </ul>
            <div className="grid-rule mt-6" />
            <div className="data-panel mt-4 space-y-2 p-4 text-sm text-(--ink-1)">
              <p>
                <span className="font-semibold text-(--brand)">GSTIN:</span> 06IHOPK5538Q1ZB
              </p>
              <p>
                <span className="font-semibold text-(--brand)">UDYAM:</span> UDYAM-HR-09-0013098
              </p>
              <p>
                <span className="font-semibold text-(--brand)">Reference:</span>{" "}
                <a
                  href="https://www.messe-stuttgart.de/castforge/en/exhibition/exhibitors-products/exhibitor-index/"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-(--signal) underline"
                >
                  CastForge Exhibitor Index
                </a>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1.18fr_0.82fr]">
        <article data-reveal="left" className="surface-card p-6 md:p-7">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display-heading text-2xl text-(--brand)">
              Machinery Segments
            </h2>
            <span className="section-index">01</span>
          </div>
          <p className="mt-3 text-sm leading-7 text-(--ink-1)">
            Editorial shortlisting for high-capacity die casting investments,
            aligned to production scale and line readiness.
          </p>
          <ul className="mt-5 space-y-3">
            {machineSegments.map((item) => (
              <li key={item.code} className="editorial-strip">
                <span className="strip-code">{item.code}</span>
                <div>
                  <p className="font-semibold text-(--brand)">{item.title}</p>
                  <p className="mt-1 text-sm leading-7 text-(--ink-1)">{item.detail}</p>
                </div>
              </li>
            ))}
          </ul>
        </article>

        <article data-reveal="right" className="surface-card p-6 md:p-7">
          <div className="flex items-end justify-between gap-4">
            <h2 className="display-heading text-2xl text-(--brand)">Industries Served</h2>
            <span className="section-index">02</span>
          </div>
          <p className="mt-3 text-sm leading-7 text-(--ink-1)">
            We support buyers where clamping reliability and production
            continuity directly affect revenue and quality outcomes.
          </p>
          <ul className="mt-4 space-y-3">
            {industries.map((industry) => (
              <li key={industry} className="editorial-panel p-3 text-sm text-(--ink-1)">
                {industry}
              </li>
            ))}
          </ul>
        </article>
      </section>

      <section data-reveal="up" className="surface-card mt-8 p-6 md:p-8">
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <article>
            <div className="flex items-end justify-between gap-4">
              <h2 className="display-heading text-2xl text-(--brand)">Execution Protocol</h2>
              <span className="section-index">03</span>
            </div>
            <p className="mt-3 text-sm leading-7 text-(--ink-1)">
              We keep procurement movement clear with one structured flow from
              technical requirement to handover readiness.
            </p>
            <ol className="mt-5 space-y-3">
              {process.map((step, index) => (
                <li key={step} className="data-panel grid grid-cols-[auto_1fr] gap-3 p-3">
                  <span className="pill-label">0{index + 1}</span>
                  <span className="text-sm leading-7 text-(--ink-1)">{step}</span>
                </li>
              ))}
            </ol>
          </article>

          <article>
            <div className="flex items-end justify-between gap-4">
              <h2 className="display-heading text-2xl text-(--brand)">Trading Commitments</h2>
              <span className="section-index">04</span>
            </div>
            <div className="mt-5 space-y-3">
              {commitmentPoints.map((item) => (
                <div key={item.title} className="editorial-panel p-4">
                  <p className="font-semibold text-(--brand)">{item.title}</p>
                  <p className="mt-1 text-sm leading-7 text-(--ink-1)">{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>

      <section data-reveal="up" className="surface-card mt-8 p-6 md:p-8">
        <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
          <div>
            <h2 className="display-heading text-2xl text-(--brand) md:text-3xl">
              Planning a high-tonnage machinery purchase this quarter?
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-(--ink-1)">
              Share part geometry, alloy profile, expected cycle target, and
              budget range. We will respond with practical model options and
              commercial pathways.
            </p>
          </div>
          <Link href="/contact" className="link-button link-button-primary">
            Contact BK Trading Co
          </Link>
        </div>
      </section>
    </div>
  );
}
