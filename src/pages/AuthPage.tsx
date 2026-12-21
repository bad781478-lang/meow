import { ArrowRight, Info } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PlanteraLogo } from '../components/PlanteraLogo';
import { useApp } from '../context/AppContext';

export function AuthPage({ mode }: { mode: 'login' | 'signup' }) {
  const { loginDemo } = useApp();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isSignup = mode === 'signup';

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    loginDemo(email.trim(), isSignup ? name.trim() : undefined);
    navigate('/account');
  }

  return (
    <div className="page-enter min-h-[calc(100dvh-140px)] grid grid-cols-1 lg:grid-cols-12">
      {/* Editorial Side */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-[#0B0C0B] text-[#F7F6F1] flex-col justify-between p-14 overflow-hidden">
        <img
          src="/images/discover-jaipur.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative">
          <PlanteraLogo variant="dark-bg" size="md" />
        </div>
        <div className="relative max-w-md space-y-4">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#F18B61] font-semibold">
            Membership &bull; Demo Preview
          </p>
          <h2 className="text-4xl font-medium leading-[1.12]">
            Save your favourite tables, pantry staples, and nutrition guides in one calm space.
          </h2>
          <p className="text-sm text-[#D7DAD3] leading-relaxed">
            Live better. Choose kinder.
          </p>
        </div>
      </div>

      {/* Form Side */}
      <div className="lg:col-span-6 flex items-center justify-center px-6 py-16 lg:px-14 bg-[#F7F6F1]">
        <div className="w-full max-w-md space-y-7">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#243C2C] font-semibold">
              {isSignup ? 'Create Account' : 'Welcome Back'}
            </p>
            <h1 className="text-4xl sm:text-5xl font-medium mt-2">
              {isSignup ? 'Join PLANTERA' : 'Sign in'}
            </h1>
            <p className="text-sm text-[#54584F] mt-2">
              {isSignup
                ? 'Set up a local demo profile to manage saved places, wishlists, and orders.'
                : 'Access your saved restaurants, reading list, wishlist, and demo orders.'}
            </p>
          </div>

          <div className="flex items-start gap-2.5 bg-[#ECEAE1] border border-[#DDDAD0] px-4 py-3 text-xs text-[#54584F]">
            <Info className="w-4 h-4 text-[#243C2C] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong>Demo authentication:</strong> Signing in stores a fictional session locally in
              your browser. No real account server or password check is connected.
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignup && (
              <div>
                <label htmlFor="auth-name" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                  Full name
                </label>
                <input
                  id="auth-name"
                  type="text"
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Aarav Mehta"
                  className="w-full bg-[#FFFFFF] border border-[#DDDAD0] px-4 py-3 text-sm outline-none focus:border-[#243C2C]"
                />
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                Email address
              </label>
              <input
                id="auth-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full bg-[#FFFFFF] border border-[#DDDAD0] px-4 py-3 text-sm outline-none focus:border-[#243C2C]"
              />
            </div>

            <div>
              <label htmlFor="auth-password" className="block text-xs uppercase tracking-[0.12em] font-medium mb-1.5">
                Password
              </label>
              <input
                id="auth-password"
                type="password"
                required
                autoComplete={isSignup ? 'new-password' : 'current-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#FFFFFF] border border-[#DDDAD0] px-4 py-3 text-sm outline-none focus:border-[#243C2C]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 bg-[#171916] text-[#F7F6F1] hover:bg-[#243C2C] transition-colors py-3.5 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
            >
              {isSignup ? 'Create Demo Account' : 'Sign In (Demo)'}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>

          <button
            type="button"
            onClick={() => {
              loginDemo('demo.guest@plantera.example', 'Ananya Demo');
              navigate('/account');
            }}
            className="w-full border border-[#243C2C] text-[#243C2C] hover:bg-[#243C2C] hover:text-[#F7F6F1] transition-colors py-3 text-xs font-semibold uppercase tracking-[0.14em] cursor-pointer"
          >
            Continue Instantly as Demo Guest
          </button>

          <p className="text-sm text-[#54584F] text-center">
            {isSignup ? 'Already have a demo profile? ' : 'New to PLANTERA? '}
            <Link
              to={isSignup ? '/login' : '/signup'}
              className="text-[#171916] font-medium underline underline-offset-4 hover:text-[#243C2C]"
            >
              {isSignup ? 'Sign in' : 'Create an account'}
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
