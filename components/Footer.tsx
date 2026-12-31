import Link from 'next/link';
import { cacheLife } from 'next/cache';

async function getCurrentYear() {
  'use cache';
  cacheLife('max');
  return new Date().getFullYear();
}

export default async function Footer() {
  const currentYear = await getCurrentYear();

  return (
    <footer className="border-t border-neutral-800 bg-[#181818] text-neutral-300">
      <div className="mx-auto max-w-360 px-6 py-12 md:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {/* Brand Info */}
          <div>
            <Link
              href="/"
              className="text-xl font-bold tracking-wider uppercase text-white"
            >
              Utopia <span className="text-[#C82333]">Games</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-400">
              Your local spot for Magic: The Gathering, Pokémon TCG, D&amp;D
              campaigns, retro games, and weekly tournaments.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <Link href="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/events"
                  className="transition-colors hover:text-white"
                >
                  Weekly Schedule
                </Link>
              </li>
              <li>
                <Link
                  href="/sell"
                  className="transition-colors hover:text-white"
                >
                  Sell Your Games
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-white"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Store Hours & Contact */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Store Hours
            </h3>
            <p className="mt-4 text-sm text-neutral-400">
              Daily: <span className="text-neutral-200">11:00 AM – 7:00 PM</span>
            </p>
            <p className="mt-2 text-sm text-neutral-400">
              Questions about an event? Stop by the counter or give us a call
              during store hours.
            </p>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row">
          <p>© {currentYear} Utopia Games. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-neutral-300">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-neutral-300">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}