
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShoppingBag, TrendingUp, BarChart3, Users, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Retail = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-pink-100 via-rose-50 to-red-100 animate-gradient-x">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <ShoppingBag className="w-20 h-20 text-pink-500 mx-auto mb-6 animate-pulse" />
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 animate-fade-in-up">
                Retail <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">Business Solutions</span>
              </h1>
              <p className="text-xl text-slate-700 font-medium mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                Comprehensive financial management and analytics solutions designed specifically 
                for retail businesses, from small boutiques to large chains.
              </p>
              <Button className="bg-gradient-to-r from-pink-500 to-rose-500 hover:from-rose-500 hover:to-pink-500 text-white px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up animation-delay-300">
                Get Retail Solutions
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-4">
                Retail-Focused Services
              </h2>
              <p className="text-lg text-[hsl(var(--teal-blue-hsl))] font-medium max-w-2xl mx-auto">
                Tailored financial solutions to help retail businesses thrive in a competitive market
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/30)]">
                <div className="w-16 h-16 bg-[hsl(var(--sunset-yellow-hsl)/20%)] rounded-full flex items-center justify-center mb-4">
                  <BarChart3 className="w-8 h-8 text-[hsl(var(--sunset-yellow-hsl))]" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Inventory Management</h3>
                <p className="text-slate-600 mb-4">
                  Advanced inventory tracking and financial reporting for optimal stock management.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    Real-time inventory tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    Cost of goods sold analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    Seasonal planning
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <TrendingUp className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Sales Analytics</h3>
                <p className="text-slate-600 mb-4">
                  Comprehensive sales data analysis to identify trends and opportunities.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    Performance dashboards
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    Customer behavior analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    Profit margin optimization
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                  <Users className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-semibold mb-4">Multi-Location Support</h3>
                <p className="text-slate-600 mb-4">
                  Centralized financial management for retail chains and franchises.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    Consolidated reporting
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                    </div>
                    Inter-store transfers
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Performance comparison
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Retail;
