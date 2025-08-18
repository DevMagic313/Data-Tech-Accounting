
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Fuel, BarChart3, Calculator, TrendingUp, CreditCard, Shield } from 'lucide-react';

const GasStations = () => {
  const services = [
    {
      icon: Fuel,
      title: "Fuel Management",
      description: "Comprehensive fuel inventory tracking, reconciliation, and loss prevention systems.",
      features: ["Real-time fuel monitoring", "Delivery reconciliation", "Loss detection", "Tank level management"]
    },
    {
      icon: CreditCard,
      title: "Payment Processing",
      description: "Manage credit card transactions, EFT processing, and payment reconciliation.",
      features: ["Credit card reconciliation", "EFT management", "Transaction tracking", "Chargeback handling"]
    },
    {
      icon: BarChart3,
      title: "Sales Analytics",
      description: "Detailed reporting on fuel sales, convenience store items, and overall performance.",
      features: ["Fuel sales reports", "Product mix analysis", "Profit margin tracking", "Peak hour analysis"]
    },
    {
      icon: Calculator,
      title: "Financial Services",
      description: "Complete accounting, tax preparation, and financial management for gas stations.",
      features: ["Daily reconciliation", "Tax compliance", "Expense tracking", "Profit analysis"]
    }
  ];

  const benefits = [
    "Minimize fuel losses through accurate tracking",
    "Optimize fuel pricing based on market conditions",
    "Streamline payment processing and reconciliation",
    "Improve convenience store profitability",
    "Ensure regulatory compliance",
    "Reduce administrative burden"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10%)] to-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-[hsl(var(--teal-blue-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <Fuel className="w-16 h-16 mx-auto mb-6 text-white/90" />
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Gas Station Solutions
            </h1>
            <p className="text-xl lg:text-2xl text-white/90 mb-8">
              Specialized accounting and fuel management services designed specifically for gas stations and convenience stores.
            </p>
            <Button size="lg" className="bg-white text-[hsl(var(--electric-blue-hsl))] hover:bg-white/90">
              Get Started Today
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-[hsl(var(--teal-blue-hsl))] mb-6">
              Our Gas Station Services
            </h2>
            <p className="text-xl text-[hsl(var(--maroon-hsl)/80%)] max-w-3xl mx-auto">
              We understand the complexities of gas station operations and provide comprehensive solutions to maximize your profitability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="bg-[hsl(var(--teal-blue-hsl)/10%)] p-3 rounded-full">
                      <service.icon className="w-6 h-6 text-[hsl(var(--teal-blue-hsl))]" />
                    </div>
                    <CardTitle className="text-xl text-[hsl(var(--teal-blue-hsl))]">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">{service.description}</CardDescription>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[hsl(var(--teal-blue-hsl)/20%)] rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-[hsl(var(--teal-blue-hsl))] rounded-full"></div>
                        </div>
                        <span className="text-sm text-slate-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-[hsl(var(--teal-blue-hsl)/5%)]">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-[hsl(var(--teal-blue-hsl))] mb-6">
              Why Choose Our Gas Station Solutions?
            </h2>
            <p className="text-xl text-[hsl(var(--maroon-hsl)/80%)] mb-12">
              Our specialized approach helps gas stations operate more efficiently and profitably.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-8 h-8 bg-[hsl(var(--teal-blue-hsl)/20%)] rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-4 h-4 text-[hsl(var(--teal-blue-hsl))]" />
                  </div>
                  <p className="text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[hsl(var(--teal-blue-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Optimize Your Gas Station?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Let us help you maximize fuel profits, streamline operations, and reduce losses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-[hsl(var(--electric-blue-hsl))] hover:bg-white/90">
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-[hsl(var(--electric-blue-hsl))]">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default GasStations;
