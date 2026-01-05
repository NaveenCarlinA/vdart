
import React from 'react';

export const Footer: React.FC<{ onNavigate: (id: any) => void }> = ({ onNavigate }) => {
  const handleNav = (id: string) => {
    onNavigate(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-20 pb-12">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <svg width="40" height="30" viewBox="0 0 40 30" fill="none">
                <path d="M4 4L34 14L4 24L12 14L4 4Z" fill="#00358E" />
              </svg>
              <span className="text-2xl font-black tracking-tighter text-[#00358E]">VDART</span>
            </div>
            <p className="text-gray-500 max-w-sm font-medium leading-relaxed">We are a global organization dedicated to building a culture where talent is celebrated, teamwork is encouraged, and innovation is rewarded.</p>
          </div>
          
          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-gray-900">Programs</h4>
            <div className="flex flex-col gap-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
              <button onClick={() => handleNav('events')} className="text-left hover:text-[#00358E]">Events</button>
              <button onClick={() => handleNav('awards')} className="text-left hover:text-[#00358E]">Awards</button>
              <button className="text-left hover:text-[#00358E]">Innovation</button>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-black uppercase tracking-[0.2em] mb-8 text-gray-900">Company</h4>
            <div className="flex flex-col gap-4 text-sm font-bold text-gray-500 uppercase tracking-widest">
              <button onClick={() => handleNav('about')} className="text-left hover:text-[#00358E]">About Us</button>
              <button className="text-left hover:text-[#00358E]">Careers</button>
              <button className="text-left hover:text-[#00358E]">Leadership</button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-gray-100">
          <p className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em]">© 2024 VDart Group. All Rights Reserved.</p>
          <div className="flex gap-8 text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
            <a href="#" className="hover:text-black">Privacy Policy</a>
            <a href="#" className="hover:text-black">Terms of Use</a>
            <a href="#" className="hover:text-black">Help Center</a>
          </div>
          <div className="flex gap-4">
            {[1,2,3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-gray-200 hover:bg-[#00358E] transition-colors cursor-pointer" />)}
          </div>
        </div>
      </div>
    </footer>
  );
};
