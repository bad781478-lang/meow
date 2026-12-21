import { ArrowLeft, Heart, Minus, Plus, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ProductCard } from '../components/ProductCard';
import { formatINR, useApp } from '../context/AppContext';
import { DEMO_PRODUCTS } from '../data/products';

export function ProductDetailPage() {
  const { slug } = useParams();
  const product = DEMO_PRODUCTS.find((p) => p.slug === slug);
  const { addToCart, isWishlisted, toggleWishlist, openCart } = useApp();

  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);

  if (!product) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <h1 className="text-4xl font-medium">Product not found</h1>
        <Link
          to="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-[#243C2C] text-[#F7F6F1] px-6 py-3 text-xs uppercase tracking-[0.14em]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Return to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const related = product.relatedIds
    .map((id) => DEMO_PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="page-enter max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-14">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#54584F] hover:text-[#171916] mb-8"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Back to Marketplace
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-3">
          <div className="aspect-[4/5] bg-[#F2EFE8] border border-[#DDDAD0] overflow-hidden">
            <img
              src={product.gallery[activeImg] ?? product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>
          {product.gallery.length > 1 && (
            <div className="flex gap-3">
              {product.gallery.map((img, i) => (
                <button
                  key={`${img}-${i}`}
                  type="button"
                  onClick={() => setActiveImg(i)}
                  aria-label={`View gallery image ${i + 1}`}
                  className={`w-20 aspect-[4/5] overflow-hidden border-2 cursor-pointer ${
                    activeImg === i ? 'border-[#243C2C]' : 'border-transparent opacity-65 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-[#54584F]">
            <span>{product.brand} &bull; {product.category}</span>
            <span className="inline-flex items-center gap-1 text-[#171916] font-semibold">
              <Star className="w-3.5 h-3.5 fill-[#243C2C] text-[#243C2C]" aria-hidden="true" />
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-medium leading-[1.08] mt-3">
            {product.name}
          </h1>

          <p className="text-sm text-[#54584F] mt-2">{product.unit}</p>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="text-3xl font-semibold text-[#171916]">{formatINR(product.price)}</span>
            {product.originalPrice && (
              <>
                <span className="text-lg text-[#777B72] line-through">
                  {formatINR(product.originalPrice)}
                </span>
                <span className="bg-[#F18B61] text-[#171916] px-2 py-0.5 text-xs font-semibold">
                  Save {discount}%
                </span>
              </>
            )}
          </div>
          <p className="text-[11px] text-[#54584F] mt-1">
            Illustrative INR demo pricing &bull; Taxes included (demo)
          </p>

          <p className="mt-6 text-base text-[#171916] leading-relaxed">
            {product.description}
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <div className="inline-flex items-center justify-between border border-[#DDDAD0] bg-[#FFFFFF] sm:w-32 shrink-0">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-11 h-12 flex items-center justify-center hover:bg-[#F7F6F1] cursor-pointer"
              >
                <Minus className="w-4 h-4" aria-hidden="true" />
              </button>
              <span className="text-sm font-semibold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-11 h-12 flex items-center justify-center hover:bg-[#F7F6F1] cursor-pointer"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                addToCart(product.id, qty);
                openCart();
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors h-12 px-6 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              Add to Bag — {formatINR(product.price * qty)}
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-pressed={wishlisted}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
              className={`w-12 h-12 flex items-center justify-center border transition-colors cursor-pointer shrink-0 ${
                wishlisted
                  ? 'bg-[#D27BA9] text-[#FFFFFF] border-[#D27BA9]'
                  : 'bg-[#FFFFFF] border-[#DDDAD0] text-[#171916] hover:border-[#171916]'
              }`}
            >
              <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
          </div>

          {/* Details Accordion-style sections */}
          <div className="mt-10 border-t border-[#DDDAD0] divide-y divide-[#DDDAD0]">
            <div className="py-5">
              <h2 className="font-sans text-xs uppercase tracking-[0.16em] font-semibold text-[#171916] mb-2.5">
                Ingredients / Materials
              </h2>
              <p className="text-sm text-[#54584F] leading-relaxed">
                {product.ingredientsOrMaterial.join(', ')}.
              </p>
            </div>

            <div className="py-5">
              <h2 className="font-sans text-xs uppercase tracking-[0.16em] font-semibold text-[#171916] mb-2.5">
                Usage &amp; Care
              </h2>
              <p className="text-sm text-[#54584F] leading-relaxed">{product.usageNotes}</p>
            </div>

            {product.nutritionPerServing && (
              <div className="py-5">
                <h2 className="font-sans text-xs uppercase tracking-[0.16em] font-semibold text-[#171916] mb-3">
                  Typical Nutrition Snapshot (Sample Data)
                </h2>
                <table className="w-full text-sm border-collapse">
                  <caption className="visually-hidden">Nutrition snapshot for {product.name}</caption>
                  <tbody>
                    {product.nutritionPerServing.map((row) => (
                      <tr key={row.label} className="border-b border-[#ECEAE1]">
                        <th scope="row" className="text-left py-2 font-normal text-[#54584F]">
                          {row.label}
                        </th>
                        <td className="text-right py-2 font-medium text-[#171916]">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="mt-20 pt-14 border-t border-[#DDDAD0]">
          <h2 className="text-3xl sm:text-4xl font-medium mb-8">Pairs Well With</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
