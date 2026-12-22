import { Mail, MapPin } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { useApp } from '../context/AppContext';

export { AboutPage } from './AboutPage';

export function ContactPage() {
  const { notify } = useApp();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    notify('Message captured locally (demo — no email transmitted)');
    setName('');
    setEmail('');
    setMessage('');
  }

  return (
    <div className="page-enter max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">Contact</p>
          <h1 className="text-5xl font-medium leading-[1.06]">Let’s build something kinder.</h1>
          <p className="text-sm text-[#54584F] leading-relaxed">
            This contact form is part of the interactive client demo. Reach-out submissions stay
            purely local in the browser.
          </p>
          <div className="space-y-3 text-sm pt-2">
            <p className="flex items-center gap-2.5 text-[#171916]">
              <Mail className="w-4 h-4 text-[#243C2C]" aria-hidden="true" />
              hello@plantera.example (Demo)
            </p>
            <p className="flex items-center gap-2.5 text-[#171916]">
              <MapPin className="w-4 h-4 text-[#243C2C]" aria-hidden="true" />
              Jaipur &bull; Mumbai &bull; Bengaluru (Concept)
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 bg-[#FFFFFF] border border-[#DDDAD0] p-8 space-y-5">
          <div>
            <label htmlFor="c-name" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">Name</label>
            <input id="c-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-4 py-3 text-sm outline-none focus:border-[#243C2C]" />
          </div>
          <div>
            <label htmlFor="c-email" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">Email</label>
            <input id="c-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-4 py-3 text-sm outline-none focus:border-[#243C2C]" />
          </div>
          <div>
            <label htmlFor="c-msg" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">Message</label>
            <textarea id="c-msg" rows={4} required value={message} onChange={(e) => setMessage(e.target.value)} className="w-full border border-[#DDDAD0] bg-[#F7F6F1]/50 px-4 py-3 text-sm outline-none focus:border-[#243C2C]" />
          </div>
          <button type="submit" className="bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors px-7 py-3.5 text-xs uppercase tracking-[0.14em] font-semibold cursor-pointer">
            Send Demo Inquiry
          </button>
        </form>
      </div>
    </div>
  );
}

export function LegalPage({ type }: { type: 'privacy' | 'terms' }) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="page-enter max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-6">
      <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
        Demo Policy Document
      </p>
      <h1 className="text-5xl font-medium">
        {isPrivacy ? 'Privacy Policy (Demo Notice)' : 'Terms & Conditions (Demo Notice)'}
      </h1>
      <p className="text-sm text-[#54584F]">Last updated: December 2026</p>
      <div className="space-y-4 text-base text-[#2A2D28] leading-relaxed pt-4 border-t border-[#DDDAD0]">
        {isPrivacy ? (
          <>
            <p>
              PLANTERA is an interactive client presentation prototype running entirely inside your
              browser. No personal information, email addresses, demo orders, reviews, or community
              posts are transmitted to an external server or third-party analytics service.
            </p>
            <p>
              State such as cart items, wishlist entries, saved places, and demo login sessions are
              stored locally in <code>localStorage</code> solely so the experience persists while
              you review the application. Clearing your browser storage resets everything.
            </p>
          </>
        ) : (
          <>
            <p>
              All restaurants, addresses, ratings, reviews, products, brands, INR prices, orders,
              and member posts presented in this demo are fictional sample content created to
              illustrate platform UX and branding direction.
            </p>
            <p>
              Educational nutrition articles summarize general public-health guidance and link to
              established reference institutions. They do not constitute medical advice, diagnosis,
              or treatment. No real products are sold, shipped, or certified through this demo.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
