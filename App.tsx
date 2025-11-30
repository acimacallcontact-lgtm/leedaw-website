import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Simulator from './components/Simulator';
import Realizations from './components/Realizations';
import Footer from './components/Footer';
import ServiceDetail from './components/ServiceDetail';
import { ServiceItem } from './types';

type ViewState = 'home' | 'detail';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleServiceClick = (service: ServiceItem) => {
    setSelectedService(service);
    setCurrentView('detail');
  };

  const handleNavigateHome = (sectionId?: string) => {
    setCurrentView('home');
    setSelectedService(null);
    
    // If a specific section is requested, wait for the render then scroll
    if (sectionId) {
      setTimeout(() => {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNavigateToSimulator = () => {
     // If we are in detail view, we can simply scroll to the simulator embedded in the detail page
     // OR navigate back home to the main simulator.
     // Let's navigate to the main simulator on home for consistency if clicked from header,
     // but the ServiceDetail component also has its own Simulator instance at the bottom.
     // If this is called from the "Demander un devis" button in Detail page, let's scroll to the bottom.
     
     if (currentView === 'detail') {
       document.getElementById('simulateur')?.scrollIntoView({ behavior: 'smooth' });
     } else {
       handleNavigateHome('simulateur');
     }
  };

  return (
    <div className="min-h-screen bg-white">
      <Header 
        currentView={currentView} 
        onNavigateHome={handleNavigateHome} 
      />
      
      <main>
        {currentView === 'home' ? (
          <div className="animate-in fade-in duration-500">
            <Hero />
            <Services onServiceClick={handleServiceClick} />
            {/* Simulator acts as the pivotal conversion point */}
            <Simulator />
            <Realizations />
            
            {/* Trust Indicators / Stats Banner */}
            <section className="bg-accent py-12">
              <div className="container mx-auto px-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white divide-x divide-white/20">
                  <div>
                    <div className="text-4xl font-bold mb-1">100%</div>
                    <div className="text-sm font-medium opacity-90">Gratuit & Sans engagement</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-1">48h</div>
                    <div className="text-sm font-medium opacity-90">Délai d'intervention moyen</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-1">98%</div>
                    <div className="text-sm font-medium opacity-90">Clients satisfaits</div>
                  </div>
                  <div>
                    <div className="text-4xl font-bold mb-1">RGE</div>
                    <div className="text-sm font-medium opacity-90">Artisans certifiés</div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : (
          selectedService && (
            <ServiceDetail 
              service={selectedService} 
              onBack={() => handleNavigateHome('expertises')}
              onNavigateToSimulator={() => document.getElementById('simulateur')?.scrollIntoView({ behavior: 'smooth' })}
            />
          )
        )}
      </main>
      
      <Footer />
    </div>
  );
}

export default App;