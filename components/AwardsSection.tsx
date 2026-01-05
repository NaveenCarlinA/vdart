
import React, { useState } from 'react';

const AwardCard: React.FC<{ 
  title: string; 
  tag: string; 
  desc: string; 
  icon: string;
  onVote: () => void;
  voted?: boolean;
}> = ({ title, tag, desc, icon, onVote, voted }) => (
  <div className="bg-white p-10 border border-gray-100 shadow-sm hover:shadow-xl transition-all group flex flex-col h-full">
    <div className="text-4xl mb-6">{icon}</div>
    <div className="text-[#00358E] font-black text-[10px] uppercase tracking-[0.4em] mb-4">{tag}</div>
    <h3 className="text-2xl font-black text-gray-900 mb-6 uppercase">{title}</h3>
    <p className="text-gray-500 text-sm mb-10 flex-grow">{desc}</p>
    <button 
      onClick={onVote}
      disabled={voted}
      className={`w-full py-4 text-[11px] font-black uppercase tracking-widest transition-all ${voted ? 'bg-green-500 text-white cursor-default' : 'bg-gray-900 text-white hover:bg-[#00358E]'}`}
    >
      {voted ? '✓ Vote Recorded' : 'Cast Your Vote'}
    </button>
  </div>
);

export const AwardsSection: React.FC<{ summaryOnly?: boolean }> = ({ summaryOnly }) => {
  const [votedItems, setVotedItems] = useState<Record<string, boolean>>({});

  const handleVote = (id: string) => {
    setVotedItems(prev => ({ ...prev, [id]: true }));
    alert(`Thank you for voting in the ${id} category!`);
  };

  const awards = [
    { id: 'Rising Star', tag: '6 Months Tenure', title: 'Rising Star Award', desc: 'Recognize early impact and high potential of new joiners within their first 6 months.', icon: '⭐' },
    { id: 'Star Performer', tag: '12+ Months Tenure', title: 'Star Performer', desc: 'Reward consistent excellence and leadership from our established veterans.', icon: '🌟' },
    { id: 'Best Team', tag: 'Collaboration', title: 'Best Team Award', desc: 'Celebrating collective success and synergy within project teams.', icon: '👥' },
    { id: 'Innovation', tag: 'Technical', title: 'Innovation Excellence', desc: 'Encouraging bold creative solutions and technical breakthroughs.', icon: '🧠' }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="mb-20 text-center">
          <span className="text-[#00358E] font-black tracking-[0.4em] uppercase text-xs block mb-4">Recognition Programs</span>
          <h2 className="text-5xl md:text-8xl font-black text-gray-900 tracking-tighter uppercase">
            Recognizing <br/> <span className="text-gray-300">Greatness.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {awards.map(a => (
            <AwardCard 
              key={a.id} 
              {...a} 
              onVote={() => handleVote(a.id)}
              voted={votedItems[a.id]}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
