
import React from 'react';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { GraduationCap, Book, Users, TrendingUp, CheckCircle, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Education = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/5%)] to-white">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-r from-amber-100 via-yellow-50 to-orange-100 animate-gradient-x">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center">
              <div className="mb-6 mx-auto animate-pulse">
                <GraduationCap className="w-16 h-16 text-amber-500" />
              </div>
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 animate-fade-in-up">
                Education <span className="bg-clip-text text-transparent bg-gradient-to-r from-amber-500 to-orange-500">Financial Solutions</span>
              </h1>
              <p className="text-xl text-slate-700 mb-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                Specialized financial management services for educational institutions, 
                schools, universities, and training organizations.
              </p>
              <Button className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-orange-500 hover:to-amber-500 text-white px-8 py-3 text-lg shadow-lg hover:shadow-xl transition-all duration-300 animate-fade-in-up animation-delay-300">
                Get Education Solutions
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-4">
                Education-Focused Services
              </h2>
              <p className="text-lg text-[hsl(var(--maroon-hsl)/80%)] max-w-2xl mx-auto">
                Comprehensive financial solutions designed for the unique needs of educational institutions
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/30%)]">
                <Book className="w-12 h-12 text-[hsl(var(--purple-hsl))] mb-4" />
                <h3 className="text-xl font-semibold mb-4">Grant Management</h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] mb-4">
                  Comprehensive grant tracking, reporting, and compliance management.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Grant application support
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Compliance tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Financial reporting
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/30%)]">
                <Users className="w-12 h-12 text-[hsl(var(--green-hsl))] mb-4" />
                <h3 className="text-xl font-semibold mb-4">Student Financial Services</h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] mb-4">
                  Streamlined student billing, payment processing, and financial aid management.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Tuition management
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Financial aid tracking
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Payment plans
                  </li>
                </ul>
              </div>

              <div className="bg-white p-8 rounded-2xl shadow-lg border border-[hsl(var(--electric-blue-hsl)/30%)]">
                <TrendingUp className="w-12 h-12 text-[hsl(var(--purple-hsl))] mb-4" />
                <h3 className="text-xl font-semibold mb-4">Budget Planning</h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] mb-4">
                  Strategic budget planning and financial forecasting for educational institutions.
                </p>
                <ul className="space-y-2 text-sm text-[hsl(var(--maroon-hsl)/80%)] font-medium">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Annual budget planning
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Departmental budgets
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-[hsl(var(--green-hsl))]" />
                    Cost optimization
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

export default Education;
