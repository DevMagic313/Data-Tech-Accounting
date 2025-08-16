
import React from 'react';
import { Users, Award, Clock, Shield } from 'lucide-react';

export const About = () => {
  console.log('About rendering');
  
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            About Us
          </h2>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-8">
            We are a team of skilled professionals specializing in data analytics, cloud-based accounting, 
            and financial consultancy.
          </p>
          <div className="bg-gradient-to-r from-cyan-50 to-blue-50 p-8 rounded-2xl max-w-4xl mx-auto mb-8">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-lg text-slate-700">
              To empower businesses with data and accounting tools that drive informed decisions and sustainable growth.
            </p>
          </div>
          
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 p-8 rounded-2xl max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">🌟 Why Choose DataTech?</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-3xl mx-auto">
              <div className="flex items-start space-x-2">
                <Clock className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <p className="text-lg text-slate-700">🕒 Timely & Accurate Service</p>
              </div>
              <div className="flex items-start space-x-2">
                <Award className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <p className="text-lg text-slate-700">🧾 Retail & Gas Station Experts</p>
              </div>
              <div className="flex items-start space-x-2">
                <Shield className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <p className="text-lg text-slate-700">💻 Paperless & Digital Reporting</p>
              </div>
              <div className="flex items-start space-x-2">
                <Users className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <p className="text-lg text-slate-700">💬 Personalized Support</p>
              </div>
              <div className="flex items-start space-x-2 md:col-span-2 justify-center">
                <Award className="w-5 h-5 text-amber-500 mt-1 flex-shrink-0" />
                <p className="text-lg text-slate-700">🇺🇸 Serving Businesses Across the USA</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-cyan-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Experienced Team</h3>
            <p className="text-slate-600">Skilled professionals with years of expertise</p>
          </div>
          
          <div className="text-center">
            <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Award className="w-8 h-8 text-cyan-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Modern Technology Integration</h3>
            <p className="text-slate-600">Cutting-edge tools and cloud solutions</p>
          </div>
          
          <div className="text-center">
            <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Clock className="w-8 h-8 text-cyan-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Transparent & Reliable Service</h3>
            <p className="text-slate-600">Clear communication and dependable results</p>
          </div>
          
          <div className="text-center">
            <div className="bg-cyan-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-cyan-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Customized Solutions</h3>
            <p className="text-slate-600">Tailored approaches for every client</p>
          </div>
        </div>
      </div>
    </section>
  );
};
