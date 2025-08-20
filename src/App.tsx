import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import LiveDemo from './components/LiveDemo';
import HowItWorks from './components/HowItWorks';
import Benefits from './components/Benefits';
import Features from './components/Features';
import SocialProof from './components/SocialProof';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <LiveDemo />
        <div id="how-it-works">
          <HowItWorks />
        </div>
        <Benefits />
        <div id="features">
          <Features />
        </div>
        <SocialProof />
        <div id="pricing">
          <Pricing />
        </div>
        <div id="faq">
          <FAQ />
        </div>
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;