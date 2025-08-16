
import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Calculator, Database, FileText, BarChart3, ArrowRight, CheckCircle } from 'lucide-react';

export const Services = () => {
  console.log('Services rendering');

  const services = [
    {
      icon: Calculator,
      title: "Mina Bookkeeping",
      description: "We manage your day-to-day bookkeeping with precision. Our service includes sales tracking, expense monitoring, account categorization, and monthly financial summaries — ensuring your books are always up to date.",
      features: [
        "Sales tracking",
        "Expense monitoring",
        "Account categorization",
        "Monthly financial summaries"
      ],
      link: "/bookkeeping"
    },
    {
      icon: Database,
      title: "Fuel Reconciliation",
      description: "Avoid fuel losses with our detailed fuel reconciliation services. We track and compare fuel deliveries, sales, and storage data to identify variances and keep your inventory balanced.",
      features: [
        "Track fuel deliveries",
        "Compare sales and storage data",
        "Identify variances",
        "Keep inventory balanced"
      ],
      link: "/data-analytics"
    },
    {
      icon: FileText,
      title: "EFT & Draft Notice Management",
      description: "Never miss an important transaction. We monitor EFT payments, draft notices, and ensure all electronic transactions are recorded and reconciled with your bank records.",
      features: [
        "Monitor EFT payments",
        "Track draft notices",
        "Record electronic transactions",
        "Reconcile with bank records"
      ],
      link: "/tax-services"
    },
    {
      icon: BarChart3,
      title: "Bank Reconciliation",
      description: "We match your bank statements with your daily sales and expenses to ensure accuracy and transparency. This service helps detect errors, fraud, or missed transactions.",
      features: [
        "Ensure accuracy and transparency",
        "Detect errors",
        "Identify potential fraud",
        "Track missed transactions"
      ],
      link: "/bookkeeping"
    },
    {
      icon: Calculator,
      title: "Fuel Management Reports",
      description: "Get detailed insights into fuel sales, margins, and inventory. Our customized reports help you make data-driven decisions for better profitability.",
      features: [
        "Customized reports",
        "Data-driven decisions",
        "Improve profitability",
        "Track inventory levels"
      ],
      link: "/data-analytics"
    },
    {
      icon: FileText,
      title: "Daily Paperwork Management",
      description: "We organize and digitize your daily reports, shift summaries, sales sheets, and cash logs — making them accessible, accurate, and ready for audit or review.",
      features: [
        "Shift summaries",
        "Sales sheets",
        "Cash logs",
        "Audit-ready documentation"
      ],
      link: "/tax-services"
    },
    {
      icon: Database,
      title: "Purchase Invoices Entry",
      description: "Let us handle your invoice entries. We record and verify all purchase invoices to help track vendor payments and cost control.",
      features: [
        "Record purchase invoices",
        "Verify vendor information",
        "Track payments",
        "Cost control monitoring"
      ],
      link: "/bookkeeping"
    },
    {
      icon: BarChart3,
      title: "Promotions & Discounts Tracking",
      description: "We manage your promotional pricing, rebates, and discount programs to ensure you're receiving proper credits from vendors and maximizing your savings.",
      features: [
        "Track rebates",
        "Monitor vendor credits",
        "Maximize savings",
        "Optimize promotional ROI"
      ],
      link: "/data-analytics"
    }
  ];

  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">
            ✅ Our <span className="text-[hsl(var(--hot-pink-hsl))]">Services</span>
          </h2>
          <p className="text-lg text-[hsl(var(--teal-blue-hsl))] max-w-3xl mx-auto">
            From accounting and bookkeeping to advanced data solutions, we offer comprehensive
            services tailored to your business needs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <Card key={index} className="border-2 hover:border-[hsl(var(--sunset-yellow-hsl))] transition-colors duration-300 h-full flex flex-col">
                <CardHeader>
                  <div className="bg-[hsl(var(--hot-pink-hsl))/20] w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                    <IconComponent className="w-6 h-6 text-[hsl(var(--hot-pink-hsl))]" />
                  </div>
                  <CardTitle className="text-xl font-bold text-[hsl(var(--maroon-hsl))]">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-[hsl(var(--teal-blue-hsl))] mb-4">{service.description}</CardDescription>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-2">
                        <CheckCircle className="w-4 h-4 text-[hsl(var(--electric-blue-hsl))] flex-shrink-0" />
                        <span className="text-sm text-[hsl(var(--teal-blue-hsl))]">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link to={service.link} className="mt-auto">
                    <Button
                      variant="outline"
                      className="w-full border-[hsl(var(--sunset-yellow-hsl))] text-[hsl(var(--sunset-yellow-hsl))] hover:bg-[hsl(var(--sunset-yellow-hsl))] hover:text-[hsl(var(--maroon-hsl))]"
                    >
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-[hsl(var(--maroon-hsl))] to-[hsl(var(--teal-blue-hsl))] text-white rounded-2xl p-12 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[hsl(var(--sunset-yellow-hsl))]/10 via-[hsl(var(--hot-pink-hsl))]/5 to-transparent"></div>
          <div className="text-center mb-8 relative z-10">
            <h3 className="text-2xl font-bold text-white mb-4">How We Work</h3>
            <p className="text-lg text-white font-medium max-w-2xl mx-auto">
              Our proven three-step process ensures you get the best results for your business.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--hot-pink-hsl))/80] text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold hover:shadow-lg transition-all duration-300 hover:scale-105">
                1
              </div>
              <h4 className="text-lg font-semibold mb-2">Contact & Consultation</h4>
              <p className="text-white font-medium">You tell us your needs — we listen.</p>
            </div>

            <div className="text-center">
              <div className="bg-[hsl(var(--electric-blue-hsl))] hover:bg-[hsl(var(--electric-blue-hsl))/80] text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold hover:shadow-lg transition-all duration-300 hover:scale-105">
                2
              </div>
              <h4 className="text-lg font-semibold mb-2 text-white">Custom Plan</h4>
              <p className="text-white font-medium">We craft a tailored solution for your business.</p>
            </div>

            <div className="text-center">
              <div className="bg-[hsl(var(--sunset-yellow-hsl))] hover:bg-[hsl(var(--sunset-yellow-hsl))/80] text-[hsl(var(--maroon-hsl))] w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold hover:shadow-lg transition-all duration-300 hover:scale-105">
                3
              </div>
              <h4 className="text-lg font-semibold mb-2 text-white">Execution & Support</h4>
              <p className="text-white font-medium">We deliver results and provide ongoing support and reporting.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
