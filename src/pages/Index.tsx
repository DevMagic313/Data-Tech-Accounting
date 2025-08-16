
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { About } from '../components/About';
import { Services } from '../components/Services';
import { PricingPlans } from '../components/PricingPlans';
import { Testimonials } from '../components/Testimonials';
import { FAQ } from '../components/FAQ';
import { Contact } from '../components/Contact';
import { Footer } from '../components/Footer';

const Index = () => {
  console.log('Index page rendering');
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <PricingPlans />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
