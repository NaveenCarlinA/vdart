
import React from 'react';

export const AboutSection: React.FC<{ summaryOnly?: boolean }> = ({ summaryOnly }) => {
  if (summaryOnly) {
    return (
      <section className="py-24 bg-gray-50">
        <div className="max-w-[1400px] mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div>
            <span className="text-[#00358E] font-black tracking-[0.4em] uppercase text-xs block mb-4">MNC Identity</span>
            <h2 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter uppercase mb-8">Who We Are<span className="text-gray-300">.</span></h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
              We are a multinational organization focused on empowering employees and fostering innovation through structured recognition programs, collaborative events, and technology-driven platforms.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="border-l-4 border-[#00358E] pl-6">
                <div className="font-black text-gray-900 uppercase text-sm tracking-widest mb-2">Our Mission</div>
                <div className="text-gray-500 text-sm">Empowering talent to drive global change.</div>
              </div>
              <div className="border-l-4 border-gray-200 pl-6">
                <div className="font-black text-gray-900 uppercase text-sm tracking-widest mb-2">Our Vision</div>
                <div className="text-gray-500 text-sm">Excellence through people-centric leadership.</div>
              </div>
            </div>
          </div>
          <div className="relative aspect-square">
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover shadow-2xl rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700" alt="Team" />
            <div className="absolute -bottom-10 -left-10 bg-[#00358E] text-white p-12 hidden md:block">
              <div className="text-4xl font-black">20+</div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em]">Years Active</div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-white">
      <section className="py-20 bg-[#00358E] text-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-8">ABOUT US</h1>
          <p className="text-xl font-light opacity-80 uppercase tracking-widest">Empowering People. Recognizing Excellence. Driving Innovation.</p>
        </div>
      </section>
      
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-16 mb-32">
            {[
              { title: 'Integrity', desc: 'Doing the right thing, always.' },
              { title: 'Innovation', desc: 'Encouraging bold ideas and risk-taking.' },
              { title: 'Collaboration', desc: 'Growing together as one global team.' },
              { title: 'Excellence', desc: 'Striving beyond expectations in every task.' }
            ].map(val => (
              <div key={val.title} className="group">
                <div className="h-1 bg-gray-100 group-hover:bg-[#00358E] transition-all w-12 mb-6" />
                <h3 className="text-2xl font-black mb-4 uppercase">{val.title}</h3>
                <p className="text-gray-500 leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
