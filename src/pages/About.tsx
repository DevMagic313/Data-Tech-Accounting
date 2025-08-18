
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Users, Award, Clock, Shield, CheckCircle, BarChart3, UserPlus } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <main>
        <section className="py-20 bg-gradient-to-r from-teal-100 via-cyan-50 to-blue-100 animate-gradient-x">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 mb-6 animate-fade-in-up flex items-center justify-center gap-3">
                <Users className="w-8 h-8 sm:w-10 sm:h-10 text-teal-500 animate-pulse" />
                <span>About <span className="bg-clip-text text-transparent bg-gradient-to-r from-teal-500 to-blue-500">Data Tech & Accounting</span></span>
              </h1>
              <p className="text-xl text-slate-700 font-medium max-w-3xl mx-auto animate-fade-in-up animation-delay-200">
                We're a team of certified accounting professionals and data analysts dedicated to transforming 
                how businesses manage their finances through intelligent, data-driven solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16 animate-fade-in-up animation-delay-300">
              <div className="text-center bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1" style={{animationDelay: '100ms'}}>
                <h2 className="text-xl font-semibold mb-2 text-slate-900 flex items-center justify-center gap-2">
                  <Users className="w-6 h-6 text-teal-500" aria-hidden="true" />
                  <span>Expert Team</span>
                </h2>
                <p className="text-slate-600 font-medium">Certified professionals with years of experience</p>
              </div>
              
              <div className="text-center bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1" style={{animationDelay: '200ms'}}>
                <h2 className="text-xl font-semibold mb-2 text-slate-900 flex items-center justify-center gap-2">
                  <Award className="w-6 h-6 text-amber-500" aria-hidden="true" />
                  <span>Quality Assured</span>
                </h2>
                <p className="text-slate-600 font-medium">Rigorous quality control processes</p>
              </div>
              
              <div className="text-center bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1" style={{animationDelay: '300ms'}}>
                <h2 className="text-xl font-semibold mb-2 text-slate-900 flex items-center justify-center gap-2">
                  <Clock className="w-6 h-6 text-blue-500" aria-hidden="true" />
                  <span>Timely Delivery</span>
                </h2>
                <p className="text-slate-600 font-medium">Meet all deadlines with precision</p>
              </div>
              
              <div className="text-center bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1" style={{animationDelay: '400ms'}}>
                <h2 className="text-xl font-semibold mb-2 text-slate-900 flex items-center justify-center gap-2">
                  <Shield className="w-6 h-6 text-green-500" aria-hidden="true" />
                  <span>Data Security</span>
                </h2>
                <p className="text-slate-600 font-medium">Your financial data is always protected</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">Our Mission</h2>
                <p className="text-lg text-[hsl(var(--maroon-hsl)/80%)] font-medium mb-6">
                  At Data Tech & Accounting, we believe that every business deserves access to professional-grade 
                  financial management. Our mission is to democratize advanced accounting and analytics 
                  tools, making them accessible and affordable for businesses of all sizes.
                </p>
                <ul className="space-y-3" role="list">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Over 500+ businesses served</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">99.9% accuracy rate</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-[hsl(var(--electric-blue-hsl))] mt-1" aria-hidden="true" />
                    <span className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">24/7 customer support</span>
                  </li>
                </ul>
              </div>
              
              <div className="bg-gradient-to-br from-[hsl(var(--maroon-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white p-8 rounded-2xl">
                <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
                <p className="text-white mb-6">
                  We combine traditional accounting expertise with cutting-edge technology to deliver 
                  unparalleled financial insights and services.
                </p>
                <ul className="space-y-3" role="list">
                  <li className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-[hsl(var(--sunset-yellow-hsl))]" aria-hidden="true" />
                    <span>CPA-certified team members</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <BarChart3 className="w-5 h-5 text-[hsl(var(--sunset-yellow-hsl))]" aria-hidden="true" />
                    <span>Advanced data analytics platform</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <UserPlus className="w-5 h-5 text-[hsl(var(--sunset-yellow-hsl))]" aria-hidden="true" />
                    <span>Personalized service approach</span>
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

export default About;
