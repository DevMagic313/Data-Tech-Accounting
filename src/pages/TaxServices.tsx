
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { FileText, Calculator, Shield, TrendingDown, CheckCircle, ArrowRight } from 'lucide-react';

const TaxServices = () => {
  const services = [
    {
      icon: FileText,
      title: 'Tax Preparation',
      description: 'Comprehensive tax preparation for individuals and businesses with maximum deduction identification'
    },
    {
      icon: Calculator,
      title: 'Tax Planning',
      description: 'Strategic tax planning to minimize your tax liability and optimize your financial position'
    },
    {
      icon: Shield,
      title: 'IRS Representation',
      description: 'Professional representation and support for IRS audits and tax-related issues'
    },
    {
      icon: TrendingDown,
      title: 'Tax Optimization',
      description: 'Year-round strategies to reduce your tax burden and maximize savings'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12 sm:mb-16">
            <div className="bg-[hsl(var(--electric-blue-hsl)/15)] w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
        <FileText className="w-8 h-8 sm:w-10 sm:h-10 text-[hsl(var(--electric-blue-hsl))]" aria-hidden="true" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6 px-2">
              Expert <span className="text-[hsl(var(--electric-blue-hsl))]">Tax Services</span>
            </h1>
            <p className="text-lg sm:text-xl text-[hsl(var(--teal-blue-hsl))] font-medium max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Maximize your tax savings with our comprehensive tax preparation and planning services. 
              Our certified tax professionals ensure compliance while minimizing your tax liability.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--maroon-hsl))] text-white px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg">
                Schedule Consultation
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 ml-2" aria-hidden="true" />
              </Button>
            </Link>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/20)] hover:shadow-xl transition-shadow">
                <div className="bg-[hsl(var(--hot-pink-hsl)/15)] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-4 sm:mb-6">
            <service.icon className="w-6 h-6 sm:w-8 sm:h-8 text-[hsl(var(--hot-pink-hsl))]" aria-hidden="true" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-3 sm:mb-4">{service.title}</h3>
                <p className="text-[hsl(var(--teal-blue-hsl))] font-medium text-base sm:text-lg leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>

          {/* Main Content Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start mb-12 sm:mb-16">
            {/* Tax Preparation Services */}
            <div className="bg-gradient-to-br from-[hsl(var(--maroon-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white p-6 sm:p-8 rounded-2xl order-2 lg:order-1">
              <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">Tax Preparation Services</h2>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] mt-1 flex-shrink-0" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-white">Individual tax returns</span>
                </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] mt-1 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-white">Business tax returns</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] mt-1 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-white">Tax planning strategies</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] mt-1 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-white">IRS representation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] mt-1 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-white">Quarterly tax estimates</span>
                  </li>
                <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] mt-1 flex-shrink-0" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-white">Tax resolution services</span>
                  </li>
              </ul>
            </div>

            {/* Why Choose Our Tax Services */}
            <div className="order-1 lg:order-2">
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">
                Why Choose Our Tax Services?
              </h2>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">Certified Tax Professionals</h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">Our team includes CPAs and Enrolled Agents with extensive tax expertise.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">Maximum Deductions</h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">We identify every possible deduction to minimize your tax liability.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0 mt-1" aria-hidden="true" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">Year-Round Support</h3>
                    <p className="text-slate-600 text-sm sm:text-base leading-relaxed">Tax planning and support available throughout the year, not just during tax season.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-6 sm:p-8 lg:p-12 rounded-2xl text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">Ready to Optimize Your Taxes?</h2>
            <p className="text-base sm:text-lg text-slate-600 mb-6 sm:mb-8 max-w-2xl mx-auto px-2">
              Don't leave money on the table. Let our tax experts help you maximize your savings 
              and ensure full compliance with tax regulations.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg">
                Get Your Free Tax Consultation
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default TaxServices;
