/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Work from './components/Work';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="relative selection:bg-brand-accent selection:text-white">
      {/* Background Grid Overlay */}
      <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden opacity-20">
        <div 
          className="absolute inset-0" 
          style={{ 
            backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.05) 1px, transparent 0)',
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      <Navbar />
      
      <main>
        <Hero />
        <Services />
        <Work />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
