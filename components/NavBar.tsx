'use client';

import { useState } from 'react';
import Link from 'next/link';
import { MenuIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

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

        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger
            render={
              <Button
                variant="outline"
                size="icon"
                aria-label="Open navigation menu"
                className="border-neutral-700 bg-transparent text-neutral-200 hover:bg-neutral-800 hover:text-white lg:hidden"
              />
            }
          >
            <MenuIcon />
          </SheetTrigger>

          <SheetContent
            side="right"
            className="border-neutral-800 bg-[#181818] text-white"
          >
            <SheetHeader>
              <SheetTitle className="text-white">Navigation</SheetTitle>
              <SheetDescription className="text-neutral-400">
                Browse Utopia Games
              </SheetDescription>
            </SheetHeader>

            <nav aria-label="Mobile navigation" className="px-4">
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="block rounded-md px-3 py-3 text-sm font-medium uppercase tracking-wide text-neutral-300 transition-colors hover:bg-neutral-800 hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-2">
                  <Button
                    render={<a href="tel:2095267184" />}
                    onClick={() => setMenuOpen(false)}
                    className="w-full bg-[#C82333] text-xs font-semibold uppercase tracking-wide text-white hover:bg-[#a91d2a]"
                  >
                    (209) 526-7184
                  </Button>
                </li>
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}