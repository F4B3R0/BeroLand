import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturesSection from './components/FeaturesSection';
import DownloadSection from './components/DownloadSection';
import RequirementsSection from './components/RequirementsSection';
import SupportSection from './components/SupportSection';
import Footer from './components/Footer';

export default function App() {
  const [activeMode, setActiveMode] = useState('robot');

  const handleSelectDemoMode = (demoMode) => {
    setActiveMode(demoMode);
    document.getElementById('demo')?.scrollIntoView?.({
      behavior: 'smooth',
      block: 'center',
    });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#0A0B0F] text-slate-100 antialiased selection:bg-sky-400/25 selection:text-sky-200">
      <Navbar />
      <main>
        <Hero activeMode={activeMode} onModeChange={setActiveMode} />
        <FeaturesSection onSelectDemoMode={handleSelectDemoMode} />
        <DownloadSection />
        <RequirementsSection />
        <SupportSection />
      </main>
      <Footer />
    </div>
  );
}
