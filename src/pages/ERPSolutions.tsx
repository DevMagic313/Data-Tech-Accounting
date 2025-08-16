
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Settings, Database, BarChart3, Users, CheckCircle, ArrowRight } from 'lucide-react';

const ERPSolutions = () => {
  const features = [
    {
      icon: Settings,
      title: 'Process Automation',
      description: 'Streamline business operations with automated workflows and process management'
    },
    {
      icon: Database,
      title: 'Integrated Systems',
      description: 'Centralized data management connecting all departments and business functions'
    },
    {
      icon: BarChart3,
      title: 'Real-time Analytics',
      description: 'Comprehensive reporting and analytics for data-driven decision making'
    },
    {
      icon: Users,
      title: 'Multi-user Access',
      description: 'Role-based access control with customizable permissions for different users'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navbar />
      
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <div className="bg-cyan-100 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <Settings className="w-8 h-8 sm:w-10 sm:h-10 text-cyan-600" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-4 sm:mb-6">
              Enterprise <span className="text-cyan-500">ERP Solutions</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Transform your business operations with comprehensive ERP solutions. 
              Integrate all your business processes into one unified system.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-white">
                Get ERP Consultation
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-200">
                <div className="bg-cyan-100 w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mb-4 sm:mb-6">
                  <feature.icon className="w-6 h-6 sm:w-8 sm:h-8 text-cyan-600" />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3 sm:mb-4">{feature.title}</h3>
                <p className="text-slate-600 text-base sm:text-lg">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">ERP Modules</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Financial Management</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Human Resources</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Supply Chain Management</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Customer Relationship Management</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Inventory Management</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Project Management</span>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-4 sm:mb-6">
                Benefits of Our ERP Solutions
              </h2>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">Increased Efficiency</h3>
                    <p className="text-slate-600 text-sm sm:text-base">Automate routine tasks and eliminate duplicate data entry.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">Better Decision Making</h3>
                    <p className="text-slate-600 text-sm sm:text-base">Access real-time data and comprehensive reports.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-slate-900 mb-2">Cost Reduction</h3>
                    <p className="text-slate-600 text-sm sm:text-base">Reduce operational costs through process optimization.</p>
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

export default ERPSolutions;
