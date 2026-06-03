import { ArrowRight } from 'lucide-react';

export default function Offers() {
  const offersList = [
    {
      category: 'Office of transformation',
      title: 'Collaborative & partnership',
      href: '#collab',
    },
    {
      category: 'Training and culture digital department',
      title: 'We talk about our weight',
      href: '#training',
    },
    {
      category: 'Consultant, content, social, digital',
      title: 'Piloting digital confidence',
      href: '#consultancy',
      hasSticker: true,
    },
  ];

  return (
    <section id="offers" className="py-24 sm:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 text-center">
        {/* Title */}
        <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-tight mb-16 sm:mb-24">
          What we <span className="highlight-pill bg-[#e2f1e8] text-[#1b4332] border border-[#c3e2cf] px-4 py-0.5 rounded-full inline-block font-heading">can</span>
          <br className="sm:hidden" /> <span className="highlight-underline">offer</span> you!
        </h2>

        {/* List of Offers */}
        <div className="border-t border-zinc-200 divide-y divide-zinc-200">
          {offersList.map((item, index) => (
            <a
              key={index}
              href={item.href}
              className="group flex flex-col md:flex-row md:items-center justify-between py-10 px-4 sm:px-6 hover:bg-[#eef7f2]/50 transition-all duration-300 relative text-left"
            >
              {/* Category Column */}
              <div className="w-full md:w-1/4 mb-4 md:mb-0">
                <span className="font-sans text-xs sm:text-sm font-semibold text-zinc-400 tracking-wider uppercase block max-w-[200px]">
                  {item.category}
                </span>
              </div>

              {/* Title Column */}
              <div className="w-full md:w-3/5 relative flex items-center mb-6 md:mb-0">
                <h3 className="font-heading text-xl sm:text-3xl font-bold text-zinc-900 group-hover:text-zinc-950 transition-colors duration-200">
                  {item.title}
                </h3>
                {item.hasSticker && (
                  <div className="ml-4 transform rotate-12 scale-90 sm:scale-100 flex-shrink-0 relative w-12 h-12 sm:w-14 sm:h-14">
                    {/* SVG Circular Sticker with 3 rotating colors */}
                    <svg viewBox="0 0 100 100" className="w-full h-full animate-spin-slow drop-shadow-md">
                      {/* Segment 1: Yellow */}
                      <path d="M 50,50 L 50,4 A 46,46 0 0,1 96,50 Z" fill="#fbbf24" />
                      {/* Segment 2: Orange */}
                      <path d="M 50,50 L 96,50 A 46,46 0 0,1 50,96 Z" fill="#f97316" />
                      {/* Segment 3: Deep Green */}
                      <path d="M 50,50 L 50,96 A 46,46 0 0,1 4,50 Z" fill="#1b4332" />
                      {/* Segment 4: Black */}
                      <path d="M 50,50 L 4,50 A 46,46 0 0,1 50,4 Z" fill="#09090b" />
                      
                      {/* Center white overlay disk */}
                      <circle cx="50" cy="50" r="30" fill="#ffffff" stroke="#09090b" strokeWidth="3" />
                    </svg>
                    {/* Centered label inside rotating stamp */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <span className="font-heading text-[8px] sm:text-[9px] font-extrabold text-zinc-950 tracking-tighter uppercase leading-none text-center">
                        DIGITAL
                        <br />
                        CONF
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Column */}
              <div className="flex-shrink-0 self-end md:self-center">
                <div className="w-12 h-12 rounded-full border border-zinc-200 group-hover:border-[#1b4332] group-hover:bg-[#1b4332]/5 flex items-center justify-center transition-all duration-300">
                  <ArrowRight className="h-5 w-5 text-zinc-600 group-hover:text-[#1b4332] transform group-hover:translate-x-1.5 transition-all duration-300" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
