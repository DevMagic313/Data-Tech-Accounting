
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Heart, Shield, Users, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Healthcare = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/5%)] to-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-purple-100 via-indigo-50 to-blue-100 animate-gradient-x">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-6 mx-auto animate-pulse">
                <Heart className="w-16 h-16 text-[hsl(var(--purple-hsl))]" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 animate-fade-in-up">
                Healthcare <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-indigo-500">Financial Solutions</span>
              </h1>
              <p className="text-xl text-slate-700 mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                Specialized accounting and financial management services tailored for healthcare providers, 
                medical practices, and healthcare organizations.
              </p>
              <Button className="bg-gradient-to-r from-purple-600 to-indigo-500 hover:from-indigo-500 hover:to-purple-600 text-white px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up animation-delay-300">
                Get Healthcare Solutions
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Healthcare-Specific Services
              </h2>
              <p className="text-lg text-[hsl(var(--maroon-hsl)/80%)] max-w-2xl mx-auto">
                Comprehensive financial solutions designed for the unique needs of healthcare organizations
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <Shield className="w-12 h-12 text-[hsl(var(--purple-hsl))] mb-4" />
                <h3 className="text-xl font-semibold mb-4">Medical Billing</h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] mb-4">
                  Accurate medical billing and coding services to maximize revenue and ensure compliance.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Insurance claims processing
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Revenue cycle management
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    Denial management
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <Users className="w-12 h-12 text-[hsl(var(--green-hsl))] mb-4" />
                <h3 className="text-xl font-semibold mb-4">Practice Management</h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] mb-4">
                  Complete financial management for medical practices of all sizes.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Financial reporting
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Budget planning
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Cash flow optimization
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <TrendingUp className="w-12 h-12 text-[hsl(var(--purple-hsl))] mb-4" />
                <h3 className="text-xl font-semibold mb-4">Compliance & Tax</h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] mb-4">
                  Healthcare-specific tax planning and regulatory compliance services.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    HIPAA compliance
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Healthcare tax planning
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Audit support
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section className="py-20 bg-gradient-to-br from-[hsl(var(--teal-blue-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-8">Why Healthcare Providers Choose Us</h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-left">
                  <h3 className="text-xl font-semibold mb-4">Industry Expertise</h3>
                  <p className="text-white/90">
                    Deep understanding of healthcare financial regulations, billing codes, and industry-specific challenges.
                  </p>
                </div>
                <div className="text-left">
                  <h3 className="text-xl font-semibold mb-4">Secure Solutions</h3>
                  <p className="text-white/90">
                    HIPAA-compliant systems and processes to protect sensitive patient and financial data.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Healthcare;
