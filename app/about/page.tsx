const strengths = [
  "Procurement-focused guidance for die casting and forging equipment",
  "Vendor comparison support for practical and budget-aligned decisions",
  "Strong responsiveness for quote requests and technical requirement mapping",
  "Supportive communication through delivery and installation planning",
];

const profile = [
  "Enterprise Name: BK Trading Co",
  "Constitution: Proprietorship",
  "Proprietor: Bittu Kumar",
  "Date of enterprise commencement: 01/04/2010",
  "Enterprise classification: Micro",
  "Major activity: Services (industrial machinery trading)",
  "GSTIN: 06IHOPK5538Q1ZB",
  "UDYAM registration: UDYAM-HR-09-0013098",
];

export default function AboutPage() {
  return (
    <div className="page-shell py-8 md:py-12">
      <section data-reveal="up" className="surface-card p-6 md:p-9">
        <span className="accent-chip">About BK Trading Co</span>
        <h1 className="display-heading mt-4 text-3xl text-(--ink-0) md:text-4xl">
          Traders of Die Casting and Forging Machinery
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-(--ink-1)">
          BK Trading Co is an industrial trading enterprise based in Haryana,
          supporting buyers with machinery selection for die casting and forging
          operations. We are a trading company and not a manufacturing unit. Our
          role is to simplify equipment sourcing so production teams can scale
          confidently.
        </p>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          <article className="metal-panel p-5">
            <h2 className="display-heading text-2xl text-(--ink-0)">
              What We Stand For
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              {strengths.map((item) => (
                <li key={item} className="rounded-xl bg-(--surface-2) px-3 py-2">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="metal-panel p-5">
            <h2 className="display-heading text-2xl text-(--ink-0)">
              Business Profile
            </h2>
            <ul className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              {profile.map((line) => (
                <li key={line} className="rounded-xl bg-(--surface-2) px-3 py-2">
                  {line}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section data-reveal="up" className="surface-card mt-8 p-6 md:p-8">
        <h2 className="display-heading text-2xl text-(--ink-0) md:text-3xl">
          Address and Service Region
        </h2>
        <p className="mt-4 text-sm leading-7 text-(--ink-1)">
          Principal place of business: Building No. 337, Bhola Khalsa, Ward
          No-4, Dhand, Karnal, Haryana, PIN 132157.
        </p>
        <p className="mt-2 text-sm leading-7 text-(--ink-1)">
          We work with industrial buyers across Haryana and nearby manufacturing
          belts, extending support based on project requirements.
        </p>
      </section>
    </div>
  );
}