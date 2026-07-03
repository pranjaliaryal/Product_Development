"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-secondary text-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Pra<span className="text-accent">Souls</span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <Link href="/" className="hover:text-accent transition">
            Home
          </Link>
          <Link href="/solutions" className="hover:text-accent transition">
            Solutions
          </Link>
          <Link href="/contact" className="hover:text-accent transition">
            Contact
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {open ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden border-t border-white/10 px-4 pb-4 flex flex-col gap-3 text-sm">
          <Link href="/" onClick={() => setOpen(false)} className="py-2 hover:text-accent">
            Home
          </Link>
          <Link href="/solutions" onClick={() => setOpen(false)} className="py-2 hover:text-accent">
            Solutions
          </Link>
          <Link href="/contact" onClick={() => setOpen(false)} className="py-2 hover:text-accent">
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
