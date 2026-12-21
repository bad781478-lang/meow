import { ArrowLeft, CheckCircle2, Info, ShoppingBag } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { formatINR, useApp } from '../context/AppContext';
import { DEMO_PRODUCTS } from '../data/products';
import type { DemoOrder } from '../types';

export function CheckoutPage() {
  const { cart, cartSubtotal, cartShipping, cartTotal, placeDemoOrder, user } = useApp();
  const [name, setName] = useState(user?.name ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [city, setCity] = useState(user?.city ?? 'Jaipur');
  const [address, setAddress] = useState('');
  const [postal, setPostal] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [completedOrder, setCompletedOrder] = useState<DemoOrder | null>(null);

  const items = cart
    .map((ci) => {
      const product = DEMO_PRODUCTS.find((p) => p.id === ci.productId);
      return product ? { ...ci, product } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const order = placeDemoOrder(city);
    setCompletedOrder(order);
  }

  if (completedOrder) {
    return (
      <div className="page-enter max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-16 h-16 mx-auto rounded-full bg-[#243C2C] text-[#F7F6F1] flex items-center justify-center mb-6">
          <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
        </div>
        <p className="text-xs uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
          Demo Order Confirmed
        </p>
        <h1 className="text-4xl sm:text-5xl font-medium mt-2">Thank you for exploring PLANTERA.</h1>
        <p className="text-sm text-[#54584F] mt-4 leading-relaxed max-w-md mx-auto">
          Order reference <strong className="text-[#171916]">{completedOrder.id}</strong> for{' '}
          <strong className="text-[#171916]">{formatINR(completedOrder.total)}</strong> has been
          saved locally in your demo Order History. No payment was processed and nothing will be shipped.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/account"
            className="bg-[#243C2C] text-[#F7F6F1] px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold"
          >
            View Order History
          </Link>
          <Link
            to="/shop"
            className="border border-[#171916] px-6 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#171916] hover:text-[#F7F6F1] transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <ShoppingBag className="w-10 h-10 mx-auto text-[#777B72] mb-4" aria-hidden="true" />
        <h1 className="text-4xl font-medium">Your bag is empty</h1>
        <p className="text-sm text-[#54584F] mt-2">Add products before testing the demo checkout flow.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-[#243C2C] text-[#F7F6F1] px-6 py-3 text-xs uppercase tracking-[0.14em]"
        >
          Browse Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="page-enter max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
      <Link
        to="/shop"
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] text-[#54584F] hover:text-[#171916] mb-6"
      >
        <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
        Continue Shopping
      </Link>

      <h1 className="text-4xl sm:text-5xl font-medium mb-4">Demo Checkout</h1>
      <div className="flex items-start gap-2.5 bg-[#ECEAE1] border border-[#DDDAD0] px-4 py-3 text-xs text-[#54584F] mb-10 max-w-2xl">
        <Info className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
        <span>
          <strong>Simulation only:</strong> Do not enter real card numbers or sensitive details.
          Submitting records a fictional local order inside your browser session.
        </span>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8">
          <fieldset className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8 space-y-5">
            <legend className="font-serif text-2xl font-medium px-1">Delivery Details</legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-name" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  Full name *
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                />
              </div>
              <div>
                <label htmlFor="co-email" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  Email *
                </label>
                <input
                  id="co-email"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="co-address" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                Street address (sample) *
              </label>
              <input
                id="co-address"
                type="text"
                required
                autoComplete="street-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House / Lane (Demo)"
                className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="co-city" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  City *
                </label>
                <input
                  id="co-city"
                  type="text"
                  required
                  autoComplete="address-level2"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                />
              </div>
              <div>
                <label htmlFor="co-postal" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  PIN code *
                </label>
                <input
                  id="co-postal"
                  type="text"
                  required
                  autoComplete="postal-code"
                  value={postal}
                  onChange={(e) => setPostal(e.target.value)}
                  placeholder="302001"
                  className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-3.5 py-2.5 text-sm outline-none focus:border-[#243C2C]"
                />
              </div>
            </div>
          </fieldset>

          <fieldset className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8 space-y-4">
            <legend className="font-serif text-2xl font-medium px-1">Payment Preview (Not Connected)</legend>
            {[
              { id: 'upi', label: 'UPI (Demo Simulation)' },
              { id: 'card', label: 'Credit / Debit Card (Demo Simulation)' },
              { id: 'cod', label: 'Cash on Delivery (Demo Simulation)' },
            ].map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center gap-3 p-3.5 border cursor-pointer ${
                  paymentMethod === opt.id ? 'border-[#243C2C] bg-[#F7F6F1]' : 'border-[#DDDAD0]'
                }`}
              >
                <input
                  type="radio"
                  name="payment-method"
                  checked={paymentMethod === opt.id}
                  onChange={() => setPaymentMethod(opt.id as 'upi' | 'card' | 'cod')}
                  className="accent-[#243C2C]"
                />
                <span className="text-sm font-medium">{opt.label}</span>
              </label>
            ))}
          </fieldset>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5">
          <div className="bg-[#FFFFFF] border border-[#DDDAD0] p-6 sm:p-8 space-y-5 lg:sticky lg:top-24">
            <h2 className="text-2xl font-medium">Order Summary</h2>
            <ul className="divide-y divide-[#ECEAE1]">
              {items.map(({ product, quantity }) => (
                <li key={product.id} className="py-3 flex items-center gap-3">
                  <img
                    src={product.image}
                    alt=""
                    className="w-14 h-16 object-cover bg-[#ECEAE1] border border-[#DDDAD0] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-base leading-tight truncate">{product.name}</p>
                    <p className="text-xs text-[#54584F]">Qty {quantity}</p>
                  </div>
                  <span className="text-sm font-semibold shrink-0">
                    {formatINR(product.price * quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="space-y-2 pt-3 border-t border-[#DDDAD0] text-sm">
              <div className="flex justify-between text-[#54584F]">
                <span>Subtotal</span>
                <span>{formatINR(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-[#54584F]">
                <span>Shipping (Demo)</span>
                <span>{cartShipping === 0 ? 'Free' : formatINR(cartShipping)}</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2 border-t border-[#ECEAE1]">
                <span>Total</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors py-4 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              Place Demo Order — {formatINR(cartTotal)}
            </button>
          </div>
        </aside>
      </form>
    </div>
  );
}
