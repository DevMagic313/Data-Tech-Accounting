
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { BarChart3, TrendingUp, PieChart, Target, CheckCircle, ArrowRight } from 'lucide-react';

const DataAnalytics = () => {
  const features = [
    {
      icon: BarChart3,
      title: 'Financial Dashboards',
      description: 'Interactive dashboards that provide real-time insights into your financial performance'
    },
    {
      icon: TrendingUp,
      title: 'Trend Analysis',
      description: 'Identify patterns and trends in your financial data to make informed business decisions'
    },
    {
      icon: PieChart,
      title: 'Custom Reports',
      description: 'Tailored reports that focus on the metrics and KPIs most important to your business'
    },
    {
      icon: Target,
      title: 'Forecasting',
      description: 'Predictive analytics to help you plan for the future and set realistic financial goals'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <section className="py-20 bg-gradient-to-r from-blue-100 via-cyan-50 to-teal-100 animate-gradient-x">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 flex items-center justify-center gap-3 animate-fade-in-up">
              <BarChart3 className="w-10 h-10 text-blue-500 animate-pulse" />
              <span>
              Advanced <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-cyan-500">Data Analytics</span></span>
            </h1>
            <p className="text-xl text-slate-700 font-medium max-w-3xl mx-auto mb-8 animate-fade-in-up animation-delay-200">
              Transform your financial data into actionable insights. Our advanced analytics platform 
              helps you understand your business performance and make data-driven decisions.
            </p>
            <Link to="/contact" className="animate-fade-in-up animation-delay-300 inline-block">
              <Button size="lg" className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-cyan-500 hover:to-blue-500 text-white shadow-lg hover:shadow-xl transition-all duration-300">
                Explore Analytics
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/30)] hover:shadow-xl transition-shadow">
                <h3 className="text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 flex items-center gap-2">
                  <feature.icon className="w-8 h-8 text-[hsl(var(--electric-blue-hsl))]" />
                  <span>{feature.title}</span>
                </h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-lg">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">
                What Our Analytics Platform Offers
              </h2>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Real-time financial performance monitoring</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Automated report generation and delivery</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Comparative analysis with industry benchmarks</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Cash flow forecasting and planning</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Profitability analysis by product/service</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" />
                  <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Custom KPI tracking and alerts</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-[hsl(var(--maroon-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Analytics Features</h3>
              <p className="text-white mb-6">
                Our comprehensive analytics suite provides deep insights into your business performance 
                with easy-to-understand visualizations and actionable recommendations.
              </p>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[hsl(var(--sunset-yellow-hsl))] rounded-full"></div>
                  <span>Interactive charts and graphs</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[hsl(var(--sunset-yellow-hsl))] rounded-full"></div>
                  <span>Drill-down capabilities</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[hsl(var(--sunset-yellow-hsl))] rounded-full"></div>
                  <span>Mobile-friendly dashboards</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-[hsl(var(--sunset-yellow-hsl))] rounded-full"></div>
                  <span>Export and sharing options</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/10)] p-12 rounded-2xl text-center">
            <h2 className="text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">Transform Your Data Into Insights</h2>
            <p className="text-lg text-[hsl(var(--teal-blue-hsl))] font-medium mb-8 max-w-2xl mx-auto">
              Stop making decisions based on gut feeling. Let our advanced analytics platform 
              provide you with the insights you need to grow your business strategically.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact">
                <Button size="lg" className="bg-[hsl(var(--electric-blue-hsl))] hover:bg-[hsl(var(--hot-pink-hsl))] text-white transition-all duration-300">
                  Request Demo
                </Button>
              </Link>
              <Link to="/#pricing">
                <Button size="lg" variant="outline" className="border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white">
                  View Pricing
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

export default DataAnalytics;
