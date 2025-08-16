
import React from 'react';
import { Navbar } from '../../components/Navbar';
import { Footer } from '../../components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ShoppingCart, BarChart3, Calculator, TrendingUp, Users, Shield } from 'lucide-react';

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
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <ShoppingCart className="w-16 h-16 mx-auto mb-6 text-green-200" />
            <h1 className="text-4xl lg:text-6xl font-bold mb-6">
              Grocery Store Solutions
            </h1>
            <p className="text-xl lg:text-2xl text-green-100 mb-8">
              Specialized accounting and data management services designed specifically for grocery stores and food retailers.
            </p>
            <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
              Get Started Today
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
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              We understand the unique challenges of grocery retail and provide tailored solutions to help you succeed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="bg-green-100 p-3 rounded-lg">
                      <service.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base mb-4">{service.description}</CardDescription>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <span className="text-sm text-slate-600">{feature}</span>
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
      <section className="py-20 bg-green-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-6">
              Why Choose Our Grocery Store Solutions?
            </h2>
            <p className="text-xl text-slate-600 mb-12">
              Our specialized approach helps grocery stores operate more efficiently and profitably.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-start gap-4 p-4 bg-white rounded-lg shadow-sm">
                  <Shield className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                  <p className="text-slate-700">{benefit}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-emerald-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Transform Your Grocery Store?
            </h2>
            <p className="text-xl text-green-100 mb-8">
              Let us help you streamline operations, reduce costs, and increase profitability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-green-600 hover:bg-green-50">
                Schedule Consultation
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600">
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

export default GroceryStore;
