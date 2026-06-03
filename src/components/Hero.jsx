export default function Hero() {
  const avatars = [
    {
      src: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150&h=150',
      alt: 'Team Member 1',
      className: 'translate-y-10 sm:translate-y-12 w-14 h-14 sm:w-20 sm:h-20 border-3 border-orange-500 shadow-md ring-4 ring-white ring-offset-2 ring-offset-zinc-50 animate-float-slow',
    },
    {
      src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150',
      alt: 'Team Member 2',
      className: 'translate-y-2 sm:translate-y-3 w-16 h-16 sm:w-24 sm:h-24 animate-float-medium',
    },
    {
      src: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150',
      alt: 'Team Member 3',
      className: '-translate-y-4 w-18 h-18 sm:w-28 sm:h-28 animate-float-fast',
    },
    {
      src: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150',
      alt: 'Team Member 4',
      className: 'translate-y-6 sm:translate-y-8 w-16 h-16 sm:w-24 sm:h-24 animate-float-slow',
    },
    {
      src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150&h=150',
      alt: 'Team Member 5',
      className: 'translate-y-0 w-16 h-16 sm:w-24 sm:h-24 animate-float-medium',
    },
    {
      src: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150&h=150',
      alt: 'Team Member 6',
      className: 'translate-y-8 sm:translate-y-10 w-14 h-14 sm:w-20 sm:h-20 animate-float-fast',
    },
    {
      src: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=120&h=120',
      alt: 'Team Member 7',
      className: '-translate-y-2 sm:-translate-y-3 w-16 h-16 sm:w-24 sm:h-24 animate-float-slow',
    },
    {
      src: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=150&h=150',
      alt: 'Team Member 8',
      className: 'translate-y-12 sm:translate-y-14 w-14 h-14 sm:w-20 sm:h-20 animate-float-medium',
    },
  ];

  return (
    <section className="relative overflow-hidden pt-12 pb-32 sm:pt-20 sm:pb-40 bg-white">
      {/* Background Left Scribble (SVG) */}
      <div className="absolute left-0 top-1/4 -translate-x-1/3 md:-translate-x-1/4 w-32 md:w-48 pointer-events-none opacity-80">
        <svg viewBox="0 0 100 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto">
          <path
            d="M5 10C35 40 -15 80 15 110C45 140 5 180 35 210"
            stroke="#000000"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M15 25C45 55 -5 95 25 125"
            stroke="#ef4444"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      {/* Background Right Half-Circle Decoration */}
      <div className="absolute right-0 top-1/3 w-16 h-32 md:w-24 md:h-48 bg-purple-500/20 rounded-l-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-center relative z-10">
        {/* Main Headline */}
        <h1 className="font-heading text-4xl sm:text-6xl md:text-[5.5rem] font-bold tracking-tight text-zinc-950 leading-[1.05] max-w-5xl mx-auto animate-fade-in-up">
          The <span className="highlight-underline">thinkers</span> and
          <br className="hidden sm:inline" /> doers were changing
          <br className="hidden sm:inline" /> the{' '}
          <span className="highlight-pill bg-[#e2f1e8] text-[#1b4332] border border-[#c3e2cf] px-5 py-1 rounded-full inline-block mt-2 sm:mt-0 font-heading">
            status quo
          </span>
        </h1>

        {/* Subtitle */}
        <p className="mt-8 font-sans text-lg sm:text-xl text-zinc-500 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-100">
          Maecenas at lorem eget aliquam imperdiet, lorem leo hendrerit tellus, ac finibus leo felis eget mi. Aliquam
          convallis leo id eros porta, placerat.
        </p>

        {/* Overlapping Avatar Arc Section */}
        <div className="mt-20 sm:mt-28 relative max-w-5xl mx-auto animate-fade-in-up delay-200">
          <div className="flex flex-wrap md:flex-nowrap justify-center items-center -space-x-4 sm:-space-x-6 md:-space-x-8 lg:-space-x-10 px-4">
            {avatars.map((avatar, idx) => (
              <div
                key={idx}
                className={`relative group transition-all duration-300 hover:z-30 hover:-translate-y-2 cursor-pointer ${avatar.className}`}
              >
                <div className="relative rounded-full p-[2px] bg-gradient-to-tr from-orange-400 to-purple-500 group-hover:from-purple-500 group-hover:to-orange-500 transition-colors duration-300">
                  <img
                    src={avatar.src}
                    alt={avatar.alt}
                    className="rounded-full w-full h-full object-cover border-2 border-white"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
