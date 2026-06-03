import { ArrowRight, Quote } from 'lucide-react';

export default function Testimonials() {
  const customers = [
    {
      src: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Customer 1',
      style: { top: '15%', left: '8%', width: '56px', height: '56px' },
      animationClass: 'animate-float-slow',
    },
    {
      src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Customer 2',
      style: { top: '48%', left: '4%', width: '64px', height: '64px' },
      animationClass: 'animate-float-medium',
    },
    {
      src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Customer 3',
      style: { bottom: '12%', left: '10%', width: '72px', height: '72px' },
      animationClass: 'animate-float-fast',
    },
    {
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Customer 4',
      style: { top: '18%', right: '10%', width: '60px', height: '60px' },
      animationClass: 'animate-float-slow',
    },
    {
      src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Customer 5',
      style: { top: '45%', right: '6%', width: '56px', height: '56px' },
      animationClass: 'animate-float-medium',
    },
    {
      src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Customer 6',
      style: { bottom: '15%', right: '12%', width: '76px', height: '76px' },
      animationClass: 'animate-float-fast',
    },
    {
      src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Customer 7',
      style: { top: '65%', left: '15%', width: '48px', height: '48px' },
      animationClass: 'animate-float-slow',
    },
    {
      src: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Customer 8',
      style: { top: '68%', right: '16%', width: '52px', height: '52px' },
      animationClass: 'animate-float-medium',
    },
  ];

  return (
    <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden bg-white">
      {/* Floating Avatars - Desktop Only (positioned absolutely) */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none z-0">
        {customers.map((customer, index) => (
          <div
            key={index}
            style={customer.style}
            className={`absolute rounded-full border-2 border-white shadow-lg overflow-hidden transition-all duration-500 hover:scale-110 hover:z-20 cursor-pointer pointer-events-auto ${customer.animationClass}`}
          >
            <img
              src={customer.src}
              alt={customer.alt}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-center relative z-10">
        {/* Title */}
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-tight mb-16">
          <span className="highlight-pill bg-[#e2f1e8] text-[#1b4332] border border-[#c3e2cf] px-4 py-0.5 rounded-full inline-block font-heading">
            What
          </span>{' '}
          our customer
          <br className="sm:hidden" /> says <span className="highlight-underline">About Us</span>
        </h2>

        {/* Central Quote Card */}
        <div className="max-w-3xl mx-auto bg-zinc-50 border border-zinc-100 rounded-3xl p-8 sm:p-12 md:p-16 shadow-xl relative group">
          {/* Quote icon background decorator */}
          <div className="absolute top-6 left-6 text-[#1b4332]/5 pointer-events-none">
            <Quote className="h-16 w-16 transform -scale-x-100 fill-current" />
          </div>

          {/* Quote Text */}
          <p className="font-sans text-base sm:text-xl text-zinc-700 leading-relaxed text-left relative z-10">
            “Elementum delivered the site within the timeline as they requested. With that we start having{' '}
            <strong className="text-zinc-950 font-semibold">90% increase in traffic</strong> within the first three
            months. They also had an impact on skills to use technologies for the company team sales, which have direct
            impact to daily transaction.”
          </p>

          {/* Card Action - Yellow Arrow Button */}
          <div className="mt-8 flex justify-end items-center">
            <a
              href="#about"
              className="w-12 h-12 sm:w-14 sm:h-14 bg-yellow-400 hover:bg-orange-500 text-zinc-950 hover:text-white rounded-full flex items-center justify-center shadow-md transition-all duration-300 transform group-hover:scale-105"
            >
              <ArrowRight className="h-5 w-5 sm:h-6 sm:w-6 transition-transform group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Floating Avatars Grid - Mobile/Tablet only (rendered inline below the card) */}
        <div className="lg:hidden mt-16">
          <p className="font-sans text-xs font-semibold text-zinc-400 uppercase tracking-widest mb-6">
            Trusted by innovators worldwide
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 max-w-xl mx-auto">
            {customers.map((customer, index) => (
              <div
                key={index}
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border-2 border-white shadow-md overflow-hidden transform transition-all duration-300 hover:scale-110"
              >
                <img
                  src={customer.src}
                  alt={customer.alt}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
