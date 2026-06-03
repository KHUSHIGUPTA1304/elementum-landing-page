import { useIntersection } from '../hooks/useIntersection';

export default function AboutProcess() {
  const [block1Ref, block1Visible] = useIntersection();
  const [block2Ref, block2Visible] = useIntersection();

  return (
    <section id="about" className="relative py-24 sm:py-32 overflow-hidden bg-white">
      {/* Background flowing wavy line (SVG) */}
      <div className="absolute inset-0 pointer-events-none opacity-40 z-0">
        <svg viewBox="0 0 1440 1000" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full object-cover">
          <path
            d="M-100 150 C 300 300, 200 650, 720 500 C 1200 350, 1100 800, 1600 700"
            stroke="#ec4899"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 relative z-10 space-y-36">
        
        {/* Block 1: Tomorrow should be better than today */}
        <div
          ref={block1Ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center overflow-hidden py-4"
        >
          {/* Text Content - Slides from Left */}
          <div
            className={`lg:col-span-5 space-y-6 text-left order-2 lg:order-1 transition-all duration-1000 ease-out transform ${
              block1Visible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'
            }`}
          >
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.15]">
              <span className="highlight-underline">Tomorrow</span> should
              <br /> be better than{' '}
              <span className="highlight-pill bg-[#e2f1e8] text-[#1b4332] border border-[#c3e2cf] px-4 py-0.5 rounded-full inline-block font-heading">
                today
              </span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-zinc-500 leading-relaxed">
              Proin ut diam et dui egestas pulvinar vel id magna. Proin id porta mi, id facilisis nisl. Fusce id diam eget
              eros feugiat placerat a et elit. Proin elementum, eros ut efficitur aliquet, sem lorem finibus leo, id
              maximus leo lorem eget magna.
            </p>
            <div className="pt-2">
              <a
                href="#details"
                className="inline-flex items-center font-sans text-sm font-semibold text-zinc-900 hover:text-orange-500 transition-colors duration-200 group"
              >
                Read details
                <span className="ml-2 w-16 h-[2px] bg-zinc-950 group-hover:bg-orange-500 group-hover:w-24 transition-all duration-300"></span>
              </a>
            </div>
          </div>

          {/* Image Block - Slides from Right */}
          <div
            className={`lg:col-span-7 flex justify-center lg:justify-end order-1 lg:order-2 transition-all duration-1000 ease-out transform ${
              block1Visible ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'
            }`}
          >
            <div className="relative w-72 h-72 sm:w-[26rem] sm:h-[26rem] flex-shrink-0">
              {/* Rotated diamond border behind the circle */}
              <div className="absolute inset-0 border-2 border-purple-500/80 rotate-12 rounded-3xl pointer-events-none z-0"></div>

              {/* Triangular accent shape (bottom-left) */}
              <div className="absolute -left-4 -bottom-4 w-12 h-12 pointer-events-none z-20">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
                  <polygon points="50,5 95,90 5,90" fill="#f43f5e" />
                </svg>
              </div>

              {/* Rotated triangle accent (top-right) */}
              <div className="absolute -right-6 top-8 w-16 h-16 pointer-events-none z-20 rotate-45">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                  <polygon points="50,5 95,90 5,90" stroke="#a855f7" strokeWidth="6" fill="none" />
                </svg>
              </div>

              {/* Main Circular Image */}
              <div className="relative w-full h-full rounded-full overflow-hidden border-6 border-white shadow-2xl z-10 group cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=600&h=600"
                  alt="Team Meeting"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Block 2: See how we can help you progress */}
        <div
          ref={block2Ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center overflow-hidden py-4"
        >
          {/* Image Block - Slides from Left */}
          <div
            className={`lg:col-span-7 flex justify-center lg:justify-start transition-all duration-1000 ease-out transform ${
              block2Visible ? 'translate-x-0 opacity-100' : '-translate-x-16 opacity-0'
            }`}
          >
            <div className="relative w-80 h-56 sm:w-[32rem] sm:h-[22rem] flex-shrink-0">
              {/* Red triangle decoration under the bottom-left */}
              <div className="absolute -left-6 -bottom-6 w-16 h-16 pointer-events-none z-20">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-md">
                  <polygon points="50,5 95,90 5,90" fill="#f43f5e" />
                </svg>
              </div>

              {/* Rounded rectangular landscape image */}
              <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl border-4 border-white z-10 group cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800&h=500"
                  alt="Collaborative Work"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
              </div>
            </div>
          </div>

          {/* Text Content - Slides from Right */}
          <div
            className={`lg:col-span-5 space-y-6 text-left transition-all duration-1000 ease-out transform ${
              block2Visible ? 'translate-x-0 opacity-100' : 'translate-x-16 opacity-0'
            }`}
          >
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-zinc-950 leading-[1.15]">
              <span className="highlight-underline">See</span> how we can
              <br /> help you{' '}
              <span className="highlight-pill bg-[#e2f1e8] text-[#1b4332] border border-[#c3e2cf] px-4 py-0.5 rounded-full inline-block font-heading">
                progress
              </span>
            </h2>
            <p className="font-sans text-base sm:text-lg text-zinc-500 leading-relaxed">
              Maecenas at lorem eget aliquam imperdiet, lorem leo hendrerit tellus, ac finibus leo felis eget mi. Aliquam
              convallis leo id eros porta, placerat.
            </p>
            <div className="pt-2">
              <a
                href="#progress"
                className="inline-flex items-center font-sans text-sm font-semibold text-zinc-900 hover:text-orange-500 transition-colors duration-200 group"
              >
                Read more
                <span className="ml-2 w-16 h-[2px] bg-zinc-950 group-hover:bg-orange-500 group-hover:w-24 transition-all duration-300"></span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
