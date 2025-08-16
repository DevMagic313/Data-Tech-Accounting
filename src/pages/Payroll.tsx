
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Users, DollarSign, Shield, Clock, CheckCircle, ArrowRight } from 'lucide-react';

const Payroll = () => {
  const features = [
    {
      icon: Users,
      title: 'Employee Management',
      description: 'Comprehensive employee database with easy onboarding and management'
    },
    {
      icon: DollarSign,
      title: 'Automated Calculations',
      description: 'Accurate salary, overtime, and deduction calculations every time'
    },
    {
      icon: Shield,
      title: 'Tax Compliance',
      description: 'Stay compliant with all federal, state, and local tax requirements'
    },
    {
      icon: Clock,
      title: 'Time Tracking',
      description: 'Integrated time tracking for accurate payroll processing'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <section className="py-20">
        <div className="container mx-auto px-6">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
        <Users className="w-10 h-10 text-primary" />
            </div>
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6">
              Comprehensive <span className="text-primary">Payroll</span> Solutions
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              Simplify your payroll process with our automated solutions. Ensure accurate payments, 
              tax compliance, and happy employees with our comprehensive payroll services.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                Start Payroll Setup
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-slate-200 hover:shadow-xl transition-shadow">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
            <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{feature.title}</h3>
                <p className="text-slate-600 text-lg">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Benefits Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white p-8 rounded-2xl">
              <h2 className="text-3xl font-bold mb-6">Payroll Made Simple</h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <span>Automated payroll processing</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <span>Direct deposit setup</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <span>Tax filing and payments</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <span>Employee self-service portal</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <span>Year-end tax documents</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-accent mt-1" />
                  <span>HR support and guidance</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-6">
                Why Choose Our Payroll Services?
              </h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">100% Accuracy Guarantee</h3>
                    <p className="text-slate-600">We guarantee accurate payroll calculations and will fix any errors at no cost to you.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Compliance Assurance</h3>
                    <p className="text-slate-600">Stay compliant with all payroll tax laws and regulations with our expert guidance.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900 mb-2">Time Savings</h3>
                    <p className="text-slate-600">Save hours each payroll period with automated processing and calculations.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Section */}
          <div className="bg-gradient-to-r from-primary/5 to-secondary/5 p-12 rounded-2xl text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Simple, Transparent Pricing</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Starter</h3>
                <div className="text-3xl font-bold text-primary mb-4">$25/mo</div>
                <p className="text-slate-600 mb-4">Up to 5 employees</p>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• Basic payroll processing</li>
                  <li>• Tax calculations</li>
                  <li>• Direct deposit</li>
                </ul>
              </div>
              
              <div className="bg-primary text-white p-6 rounded-xl shadow-lg transform scale-105">
                <h3 className="text-xl font-bold mb-2">Professional</h3>
                <div className="text-3xl font-bold mb-4">$45/mo</div>
                <p className="text-primary-foreground/80 mb-4">Up to 25 employees</p>
                <ul className="text-sm text-primary-foreground/80 space-y-2">
                  <li>• Everything in Starter</li>
                  <li>• HR support</li>
                  <li>• Employee portal</li>
                  <li>• Advanced reporting</li>
                </ul>
              </div>
              
              <div className="bg-white p-6 rounded-xl shadow-lg">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Enterprise</h3>
                <div className="text-3xl font-bold text-secondary mb-4">Custom</div>
                <p className="text-slate-600 mb-4">Unlimited employees</p>
                <ul className="text-sm text-slate-600 space-y-2">
                  <li>• Everything in Professional</li>
                  <li>• Dedicated support</li>
                  <li>• Custom integrations</li>
                </ul>
              </div>
            </div>
            
            <div className="mt-8">
              <Link to="/contact">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-white">
                  Get Started Today
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default Payroll;
