
import React, { useState } from 'react';

export const EventsSection: React.FC<{ summaryOnly?: boolean }> = ({ summaryOnly }) => {
  const [showForm, setShowForm] = useState<string | null>(null);

  const events = [
    { id: 'summit', type: 'Tech', title: 'Tech Innovation Summit', date: 'Oct 15-17', mode: 'Hybrid', status: 'Open' },
    { id: 'cultural', type: 'Cultural', title: 'Global Harmony Fest', date: 'Nov 02', mode: 'In-Person', status: 'Closed' },
    { id: 'hackathon', type: 'Innovation', title: 'Code Genesis Hackathon', date: 'Dec 10-12', mode: 'Remote', status: 'Upcoming' }
  ];

  return (
    <section className="py-32 bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <span className="text-[#00358E] font-black tracking-[0.4em] uppercase text-xs block mb-4">Global Calendar</span>
            <h2 className="text-5xl md:text-8xl font-black text-gray-900 tracking-tighter uppercase">Corporate <br/> <span className="text-gray-300">Events.</span></h2>
          </div>
          <p className="max-w-md text-gray-500 font-medium">From technical symposiums to cultural festivals, stay updated with the latest happenings across our global network.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {events.map(event => (
            <div key={event.id} className="bg-white border border-gray-200 p-8 flex flex-col h-full group">
              <div className="flex justify-between items-start mb-8">
                <span className="bg-[#00358E] text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest">{event.type}</span>
                <span className={`text-[10px] font-black uppercase tracking-widest ${event.status === 'Open' ? 'text-green-500' : 'text-gray-400'}`}>● {event.status}</span>
              </div>
              <h3 className="text-3xl font-black text-gray-900 mb-6 leading-tight uppercase group-hover:text-[#00358E] transition-colors">{event.title}</h3>
              <div className="space-y-3 mb-12">
                <div className="flex justify-between text-xs font-bold border-b border-gray-50 py-2">
                  <span className="text-gray-400 uppercase">Date</span>
                  <span className="text-gray-900">{event.date}</span>
                </div>
                <div className="flex justify-between text-xs font-bold border-b border-gray-50 py-2">
                  <span className="text-gray-400 uppercase">Mode</span>
                  <span className="text-gray-900">{event.mode}</span>
                </div>
              </div>
              <button 
                onClick={() => event.status === 'Open' ? setShowForm(event.title) : null}
                className={`w-full py-4 text-[11px] font-black uppercase tracking-widest ${event.status === 'Open' ? 'bg-[#00358E] text-white hover:bg-black' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}
              >
                {event.status === 'Open' ? 'Apply Now' : 'Registration Closed'}
              </button>
            </div>
          ))}
        </div>
      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/80 z-[200] flex items-center justify-center p-6 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl p-10 relative shadow-2xl overflow-y-auto max-h-[90vh]">
            <button onClick={() => setShowForm(null)} className="absolute top-6 right-6 text-gray-400 hover:text-black">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
            </button>
            <h2 className="text-3xl font-black text-gray-900 mb-2 uppercase">Event Registration</h2>
            <p className="text-[#00358E] text-xs font-bold tracking-widest uppercase mb-8">{showForm}</p>
            
            <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert("Application Submitted Successfully!"); setShowForm(null); }}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Full Name</label>
                  <input type="text" className="w-full border-b-2 border-gray-100 py-3 focus:border-[#00358E] outline-none text-sm font-bold uppercase" required />
                </div>
                <div>
                  <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Employee ID</label>
                  <input type="text" className="w-full border-b-2 border-gray-100 py-3 focus:border-[#00358E] outline-none text-sm font-bold uppercase" required />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Participation Type</label>
                <select className="w-full border-b-2 border-gray-100 py-3 focus:border-[#00358E] outline-none text-sm font-bold uppercase bg-transparent">
                  <option>Individual</option>
                  <option>Team</option>
                </select>
              </div>
              <div>
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest block mb-2">Project Description</label>
                <textarea className="w-full border-b-2 border-gray-100 py-3 focus:border-[#00358E] outline-none text-sm font-medium h-32"></textarea>
              </div>
              <button type="submit" className="w-full py-5 bg-[#00358E] text-white font-black uppercase tracking-widest mt-4 hover:shadow-2xl transition-all">Submit Application</button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
