import React, { useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Destinations } from './components/Destinations';
import { ItineraryPlanner } from './components/ItineraryPlanner';
import { LocalMarketplace } from './components/LocalMarketplace';
import { GuideServices } from './components/GuideServices';
import { Analytics } from './components/Analytics';
import { ChatBot } from './components/ChatBot';
import { Footer } from './components/Footer';

type Section = 'home' | 'destinations' | 'itinerary' | 'marketplace' | 'guides' | 'analytics';

function App() {
  const [activeSection, setActiveSection] = useState<Section>('home');
  const [isChatOpen, setIsChatOpen] = useState(false);

  const renderSection = () => {
    switch (activeSection) {
      case 'destinations':
        return <Destinations />;
      case 'itinerary':
        return <ItineraryPlanner />;
      case 'marketplace':
        return <LocalMarketplace />;
      case 'guides':
        return <GuideServices />;
      case 'analytics':
        return <Analytics />;
      default:
        return <Hero />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <Navigation activeSection={activeSection} onSectionChange={setActiveSection} />
      <main className="pt-16">
        {renderSection()}
        {activeSection === 'home' && <Destinations />}
      </main>
      <Footer />
      <ChatBot isOpen={isChatOpen} onToggle={() => setIsChatOpen(!isChatOpen)} />
    </div>
  );
}

export default App;