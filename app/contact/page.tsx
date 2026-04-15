export default function ContactPage() {
  return (
    <div className="page-shell py-8 md:py-12">
      <section data-reveal="up" className="surface-card p-6 md:p-9">
        <span className="accent-chip">Contact Us</span>
        <h1 className="display-heading mt-4 text-3xl text-(--ink-0) md:text-4xl">
          Speak directly with our trading desk
        </h1>
        <p className="mt-4 max-w-3xl text-base leading-8 text-(--ink-1)">
          BK Trading Co works directly with industrial buyers to understand
          production needs and share practical machine options. Reach us using
          the channels below for faster requirement mapping.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
          <article data-reveal="left" className="metal-panel p-5 md:p-6">
            <h2 className="display-heading text-2xl text-(--ink-0)">
              BK Trading Co
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-7 text-(--ink-1)">
              <p>
                <span className="font-semibold text-(--ink-0)">Contact Person:</span>{" "}
                Bittu Kumar
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Phone:</span> +91
                86077 91389
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Alternate Contact:</span>{" "}
                +91 86077 91389 (WhatsApp available)
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Email:</span>{" "}
                bittu.bktrading@gmail.com
              </p>
              <p>
                <span className="font-semibold text-(--ink-0)">Address:</span>{" "}
                337, Bhola Khalsa, Ward No-4, Dhand, Karnal, Haryana 132157
              </p>
            </div>

            <div className="gradient-rule mt-5" />

            <div className="mt-5 space-y-2 text-sm text-(--ink-1)">
              <p className="font-semibold text-(--ink-0)">Business Hours</p>
              <p>Monday to Saturday: 9:30 AM to 7:00 PM</p>
              <p>Sunday: On-call for urgent requirements</p>
            </div>
          </article>

          <article data-reveal="right" className="metal-panel p-5 md:p-6">
            <h2 className="display-heading text-2xl text-(--ink-0)">
              What to Share for a Faster Quote
            </h2>
            <p className="mt-3 text-sm leading-7 text-(--ink-1)">
              Instead of filling a form, send us your details by call, WhatsApp,
              or email. Our team typically responds with suitable options and
              next steps within one business day.
            </p>

            <ul className="mt-4 space-y-3 text-sm text-(--ink-1)">
              <li className="signal-card p-3">
                Machine type needed (die casting, forging, or auxiliary line
                equipment)
              </li>
              <li className="signal-card p-3">
                Tonnage, material/alloy type, and expected production target
              </li>
              <li className="signal-card p-3">
                Delivery location and preferred commissioning timeline
              </li>
              <li className="signal-card p-3">
                Budget band and preferred commercial terms
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href="tel:+918607791389"
                className="link-button link-button-primary"
              >
                Call Now
              </a>
              <a
                href="mailto:bittu.bktrading@gmail.com"
                className="link-button link-button-muted"
              >
                Email Requirement
              </a>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}