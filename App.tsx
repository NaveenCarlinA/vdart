
import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Highlights } from './components/Highlights';
import { AboutSection } from './components/AboutSection';
import { AwardsSection } from './components/AwardsSection';
import { EventsSection } from './components/EventsSection';
import { Dashboard } from './components/Dashboard';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'awards' | 'events' | 'dashboard'>('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'about':
        return <AboutSection />;
      case 'awards':
        return <AwardsSection />;
      case 'events':
        return <EventsSection />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return (
          <>
            <Hero />
            <Highlights />
            <AboutSection summaryOnly />
            <AwardsSection summaryOnly />
            <EventsSection summaryOnly />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-[#00358E] selection:text-white overflow-x-hidden">
      <Navbar onNavigate={setActiveTab} activeTab={activeTab} />
      <main className="flex-grow pt-20 xl:pt-28"> 
        {renderContent()}
      </main>
      <Footer onNavigate={setActiveTab} />
    </div>
  );
};

export default App;
