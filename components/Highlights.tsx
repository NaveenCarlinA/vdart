
import React from 'react';

const HighlightItem: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <div className="flex flex-col items-center justify-center p-8 text-center border-r border-gray-100 last:border-none">
    <div className="text-5xl font-black text-[#00358E] mb-2 tracking-tighter animate-pulse">{value}</div>
    <div className="text-xs font-bold text-gray-400 uppercase tracking-[0.3em]">{label}</div>
  </div>
);

export const Highlights: React.FC = () => {
  return (
    <section className="bg-white border-y border-gray-100">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-5 py-4">
        <HighlightItem value="20+" label="Years of Excellence" />
        <HighlightItem value="5,000+" label="Global Employees" />
        <HighlightItem value="15+" label="Global Offices" />
        <HighlightItem value="1,000+" label="Awards Given" />
        <HighlightItem value="300+" label="Events Annually" />
      </div>
    </section>
  );
};
