
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, BarChart3, Calculator, TrendingUp, Users, Shield, ArrowRight } from 'lucide-react';

const GroceryStore = () => {
  const services = [
    {
      icon: Calculator,
      title: "Inventory Management",
      description: "Track stock levels, manage suppliers, and optimize inventory turnover for fresh and packaged goods.",
      features: ["Real-time stock tracking", "Supplier management", "Expiration date monitoring", "Automated reordering"]
    },
    {
      icon: BarChart3,
      title: "Sales Analytics",
      description: "Analyze sales patterns, identify best-selling products, and optimize pricing strategies.",
      features: ["Product performance reports", "Sales trend analysis", "Customer purchase patterns", "Seasonal forecasting"]
    },
    {
      icon: TrendingUp,
      title: "Financial Management",
      description: "Complete bookkeeping, tax preparation, and financial reporting tailored for grocery operations.",
      features: ["Daily sales reconciliation", "Expense tracking", "Tax compliance", "Profit margin analysis"]
    },
    {
      icon: Users,
      title: "Customer Management",
      description: "Manage customer loyalty programs, track preferences, and improve customer retention.",
      features: ["Loyalty program management", "Customer analytics", "Purchase history tracking", "Targeted promotions"]
    }
  ];

  const benefits = [
    "Reduce food waste through better inventory management",
    "Optimize pricing strategies based on demand patterns",
    "Streamline supplier relationships and ordering processes",
    "Improve cash flow with better financial tracking",
    "Enhance customer satisfaction through better service",
    "Ensure compliance with food safety regulations"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <ShoppingCart className="w-16 h-16 mx-auto mb-6 text-white" />
            <h1 className="text-4xl lg:text-6xl font-bold mb-6 text-white">
              Grocery Store Solutions
            </h1>
            <p className="text-xl lg:text-2xl text-white mb-8">
              Specialized accounting and data management services designed specifically for grocery stores and food retailers.
            </p>
            <Button size="lg" className="bg-[hsl(var(--green-hsl))] text-white hover:bg-[hsl(var(--electric-blue-hsl))] font-semibold px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
              Get Started Today
              <ArrowRight className="w-5 h-5 ml-2" />

            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Our Grocery Store Services
            </h2>
            <p className="text-xl text-slate-700 max-w-3xl mx-auto">
              We understand the unique challenges of grocery retail and provide tailored solutions to help you succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="bg-[hsl(var(--green-hsl)/15%)] p-3 rounded-full">
                      <service.icon className="w-6 h-6 text-[hsl(var(--green-hsl))]" />
                    </div>
                    <CardTitle className="text-xl text-slate-900">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">{service.description}</CardDescription>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-[hsl(var(--green-hsl)/30%)] rounded-full flex items-center justify-center">
                          <div className="w-2 h-2 bg-[hsl(var(--green-hsl))] rounded-full"></div>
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
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Why Choose Our Grocery Store Solutions?
            </h2>
            <p className="text-xl text-slate-700 mb-12">
              Our specialized approach helps grocery stores operate more efficiently and profitably.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <div className="w-8 h-8 bg-[hsl(var(--green-hsl)/30%)] rounded-full flex items-center justify-center flex-shrink-0">
                    <Shield className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                  </div>
                  <p className="text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6 text-white">
              Ready to Transform Your Grocery Store?
            </h2>
            <p className="text-xl text-white mb-8">
              Let us help you streamline operations, reduce costs, and increase profitability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-[hsl(var(--green-hsl))] text-white hover:bg-[hsl(var(--electric-blue-hsl))] font-semibold px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
                Schedule Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" className="border-2 border-[hsl(var(--green-hsl))] text-[hsl(var(--green-hsl))] hover:bg-[hsl(var(--electric-blue-hsl))] hover:text-white font-semibold px-8 py-3 shadow-lg hover:shadow-xl transition-all duration-300">
                Learn More
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default GroceryStore;
