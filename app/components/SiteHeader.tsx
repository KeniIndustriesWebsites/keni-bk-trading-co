"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact Us" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-(--line) bg-[#161616]/86 backdrop-blur-md">
      <div className="page-shell flex items-center justify-between gap-4 py-4">
        <div className="flex min-w-57.5 items-center gap-3">
          <Link
            href="/"
            aria-label="BK Trading Co Home"
            className="relative h-12 w-12 overflow-hidden rounded-full border border-(--line) bg-(--surface-2)"
          >
            <Image
              src="/bk.png"
              alt="BK Trading Co logo"
              fill
              sizes="48px"
              className="object-cover object-top"
              priority
            />
          </Link>

          <div>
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
        </div>

        <button
          type="button"
          aria-expanded={isMenuOpen}
          aria-label="Toggle navigation menu"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-(--line) bg-(--surface-2) text-(--ink-0) transition hover:border-(--accent) md:hidden"
        >
          {isMenuOpen ? (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M6 6L18 18" />
              <path d="M18 6L6 18" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <path d="M4 7H20" />
              <path d="M4 12H20" />
              <path d="M4 17H20" />
            </svg>
          )}
        </button>

        <nav className="hidden flex-wrap items-center gap-2.5 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href))
                  ? "border-(--accent) bg-(--accent) text-[#351000]"
                  : "border-(--line) bg-(--surface-2) text-(--ink-0) hover:-translate-y-0.5 hover:border-(--accent) hover:text-(--accent)"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      <div
        className={`page-shell overflow-hidden transition-all duration-300 md:hidden ${
          isMenuOpen ? "max-h-96 pb-4 opacity-100" : "max-h-0 pb-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col gap-2">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href))
                  ? "border-(--accent) bg-(--accent) text-[#351000]"
                  : "border-(--line) bg-(--surface-2) text-(--ink-0) hover:border-(--accent) hover:text-(--accent)"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}