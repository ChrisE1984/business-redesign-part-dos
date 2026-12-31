import Image from 'next/image';
import { events } from '@/data/events';
import EventCard from '@/components/EventCard';

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#F6F3EE] text-neutral-900">
      {/* Container 1: Dark Header / Hero */}
      <section className="bg-[#181818] text-white">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-16">
          <h1 className="text-4xl font-bold tracking-wide uppercase">Events</h1>
          <p className="mt-2 max-w-xl text-neutral-300">
            Join the community for weekly play, tournaments, and special events.
          </p>
        </div>
      </section>

      {/* Container 2: Weekly Schedule Grid */}
      <section className="mx-auto max-w-[1440px] px-6 py-12 md:px-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Container 4: Sell Your Games Split CTA */}
      <section className="mx-auto max-w-[1440px] px-6 py-16 md:px-16">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold uppercase tracking-wide">
              Sell Your Games
            </h2>
            <p className="mt-3 max-w-md text-neutral-700">
              Trade in cards, collectibles, and retro games for cash or store credit.
            </p>
            <button className="mt-6 rounded bg-[#C82333] px-6 py-3 text-sm font-semibold uppercase text-white hover:bg-[#a91d2a]">
              Learn More
            </button>
          </div>
          <div className="relative h-72 w-full overflow-hidden rounded-lg">
            <Image
              src="/images/sellGames.png"
              alt="Players at Utopia Games tables"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Container 5: Questions Red Banner */}
      <section className="bg-[#C82333] text-white">
        <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-16">
          <h2 className="text-xl font-bold uppercase">Questions About an Event?</h2>
          <p className="mt-1 text-red-100">
            Call the shop or visit us during store hours, 11 AM – 7 PM.
          </p>
        </div>
      </section>
    </main>
  );
}