
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Target, TrendingUp, Users, BarChart3, CheckCircle, ArrowRight } from 'lucide-react';

const DigitalMarketing = () => {
  const features = [
    {
      icon: Target,
      title: 'Targeted Campaigns',
      description: 'Reach the right audience with precision-targeted marketing campaigns'
    },
    {
      icon: TrendingUp,
      title: 'Growth Analytics',
      description: 'Track and optimize your marketing performance with detailed analytics'
    },
    {
      icon: Users,
      title: 'Social Media Management',
      description: 'Build and engage your audience across all social media platforms'
    },
    {
      icon: BarChart3,
      title: 'Performance Tracking',
      description: 'Monitor ROI and conversion rates with comprehensive reporting'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6 flex items-center justify-center gap-3">
              <Target className="w-8 h-8 sm:w-10 sm:h-10 text-[hsl(var(--sunset-yellow-hsl))]" />
              <span>
              Digital <span className="text-[hsl(var(--sunset-yellow-hsl))]">Marketing Solutions</span></span>
            </h1>
            <p className="text-lg sm:text-xl text-[hsl(var(--maroon-hsl)/80%)] font-medium max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Grow your business with strategic digital marketing campaigns. 
              From social media to SEO, we help you reach your target audience effectively.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-[hsl(var(--sunset-yellow-hsl))] hover:bg-[hsl(var(--hot-pink-hsl))] text-white transition-all duration-300">
                Get Marketing Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-[hsl(var(--sunset-yellow-hsl)/30)]">
                <h3 className="text-xl sm:text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-3 sm:mb-4 flex items-center gap-2">
                  <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[hsl(var(--sunset-yellow-hsl))]" />
                  <span>{feature.title}</span>
                </h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-base sm:text-lg">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="bg-gradient-to-br from-[hsl(var(--maroon-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Our Marketing Services</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0" />
                  <span className="text-sm sm:text-base">Search Engine Optimization (SEO)</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0" />
                  <span className="text-sm sm:text-base">Social Media Marketing</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0" />
                  <span className="text-sm sm:text-base">Pay-Per-Click Advertising</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0" />
                  <span className="text-sm sm:text-base">Content Marketing</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0" />
                  <span className="text-sm sm:text-base">Email Marketing</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0" />
                  <span className="text-sm sm:text-base">Analytics & Reporting</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6">
                Why Choose Our Digital Marketing?
              </h2>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[hsl(var(--maroon-hsl))] mb-2">Proven Results</h3>
                    <p className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">Track record of increasing traffic and conversions for our clients.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[hsl(var(--maroon-hsl))] mb-2">Data-Driven Approach</h3>
                    <p className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">Make informed decisions based on comprehensive analytics and insights.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[hsl(var(--sunset-yellow-hsl))] flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[hsl(var(--maroon-hsl))] mb-2">Custom Strategies</h3>
                    <p className="text-[hsl(var(--teal-blue-hsl))] font-medium text-sm sm:text-base">Tailored marketing strategies that align with your business goals.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default DigitalMarketing;
