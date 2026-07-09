"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="fixed top-4 left-1/2 z-50 w-[min(680px,92vw)] -translate-x-1/2">
      <nav className="glass relative flex items-center justify-between gap-4 rounded-[28px] px-5 py-2.5 sm:rounded-full">
        <Link
          href="/"
          className="focus-ring font-display text-sm font-semibold tracking-tight text-ink"
        >
          Anas Khalid
        </Link>

        <ul className="hidden items-center gap-1 sm:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href} className="relative">
                <Link
                  href={link.href}
                  className={`focus-ring relative inline-block rounded-full px-3 py-1.5 text-sm transition-colors ${
                    active ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {active && (
                    <span className="glass-tight absolute inset-0 -z-10 rounded-full" />
                  )}
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a
            href="mailto:anaskhalid.bwp@gmail.com"
            className="focus-ring hidden rounded-full bg-ink px-4 py-1.5 text-sm font-medium text-base transition-transform hover:scale-[1.03] active:scale-95 sm:inline-block"
          >
            Say hi
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="focus-ring glass-tight flex h-8 w-8 items-center justify-center rounded-full text-ink sm:hidden"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`glass mt-2 origin-top overflow-hidden rounded-3xl transition-all duration-300 sm:hidden ${
          open ? "max-h-80 opacity-100" : "pointer-events-none max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col p-2">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`focus-ring block rounded-2xl px-4 py-3 text-sm transition-colors ${
                    active ? "glass-tight text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
          <li>
            <a
              href="mailto:anaskhalid.bwp@gmail.com"
              className="focus-ring mt-1 block rounded-2xl bg-ink px-4 py-3 text-center text-sm font-medium text-base"
            >
              Say hi
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
