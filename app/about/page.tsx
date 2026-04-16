const strengths = [
  "Large-machine procurement guidance for high-tonnage die casting lines",
  "Reference-backed shortlisting with OEM and CastForge ecosystem inputs",
  "Commercial and dispatch planning support with practical execution detail",
  "Single-window communication from technical requirement to handover",
];

const profile = [
  "Enterprise Name: BK Trading Co",
  "Constitution: Proprietorship",
  "Proprietor: Bittu Kumar",
  "Date of enterprise commencement: 01/04/2010",
  "Enterprise classification: Micro",
  "Major activity: Services (large machinery trading)",
  "GSTIN: 06IHOPK5538Q1ZB",
  "UDYAM registration: UDYAM-HR-09-0013098",
];

export default function AboutPage() {
  return (
    <div className="page-shell py-8 md:py-12">
      <section data-reveal="up" className="surface-card hero-shell p-6 md:p-9">
        <div className="flex items-end justify-between gap-4">
          <span className="kicker">About BK Trading Co</span>
          <span className="section-index">01</span>
        </div>
        <h1 className="display-heading mt-4 text-3xl text-(--brand) md:text-5xl">
          Industrial Trading Profile,
          <br />
          Built for Large Machinery Procurement
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-(--ink-1)">
          BK Trading Co is an industrial trading enterprise based in Haryana,
          supporting buyers with machinery selection for high-capacity die
          casting operations. We are a machinery trading company and not a
          manufacturing unit.
        </p>

        <div className="mt-7 grid gap-4 lg:grid-cols-[1.08fr_0.92fr]">
          <article className="editorial-panel p-5">
            <h2 className="display-heading text-2xl text-(--brand)">
              Operating Strengths
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              {strengths.map((item, index) => (
                <li key={item} className="editorial-strip">
                  <span className="strip-code">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="data-panel p-5">
            <h2 className="display-heading text-2xl text-(--brand)">
              Business Snapshot
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              {profile.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section data-reveal="up" className="surface-card mt-8 p-6 md:p-8">
        <div className="flex items-end justify-between gap-4">
          <h2 className="display-heading text-2xl text-(--brand) md:text-3xl">
            Service Region and Sourcing Philosophy
          </h2>
          <span className="section-index">02</span>
        </div>
        <p className="mt-4 text-sm leading-7 text-(--ink-1)">
          Principal place of business: Building No. 337, Bhola Khalsa, Ward
          No-4, Dhand, Karnal, Haryana, PIN 132157. We support industrial buyers
          across Haryana and nearby manufacturing belts, aligned to project scale
          and commissioning timeline.
        </p>
        <div className="grid-rule mt-5" />
        <p className="mt-4 text-sm leading-7 text-(--ink-1)">
          Reference discovery platform: CastForge exhibitor directory and related
          OEM technical pages for large machine benchmarking.
        </p>
      </section>
    </div>
  );
}
