
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <section className="py-20">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-2xl mx-auto">
            <div className="text-9xl font-bold text-primary mb-4">404</div>
            <h1 className="text-4xl font-bold text-slate-900 mb-6">Page Not Found</h1>
            <p className="text-xl text-slate-600 mb-8">
              Sorry, the page you're looking for doesn't exist. It might have been moved, 
              deleted, or you entered the wrong URL.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <Link to="/">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  <Home className="w-5 h-5 mr-2" />
                  Go Home
                </Button>
              </Link>
              <Button 
                variant="outline" 
                size="lg" 
                onClick={() => window.history.back()}
                className="border-primary text-primary hover:bg-primary hover:text-white"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Go Back
              </Button>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
              <Search className="w-12 h-12 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Looking for something specific?</h2>
              <p className="text-slate-600 mb-6">Here are some popular pages that might help:</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <Link to="/about" className="text-primary hover:text-primary/80 font-medium">About Us</Link>
                <Link to="/services" className="text-primary hover:text-primary/80 font-medium">Our Services</Link>
                <Link to="/contact" className="text-primary hover:text-primary/80 font-medium">Contact</Link>
                <Link to="/faq" className="text-primary hover:text-primary/80 font-medium">FAQ</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default NotFound;
