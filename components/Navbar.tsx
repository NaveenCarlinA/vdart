
import React, { useState, useEffect } from 'react';

const SocialIcon: React.FC<{ d: string }> = ({ d }) => (
  <a href="#" className="text-gray-500 hover:text-[#00358E] transition-colors">
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d={d} />
    </svg>
  </a>
);

interface NavLinkData {
  id: any;
  label: string;
  hasDropdown?: boolean;
  subItems?: string[];
}

const navData: NavLinkData[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About', hasDropdown: true, subItems: ['Who We Are', 'Our Mission', 'Our Values', 'Leadership'] },
  { id: 'awards', label: 'Awards', hasDropdown: true, subItems: ['Rising Star', 'Star Performer', 'Best Team', 'Innovation Excellence'] },
  { id: 'events', label: 'Events', hasDropdown: true, subItems: ['Tech Summits', 'Cultural Events', 'Workshops'] },
  { id: 'dashboard', label: 'Dashboard' },
];

export const Navbar: React.FC<{ onNavigate: (id: any) => void, activeTab: string }> = ({ onNavigate, activeTab }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setIsMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300">
      <div className={`bg-gray-100 border-b border-gray-200 py-2 hidden xl:block transition-all duration-300 ${scrolled ? 'h-0 py-0 overflow-hidden' : 'h-auto'}`}>
        <div className="max-w-[1400px] mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-6">
            <SocialIcon d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
            <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> Global Operations Active
            </span>
          </div>
          <div className="flex items-center gap-6 text-[11px] font-bold text-gray-600 uppercase tracking-widest">
            <a href="#" className="hover:text-[#00358E]">Verify Employee</a>
            <a href="#" className="hover:text-[#00358E]">Global Presence</a>
          </div>
        </div>
      </div>

      <nav className={`bg-white shadow-md transition-all duration-300 ${scrolled ? 'py-1' : 'py-0'}`}>
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-20">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <svg width="45" height="34" viewBox="0 0 40 30" fill="none">
              <path d="M4 4L34 14L4 24L12 14L4 4Z" fill="#00358E" />
            </svg>
            <div className="flex flex-col">
              <span className="text-xl sm:text-2xl font-black tracking-tighter text-[#00358E]">VDART</span>
              <span className="text-[8px] sm:text-[9px] font-bold tracking-[0.3em] text-gray-400 uppercase">Recognizing Excellence</span>
            </div>
          </div>

          <div className="hidden xl:flex items-center gap-8">
            {navData.map((item) => (
              <div 
                key={item.id} 
                className="relative group py-6 cursor-pointer"
                onMouseEnter={() => setActiveDropdown(item.id)}
                onMouseLeave={() => setActiveDropdown(null)}
                onClick={() => handleNavClick(item.id)}
              >
                <div className={`text-[13px] font-bold uppercase tracking-wider transition-colors ${activeTab === item.id ? 'text-[#00358E]' : 'text-gray-800 hover:text-[#00358E]'}`}>
                  {item.label}
                </div>
                {item.hasDropdown && activeDropdown === item.id && (
                  <div className="absolute top-full left-0 w-64 bg-white shadow-2xl border-t-4 border-[#00358E] p-4">
                    {item.subItems?.map(sub => <div key={sub} className="py-2 text-[11px] font-bold text-gray-500 hover:text-[#00358E] uppercase tracking-widest">{sub}</div>)}
                  </div>
                )}
              </div>
            ))}
            <button onClick={() => alert("Redirecting...")} className="px-8 py-3 bg-[#00358E] text-white text-[12px] font-bold uppercase tracking-widest">Contact Us</button>
          </div>

          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="xl:hidden p-3 bg-gray-50 border border-gray-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`xl:hidden fixed inset-0 top-20 bg-white z-[90] transition-transform duration-500 ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col p-6 space-y-4">
          {navData.map(item => (
            <button key={item.id} onClick={() => handleNavClick(item.id)} className="text-left py-4 text-[14px] font-black uppercase tracking-widest text-[#00286b] border-b border-gray-100 flex justify-between">
              {item.label}
              {item.hasDropdown && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>}
            </button>
          ))}
          <button className="w-full py-5 bg-[#00358E] text-white font-black uppercase tracking-widest mt-8">Contact Us</button>
        </div>
      </div>
    </header>
  );
};
