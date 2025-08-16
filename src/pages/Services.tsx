
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Calculator, FileText, BarChart3, Users, ArrowRight, CheckCircle } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Calculator,
      title: "Bookkeeping Services",
      description: "Comprehensive bookkeeping to keep your financial records accurate and up-to-date.",
      features: ["Daily transaction recording", "Bank reconciliation", "Financial statements", "Accounts payable/receivable"],
      link: "/bookkeeping"
    },
    {
      icon: FileText,
      title: "Tax Services",
      description: "Expert tax preparation and planning to minimize your burden and ensure compliance.",
      features: ["Tax preparation", "Tax planning", "IRS representation", "Quarterly estimates"],
      link: "/tax-services"
    },
    {
      icon: BarChart3,
      title: "Data Analytics",
      description: "Transform your financial data into actionable insights with advanced analytics.",
      features: ["Financial forecasting", "Performance metrics", "Custom dashboards", "Trend analysis"],
      link: "/data-analytics"
    },
    {
      icon: Users,
      title: "Payroll Management",
      description: "Complete payroll processing to ensure employees are paid accurately and on time.",
      features: ["Payroll processing", "Tax calculations", "Direct deposits", "Compliance management"],
      link: "/payroll"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-white">
      <Navbar />
      
      <main>
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">
                Our <span className="text-[hsl(var(--hot-pink-hsl))]">Services</span>
              </h1>
              <p className="text-xl text-[hsl(var(--teal-blue-hsl))] font-medium max-w-3xl mx-auto">
                From basic bookkeeping to advanced financial analytics, we offer comprehensive 
                solutions tailored to your business needs.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {services.map((service, index) => {
                const IconComponent = service.icon;
                return (
                  <article key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/30)] hover:shadow-xl transition-shadow">
                    <div className="bg-[hsl(var(--hot-pink-hsl)/15)] w-16 h-16 rounded-full flex items-center justify-center mb-6">
          <IconComponent className="w-8 h-8 text-[hsl(var(--hot-pink-hsl))]" aria-hidden="true" />
                    </div>
                    <h2 className="text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-4">{service.title}</h2>
                    <p className="text-[hsl(var(--teal-blue-hsl))] font-medium mb-6">{service.description}</p>
                    <ul className="space-y-2 mb-6" role="list">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3">
                          <CheckCircle className="w-4 h-4 text-[hsl(var(--electric-blue-hsl))]" aria-hidden="true" />
                          <span className="text-[hsl(var(--teal-blue-hsl))] font-medium">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <Link to={service.link}>
                      <Button className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--maroon-hsl))] text-white">
                        Learn More
                        <ArrowRight className="w-4 h-4 ml-2" aria-hidden="true" />
                      </Button>
                    </Link>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Services;
