
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Users, Award, Clock, Shield, CheckCircle, BarChart3, UserPlus } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <main>
        <section className="py-20">
          <div className="container mx-auto px-6">
            <div className="text-center mb-16">
              <h1 className="text-4xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-6">
                About <span className="text-[hsl(var(--electric-blue-hsl))]">Data Tech & Accounting</span>
              </h1>
              <p className="text-xl text-[hsl(var(--maroon-hsl))] font-medium max-w-3xl mx-auto">
                We're a team of certified accounting professionals and data analysts dedicated to transforming 
                how businesses manage their finances through intelligent, data-driven solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2 text-[hsl(var(--maroon-hsl))] flex items-center justify-center gap-2">
                  <Users className="w-6 h-6 text-[hsl(var(--electric-blue-hsl))]" aria-hidden="true" />
                  <span>Expert Team</span>
                </h2>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Certified professionals with years of experience</p>
              </div>
              
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2 text-[hsl(var(--maroon-hsl))] flex items-center justify-center gap-2">
                  <Award className="w-6 h-6 text-[hsl(var(--sunset-yellow-hsl))]" aria-hidden="true" />
                  <span>Quality Assured</span>
                </h2>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Rigorous quality control processes</p>
              </div>
              
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2 text-[hsl(var(--maroon-hsl))] flex items-center justify-center gap-2">
                  <Clock className="w-6 h-6 text-[hsl(var(--hot-pink-hsl))]" aria-hidden="true" />
                  <span>Timely Delivery</span>
                </h2>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Meet all deadlines with precision</p>
              </div>
              
              <div className="text-center">
                <h2 className="text-xl font-semibold mb-2 text-[hsl(var(--maroon-hsl))] flex items-center justify-center gap-2">
                  <Shield className="w-6 h-6 text-[hsl(var(--maroon-hsl))]" aria-hidden="true" />
                  <span>Secure & Compliant</span>
                </h2>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium">Bank-level security and full compliance</p>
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
