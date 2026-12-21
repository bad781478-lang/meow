import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { formatINR, useApp } from '../context/AppContext';
import { DEMO_PRODUCTS } from '../data/products';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartShipping,
    cartTotal,
    isCartOpen,
    closeCart,
    updateCartQty,
    removeFromCart,
  } = useApp();

  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isCartOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isCartOpen && dialog.open) {
      dialog.close();
    }
  }, [isCartOpen]);

  const enrichedItems = cart
    .map((ci) => {
      const product = DEMO_PRODUCTS.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <dialog
      ref={dialogRef}
      id="plantera-cart-drawer"
      aria-labelledby="cart-drawer-title"
      onCancel={(e) => {
        e.preventDefault();
        closeCart();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) closeCart();
      }}
      className="fixed inset-y-0 right-0 left-auto m-0 h-dvh max-h-none w-full max-w-md bg-[#F7F6F1] text-[#171916] border-l border-[#DDDAD0] p-0 shadow-2xl open:flex open:flex-col"
    >
      <div className="flex items-center justify-between px-6 py-5 border-b border-[#DDDAD0] bg-[#FFFFFF]">
        <div className="flex items-center gap-2.5">
          <ShoppingBag className="w-5 h-5 text-[#243C2C]" aria-hidden="true" />
          <h1 id="cart-drawer-title" className="text-2xl font-medium tracking-tight">
            Your Bag <span className="text-sm font-sans text-[#54584F] font-normal">({cartCount})</span>
          </h1>
        </div>
        <button
          type="button"
          onClick={closeCart}
          autoFocus
          aria-label="Close shopping bag"
          className="w-9 h-9 flex items-center justify-center border border-[#DDDAD0] hover:bg-[#F7F6F1] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {enrichedItems.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-8 text-center">
          <div className="w-16 h-16 rounded-full bg-[#ECEAE1] flex items-center justify-center mb-4">
            <ShoppingBag className="w-7 h-7 text-[#777B72]" aria-hidden="true" />
          </div>
          <h2 className="text-2xl font-medium text-[#171916]">Your bag is empty</h2>
          <p className="text-sm text-[#54584F] mt-2 max-w-xs leading-relaxed">
            Explore dairy-free staples, artisan chocolates, plant proteins, and mindful home essentials.
          </p>
          <Link
            to="/shop"
            onClick={closeCart}
            className="mt-6 inline-flex items-center gap-2 bg-[#243C2C] text-[#F7F6F1] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] hover:bg-[#171916] transition-colors"
          >
            Explore Shop
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <>
          <div className="px-6 py-2.5 bg-[#ECEAE1] text-xs text-[#243C2C] flex items-center justify-between">
            <span>
              {cartSubtotal >= 999
                ? 'You unlocked complimentary demo shipping.'
                : `Add ${formatINR(999 - cartSubtotal)} more for free demo shipping.`}
            </span>
          </div>

          <ul className="flex-1 overflow-y-auto divide-y divide-[#DDDAD0] px-6">
            {enrichedItems.map(({ product, quantity }) => (
              <li key={product.id} className="py-5 flex gap-4">
                <Link
                  to={`/shop/${product.slug}`}
                  onClick={closeCart}
                  className="w-20 h-24 bg-[#ECEAE1] overflow-hidden shrink-0 border border-[#DDDAD0]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </Link>
                <div className="flex-1 min-w-0 flex flex-col">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-[10px] uppercase tracking-[0.12em] text-[#54584F]">
                        {product.brand}
                      </p>
                      <Link
                        to={`/shop/${product.slug}`}
                        onClick={closeCart}
                        className="font-serif text-lg leading-tight text-[#171916] hover:text-[#243C2C] block truncate"
                      >
                        {product.name}
                      </Link>
                      <p className="text-xs text-[#54584F] mt-0.5">{product.unit}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remove ${product.name} from bag`}
                      className="text-[#777B72] hover:text-[#171916] p-1 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-auto pt-3 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#DDDAD0] bg-[#FFFFFF]">
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, quantity - 1)}
                        aria-label={`Decrease quantity of ${product.name}`}
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#F7F6F1] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-8 text-center text-xs font-medium" aria-label={`Quantity ${quantity}`}>
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateCartQty(product.id, quantity + 1)}
                        aria-label={`Increase quantity of ${product.name}`}
                        className="w-8 h-8 flex items-center justify-center hover:bg-[#F7F6F1] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <span className="text-sm font-semibold text-[#171916]">
                      {formatINR(product.price * quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <div className="border-t border-[#DDDAD0] bg-[#FFFFFF] px-6 py-5 space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#54584F]">
                <span>Subtotal</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#54584F]">
                <span>Estimated Shipping (Demo)</span>
                <span>{cartShipping === 0 ? 'Free' : formatINR(cartShipping)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#171916] pt-2 border-t border-[#ECEAE1]">
                <span>Total</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
            </div>
            <p className="text-[11px] text-[#54584F]">
              Interactive demo storefront — no real payment or order dispatch occurs.
            </p>
            <Link
              to="/checkout"
              onClick={closeCart}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors py-3.5 text-xs font-medium uppercase tracking-[0.14em]"
            >
              Proceed to Demo Checkout
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </>
      )}
    </dialog>
  );
}
