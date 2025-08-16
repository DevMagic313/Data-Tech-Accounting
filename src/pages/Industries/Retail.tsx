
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
        <section className="py-20 bg-gradient-to-br from-[hsl(var(--sunset-yellow-hsl)/10)] to-[hsl(var(--hot-pink-hsl)/5)]">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="bg-[hsl(var(--sunset-yellow-hsl)/20)] w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <ShoppingBag className="w-10 h-10 text-[hsl(var(--sunset-yellow-hsl))]" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">
                Retail <span className="text-[hsl(var(--hot-pink-hsl))]">Business Solutions</span>
              </h1>
              <p className="text-xl text-[hsl(var(--teal-blue-hsl))] font-medium mb-8 max-w-3xl mx-auto">
                Comprehensive financial management and analytics solutions designed specifically 
                for retail businesses, from small boutiques to large chains.
              </p>
              <Button className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--maroon-hsl))] text-white px-8 py-3 text-lg">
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
                <BarChart3 className="w-12 h-12 text-[hsl(var(--sunset-yellow-hsl))] mb-4" />
                <h3 className="text-xl font-semibold mb-4">Inventory Management</h3>
                <p className="text-slate-600 mb-4">
                  Advanced inventory tracking and financial reporting for optimal stock management.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Real-time inventory tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Cost of goods sold analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Seasonal planning
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <TrendingUp className="w-12 h-12 text-green-600 mb-4" />
                <h3 className="text-xl font-semibold mb-4">Sales Analytics</h3>
                <p className="text-slate-600 mb-4">
                  Comprehensive sales data analysis to identify trends and opportunities.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Performance dashboards
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Customer behavior analysis
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Profit margin optimization
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <Users className="w-12 h-12 text-purple-600 mb-4" />
                <h3 className="text-xl font-semibold mb-4">Multi-Location Support</h3>
                <p className="text-slate-600 mb-4">
                  Centralized financial management for retail chains and franchises.
                </p>
                <ul className="space-y-2 text-sm text-slate-600">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Consolidated reporting
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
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
