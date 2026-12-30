import ProductCard from '@/components/ProductCard';
import { categories } from '@/data/categories';
import { products } from '@/data/products';

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#F6F3EE] text-neutral-900">
      <section className="bg-[#181818] text-white">
        <div className="mx-auto max-w-[1440px] px-6 py-16 md:px-16">
          <h1 className="text-4xl font-bold tracking-wide uppercase">
            Products
          </h1>
          <p className="mt-2 max-w-xl text-neutral-300">
            Browse trading cards, tabletop games, and retro favorites.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1440px] px-6 py-12 md:px-16">
        {categories
          .filter((category) => category.slug !== 'events')
          .map((category) => {
            const categoryProducts = products.filter(
              (product) => product.categorySlug === category.slug,
            );

            if (categoryProducts.length === 0) {
              return null;
            }

            return (
              <section
                key={category.slug}
                id={category.slug}
                className="mb-14 scroll-mt-24 last:mb-0"
              >
                <div className="mb-6">
                  <h2 className="text-2xl font-bold uppercase tracking-wide">
                    {category.name}
                  </h2>
                  <p className="mt-1 text-neutral-600">
                    {category.description}
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {categoryProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </section>
            );
          })}
      </div>
    </main>
  );
}
