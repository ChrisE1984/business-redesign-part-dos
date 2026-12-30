import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/data/types';

export default function ProductCard({ product }: { product: Product }) {
  const isInStock = product.availability.status === 'in-stock';
  const price = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: product.price.currency,
  }).format(product.price.amount);

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative h-56 w-full bg-neutral-100">
        <Image
          src={product.image.src}
          alt={product.image.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain p-4 transition-transform duration-200 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-base font-bold text-neutral-900">{product.name}</h3>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-neutral-600">
          {product.shortDescription}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-neutral-100 pt-3">
          <span className="text-sm font-bold text-[#C82333]">
            {price}
          </span>
          <span
            className={`text-xs font-medium ${
              isInStock ? 'text-emerald-700' : 'text-neutral-500'
            }`}
          >
            {product.availability.label}
          </span>
        </div>
      </div>
    </Link>
  );
}