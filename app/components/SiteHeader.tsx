import Link from "next/link";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-(--line) bg-[#161616]/86 backdrop-blur-md">
      <div className="page-shell flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="min-w-57.5">
          <Link
            href="/"
            className="display-heading text-[1.27rem] font-black text-(--ink-0)"
          >
            BK Trading Co
          </Link>
          <p className="mt-1 text-[0.69rem] uppercase tracking-[0.21em] text-(--ink-1)">
            Traders of die casting and forging machinery
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-2.5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full border border-(--line) bg-white px-4 py-2 text-sm font-semibold text-(--ink-0) transition hover:-translate-y-0.5 hover:border-(--accent) hover:text-(--accent)"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}