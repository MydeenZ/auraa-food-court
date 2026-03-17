import Hero from './components/Hero';
import Opportunity from './components/Opportunity';
import ShopDetails from './components/ShopDetails';
import Facilities from './components/Facilities';
import Gallery from './components/Gallery';
import LeadForm from './components/LeadForm';
import StickyCTA from './components/StickyCTA';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Opportunity />
      <ShopDetails />
      <Facilities />
      <Gallery />
      <LeadForm />
      <StickyCTA />
      
      {/* Footer */}
      <footer className="bg-primary text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold text-gradient mb-4">AURAA FOOD COURT</h3>
              <p className="text-gray-400">
                Premium food court spaces in Pattabiram, opposite to Tidel Park.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-gray-400 hover:text-accent transition-colors">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#lead-form" className="text-gray-400 hover:text-accent transition-colors">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="tel:+918680976982" className="text-gray-400 hover:text-accent transition-colors">
                    Call Us
                  </a>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>📍 Pattabiram, Opposite to Tidel Park</li>
                <li>
                  <a href="tel:+918680976982" className="hover:text-accent transition-colors">
                    📞 +91 86809 76982
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/918680976982" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    💬 WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} AURAA FOOD COURT. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
