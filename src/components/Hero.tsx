
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calculator, Database, TrendingUp } from 'lucide-react';

export const Hero = () => {
  console.log('Hero rendering');
  
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  
  return (
    <section className="min-h-screen bg-gradient-to-br from-[hsl(var(--maroon-hsl))] via-[hsl(var(--teal-blue-hsl))] to-[hsl(var(--electric-blue-hsl))] text-white flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Smart Solutions for Your 
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[hsl(var(--sunset-yellow-hsl))] to-[hsl(var(--electric-blue-hsl))]"> Data & Accounting</span> 
              <br />Needs
            </h1>
            <p className="text-xl text-white font-medium mb-8 max-w-2xl">
              Empowering businesses with cutting-edge tech and reliable financial services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Button 
                size="lg" 
                className="bg-[hsl(var(--hot-pink-hsl))] hover:bg-[hsl(var(--hot-pink-hsl)/80)] text-white px-8 py-4 shadow-lg hover:shadow-xl transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--sunset-yellow-hsl))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--maroon-hsl))]"
                onClick={() => scrollToSection('contact')}
                aria-label="Get a free consultation"
              >
                Get a Free Consultation
                <ArrowRight className="w-5 h-5 ml-2" aria-hidden="true" />
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-2 border-[hsl(var(--sunset-yellow-hsl))] text-[hsl(var(--sunset-yellow-hsl))] hover:bg-[hsl(var(--sunset-yellow-hsl))] hover:text-[hsl(var(--maroon-hsl))] px-8 py-4 bg-transparent backdrop-blur-sm shadow-lg hover:shadow-xl transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[hsl(var(--sunset-yellow-hsl))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--maroon-hsl))]"
                onClick={() => scrollToSection('services')}
                aria-label="Explore our services"
              >
                Explore Our Services
              </Button>
            </div>
            
            <div className="flex items-center justify-center lg:justify-start gap-6 sm:gap-8 mt-8 bg-[hsl(var(--maroon-hsl))/20] backdrop-blur-sm rounded-2xl p-6 border border-[hsl(var(--teal-blue-hsl))/30]">
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[hsl(var(--sunset-yellow-hsl))]" aria-label="10 plus years experience">10+</div>
                <div className="text-[hsl(var(--electric-blue-hsl))] text-xs sm:text-sm lg:text-base">Years Experience</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[hsl(var(--sunset-yellow-hsl))]" aria-label="500 plus clients served">500+</div>
                <div className="text-[hsl(var(--electric-blue-hsl))] text-xs sm:text-sm lg:text-base">Clients Served</div>
              </div>
              <div className="text-center">
                <div className="text-xl sm:text-2xl lg:text-3xl font-bold text-[hsl(var(--sunset-yellow-hsl))]" aria-label="99 percent accuracy rate">99%</div>
                <div className="text-[hsl(var(--electric-blue-hsl))] text-xs sm:text-sm lg:text-base">Accuracy Rate</div>
              </div>
            </div>
          </div>
          
          <div className="hidden lg:block">
            <div className="grid grid-cols-1 gap-8">
              <article className="text-center bg-[hsl(var(--maroon-hsl))]/20 backdrop-blur-sm rounded-2xl p-6 border border-[hsl(var(--teal-blue-hsl))]/30 hover:bg-[hsl(var(--maroon-hsl))]/30 transition-all">
                <Calculator className="w-12 h-12 text-[hsl(var(--hot-pink-hsl))] mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-xl font-semibold mb-2">Expert Accounting</h2>
                <p className="text-white">Professional financial management and reporting</p>
              </article>
              <article className="text-center bg-[hsl(var(--maroon-hsl))]/20 backdrop-blur-sm rounded-2xl p-6 border border-[hsl(var(--teal-blue-hsl))]/30 hover:bg-[hsl(var(--maroon-hsl))]/30 transition-all">
                <Database className="w-12 h-12 text-[hsl(var(--hot-pink-hsl))] mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-xl font-semibold mb-2">Data Technology</h2>
                <p className="text-white">Modern cloud-based solutions and automation</p>
              </article>
              <article className="text-center bg-[hsl(var(--maroon-hsl))]/20 backdrop-blur-sm rounded-2xl p-6 border border-[hsl(var(--teal-blue-hsl))]/30 hover:bg-[hsl(var(--maroon-hsl))]/30 transition-all">
                <TrendingUp className="w-12 h-12 text-[hsl(var(--hot-pink-hsl))] mx-auto mb-4" aria-hidden="true" />
                <h2 className="text-xl font-semibold mb-2">Business Growth</h2>
                <p className="text-white">Strategic insights for sustainable growth</p>
              </article>
            </div>
          </div>
        </div>
        
        <div className="mt-16 text-center lg:text-left">
          <p className="text-lg text-white font-medium max-w-4xl bg-[hsl(var(--maroon-hsl))]/30 p-4 rounded-xl border border-[hsl(var(--teal-blue-hsl))]/30 shadow-lg">
            We combine modern data technology with expert accounting solutions to help businesses grow, 
            streamline operations, and stay compliant.
          </p>
        </div>
      </div>
    </section>
  );
};
