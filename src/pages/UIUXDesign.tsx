
import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Palette, Eye, Users, Zap, CheckCircle, ArrowRight } from 'lucide-react';

const UIUXDesign = () => {
  const features = [
    {
      icon: Palette,
      title: 'Visual Design',
      description: 'Beautiful, modern interfaces that capture your brand essence and engage users'
    },
    {
      icon: Eye,
      title: 'User Experience Research',
      description: 'Data-driven design decisions based on user behavior and market research'
    },
    {
      icon: Users,
      title: 'User-Centered Approach',
      description: 'Designs that prioritize user needs and create meaningful interactions'
    },
    {
      icon: Zap,
      title: 'Rapid Prototyping',
      description: 'Quick iterations and interactive prototypes to validate design concepts'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[hsl(var(--teal-blue-hsl)/10)] to-[hsl(var(--electric-blue-hsl)/5)]">
      <Navbar />
      
      <section className="py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 sm:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6 flex items-center justify-center gap-3">
              <Palette className="w-8 h-8 sm:w-10 sm:h-10 text-[hsl(var(--hot-pink-hsl))]" />
              <span>
              UI/UX <span className="text-[hsl(var(--hot-pink-hsl))]">Design Services</span></span>
            </h1>
            <p className="text-lg sm:text-xl text-[hsl(var(--maroon-hsl)/80%)] font-medium max-w-3xl mx-auto mb-6 sm:mb-8 px-4">
              Create exceptional user experiences with our expert UI/UX design services. 
              We design interfaces that are both beautiful and functional.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--maroon-hsl))] text-white transition-all duration-300">
                Start Design Project
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
            {features.map((feature, index) => (
              <div key={index} className="bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-[hsl(var(--hot-pink-hsl)/30)]">
                <h3 className="text-xl sm:text-2xl font-bold text-[hsl(var(--maroon-hsl))] mb-3 sm:mb-4 flex items-center gap-2">
                  <feature.icon className="w-6 h-6 sm:w-7 sm:h-7 text-[hsl(var(--hot-pink-hsl))]" />
                  <span>{feature.title}</span>
                </h3>
                <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-base sm:text-lg">{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[hsl(var(--maroon-hsl))] mb-4 sm:mb-6">
                Our Design Process
              </h2>
              <div className="space-y-4 sm:space-y-6">
                <div className="flex gap-3 sm:gap-4">
                  <div className="bg-[hsl(var(--electric-blue-hsl))] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[hsl(var(--maroon-hsl))] mb-2">Research & Discovery</h3>
                    <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">Understanding your users, market, and business goals.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <div className="bg-[hsl(var(--hot-pink-hsl))] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[hsl(var(--maroon-hsl))] mb-2">Wireframing & Prototyping</h3>
                    <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">Creating structured layouts and interactive prototypes.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <div className="bg-[hsl(var(--sunset-yellow-hsl))] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[hsl(var(--maroon-hsl))] mb-2">Visual Design</h3>
                    <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">Crafting beautiful interfaces with attention to detail.</p>
                  </div>
                </div>
                
                <div className="flex gap-3 sm:gap-4">
                  <div className="bg-[hsl(var(--maroon-hsl))] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-semibold text-[hsl(var(--maroon-hsl))] mb-2">Testing & Iteration</h3>
                    <p className="text-[hsl(var(--maroon-hsl)/80%)] font-medium text-sm sm:text-base">Validating designs with users and refining based on feedback.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-slate-900 to-blue-900 text-white p-6 sm:p-8 rounded-2xl">
              <h3 className="text-xl sm:text-2xl font-bold mb-4">Design Services</h3>
              <ul className="space-y-3 sm:space-y-4">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Web & Mobile UI Design</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">User Experience Research</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Interactive Prototypes</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Design System Creation</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Usability Testing</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 text-cyan-400 flex-shrink-0" />
                  <span className="text-sm sm:text-base">Brand Identity Design</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
};

export default UIUXDesign;
