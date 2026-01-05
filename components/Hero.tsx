
import React, { useState, useEffect } from 'react';

const slides = [
  {
    tag: "VDART STRATEGIC",
    title: "PARTNERSHIPS",
    description: "VDart partners with industry leaders in Cloud, Intelligent Automation, IoT, Customer Experience and Security solutions.",
    bg: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2070"
  },
  {
    tag: "DIGITAL FUTURE",
    title: "TRANSFORMATION",
    description: "Accelerate your digital evolution with our cutting-edge AI and machine learning expertise built for enterprise scale.",
    bg: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2070"
  },
  {
    tag: "TALENT EXCELLENCE",
    title: "OPPORTUNITY",
    description: "Connecting world-class talent with leading global brands to drive innovation and sustainable business growth.",
    bg: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070"
  }
];

export const Hero: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full h-[600px] md:h-[650px] bg-black overflow-hidden group">
      {/* Dynamic Backgrounds */}
      {slides.map((slide, idx) => (
        <div 
          key={idx}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${idx === current ? 'opacity-50 scale-100' : 'opacity-0 scale-110'}`}
          style={{ backgroundImage: `url('${slide.bg}')` }}
        />
      ))}
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />

      {/* Content Container */}
      <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 h-full flex flex-col justify-center">
        <div className="max-w-4xl">
          <div className="overflow-hidden mb-4">
            <h3 className="text-[#2E5CB8] text-xs md:text-base font-black tracking-[0.5em] uppercase">
              {slides[current].tag}
            </h3>
          </div>
          <h1 className="text-white text-4xl sm:text-6xl md:text-9xl font-black tracking-tighter mb-6 md:mb-8 leading-tight md:leading-none">
            {slides[current].title}<span className="text-[#00358E]">.</span>
          </h1>
          <p className="text-gray-300 text-base md:text-xl font-medium leading-relaxed mb-8 md:mb-12 max-w-2xl">
            {slides[current].description}
          </p>

          {/* Interaction Area */}
          <div className="flex flex-wrap items-center gap-6 md:gap-8">
            <button className="flex items-center gap-4 md:gap-6 group/btn bg-transparent border-none outline-none">
              <span className="text-white font-bold tracking-[0.2em] text-xs md:text-sm uppercase whitespace-nowrap">Explore Details</span>
              <div className="relative flex items-center justify-center w-12 h-12 md:w-16 md:h-16 border-2 border-white/20 rounded-full group-hover/btn:border-[#00358E] group-hover/btn:bg-[#00358E] transition-all duration-300">
                 <svg className="w-5 h-5 md:w-6 md:h-6 text-white transform group-hover/btn:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </button>
            
            {/* Play Button Prototype - Hidden on very small screens */}
            <button className="hidden sm:flex items-center gap-4 text-white/60 hover:text-white transition-colors">
              <div className="w-8 h-8 md:w-10 md:h-10 border border-white/20 rounded-full flex items-center justify-center">
                <svg className="w-3 h-3 md:w-4 md:h-4 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
              <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest">Watch Story</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress / Slider Indicators - Hidden on mobile, shown on md+ */}
      <div className="absolute right-6 md:right-12 bottom-12 flex flex-col items-end gap-6 md:gap-8 text-white font-bold text-[10px] md:text-xs">
        {slides.map((_, idx) => (
          <div 
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`flex items-center gap-3 md:gap-4 cursor-pointer group transition-all ${idx === current ? 'text-white' : 'text-white/30'}`}
          >
            <div className={`h-[1px] transition-all duration-300 ${idx === current ? 'w-10 md:w-16 bg-white' : 'w-2 md:w-4 bg-white/30 group-hover:w-8'}`} />
            <span className="w-4">0{idx + 1}</span>
          </div>
        ))}
      </div>

      {/* Scroll Indicator - Hidden on very small heights */}
      <div className="absolute bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <div className="w-[1px] h-8 md:h-12 bg-gradient-to-b from-white to-transparent animate-pulse" />
        <span className="text-[8px] md:text-[10px] text-white/40 uppercase font-black tracking-widest">Scroll</span>
      </div>
    </section>
  );
};
