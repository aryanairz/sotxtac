"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/#services" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled || open
          ? "bg-ink border-b border-ink-700"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto w-full max-w-7xl px-8 sm:px-12 lg:px-16 flex h-20 items-center justify-between md:h-24">
        <Link
          href="/"
          aria-label="South Texas Tactical home"
          className="flex items-center"
        >
          <Image
            src="/logo-white.png"
            alt="South Texas Tactical"
            width={1069}
            height={180}
            priority
            className="h-12 w-auto md:h-14"
          />
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-8 md:flex"
        >
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className="font-display uppercase tracking-widest text-base text-white/90 hover:text-accent transition-colors"
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="md:hidden p-2 -mr-2 text-white"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink-700 bg-ink">
          <nav
            aria-label="Mobile"
            className="container-fluid flex flex-col gap-1 py-4"
          >
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="font-display uppercase tracking-widest text-base text-white py-3 border-b border-ink-700 hover:text-accent"
              >
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
