import { useState } from 'react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
    }, 1000);
  };

  return (
    <section className="bg-[#eef7f2] pt-24 pb-12 sm:pt-32 relative overflow-hidden">
      {/* Background shape: Purple semi-circle on the right */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-20 h-40 bg-purple-500/20 rounded-l-full pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 sm:px-12 text-center relative z-10">
        {/* Pink Wave Accent above heading */}
        <div className="flex justify-center mb-6">
          <svg width="60" height="15" viewBox="0 0 60 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M2 10C7 5 12 5 17 10C22 15 27 15 32 10C37 5 42 5 47 10C52 15 57 15 59 13"
              stroke="#ec4899"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Heading */}
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-tight">
          Subscribe to
          <br /> our newsletter
        </h2>

        {/* Subtitle */}
        <p className="mt-4 font-sans text-sm sm:text-base text-zinc-600">
          To follow you step and do not miss our latest updates.
        </p>

        {/* Subscription Form */}
        <div className="mt-10 max-w-md mx-auto">
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 bg-white p-2 rounded-2xl sm:rounded-full border border-zinc-200 shadow-lg focus-within:ring-2 focus-within:ring-[#1b4332]/50 transition-all duration-300">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="px-6 py-3 bg-transparent text-zinc-900 placeholder-zinc-400 font-sans text-sm outline-none flex-grow rounded-full w-full"
              required
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="px-8 py-3.5 bg-zinc-950 text-white rounded-xl sm:rounded-full font-sans text-sm font-semibold hover:bg-orange-500 transition-colors duration-300 shadow-md cursor-pointer disabled:opacity-50 flex-shrink-0"
            >
              {status === 'loading' ? 'Subscribing...' : 'Subscribe Now'}
            </button>
          </form>

          {/* Success Message */}
          {status === 'success' && (
            <p className="mt-3 font-sans text-xs font-semibold text-[#1b4332] animate-fade-in">
              🎉 Thank you for subscribing! Keep an eye on your inbox.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
