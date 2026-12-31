import Image from 'next/image';
import type { StoreEvent } from '@/data/types';

export default function EventCard({ event }: { event: StoreEvent }) {
  const entryFee = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: event.entryFee.currency,
  }).format(event.entryFee.amount);

  return (
    <div className="flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm">
      <div className="relative h-52 w-full">
        <Image
          src={event.image.src}
          alt={event.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-neutral-900">{event.title}</h3>
        <p className="mt-1 flex-1 text-sm text-neutral-600">
          {event.description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
          <span className="text-sm font-medium text-neutral-600">
            {event.day} · {event.time}
          </span>
          <span className="text-sm font-bold text-[#C82333]">{entryFee}</span>
        </div>
      </div>
    </div>
  );
}