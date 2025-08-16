
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Calculator, FileCheck, TrendingUp, Shield, CheckCircle, ArrowRight } from 'lucide-react';

const Bookkeeping = () => {
  const features = [
    {
      icon: Calculator,
      title: 'Accurate Record Keeping',
      description: 'Meticulous tracking of all financial transactions with precision and attention to detail'
    },
    {
      icon: FileCheck,
      title: 'Financial Statements',
      description: 'Regular preparation of balance sheets, income statements, and cash flow reports'
    },
    {
      icon: TrendingUp,
      title: 'Performance Analysis',
      description: 'Monthly analysis of your financial performance with actionable insights'
    },
    {
      icon: Shield,
      title: 'Compliance Assurance',
      description: 'Ensuring all records meet regulatory requirements and industry standards'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <main>
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-6 flex items-center justify-center gap-3">
                <Calculator className="w-10 h-10 text-[hsl(var(--electric-blue-hsl))]" aria-hidden="true" />
                <span>
                Professional <span className="text-[hsl(var(--electric-blue-hsl))]">Bookkeeping</span></span>
              </h1>
              <p className="text-xl text-[hsl(var(--maroon-hsl)/80%)] font-medium max-w-3xl mx-auto mb-8">
                Keep your financial records accurate and up-to-date with our comprehensive bookkeeping services. 
                Focus on growing your business while we handle the numbers.
              </p>
              <Link to="/contact">
                <Button size="lg" className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--maroon-hsl))] text-white">
                  Get Started Today
                  <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-8 mb-16">
              {features.map((feature, index) => (
                <article key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/20)]">
                  <h2 className="text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 flex items-center gap-2">
                    <feature.icon className="w-8 h-8 text-[hsl(var(--hot-pink-hsl))]" aria-hidden="true" />
                    <span>{feature.title}</span>
                  </h2>
                  <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-lg">{feature.description}</p>
                </article>
              ))}
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">
                  What's Included in Our Bookkeeping Service?
                </h2>
                <ul className="space-y-4" role="list">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Daily transaction recording and categorization</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Bank and credit card reconciliation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Accounts payable and receivable management</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Monthly financial statements preparation</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Expense tracking and reporting</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Sales tax preparation and filing</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[hsl(var(--maroon-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4">Why Choose Our Bookkeeping?</h3>
                <p className="text-white mb-6">
                  Our certified bookkeepers use the latest technology and best practices to ensure 
                  your financial records are always accurate and ready for tax season.
                </p>
                <ul className="space-y-3" role="list">
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--sunset-yellow-hsl))] rounded-full" aria-hidden="true"></div>
                    <span>QuickBooks certified professionals</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--sunset-yellow-hsl))] rounded-full" aria-hidden="true"></div>
                    <span>Monthly financial reports</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--sunset-yellow-hsl))] rounded-full" aria-hidden="true"></div>
                    <span>Dedicated account manager</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-[hsl(var(--sunset-yellow-hsl))] rounded-full" aria-hidden="true"></div>
                    <span>Secure cloud-based access</span>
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

export default Bookkeeping;
