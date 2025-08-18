
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { DollarSign, Shield, TrendingUp, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Finance = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--green-hsl)/5)]">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-emerald-100 via-teal-50 to-cyan-100 animate-gradient-x">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 flex items-center justify-center gap-3 animate-fade-in-up">
                <DollarSign className="w-10 h-10 text-[hsl(var(--green-hsl))] animate-pulse" />
                <span>Financial Services <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-teal-500">Solutions</span></span>
              </h1>
              <p className="text-xl text-slate-700 font-medium mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                Specialized accounting and compliance solutions for financial institutions, 
                investment firms, and fintech companies.
              </p>
              <Button className="bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-teal-500 hover:to-emerald-600 text-white px-8 py-3 text-lg transition-all duration-300 shadow-lg hover:shadow-xl animate-fade-in-up animation-delay-300">
                Get Finance Solutions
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
                Finance Industry Expertise
              </h2>
              <p className="text-lg text-[hsl(var(--maroon-hsl)/80%)] font-medium max-w-2xl mx-auto">
                Comprehensive financial solutions tailored for the complex needs of financial services
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                    <Shield className="w-5 h-5 text-[hsl(var(--green-hsl))]" />
                  </div>
                  <span>Regulatory Compliance</span>
                </h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium mb-4">
                  Stay compliant with financial regulations and reporting requirements.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-[hsl(var(--green-hsl))]" />
                    </div>
                    <span className="text-slate-700">SEC reporting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-[hsl(var(--green-hsl))]" />
                    </div>
                    <span className="text-slate-700">Anti-money laundering</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-[hsl(var(--green-hsl))]" />
                    </div>
                    <span className="text-slate-700">Risk management</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                    <TrendingUp className="w-5 h-5 text-[hsl(var(--green-hsl))]" />
                  </div>
                  <span>Investment Accounting</span>
                </h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium mb-4">
                  Specialized accounting for investment portfolios and fund management.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-[hsl(var(--green-hsl))]" />
                    </div>
                    <span className="text-slate-700">Portfolio valuation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-[hsl(var(--green-hsl))]" />
                    </div>
                    <span className="text-slate-700">Performance reporting</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <div className="w-5 h-5 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                      <CheckCircle className="w-3 h-3 text-[hsl(var(--green-hsl))]" />
                    </div>
                    <span className="text-slate-700">Fund administration</span>
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200">
                <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                  <div className="w-8 h-8 bg-[hsl(var(--green-hsl)/20%)] rounded-full flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[hsl(var(--green-hsl))]" />
                  </div>
                  <span>Financial Reporting</span>
                </h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium mb-4">
                  Comprehensive financial reporting and analysis for stakeholders.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    GAAP compliance
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Audit preparation
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Investor reporting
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

export default Finance;
