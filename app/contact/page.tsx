export default function ContactPage() {
  return (
    <div className="page-shell py-8 md:py-12">
      <section data-reveal="up" className="surface-card hero-shell p-6 md:p-9">
        <div className="flex items-end justify-between gap-4">
          <span className="kicker">Contact Desk</span>
          <span className="section-index">01</span>
        </div>
        <h1 className="display-heading mt-4 text-3xl text-(--brand) md:text-5xl">
          Let&apos;s Build the Next
          <br />
          Die Casting Line Upgrade
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-(--ink-1)">
          Share your requirement with BK Trading Co and receive machinery
          options aligned to tonnage range, alloy profile, and timeline goals.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.94fr_1.06fr]">
          <article data-reveal="left" className="editorial-panel p-5 md:p-6">
            <h2 className="display-heading text-2xl text-(--brand)">Business Desk</h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              <p>
                <span className="font-semibold text-(--brand)">Contact Person:</span> Bittu Kumar
              </p>
              <p>
                <span className="font-semibold text-(--brand)">Phone:</span> +91 86077 91389
              </p>
              <p>
                <span className="font-semibold text-(--brand)">Alternate Contact:</span>{" "}
                +91 86077 91389 (WhatsApp available)
              </p>
              <p>
                <span className="font-semibold text-(--brand)">Email:</span> bittu.bktrading@gmail.com
              </p>
              <p>
                <span className="font-semibold text-(--brand)">Address:</span> 337, Bhola Khalsa,
                Ward No-4, Dhand, Karnal, Haryana 132157
              </p>
            </div>

            <div className="grid-rule mt-6" />

            <div className="mt-4 space-y-2 text-sm leading-7 text-(--ink-1)">
              <p className="font-semibold text-(--brand)">Business Hours</p>
              <p>Monday to Saturday: 9:30 AM to 7:00 PM</p>
              <p>Sunday: On-call for urgent requirements</p>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href="tel:+918607791389" className="link-button link-button-primary">
                Call Now
              </a>
              <a href="mailto:bittu.bktrading@gmail.com" className="link-button link-button-ghost">
                Email Requirement
              </a>
            </div>
          </article>

          <article data-reveal="right" className="data-panel p-5 md:p-6">
            <h2 className="display-heading text-2xl text-(--brand)">
              Quote Checklist
            </h2>
            <p className="mt-3 text-sm leading-7 text-(--ink-1)">
              Send these details to receive faster, more relevant machinery
              options and commercial pathways.
            </p>

            <ul className="mt-4 space-y-3 text-sm text-(--ink-1)">
              <li className="editorial-strip">
                <span className="strip-code">Q-01</span>
                <span>
                  Machine category needed (ultra-large platform, large cold
                  chamber, electric-clamping, or high-speed model)
                </span>
              </li>
              <li className="editorial-strip">
                <span className="strip-code">Q-02</span>
                <span>
                  Required tonnage range, alloy/material profile, and expected
                  production target
                </span>
              </li>
              <li className="editorial-strip">
                <span className="strip-code">Q-03</span>
                <span>Delivery location and preferred commissioning timeline</span>
              </li>
              <li className="editorial-strip">
                <span className="strip-code">Q-04</span>
                <span>Budget band and preferred commercial terms</span>
              </li>
            </ul>

            <div className="grid-rule mt-6" />
            <p className="mt-4 text-sm leading-7 text-(--ink-1)">
              Standard response timeline: same business day for call enquiries,
              within one business day for detailed email requirements.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
}
