"use client";

import { useMemo, useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme/theme-toggle";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  const items = useMemo(() => navItems, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="mx-auto max-w-6xl px-4 py-3">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 shadow-sm backdrop-blur dark:bg-black/20">
          <a
            href="#home"
            className="flex items-center gap-2 text-sm font-semibold tracking-wide"
            onClick={() => setOpen(false)}
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#6366F1]/20 text-[#6366F1]">
              V
            </span>
            <span className="hidden sm:inline">Vikas</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3 py-2 text-sm text-[#0F172A] transition hover:bg-white/10 hover:text-[#6366F1] dark:text-[#E2E8F0] dark:hover:text-[#A5B4FC]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />

            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-[#0F172A] transition hover:bg-white/10 dark:bg-black/20 dark:text-[#E2E8F0] md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open ? (
          <div className="mt-3 rounded-2xl border border-white/10 bg-white/5 p-2 shadow-sm backdrop-blur dark:bg-black/20 md:hidden">
            <nav className="grid gap-1" aria-label="Mobile Primary">
              {items.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3 py-3 text-sm text-[#0F172A] transition hover:bg-white/10 dark:text-[#E2E8F0] dark:hover:bg-white/10"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </div>
    </header>
  );
}

