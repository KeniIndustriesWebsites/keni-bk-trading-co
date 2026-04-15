import Image from "next/image";

export function SiteFooter() {
  return (
    <footer className="mt-14 border-t border-(--line) bg-(--surface-1)">
      <div className="page-shell grid gap-6 py-9 md:grid-cols-[1.05fr_0.95fr] md:items-start">
        <div>
          <div className="relative mb-3 h-24 w-32 overflow-hidden rounded-lg border border-(--line) bg-(--surface-2)">
            <Image
              src="/bk.png"
              alt="BK Trading Co logo"
              fill
              sizes="128px"
              className="object-cover object-top"
            />
          </div>
          <p className="display-heading text-xl font-black text-(--ink-0)">BK Trading Co</p>
          <p className="mt-2 max-w-xl text-sm leading-7 text-(--ink-1)">
            Industrial machinery trading partner for die casting and forging
            teams looking for dependable machine sourcing, line planning support,
            and practical commercial guidance.
          </p>
          <p className="mt-3 text-xs uppercase tracking-[0.14em] text-(--ink-1)">
            GSTIN 06IHOPK5538Q1ZB | UDYAM-HR-09-0013098
          </p>
        </div>

        <div className="grid gap-1 text-sm leading-7 text-(--ink-1) md:justify-end md:text-right">
          <p>
            <span className="font-semibold text-(--ink-0)">Proprietor:</span> Bittu
            Kumar
          </p>
          <p>
            <span className="font-semibold text-(--ink-0)">Address:</span> 337, Bhola
            Khalsa, Ward No-4, Dhand, Karnal, Haryana 132157
          </p>
          <p>
            <span className="font-semibold text-(--ink-0)">Phone:</span> +91 86077
            91389
          </p>
          <p>
            <span className="font-semibold text-(--ink-0)">Email:</span>{" "}
            bittu.bktrading@gmail.com
          </p>
        </div>
      </div>
    </footer>
  );
}