
import React, { useState } from 'react';

export const Dashboard: React.FC = () => {
  const [role, setRole] = useState<'employee' | 'admin'>('employee');

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-[1400px] mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8">
          <div>
            <h1 className="text-4xl md:text-6xl font-black text-gray-900 tracking-tighter uppercase">My Dashboard</h1>
            <p className="text-[#00358E] font-bold text-xs uppercase tracking-widest mt-2">Welcome back, John Doe ● Dept: Digital Transformation</p>
          </div>
          <div className="flex bg-white p-1 shadow-sm rounded-sm border border-gray-200">
            <button 
              onClick={() => setRole('employee')} 
              className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${role === 'employee' ? 'bg-[#00358E] text-white shadow-lg' : 'text-gray-400'}`}
            >
              Employee View
            </button>
            <button 
              onClick={() => setRole('admin')} 
              className={`px-8 py-3 text-[10px] font-black uppercase tracking-widest transition-all ${role === 'admin' ? 'bg-[#00358E] text-white shadow-lg' : 'text-gray-400'}`}
            >
              Admin View
            </button>
          </div>
        </div>

        {role === 'employee' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Stats Cards */}
            <div className="md:col-span-2 grid grid-cols-2 gap-8">
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <div className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Active Events</div>
                <div className="text-4xl font-black text-gray-900">03</div>
                <div className="mt-6 text-[11px] font-bold text-[#00358E] uppercase tracking-widest cursor-pointer">View Calendar →</div>
              </div>
              <div className="bg-white p-8 border border-gray-100 shadow-sm">
                <div className="text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">Award Nominations</div>
                <div className="text-4xl font-black text-gray-900">01</div>
                <div className="mt-6 text-[11px] font-bold text-[#00358E] uppercase tracking-widest cursor-pointer">Cast Votes →</div>
              </div>
              <div className="col-span-2 bg-white p-10 border border-gray-100 shadow-sm">
                <h3 className="text-xl font-black text-gray-900 mb-8 uppercase">Application Status</h3>
                <div className="space-y-6">
                  {[
                    { item: 'Innovation Summit', status: 'Approved', color: 'text-green-500' },
                    { item: 'Rising Star Award', status: 'Pending Review', color: 'text-blue-500' }
                  ].map(app => (
                    <div key={app.item} className="flex justify-between items-center py-4 border-b border-gray-50">
                      <span className="font-bold text-gray-900 uppercase text-xs">{app.item}</span>
                      <span className={`font-black text-[10px] uppercase tracking-widest ${app.color}`}>{app.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            {/* Sidebar Notification */}
            <div className="bg-[#00358E] text-white p-10 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-black uppercase mb-6">Upcoming <br/> Deadlines</h3>
                <div className="space-y-6 opacity-80">
                  <div>
                    <div className="text-[10px] font-black tracking-widest mb-1">SEP 30</div>
                    <div className="text-sm font-bold">Voting Closes for Star Performer</div>
                  </div>
                  <div>
                    <div className="text-[10px] font-black tracking-widest mb-1">OCT 05</div>
                    <div className="text-sm font-bold">Tech Summit Early Registration</div>
                  </div>
                </div>
              </div>
              <button className="w-full py-4 border border-white/30 text-white font-black text-[10px] uppercase tracking-widest hover:bg-white hover:text-[#00358E] transition-all">Get Support</button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
               {['Total Participants', 'Pending Approvals', 'Votes Cast', 'Winner Candidates'].map((label, i) => (
                 <div key={label} className="bg-white p-6 border border-gray-200">
                   <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">{label}</div>
                   <div className="text-3xl font-black text-gray-900">{[1240, 42, 3892, 12][i]}</div>
                 </div>
               ))}
            </div>
            <div className="bg-white p-10 border border-gray-200 shadow-sm overflow-x-auto">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-2xl font-black uppercase">Recent Activity Logs</h3>
                <button className="px-6 py-2 bg-gray-900 text-white text-[10px] font-bold uppercase tracking-widest">Export to Excel</button>
              </div>
              <table className="w-full text-left">
                <thead className="border-b border-gray-100 text-[10px] font-black uppercase tracking-widest text-gray-400">
                  <tr>
                    <th className="pb-4">Employee</th>
                    <th className="pb-4">Action</th>
                    <th className="pb-4">Timestamp</th>
                    <th className="pb-4">Status</th>
                  </tr>
                </thead>
                <tbody className="text-xs font-bold text-gray-900 uppercase tracking-wide">
                  {[
                    { name: 'Sarah Miller', action: 'Applied: Tech Summit', time: '2 mins ago', stat: 'Awaiting' },
                    { name: 'David Chen', action: 'Voted: Best Team', time: '15 mins ago', stat: 'Verified' },
                    { name: 'Emma Watson', action: 'Nominated Peer', time: '1 hour ago', stat: 'Reviewed' }
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-gray-50 last:border-none">
                      <td className="py-6">{row.name}</td>
                      <td className="py-6">{row.action}</td>
                      <td className="py-6 text-gray-400">{row.time}</td>
                      <td className="py-6 text-[#00358E]">{row.stat}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
