import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { RegionsPage } from './pages/RegionsPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { LanguageProvider } from './utils/LanguageContext';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);

  const handleNavigate = (page: string, propertyId?: string) => {
    setCurrentPage(page);
    if (propertyId) {
      setSelectedPropertyId(propertyId);
    }
    // Scroll to top on navigation
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'properties':
        return <PropertiesPage onNavigate={handleNavigate} />;
      case 'property-details':
        return selectedPropertyId ? (
          <PropertyDetailsPage 
            propertyId={selectedPropertyId} 
            onNavigate={handleNavigate} 
          />
        ) : (
          <HomePage onNavigate={handleNavigate} />
        );
      case 'regions':
        return <RegionsPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      case 'about':
        return <AboutPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col">
        <Navbar onNavigate={handleNavigate} currentPage={currentPage} />
        
        <main className="flex-1">
          {renderPage()}
        </main>

        <Footer />

        {/* Floating WhatsApp Button */}
        <WhatsAppButton
          phoneNumber="+237678901234"
          message="Hello! I'm interested in finding a property in Cameroon."
          variant="floating"
        />
      </div>
    </LanguageProvider>
  );
}
