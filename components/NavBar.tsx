'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const navLinks = [
  { href: '/products#magic', label: 'Magic' },
  { href: '/products#pokemon', label: 'Pokemon' },
  { href: '/products#dungeons-and-dragons', label: 'D&D' },
  { href: '/products#retro-games', label: 'Retro Games' },
  { href: '/events', label: 'Events' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-800 bg-[#181818] text-white">
      <div className="mx-auto flex h-16 max-w-360 items-center justify-between px-6 md:px-16">
        {/* Brand / Logo */}
        <Link
          href="/"
          className="text-xl font-bold tracking-wider uppercase text-white transition-colors hover:text-[#C82333]"
        >
          Utopia <span className="text-[#C82333]">Games</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-4 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-xs font-medium uppercase tracking-wide text-neutral-300 transition-colors hover:text-white xl:text-sm"
            >
              {link.label}
            </Link>
          ))}
          <Button
            render={<a href="tel:2095267184" />}
            className="bg-[#C82333] text-xs font-semibold uppercase tracking-wide text-white hover:bg-[#a91d2a]"
          >
            (209) 526-7184
          </Button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded border border-neutral-700 text-neutral-200 hover:bg-neutral-800 lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <nav className="border-t border-neutral-800 bg-[#181818] px-6 py-4 lg:hidden">
          <ul className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="block py-1.5 text-sm font-medium uppercase tracking-wide text-neutral-300 hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Button
                render={<a href="tel:2095267184" />}
                className="w-full bg-[#C82333] text-xs font-semibold uppercase tracking-wide text-white hover:bg-[#a91d2a]"
              >
                (209) 526-7184
              </Button>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}