import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="mt-14 bg-(--bg-3)">
      <div className="grid-rule" />
      <div className="page-shell grid gap-7 py-9 md:grid-cols-[1.06fr_0.94fr] md:items-start">
        <div>
          <div className="relative mb-3 h-20 w-28 overflow-hidden rounded-2xl bg-(--bg-2)">
            <Image
              src="/bk.png"
              alt="BK Trading Co logo"
              fill
              sizes="112px"
              className="object-contain object-left"
            />
          </div>
          <p className="display-heading text-2xl font-bold text-(--brand)">BK Trading Co</p>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-(--ink-1)">
            Industrial trading company focused on large die casting machinery
            for high-capacity production plants and growth-stage foundry lines.
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.14em] text-(--ink-1)">
            GSTIN: 06IHOPK5538Q1ZB | UDYAM-HR-09-0013098
          </p>
        </div>

        <div className="grid gap-1 text-sm leading-7 text-(--ink-1) md:justify-end md:text-right">
          <p>
            <span className="font-semibold text-(--brand)">Proprietor:</span> Bittu Kumar
          </p>
          <p>
            <span className="font-semibold text-(--brand)">Address:</span> 337, Bhola Khalsa,
            Ward No-4, Dhand, Karnal, Haryana 132157
          </p>
          <p>
            <span className="font-semibold text-(--brand)">Phone:</span> +91 86077 91389
          </p>
          <p>
            <span className="font-semibold text-(--brand)">Email:</span> bittu.bktrading@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
}
