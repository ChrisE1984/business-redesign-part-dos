import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { categories } from '@/data/categories';
import { products } from '@/data/products';
import ProductCard from '@/components/ProductCard';

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products.find((item) => item.slug === slug);
  if (!product) {
    notFound();
  }

  const categoryInfo = categories.find(
    (category) => category.slug === product.categorySlug,
  );
  if (!categoryInfo) {
    notFound();
  }

  // Fill up to 3 related items: same category first, then other categories
  const sameCategory = products.filter(
    (item) =>
      item.categorySlug === product.categorySlug && item.id !== product.id,
  );
  const fallbackItems = products.filter(
    (item) =>
      item.categorySlug !== product.categorySlug && item.id !== product.id,
  );
  const relatedProducts = [...sameCategory, ...fallbackItems].slice(0, 3);

  return (
    <main className="min-h-screen bg-[#F6F3EE] text-neutral-900">
      <div className="mx-auto max-w-[1440px] px-6 py-10 md:px-16 md:py-14">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-wide text-neutral-500"
        >
          <Link href="/" className="hover:text-neutral-900">
            Home
          </Link>
          <span>/</span>
          <Link
            href={`/#${product.categorySlug}`}
            className="hover:text-neutral-900"
          >
            {categoryInfo.name}
          </Link>
          <span>/</span>
          <span className="text-neutral-900">{product.name}</span>
        </nav>

        {/* Split Product Detail */}
        <section className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Image Frame */}
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-sm lg:col-span-7">
            <Image
              src={product.image.src}
              alt={product.image.alt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="object-contain p-8"
            />
          </div>

          {/* Info & Actions */}
          <div className="flex flex-col lg:col-span-5 lg:pt-2">
            <Link
              href={`/#${product.categorySlug}`}
              className="text-xs font-bold uppercase tracking-wider text-[#C82333] hover:underline"
            >
              {categoryInfo.name}
            </Link>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 md:text-4xl">
              {product.name}
            </h1>

            <div className="mt-4 flex items-center gap-4">
              <span className="text-2xl font-bold text-neutral-900">
                {new Intl.NumberFormat('en-US', {
                  style: 'currency',
                  currency: product.price.currency,
                }).format(product.price.amount)}
              </span>
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ${
                  product.availability.status === 'in-stock'
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-neutral-200 text-neutral-600'
                }`}
              >
                {product.availability.label}
              </span>
            </div>

            <p className="mt-6 text-base leading-relaxed text-neutral-700">
              {product.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="tel:2095267184"
                className="flex-1 rounded bg-[#C82333] px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-[#a91d2a]"
              >
                {product.availability.status === 'in-stock'
                  ? 'Call to Reserve'
                  : 'Call to Confirm'}
              </a>
              <Link
                href={`/#${product.categorySlug}`}
                className="rounded border border-neutral-300 bg-white px-6 py-3.5 text-center text-sm font-semibold uppercase tracking-wide text-neutral-800 transition-colors hover:border-neutral-900"
              >
                Back to {categoryInfo.name}
              </Link>
            </div>

            <div className="mt-8 rounded-lg border border-neutral-200 bg-white/80 p-4 text-xs leading-relaxed text-neutral-600">
              <p className="font-semibold uppercase tracking-wide text-neutral-800">
                In-Store Pickup &amp; Holds
              </p>
              <p className="mt-1">
                {product.availability.message} Store hours: Daily, 11:00 AM –
                7:00 PM.
              </p>
            </div>
          </div>
        </section>

        {/* Related Products Row ("More Magic" / category-aware) */}
        <section className="mt-16 border-t border-neutral-300/70 pt-12">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 className="text-2xl font-bold uppercase tracking-wide text-neutral-900">
              More {categoryInfo.name}
            </h2>
            <Link
              href={`/#${product.categorySlug}`}
              className="text-xs font-semibold uppercase tracking-wider text-[#C82333] hover:underline"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}